#  Potato Disease Classification Web App

An end-to-end Machine Learning web application that classifies potato leaf diseases using a CNN model and FastAPI backend.

---

##  Features
- Image-based potato disease classification
- FastAPI backend for model inference
- Simple HTML, CSS, and JavaScript frontend
- Image preview before prediction
- Confidence score for predictions

---

##  Model
- Architecture: MobileNetV2 (Transfer Learning)
- Input size: 256x256 RGB image
- Classes:
  - Potato___Early_blight
  - Potato___Late_blight
  - Potato___healthy

---

##  How to Run Locally

### 1. Clone the repository
```bash
git clone https://github.com/Nimey11782/potato-disease-classification.git
cd potato-disease-classification
```
### 2. Install dependencies
pip install fastapi uvicorn tensorflow pillow numpy python-multipart

### 3. Start the backend server
uvicorn app:app --reload

### 4. Open the frontend

-Open frontend/index.html in your browser
-Upload an image and click Predict

