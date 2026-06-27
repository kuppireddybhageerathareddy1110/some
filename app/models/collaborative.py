import pandas as pd
from sklearn.metrics.pairwise import cosine_similarity

class CollaborativeRecommender:
    def __init__(self, interactions: pd.DataFrame):
        self.user_item = interactions.pivot_table(
            index="user_id",
            columns="item_id",
            values="rating"
        ).fillna(0)

        self.similarity = cosine_similarity(self.user_item)

    def recommend(self, user_id: int, top_k: int):
        if user_id not in self.user_item.index:
            return []

        user_idx = list(self.user_item.index).index(user_id)
        similarity_scores = self.similarity[user_idx]

        weighted_scores = similarity_scores @ self.user_item.values
        recommendations = pd.Series(
            weighted_scores,
            index=self.user_item.columns
        ).sort_values(ascending=False)

        return recommendations.head(top_k).index.tolist()
