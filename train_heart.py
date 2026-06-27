from heart_predictor.modeling import train_and_save


def main() -> None:
    artifacts = train_and_save()
    print(artifacts.metrics.to_string(index=False))
    print()
    print(f"Best model: {artifacts.bundle['model_name']}")
    print(f"Saved bundle: models/heart_model_bundle.pkl")


if __name__ == "__main__":
    main()
