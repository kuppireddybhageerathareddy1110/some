from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.schemas.request import RecommendationRequest
from app.services.recommender import get_recommendations

app = FastAPI(title="Enterprise Recommendation Engine")

# ✅ CORS CONFIGURATION (PRODUCTION-READY)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",   # React (Vite)
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/recommend")
def recommend(request: RecommendationRequest):
    recommendations = get_recommendations(request.user_id)
    return {
        "user_id": request.user_id,
        "recommended_items": recommendations
    }
