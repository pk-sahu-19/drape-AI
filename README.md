# DrapeAI

AI-powered skin tone detection and color/dress recommendation platform.

## Project Overview

DrapeAI analyzes your skin tone from a selfie or uploaded photo and recommends the most flattering colors, clothing styles, and matching products — all tailored to your unique complexion.

## Objectives

1. **Detect skin tone automatically** — Uses OpenCV face detection and scikit-learn K-Means clustering to estimate skin shade and undertone (warm/cool/neutral) from a selfie or uploaded photo.
2. **Recommend suitable colors** — Matches each shade + undertone to a palette of flattering colors, and flags colors to wear with care.
3. **Suggest clothing styles** — Shows dress styles for women (filtered by body shape) and shirt/pant/kurta outfits for men, plus fabric, jewelry and pant-pairing tips.
4. **Show real products** — Displays a catalog of real dress, shirt and pant photos matching the user's palette, filtered by occasion (casual, office, party, wedding).
5. **Keep it easy to use** — Slide-based navigation, camera capture, photo upload, and a manual shade picker so users can correct results if lighting affects detection.
6. **Protect privacy** — Photos processed in memory only on the user's own server; never saved.
7. **Show full-stack AI/ML skills** — Combines computer vision, a Python (FastAPI) backend, and an HTML/CSS/JavaScript frontend in one portfolio-ready project.

## Tech Stack

- **Backend:** Python, FastAPI, Uvicorn
- **Computer Vision:** OpenCV (Haar Cascade face detection), scikit-learn (K-Means clustering), NumPy
- **Frontend:** HTML5, CSS3, vanilla JavaScript
- **Camera/Upload:** WebRTC `getUserMedia`, HTML file input

## Project Structure

```
main.py          # FastAPI backend: skin tone detection API
app.js           # Frontend logic: slide rendering, palette, selfie/camera, API calls
dresses.js       # Product catalog (real photos matched to colors/occasions)
style.css        # Styles
undertone.html   # Single-page slide-based frontend
requirements.txt # Python dependencies
README.md        # Project documentation
images/          # Product photos
```

## Backend API

- `GET /health` — health check
- `POST /analyze` — upload a selfie, returns shade index, shade name, undertone, sampled hex, and optional warning

## Running Locally

```bash
# Install dependencies
pip install -r requirements.txt

# Start the backend
python -m uvicorn main:app --host 127.0.0.1 --port 8000

# Open the frontend in your browser
open undertone.html
```

The frontend calls `http://localhost:8000/analyze` for selfie analysis.

## Slide Navigation

The app uses a 6-slide flow (no scrolling):

1. **Welcome** — Choose Women or Men
2. **Shade selection** — Take a selfie, upload a photo, or pick manually
3. **Results** — View your skin tone match and recommended colors
4. **Styles** — See dress/shirt styles and fabric/jewelry tips
5. **Products** — Browse matching products filtered by occasion
6. **Complete** — Your final palette with a restart option

## Privacy

Photos are decoded in memory, processed by OpenCV/scikit-learn, and immediately discarded. Nothing is written to disk or sent to any external server.

## License

MIT
