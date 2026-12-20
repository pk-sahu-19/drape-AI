"""Undertone API: estimate skin shade and undertone from a selfie.

Pipeline:
1. Decode the image and shrink it.
2. MediaPipe Face Mesh finds the face landmarks.
3. Sample skin pixels across the face region (cheeks, forehead, jawline).
4. Convert to Lab, drop highlights/shadows, take the median skin color.
5. Match to the nearest of the 8 website shades and read undertone from Lab hue.

The image is processed in memory only and is never saved.
"""
import math

import cv2
import mediapipe as mp
import numpy as np
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Undertone API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Must match the SHADES list in undertone.html (same order).
SHADES = [
    ("Fair", "#F6E0CE"),
    ("Light", "#EFCDB0"),
    ("Light-medium", "#E3B791"),
    ("Medium", "#D49C6F"),
    ("Tan", "#B97C52"),
    ("Brown", "#96603A"),
    ("Deep brown", "#6F4428"),
    ("Deep", "#4A2C1B"),
]

# MediaPipe Face Mesh 468-landmark indices: face contour + inner face skin points.
FACE_OVAL = [
    10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378,
    400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21,
    54, 103, 67, 109
]
SKIN_POINTS = [10, 151, 425, 205, 426, 1, 98, 2, 45, 220, 164, 383, 48, 306, 61, 291]
FACE_LEFT, FACE_RIGHT = 234, 454

# Lab hue angle thresholds (degrees). Heuristic: tune with real photos.
COOL_BELOW = 50.0
WARM_ABOVE = 58.0

MAX_BYTES = 8 * 1024 * 1024
MAX_SIDE = 900


def bgr_to_lab(pixels_bgr: np.ndarray) -> np.ndarray:
    """N x 3 uint8 BGR -> N x 3 float Lab (L 0-100, a and b centered on 0)."""
    lab = cv2.cvtColor(pixels_bgr.reshape(-1, 1, 3).astype(np.uint8), cv2.COLOR_BGR2LAB)
    lab = lab.reshape(-1, 3).astype(np.float32)
    lab[:, 0] *= 100.0 / 255.0
    lab[:, 1] -= 128.0
    lab[:, 2] -= 128.0
    return lab


def lab_to_hex(lab: np.ndarray) -> str:
    cv_lab = np.array([[lab[0] * 255.0 / 100.0, lab[1] + 128.0, lab[2] + 128.0]], dtype=np.float32)
    cv_lab = np.clip(cv_lab, 0, 255).astype(np.uint8).reshape(1, 1, 3)
    b, g, r = cv2.cvtColor(cv_lab, cv2.COLOR_LAB2BGR)[0, 0]
    return "#{:02X}{:02X}{:02X}".format(int(r), int(g), int(b))


def hex_to_lab(hex_color: str) -> np.ndarray:
    r, g, b = (int(hex_color[i:i + 2], 16) for i in (1, 3, 5))
    return bgr_to_lab(np.array([[b, g, r]], dtype=np.uint8))[0]


SHADE_LABS = [hex_to_lab(h) for _, h in SHADES]


def sample_skin_pixels(image_bgr: np.ndarray, landmarks) -> np.ndarray:
    h, w = image_bgr.shape[:2]
    face_width = abs(landmarks[FACE_RIGHT].x - landmarks[FACE_LEFT].x) * w
    radius = max(10, int(face_width * 0.10))

    patches = []
    for idx in SKIN_POINTS:
        cx, cy = int(landmarks[idx].x * w), int(landmarks[idx].y * h)
        x0, x1 = max(cx - radius, 0), min(cx + radius, w)
        y0, y1 = max(cy - radius, 0), min(cy + radius, h)
        patch = image_bgr[y0:y1, x0:x1].reshape(-1, 3)
        if len(patch):
            patches.append(patch)
    if not patches:
        raise HTTPException(422, "Could not sample skin from this photo. Try a clearer, front-facing one.")
    return np.vstack(patches)


def dominant_skin_lab(pixels_bgr: np.ndarray) -> np.ndarray:
    lab = bgr_to_lab(pixels_bgr)
    # Drop the brightest (shine) and darkest (shadow) pixels.
    lo, hi = np.percentile(lab[:, 0], [15, 85])
    lab = lab[(lab[:, 0] >= lo) & (lab[:, 0] <= hi)]
    # Keep only pixels with real skin chroma (not gray background, not over-saturated).
    chroma = np.sqrt(lab[:, 1] ** 2 + lab[:, 2] ** 2)
    lab = lab[chroma > 6]
    if len(lab) < 20:
        lab = pixels_bgr
    if len(lab) < 10:
        raise HTTPException(422, "Not enough clear skin visible. Try better lighting.")
    # Median is robust against outliers and gives stable results across photos.
    return np.median(lab, axis=0)


def read_undertone(lab: np.ndarray) -> str:
    hue = math.degrees(math.atan2(lab[2], lab[1]))
    hue = hue % 360
    # Skin hues: cool ~330-50 (pink/blue), warm ~50-90 (yellow/orange)
    if hue < COOL_BELOW or hue > 330:
        return "cool"
    if hue > WARM_ABOVE:
        return "warm"
    return "neutral"


@app.get("/health")
def health():
    return {"ok": True}


@app.post("/analyze")
def analyze(file: UploadFile = File(...)):
    data = file.file.read(MAX_BYTES + 1)
    if len(data) > MAX_BYTES:
        raise HTTPException(413, "Image is too large. Please use one under 8 MB.")

    image = cv2.imdecode(np.frombuffer(data, np.uint8), cv2.IMREAD_COLOR)
    if image is None:
        raise HTTPException(400, "That file doesn't look like an image.")

    scale = MAX_SIDE / max(image.shape[:2])
    if scale < 1:
        image = cv2.resize(image, None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA)

    rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

    # Try multiple detection confidence thresholds to find a face.
    face_found = False
    landmarks = None
    for conf in (0.5, 0.3, 0.2):
        with mp.solutions.face_mesh.FaceMesh(
            static_image_mode=True, max_num_faces=1, min_detection_confidence=conf
        ) as mesh:
            result = mesh.process(rgb)
        if result.multi_face_landmarks:
            landmarks = result.multi_face_landmarks[0].landmark
            face_found = True
            break

    if not face_found:
        raise HTTPException(422, "No face found. Try a clear, front-facing photo in daylight.")

    skin_lab = dominant_skin_lab(sample_skin_pixels(image, landmarks))

    distances = [float(np.linalg.norm(skin_lab - s)) for s in SHADE_LABS]
    shade_index = int(np.argmin(distances))

    warning = None
    if skin_lab[0] < 20 or skin_lab[0] > 90:
        warning = "The lighting looks very dark or very bright, so this result may be off."

    return {
        "shade_index": shade_index,
        "shade_name": SHADES[shade_index][0],
        "undertone": read_undertone(skin_lab),
        "sampled_hex": lab_to_hex(skin_lab),
        "warning": warning,
    }
