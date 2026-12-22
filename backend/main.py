"""FastAPI backend for பயிர் மொழி (Paiyir Mozhi).

Endpoints:
  GET  /health
  POST /predict
  GET  /diseases
  GET  /experts
  GET  /history
"""

from __future__ import annotations

import os
from datetime import datetime, timezone
from typing import Any, Dict, List, Optional

from fastapi import Depends, FastAPI, File, Header, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import io

from model_loader import CropDiseaseModel, MODEL_CLASS_NAMES

MAX_FILE_BYTES = 5 * 1024 * 1024
ALLOWED_CONTENT_TYPES = {"image/jpeg", "image/jpg", "image/png"}
CONFIDENCE_THRESHOLD = float(os.getenv("CONFIDENCE_THRESHOLD", "0.55"))

app = FastAPI(
    title="Paiyir Mozhi API",
    description="AI-powered crop disease detection API for Pepper, Potato, and Tomato leaves.",
    version="1.0.0",
)

allowed_origins = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Authorization", "Content-Type"],
)

model_service = CropDiseaseModel()


def get_supabase_client():
    url = os.getenv("SUPABASE_URL", "").strip()
    key = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "").strip()
    if not url or not key:
        return None
    from supabase import create_client  # type: ignore

    return create_client(url, key)


def validate_image_upload(file: UploadFile, content: bytes) -> None:
    if file.content_type not in ALLOWED_CONTENT_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Unsupported file type. Upload a JPG, JPEG, or PNG image.",
        )
    if len(content) == 0 or len(content) > MAX_FILE_BYTES:
        raise HTTPException(
            status_code=400,
            detail="Image must be non-empty and under 5 MB.",
        )
    try:
        with Image.open(io.BytesIO(content)) as img:
            img.verify()
    except Exception as exc:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is not a valid image.",
        ) from exc


@app.get("/health")
def health() -> Dict[str, Any]:
    return {
        "status": "ok",
        "model_loaded": model_service.loaded,
        "model_path": model_service.model_path,
        "classes_count": len(MODEL_CLASS_NAMES),
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }


@app.post("/predict")
async def predict(file: UploadFile = File(...)) -> Dict[str, Any]:
    content = await file.read()
    validate_image_upload(file, content)

    if not model_service.loaded:
        raise HTTPException(
            status_code=503,
            detail=(
                "Trained Keras MobileNetV2 model is not connected yet. "
                "Set MODEL_PATH to a valid .keras or .h5 file and restart the API."
            ),
        )

    output = model_service.predict(content)
    uncertain = output.confidence < CONFIDENCE_THRESHOLD

    return {
        "class_name": "UNKNOWN" if uncertain else output.class_name,
        "crop_name": None if uncertain else output.crop_name,
        "confidence": round(output.confidence, 4),
        "status": "uncertain" if uncertain else ("healthy" if "healthy" in output.class_name else "disease"),
        "demo_mode": output.demo_mode,
        "preliminary_notice": (
            "AI predictions are preliminary guidance only and not a confirmed agricultural diagnosis."
        ),
    }


@app.get("/diseases")
def list_diseases() -> Dict[str, Any]:
    sb = get_supabase_client()
    if sb:
        res = sb.table("disease_information").select("*").order("class_id").execute()
        return {"source": "supabase", "items": res.data or []}
    return {"source": "classes", "classes": MODEL_CLASS_NAMES}


@app.get("/experts")
def list_experts(region: Optional[str] = None) -> Dict[str, Any]:
    sb = get_supabase_client()
    if sb:
        query = sb.table("expert_information").select("*").eq("is_verified", True)
        res = query.execute()
        rows = res.data or []
        if region:
            rows = [r for r in rows if region in (r.get("regions") or []) or "All India" in (r.get("regions") or [])]
        return {"source": "supabase", "items": rows}
    return {
        "source": "public_official",
        "items": [
            {
                "name": "Kisan Call Centre",
                "organization": "Ministry of Agriculture & Farmers Welfare, Govt. of India",
                "phone": "1800-180-1551",
                "regions": ["All India", "Tamil Nadu"],
                "languages": "Tamil, English & Regional Languages",
            }
        ],
    }


def require_user_id(authorization: Optional[str] = Header(default=None)) -> str:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing Bearer authentication token.")
    token = authorization.split(" ", 1)[1].strip()
    sb = get_supabase_client()
    if not sb:
        raise HTTPException(status_code=503, detail="Supabase is not configured.")
    user_res = sb.auth.get_user(token)
    if not user_res or not user_res.user:
        raise HTTPException(status_code=401, detail="Invalid or expired token.")
    return user_res.user.id


@app.get("/history")
def get_history(user_id: str = Depends(require_user_id)) -> Dict[str, List[Dict[str, Any]]]:
    sb = get_supabase_client()
    if not sb:
        return {"items": []}
    res = (
        sb.table("prediction_history")
        .select("*")
        .eq("user_id", user_id)
        .order("created_at", desc=True)
        .limit(50)
        .execute()
    )
    return {"items": res.data or []}
