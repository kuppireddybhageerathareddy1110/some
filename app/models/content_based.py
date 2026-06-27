from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

class ContentBasedRecommender:
    def __init__(self, items_df):
        self.items = items_df
        self.vectorizer = TfidfVectorizer(stop_words="english")

        self.tfidf_matrix = self.vectorizer.fit_transform(
            items_df["description"]
        )

        self.similarity = cosine_similarity(self.tfidf_matrix)

    def recommend(self, item_id: int, top_k: int):
        if item_id not in self.items["item_id"].values:
            return []

        idx = self.items.index[self.items["item_id"] == item_id][0]
        scores = list(enumerate(self.similarity[idx]))

        scores = sorted(scores, key=lambda x: x[1], reverse=True)[1:top_k+1]

        return self.items.iloc[[i[0] for i in scores]]["item_id"].tolist()
