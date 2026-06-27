import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';

const String appUrl = String.fromEnvironment(
  'APP_URL',
  defaultValue: 'http://10.0.2.2:3000',
);

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const TomatoApp());
}

class TomatoApp extends StatelessWidget {
  const TomatoApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Tomato',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFFEF4F32),
          brightness: Brightness.light,
        ),
        useMaterial3: true,
      ),
      home: const TomatoWebShell(),
    );
  }
}

class TomatoWebShell extends StatefulWidget {
  const TomatoWebShell({super.key});

  @override
  State<TomatoWebShell> createState() => _TomatoWebShellState();
}

class _TomatoWebShellState extends State<TomatoWebShell> {
  late final WebViewController _controller;
  int _progress = 0;
  bool _hasError = false;

  @override
  void initState() {
    super.initState();
    _controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setBackgroundColor(const Color(0xFFFFFAF4))
      ..setNavigationDelegate(
        NavigationDelegate(
          onProgress: (progress) => setState(() => _progress = progress),
          onPageStarted: (_) => setState(() => _hasError = false),
          onWebResourceError: (_) => setState(() => _hasError = true),
        ),
      )
      ..loadRequest(Uri.parse(appUrl));
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFFFFAF4),
      body: SafeArea(
        child: Stack(
          children: [
            if (_hasError)
              _OfflineState(onRetry: () => _controller.loadRequest(Uri.parse(appUrl)))
            else
              WebViewWidget(controller: _controller),
            if (_progress < 100)
              LinearProgressIndicator(
                value: _progress / 100,
                minHeight: 3,
                color: const Color(0xFFEF4F32),
                backgroundColor: const Color(0xFFFFE2D7),
              ),
          ],
        ),
      ),
    );
  }
}

class _OfflineState extends StatelessWidget {
  const _OfflineState({required this.onRetry});

  final VoidCallback onRetry;

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(28),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Container(
              width: 72,
              height: 72,
              decoration: BoxDecoration(
                color: const Color(0xFFFFE2D7),
                borderRadius: BorderRadius.circular(24),
              ),
              child: const Icon(
                Icons.restaurant_menu,
                color: Color(0xFFEF4F32),
                size: 34,
              ),
            ),
            const SizedBox(height: 22),
            const Text(
              'Tomato is offline',
              textAlign: TextAlign.center,
              style: TextStyle(fontSize: 24, fontWeight: FontWeight.w800),
            ),
            const SizedBox(height: 10),
            const Text(
              'Start the Next.js app or pass your deployed domain with --dart-define=APP_URL=...',
              textAlign: TextAlign.center,
              style: TextStyle(color: Color(0xFF776D65), height: 1.4),
            ),
            const SizedBox(height: 22),
            FilledButton.icon(
              onPressed: onRetry,
              icon: const Icon(Icons.refresh),
              label: const Text('Retry'),
            ),
          ],
        ),
      ),
    );
  }
}
