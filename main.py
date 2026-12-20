"""Undertone API: estimate skin shade and undertone from a selfie.

Pipeline:
1. Decode the image and shrink it.
2. OpenCV Haar Cascade finds the face.
3. Sample skin pixels across the face region (cheeks, forehead, jawline).
4. Convert to Lab, drop highlights/shadows, K-Means clustering to find the dominant skin color.
5. Match to the nearest of the 8 website shades and read undertone from Lab hue angle.

Photos are processed in memory only and never saved.
"""
import math

import cv2
import numpy as np
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from sklearn.cluster import KMeans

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

# Lab hue angle thresholds (degrees). Heuristic: tune these with real photos.
COOL_BELOW = 50.0
WARM_ABOVE = 58.0

MAX_BYTES = 8 * 1024 * 1024
MAX_SIDE = 900

# Load OpenCV's pre-trained frontal face cascade (ships with OpenCV).
FACE_CASCADE = cv2.CascadeClassifier(
    cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
)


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


def sample_skin_pixels(image_bgr: np.ndarray, face_rect) -> np.ndarray:
    """Sample skin pixels from across the detected face region."""
    x, y, w, h = face_rect

    # Define sampling sub-regions within the face: forehead, cheeks, jawline, nose.
    regions = [
        # Forehead (upper center)
        (int(x + w * 0.30), int(y + h * 0.05), int(w * 0.40), int(h * 0.20)),
        # Left cheek
        (int(x + w * 0.05), int(y + h * 0.35), int(w * 0.30), int(h * 0.25)),
        # Right cheek
        (int(x + w * 0.65), int(y + h * 0.35), int(w * 0.30), int(h * 0.25)),
        # Jawline / chin area
        (int(x + w * 0.30), int(y + h * 0.70), int(w * 0.40), int(h * 0.20)),
        # Nose bridge
        (int(x + w * 0.40), int(y + h * 0.25), int(w * 0.20), int(h * 0.15)),
    ]

    patches = []
    for rx, ry, rw, rh in regions:
        x0, x1 = max(rx, 0), min(rx + rw, image_bgr.shape[1])
        y0, y1 = max(ry, 0), min(ry + rh, image_bgr.shape[0])
        if x1 <= x0 or y1 <= y0:
            continue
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
    # K-Means clustering to find the dominant skin color cluster.
    n_clusters = min(3, len(lab))
    km = KMeans(n_clusters=n_clusters, n_init=10, random_state=0).fit(lab)
    largest = int(np.argmax(np.bincount(km.labels_)))
    return km.cluster_centers_[largest]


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

    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

    # Detect face at multiple scaleFactor values for robustness.
    faces = FACE_CASCADE.detectMultiScale(
        gray, scaleFactor=1.1, minNeighbors=5, minSize=(80, 80)
    )
    if len(faces) == 0:
        faces = FACE_CASCADE.detectMultiScale(
            gray, scaleFactor=1.05, minNeighbors=3, minSize=(60, 60)
        )
    if len(faces) == 0:
        raise HTTPException(422, "No face found. Try a clear, front-facing photo in daylight.")

    # Use the largest face detected.
    faces = sorted(faces, key=lambda f: f[2] * f[3], reverse=True)
    face_rect = faces[0]

    skin_lab = dominant_skin_lab(sample_skin_pixels(image, face_rect))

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
