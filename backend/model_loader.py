"""Modular TensorFlow/Keras MobileNetV2 loader for Paiyir Mozhi.

Exact class order matches the 15 PlantVillage training categories:
Pepper (2), Potato (3), Tomato (10).
"""

from __future__ import annotations

import io
import os
from dataclasses import dataclass
from typing import Optional, Tuple

import numpy as np
from PIL import Image

IMAGE_SIZE: Tuple[int, int] = (224, 224)

MODEL_CLASS_NAMES = [
    "Pepper__bell___Bacterial_spot",
    "Pepper__bell___healthy",
    "Potato___Early_blight",
    "Potato___Late_blight",
    "Potato___healthy",
    "Tomato_Bacterial_spot",
    "Tomato_Early_blight",
    "Tomato_Late_blight",
    "Tomato_Leaf_Mold",
    "Tomato_Septoria_leaf_spot",
    "Tomato_Spider_mites_Two_spotted_spider_mite",
    "Tomato__Target_Spot",
    "Tomato__Tomato_YellowLeaf__Curl_Virus",
    "Tomato__Tomato_mosaic_virus",
    "Tomato_healthy",
]


@dataclass
class InferenceOutput:
    class_name: str
    crop_name: str
    confidence: float
    model_loaded: bool
    demo_mode: bool


def crop_from_class(class_name: str) -> str:
    if class_name.startswith("Pepper"):
        return "Pepper"
    if class_name.startswith("Potato"):
        return "Potato"
    if class_name.startswith("Tomato"):
        return "Tomato"
    return "Unknown"


class CropDiseaseModel:
    """Wrapper around a trained MobileNetV2 .keras or .h5 file."""

    def __init__(self, model_path: Optional[str] = None) -> None:
        self.model_path = model_path or os.getenv("MODEL_PATH", "models/paiyir_mozhi_mobilenetv2.keras")
        self.model = None
        self.loaded = False
        self._load_model()

    def _load_model(self) -> None:
        if not os.path.exists(self.model_path):
            self.loaded = False
            return

        # Lazy import so the API can still start without TensorFlow installed locally
        import tensorflow as tf  # type: ignore

        self.model = tf.keras.models.load_model(self.model_path)
        self.loaded = True

    def preprocess(self, image_bytes: bytes) -> np.ndarray:
        """Resize to 224x224 RGB and apply standard MobileNetV2 normalization [-1, 1]."""
        with Image.open(io.BytesIO(image_bytes)) as img:
            rgb = img.convert("RGB").resize(IMAGE_SIZE, Image.Resampling.BILINEAR)
            arr = np.asarray(rgb, dtype=np.float32)
        # MobileNetV2 preprocess_input: scales [0, 255] -> [-1, 1]
        arr = (arr / 127.5) - 1.0
        return np.expand_dims(arr, axis=0)

    def predict(self, image_bytes: bytes) -> InferenceOutput:
        if not self.loaded or self.model is None:
            raise RuntimeError(
                f"Trained model file not found at '{self.model_path}'. "
                "Place your .keras or .h5 MobileNetV2 file at MODEL_PATH to enable live predictions."
            )

        batch = self.preprocess(image_bytes)
        probabilities = self.model.predict(batch, verbose=0)[0]
        top_index = int(np.argmax(probabilities))
        confidence = float(probabilities[top_index])

        if top_index < 0 or top_index >= len(MODEL_CLASS_NAMES):
            raise RuntimeError("Model output index does not match the 15-class mapping.")

        class_name = MODEL_CLASS_NAMES[top_index]
        return InferenceOutput(
            class_name=class_name,
            crop_name=crop_from_class(class_name),
            confidence=confidence,
            model_loaded=True,
            demo_mode=False,
        )
