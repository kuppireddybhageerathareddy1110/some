def precision_at_k(recommended, relevant):
    if not recommended:
        return 0.0
    return len(set(recommended) & set(relevant)) / len(recommended)

def recall_at_k(recommended, relevant):
    if not relevant:
        return 0.0
    return len(set(recommended) & set(relevant)) / len(relevant)
