import numpy as np
from sklearn.metrics import mean_squared_error, r2_score

TARGETS = ["Dry_Green", "Dry_Dead", "Dry_Clover", "GDM", "Dry_Total"]

def regression_metrics(y_true, y_pred):
    metrics = {}
    for i, name in enumerate(TARGETS):
        mse = mean_squared_error(y_true[:, i], y_pred[:, i])
        rmse = np.sqrt(mse)
        r2 = r2_score(y_true[:, i], y_pred[:, i])
        metrics[name] = {"RMSE": rmse, "R2": r2}
    return metrics
