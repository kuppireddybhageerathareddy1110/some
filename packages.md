# Packages

## admin\package.json

### dependencies
- axios: ^1.7.7
- react: ^18.3.1
- react-dom: ^18.3.1
- react-router-dom: ^6.26.2
- react-toastify: ^10.0.5

### devDependencies
- @eslint/js: ^9.9.0
- @types/react: ^18.3.3
- @types/react-dom: ^18.3.0
- @vitejs/plugin-react: ^4.3.1
- eslint: ^9.9.0
- eslint-plugin-react: ^7.35.0
- eslint-plugin-react-hooks: ^5.1.0-rc.0
- eslint-plugin-react-refresh: ^0.4.9
- globals: ^15.9.0
- vite: ^5.4.1

## backend\package.json

### dependencies
- bcrypt: ^5.1.1
- body-parser: ^1.20.3
- cors: ^2.8.5
- dotenv: ^16.4.5
- express: ^4.21.0
- jsonwebtoken: ^9.0.2
- mongoose: ^8.6.3
- multer: ^1.4.5-lts.1
- nodemon: ^3.1.7
- stripe: ^16.12.0
- validator: ^13.12.0

## flutter_app\pubspec.yaml

``text
name: tomato_food_delivery
description: Flutter mobile shell for the Tomato Next.js food delivery app.
publish_to: "none"
version: 1.0.0+1

environment:
  sdk: ">=3.4.0 <4.0.0"

dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.8
  webview_flutter: ^4.10.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^5.0.0

flutter:
  uses-material-design: true
``

## frontend\package.json

### dependencies
- next: 16.2.9
- react: 19.2.4
- react-dom: 19.2.4

### devDependencies
- @tailwindcss/postcss: ^4
- eslint: ^9
- eslint-config-next: 16.2.9
- tailwindcss: ^4

