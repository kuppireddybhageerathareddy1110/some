from app.utils.data_loader import load_interactions, load_items
from app.models.collaborative import CollaborativeRecommender
from app.models.content_based import ContentBasedRecommender
from app.models.hybrid import HybridRecommender
from app.config import TOP_K

interactions = load_interactions()
items = load_items()

collaborative = CollaborativeRecommender(interactions)
content = ContentBasedRecommender(items)
hybrid = HybridRecommender(collaborative, content)

def get_recommendations(user_id: int):
    return hybrid.recommend(user_id, TOP_K)
