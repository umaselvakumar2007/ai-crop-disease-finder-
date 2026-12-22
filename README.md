# பயிர் மொழி (Paiyir Mozhi)

> **பயிரின் மொழியை அறிந்து, விவசாயத்தை பாதுகாப்போம்.**  
> *Understand Your Crops. Protect Your Farming.*

Bilingual (Tamil + English) AI crop disease detection and preventive guidance application built for farmers covering **15 leaf classes** across **Pepper (2), Potato (3), and Tomato (10)**.

## Project Structure

- `src/` — React + Tailwind CSS frontend (Home, Scan/Camera, Result, 15-class Disease Guide, Verified Expert Assistance, Prediction History Dashboard)
- `server.ts` — Running full-stack Express API server serving `/api/health`, `/api/predict`, `/api/diseases`, `/api/experts`, and `/api/history` (connects to FastAPI MobileNetV2 when `FASTAPI_BACKEND_URL` is configured, or uses server-side Gemini Vision when `GEMINI_API_KEY` is configured)
- `backend/` — Modular Python **FastAPI** + **TensorFlow/Keras MobileNetV2** backend (`main.py`, `model_loader.py`, `requirements.txt`, `.env.example`)
- `supabase/schema.sql` — Complete PostgreSQL schema with Row Level Security (RLS) policies for `users`, `prediction_history`, `disease_information`, and `expert_information`

## Running Locally

### 1. Web App & Express API
```bash
npm install
npm run dev
```

### 2. Optional: Python FastAPI + TensorFlow/Keras MobileNetV2 Backend
Place your trained `.keras` or `.h5` file at `backend/models/paiyir_mozhi_mobilenetv2.keras` (or set `MODEL_PATH`), then run:
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```
Set `FASTAPI_BACKEND_URL=http://localhost:8000` in your root `.env` file to route `/api/predict` through your Keras model.

### 3. Optional: Supabase Setup
1. Create a Supabase project and execute `supabase/schema.sql` in the SQL Editor.
2. Set `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` in `.env` (and `backend/.env`).
