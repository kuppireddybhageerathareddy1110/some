# Tomato Flutter App

This Flutter app is a native mobile shell for the Next.js customer app in `../frontend`.

## First-time setup

Install Flutter, then generate the platform folders from this directory:

```bash
flutter create .
flutter pub get
```

Keep the existing `lib/main.dart` when Flutter asks about overwriting files.

## Run locally

Start the Next.js app:

```bash
cd ../frontend
npm run dev
```

Run Flutter against the Android emulator default host:

```bash
flutter run --dart-define=APP_URL=http://10.0.2.2:3000
```

For a physical phone, use your computer LAN address instead:

```bash
flutter run --dart-define=APP_URL=http://192.168.1.10:3000
```

For production, pass the deployed HTTPS domain:

```bash
flutter build apk --release --dart-define=APP_URL=https://your-next-domain.com
```

## Android cleartext local testing

Local `http://` URLs need Android cleartext traffic enabled. After `flutter create .`, add this to `android/app/src/main/AndroidManifest.xml` inside the `<application>` tag for local development:

```xml
android:usesCleartextTraffic="true"
```

Use HTTPS in production.
