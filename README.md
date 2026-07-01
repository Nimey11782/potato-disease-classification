# BlightScan: Potato Leaf Disease Classifier

A machine learning system that classifies potato leaf images as **healthy**, **early blight**, or **late blight**, using a convolutional neural network (CNN) trained via transfer learning on MobileNetV2, served through a FastAPI backend with a lightweight web frontend.

## Overview

Potato blight is a major cause of crop loss worldwide, and early visual identification is critical for farmers to act before disease spreads. BlightScan takes a photo of a potato leaf and returns a disease classification with a confidence score, aiming to make early detection accessible without requiring expert diagnosis.

## Model

A CNN was trained using **transfer learning**: a MobileNetV2 backbone (pretrained on ImageNet) with its convolutional base frozen, topped with a custom classification head (GlobalAveragePooling → Dense(256, ReLU) → Dropout(0.5) → Dense(3, Softmax)).

- **Input:** 256x256 RGB leaf images
- **Classes:** `Potato___Early_blight`, `Potato___Late_blight`, `Potato___healthy`
- **Training data:** 1,722 images (train) / 430 images (validation), sourced from the PlantVillage dataset
- **Data augmentation:** rotation, width/height shift, zoom, horizontal flip — applied to training data only, to reduce overfitting on a relatively small dataset
- **Training setup:** Adam optimizer, categorical cross-entropy loss, 10 epochs
- **Full training pipeline** (data loading, augmentation, model architecture, training curves, evaluation) is documented in [`training.ipynb`](./training.ipynb)

## Results

**Validation accuracy: 97.7%**

| Class | Precision | Recall | F1-score | Support |
|---|---|---|---|---|
| Early Blight | 0.995 | 0.990 | 0.992 | 200 |
| Late Blight | 0.985 | 0.965 | 0.975 | 200 |
| Healthy | 0.829 | 0.967 | 0.892 | 30 |

The Healthy class shows lower precision despite strong recall — most likely due to class imbalance in the validation set (30 samples vs. 200 for each disease class), where a small number of misclassified Late Blight leaves disproportionately affect this minority class's precision.

## Training Performance

The model converged quickly with minimal overfitting. Training and validation accuracy remained closely aligned while validation loss steadily decreased.

<p align="center">
  <img src="ss/training_curves.png" width="850">
</p>

---

## Confusion Matrix

The confusion matrix shows that the model correctly classifies the vast majority of samples. Most errors occur between **Late Blight** and **Healthy**, likely due to subtle visual similarities and class imbalance.

<p align="center">
  <img src="ss/confusion_matrix.png" width="650">
</p>

## Tech Stack

- **Model training:** TensorFlow / Keras, MobileNetV2
- **Backend:** FastAPI (inference API)
- **Frontend:** HTML, CSS, JavaScript (image upload + preview + prediction display)

## Project Structure
