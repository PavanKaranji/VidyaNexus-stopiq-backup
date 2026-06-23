import 'package:flutter/material.dart';

import '../core/theme/saas_tokens.dart';

class WorkspaceSection extends StatelessWidget {
  const WorkspaceSection({
    super.key,
    required this.title,
    this.subtitle,
    this.action,
  });

  final String title;
  final String? subtitle;
  final Widget? action;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Row(
      crossAxisAlignment: CrossAxisAlignment.end,
      children: [
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                title,
                style: theme.textTheme.titleLarge?.copyWith(
                  fontWeight: FontWeight.w700,
                ),
              ),
              if (subtitle != null) ...[
                const SizedBox(height: 4),
                Text(
                  subtitle!,
                  style: theme.textTheme.bodyMedium?.copyWith(
                    color: SaaSColors.textMuted,
                  ),
                ),
              ],
            ],
          ),
        ),
        if (action != null) action!,
      ],
    );
  }
}

class WorkspaceEmptyCard extends StatelessWidget {
  const WorkspaceEmptyCard({
    super.key,
    required this.title,
    required this.message,
    this.icon = Icons.inbox_outlined,
  });

  final String title;
  final String message;
  final IconData icon;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            Icon(icon, size: 32, color: SaaSColors.primary),
            const SizedBox(height: 12),
            Text(
              title,
              textAlign: TextAlign.center,
              style: theme.textTheme.titleMedium?.copyWith(
                fontWeight: FontWeight.w700,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              message,
              textAlign: TextAlign.center,
              style: theme.textTheme.bodyMedium?.copyWith(
                color: SaaSColors.textMuted,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class WorkspaceShimmer extends StatefulWidget {
  const WorkspaceShimmer({
    super.key,
    this.cardHeights = const [118, 118, 96, 96, 96],
    this.showHeader = true,
    this.scrollable = true,
  });

  final List<double> cardHeights;
  final bool showHeader;
  final bool scrollable;

  @override
  State<WorkspaceShimmer> createState() => _WorkspaceShimmerState();
}

class _WorkspaceShimmerState extends State<WorkspaceShimmer>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;
  late final Animation<double> _pulse;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 850),
    )..repeat(reverse: true);
    _pulse = Tween<double>(
      begin: 0.45,
      end: 0.95,
    ).animate(CurvedAnimation(parent: _controller, curve: Curves.easeInOut));
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _pulse,
      builder: (context, _) {
        final children = [
          if (widget.showHeader) ...[
            _bar(widthFactor: 0.62, height: 24),
            const SizedBox(height: 12),
            _bar(widthFactor: 0.90, height: 16),
            const SizedBox(height: 8),
            _bar(widthFactor: 0.76, height: 16),
            const SizedBox(height: 24),
          ],
          Row(
            children: [
              Expanded(child: _card(height: widget.cardHeights.first)),
              const SizedBox(width: 12),
              Expanded(
                child: _card(
                  height:
                      widget.cardHeights.length > 1
                          ? widget.cardHeights[1]
                          : widget.cardHeights.first,
                ),
              ),
            ],
          ),
          const SizedBox(height: 24),
          _bar(widthFactor: 0.52, height: 22),
          const SizedBox(height: 12),
          ...widget.cardHeights
              .skip(2)
              .map(
                (height) => Padding(
                  padding: const EdgeInsets.only(bottom: 12),
                  child: _card(height: height),
                ),
              ),
        ];

        if (!widget.scrollable) {
          return Padding(
            padding: const EdgeInsets.all(16),
            child: Column(children: children),
          );
        }

        return ListView(
          physics: const AlwaysScrollableScrollPhysics(),
          padding: const EdgeInsets.all(16),
          children: children,
        );
      },
    );
  }

  Widget _bar({required double widthFactor, required double height}) {
    return FractionallySizedBox(
      alignment: Alignment.centerLeft,
      widthFactor: widthFactor,
      child: _box(height: height),
    );
  }

  Widget _card({required double height}) {
    return _box(height: height, radius: 20);
  }

  Widget _box({required double height, double radius = 12}) {
    return Opacity(
      opacity: _pulse.value,
      child: Container(
        height: height,
        decoration: BoxDecoration(
          color: const Color(0xFFE5E7EB),
          borderRadius: BorderRadius.circular(radius),
        ),
      ),
    );
  }
}

class MetricCard extends StatelessWidget {
  const MetricCard({
    super.key,
    required this.label,
    required this.value,
    required this.icon,
    required this.color,
  });

  final String label;
  final String value;
  final IconData icon;
  final Color color;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisSize: MainAxisSize.min,
          children: [
            CircleAvatar(
              radius: 18,
              backgroundColor: color.withValues(alpha: 0.12),
              foregroundColor: color,
              child: Icon(icon, size: 20),
            ),
            const SizedBox(height: 18),
            Text(
              value,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: Theme.of(context).textTheme.titleLarge?.copyWith(
                fontWeight: FontWeight.w800,
                color: color,
              ),
            ),
            const SizedBox(height: 2),
            Text(
              label,
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
              style: Theme.of(
                context,
              ).textTheme.bodyMedium?.copyWith(color: SaaSColors.textMuted),
            ),
          ],
        ),
      ),
    );
  }
}

class StatusPill extends StatelessWidget {
  const StatusPill({super.key, required this.label, required this.color});

  final String label;
  final Color color;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
      decoration: BoxDecoration(
        color: color.withValues(alpha: 0.12),
        borderRadius: BorderRadius.circular(999),
      ),
      child: Text(
        label,
        style: TextStyle(
          color: color,
          fontWeight: FontWeight.w700,
          fontSize: SaaSTypography.caption,
        ),
      ),
    );
  }
}
