import 'package:flutter/material.dart';

/// Reusable contextual loading indicator with illustration + message.
///
/// Usage:
/// ```dart
/// AppLoadingView(type: 'class')
/// AppLoadingView(type: 'assignments', avatarRadius: 80)
/// ```
///
/// Supported types:
///   class, memo, assignments, activities, feed, marks
class AppLoadingView extends StatefulWidget {
  /// The screen context type — determines which image & message to show.
  final String type;

  /// Optional radius for the CircleAvatar (default: 80).
  final double avatarRadius;

  const AppLoadingView({
    super.key,
    required this.type,
    this.avatarRadius = 80,
  });

  @override
  State<AppLoadingView> createState() => _AppLoadingViewState();
}

class _AppLoadingViewState extends State<AppLoadingView>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;
  late final Animation<double> _fadeAnimation;

  // ── Asset mapping ──
  static const Map<String, String> _imageMap = {
    'class': 'assets/images/class_loading.png',
    'memo': 'assets/images/memo_loading.png',
    'assignments': 'assets/images/assignments_loading.png',
    'activities': 'assets/images/activities_loading.png',
    'feed': 'assets/images/feed_loading.png',
    'marks': 'assets/images/marks_loading.png',
  };

  // ── Message mapping ──
  static const Map<String, String> _messageMap = {
    'class': 'Bringing today\'s class to you…',
    'memo': 'Fetching important updates…',
    'assignments': 'Getting your assignments ready…',
    'activities': 'Loading today\'s activities…',
    'feed': 'Bringing you the latest updates…',
    'marks': 'Preparing your results…',
  };

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 400),
    );

    _fadeAnimation = Tween<double>(begin: 0.35, end: 1.0).animate(
      CurvedAnimation(parent: _controller, curve: Curves.easeInOut),
    );

    // Start looping: fade in → fade out → repeat
    _controller.repeat(reverse: true);
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final type = widget.type.toLowerCase();
    final imagePath = _imageMap[type] ?? _imageMap['feed']!;
    final message = _messageMap[type] ?? 'Loading…';
    final radius = widget.avatarRadius;

    return Center(
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 32),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            // ── Animated illustration inside CircleAvatar ──
            FadeTransition(
              opacity: _fadeAnimation,
              child: CircleAvatar(
                radius: radius,
                backgroundColor: Colors.grey.shade100,
                child: Padding(
                  padding: const EdgeInsets.all(14),
                  child: ClipOval(
                    child: Image.asset(
                      imagePath,
                      width: radius * 1.5,
                      height: radius * 1.5,
                      fit: BoxFit.contain,
                      // Graceful fallback if image fails to load
                      errorBuilder: (context, error, stackTrace) => Icon(
                        Icons.hourglass_empty_rounded,
                        size: radius * 0.8,
                        color: Colors.grey.shade400,
                      ),
                    ),
                  ),
                ),
              ),
            ),

            const SizedBox(height: 20),

            // ── Loading message ──
            FadeTransition(
              opacity: _fadeAnimation,
              child: Text(
                message,
                textAlign: TextAlign.center,
                style: TextStyle(
                  fontSize: 15,
                  fontWeight: FontWeight.w500,
                  color: Colors.grey[600],
                  letterSpacing: 0.2,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
