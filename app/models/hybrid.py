class HybridRecommender:
    def __init__(self, collaborative, content):
        self.collaborative = collaborative
        self.content = content

    def recommend(self, user_id: int, top_k: int):
        collab_items = self.collaborative.recommend(user_id, top_k)
        scores = {}

        for item in collab_items:
            scores[item] = scores.get(item, 0) + 0.6

            related_items = self.content.recommend(item, 3)
            for rel in related_items:
                scores[rel] = scores.get(rel, 0) + 0.4

        return sorted(scores, key=scores.get, reverse=True)[:top_k]
