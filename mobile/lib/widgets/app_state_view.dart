import 'package:flutter/material.dart';

enum ViewState { loading, empty, error, success }

class AppStateView extends StatefulWidget {
  final String type;
  final ViewState state;
  final double? radius;

  const AppStateView({
    super.key,
    required this.type,
    required this.state,
    this.radius,
  });

  @override
  State<AppStateView> createState() => _AppStateViewState();
}

class _AppStateViewState extends State<AppStateView>
    with SingleTickerProviderStateMixin {
  AnimationController? _controller;
  Animation<double>? _fadeAnimation;

  // ── Asset mapping ──
  static const Map<String, String> _imageMap = {
    'class': 'assets/images/class_loading.png',
    'class window': 'assets/images/class_loading.png',
    'memo': 'assets/images/memo_loading.png',
    'assignments': 'assets/images/material.png',
    'materials': 'assets/images/material.png',
    'activities': 'assets/images/activities_loading.png',
    'activity': 'assets/images/activities_loading.png',
    'feed': 'assets/images/feed_loading.png',
    'school_feed': 'assets/images/feed_loading.png',
    'marks': 'assets/images/marks_loading.png',
  };

  // ── Message mapping ──
  String _getMessage() {
    final t = widget.type.toLowerCase();
    switch (widget.state) {
      case ViewState.loading:
        if (t == 'class window') return 'Bringing today\'s class to you…';
        if (t == 'memo') return 'Fetching important updates…';
        if (t == 'assignments') return 'Getting your assignments ready…';
        if (t == 'activities') return 'Loading today\'s activities…';
        if (t == 'feed') return 'Bringing you the latest updates…';
        if (t == 'marks') return 'Preparing your results…';
        return 'Loading…';
      case ViewState.empty:
        if (t == 'class window' || t == 'class') return 'No updates for today\'s class yet.';
        if (t == 'memo') return 'No memos to show right now.';
        if (t == 'assignments' || t == 'materials') return 'No study materials available yet.';
        if (t == 'activities' || t == 'activity') return 'No activities recorded yet.';
        if (t == 'feed' || t == 'school_feed') return 'No updates available right now.';
        if (t == 'marks') return 'Marks will appear here soon.';
        return 'No data found';
      case ViewState.error:
        if (t == 'class window') return 'Failed to load class data';
        if (t == 'memo') return 'Unable to fetch updates';
        if (t == 'assignments') return 'Couldn\'t load assignments';
        if (t == 'activities') return 'Something went wrong while loading activities';
        if (t == 'feed') return 'Failed to load feed';
        if (t == 'marks') return 'Error loading marks data';
        return 'An error occurred';
      case ViewState.success:
        return 'Success';
    }
  }

  Color _getBackgroundColor() {
    switch (widget.state) {
      case ViewState.loading:
        return const Color(0xFFEEF2FF); // light indigo
      case ViewState.empty:
        return const Color(0xFFF3F4F6); // light grey
      case ViewState.error:
        return const Color(0xFFFEE2E2); // light red
      case ViewState.success:
        return const Color(0xFFDCFCE7); // light green
    }
  }

  @override
  void initState() {
    super.initState();
    _setupAnimation();
  }

  @override
  void didUpdateWidget(AppStateView oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.state != widget.state) {
      _setupAnimation();
    }
  }

  void _setupAnimation() {
    if (widget.state == ViewState.loading) {
      _controller ??= AnimationController(
        vsync: this,
        duration: const Duration(milliseconds: 400),
      );
      _fadeAnimation ??= Tween<double>(begin: 0.35, end: 1.0).animate(
        CurvedAnimation(parent: _controller!, curve: Curves.easeInOut),
      );
      _controller!.repeat(reverse: true);
    } else {
      if (_controller != null) {
        _controller!.stop();
      }
    }
  }

  @override
  void dispose() {
    _controller?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final type = widget.type.toLowerCase();
    final imagePath = _imageMap[type] ?? _imageMap['feed']!;
    final message = _getMessage();
    
    // Responsive radius (fallback to 80 if not provided)
    final screenWidth = MediaQuery.of(context).size.width;
    final defaultRadius = screenWidth > 600 ? 90.0 : 70.0;
    final radius = widget.radius ?? defaultRadius;

    final bgColor = _getBackgroundColor();

    Widget avatarWidget = CircleAvatar(
      radius: radius,
      backgroundColor: bgColor,
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: ClipOval(
          child: Image.asset(
            imagePath,
            width: radius * 1.5,
            height: radius * 1.5,
            fit: BoxFit.contain,
            errorBuilder: (context, error, stackTrace) => Icon(
              Icons.hourglass_empty_rounded,
              size: radius * 0.8,
              color: const Color(0xFF9CA3AF),
            ),
          ),
        ),
      ),
    );

    // Apply animation only in loading state
    if (widget.state == ViewState.loading && _fadeAnimation != null) {
      avatarWidget = FadeTransition(
        opacity: _fadeAnimation!,
        child: avatarWidget,
      );
    }

    Widget textWidget = Text(
      message,
      textAlign: TextAlign.center,
      maxLines: 2,
      style: const TextStyle(
        fontSize: 15,
        color: Color(0xFF6B7280),
        fontWeight: FontWeight.w500,
      ),
    );

    // Optional slight fade-in for text when state changes
    textWidget = AnimatedSwitcher(
      duration: const Duration(milliseconds: 300),
      child: KeyedSubtree(
        key: ValueKey('${widget.type}_${widget.state}'),
        child: textWidget,
      ),
    );

    return Center(
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          mainAxisAlignment: MainAxisAlignment.center,
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            avatarWidget,
            const SizedBox(height: 18),
            textWidget,
            if (widget.state == ViewState.error) ...[
              const SizedBox(height: 8),
              const Text(
                'Please try again',
                style: TextStyle(
                  fontSize: 13,
                  color: Color(0xFF9CA3AF),
                ),
              ),
            ]
          ],
        ),
      ),
    );
  }
}
