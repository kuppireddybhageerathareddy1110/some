# Packages

## flutter-app\pubspec.yaml

``text
name: cardioai_flutter
description: Flutter client for the CardioAI hybrid heart disease predictor.
publish_to: "none"
version: 1.0.0+1

environment:
  sdk: ">=3.3.0 <4.0.0"

dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.8
  http: ^1.2.1

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^4.0.0

flutter:
  uses-material-design: true
``

## react-app\package.json

### dependencies
- react: ^18.2.0
- react-dom: ^18.2.0

### devDependencies
- @vitejs/plugin-react: ^4.2.1
- vite: ^5.1.4

## requirements.txt

``text
fastapi
uvicorn
numpy
pandas
matplotlib
shap
lime
scikit-learn
xgboost
tensorflow
joblib
pydantic
``

