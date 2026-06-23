import 'package:flutter/material.dart';

import 'responsive_ui.dart';
import 'timetable_model.dart';

class PeriodCardWidget extends StatelessWidget {
  const PeriodCardWidget({
    super.key,
    required this.period,
    required this.status,
    required this.index,
  });

  final TimetablePeriod period;
  final TimetablePeriodStatus status;
  final int index;

  @override
  Widget build(BuildContext context) {
    final accent = _subjectColor(period.subject);
    final isLive = status == TimetablePeriodStatus.live && !period.isBreak;
    final isCompleted = status == TimetablePeriodStatus.completed;
    final effectiveAccent =
        period.isBreak
            ? const Color(0xFF64748B)
            : period.isUnassigned
            ? const Color(0xFF94A3B8)
            : accent;
    final background =
        period.isBreak
            ? const Color(0xFFEFF6FF)
            : effectiveAccent.withValues(alpha: isLive ? 0.16 : 0.10);

    return TweenAnimationBuilder<double>(
      tween: Tween(begin: 0, end: 1),
      duration: Duration(milliseconds: 220 + (index * 28).clamp(0, 180)),
      curve: Curves.easeOutCubic,
      builder: (context, value, child) {
        return Opacity(
          opacity: value,
          child: Transform.translate(
            offset: Offset(0, 12 * (1 - value)),
            child: child,
          ),
        );
      },
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 260),
        curve: Curves.easeOutCubic,
        margin: const EdgeInsets.only(bottom: 14),
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: background,
          borderRadius: BorderRadius.circular(
            ResponsiveTimetable.cardRadius(context),
          ),
          border: Border.all(
            color: effectiveAccent.withValues(alpha: isLive ? 0.50 : 0.22),
          ),
          boxShadow: [
            BoxShadow(
              color: effectiveAccent.withValues(alpha: isLive ? 0.18 : 0.08),
              blurRadius: isLive ? 22 : 14,
              offset: const Offset(0, 8),
            ),
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _PeriodMarker(
                  label: period.isBreak ? 'B' : '${period.periodNumber}',
                  color: effectiveAccent,
                  isLive: isLive,
                  isCompleted: isCompleted,
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Wrap(
                        spacing: 8,
                        runSpacing: 8,
                        crossAxisAlignment: WrapCrossAlignment.center,
                        children: [
                          _InfoPill(
                            icon: Icons.schedule_rounded,
                            label: period.timeRange,
                            color: effectiveAccent,
                          ),
                          _StatusChip(status: status, color: effectiveAccent),
                          if (isLive)
                            _InfoPill(
                              icon: Icons.bolt_rounded,
                              label: 'Live now',
                              color: const Color(0xFFDC2626),
                            ),
                        ],
                      ),
                      const SizedBox(height: 10),
                      Hero(
                        tag: period.heroTag,
                        child: Material(
                          type: MaterialType.transparency,
                          child: Text(
                            period.subject,
                            maxLines: 2,
                            overflow: TextOverflow.ellipsis,
                            style: TextStyle(
                              color: const Color(0xFF111827),
                              fontSize: ResponsiveTimetable.subjectSize(
                                context,
                              ),
                              fontWeight: FontWeight.w900,
                              height: 1.05,
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
            const SizedBox(height: 14),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                _DetailPill(
                  icon: Icons.person_rounded,
                  label: period.teacherName,
                ),
                _DetailPill(
                  icon: Icons.meeting_room_rounded,
                  label: period.roomInfo ?? period.classInfo,
                ),
              ],
            ),
            if ((period.note ?? '').trim().isNotEmpty) ...[
              const SizedBox(height: 12),
              Text(
                period.note!.trim(),
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(
                  color: Color(0xFF475569),
                  fontSize: 13,
                  height: 1.35,
                  fontWeight: FontWeight.w600,
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }

  Color _subjectColor(String subject) {
    final palette = <Color>[
      const Color(0xFF2563EB),
      const Color(0xFF7C3AED),
      const Color(0xFF059669),
      const Color(0xFFDC2626),
      const Color(0xFFD97706),
      const Color(0xFF0891B2),
      const Color(0xFFDB2777),
      const Color(0xFF4F46E5),
    ];
    var hash = 0;
    for (final unit in subject.trim().toLowerCase().codeUnits) {
      hash = (hash * 31 + unit) & 0x7fffffff;
    }
    return palette[hash % palette.length];
  }
}

class _PeriodMarker extends StatelessWidget {
  const _PeriodMarker({
    required this.label,
    required this.color,
    required this.isLive,
    required this.isCompleted,
  });

  final String label;
  final Color color;
  final bool isLive;
  final bool isCompleted;

  @override
  Widget build(BuildContext context) {
    return AnimatedContainer(
      duration: const Duration(milliseconds: 260),
      width: 42,
      height: 42,
      decoration: BoxDecoration(
        color: isLive ? color : Colors.white.withValues(alpha: 0.86),
        shape: BoxShape.circle,
        border: Border.all(color: color.withValues(alpha: 0.55), width: 2),
      ),
      child: Center(
        child:
            isCompleted
                ? Icon(Icons.check_rounded, color: color, size: 22)
                : Text(
                  label,
                  style: TextStyle(
                    color: isLive ? Colors.white : color,
                    fontWeight: FontWeight.w900,
                  ),
                ),
      ),
    );
  }
}

class _StatusChip extends StatelessWidget {
  const _StatusChip({required this.status, required this.color});

  final TimetablePeriodStatus status;
  final Color color;

  @override
  Widget build(BuildContext context) {
    final label = switch (status) {
      TimetablePeriodStatus.live => 'Live',
      TimetablePeriodStatus.upcoming => 'Upcoming',
      TimetablePeriodStatus.completed => 'Completed',
    };
    final chipColor =
        status == TimetablePeriodStatus.completed
            ? const Color(0xFF64748B)
            : status == TimetablePeriodStatus.live
            ? const Color(0xFFDC2626)
            : color;
    return _InfoPill(
      icon:
          status == TimetablePeriodStatus.live
              ? Icons.play_arrow_rounded
              : Icons.flag_rounded,
      label: label,
      color: chipColor,
    );
  }
}

class _InfoPill extends StatelessWidget {
  const _InfoPill({
    required this.icon,
    required this.label,
    required this.color,
  });

  final IconData icon;
  final String label;
  final Color color;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 6),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.78),
        borderRadius: BorderRadius.circular(999),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 14, color: color),
          const SizedBox(width: 4),
          Flexible(
            child: Text(
              label,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                color: color,
                fontSize: 12,
                fontWeight: FontWeight.w800,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _DetailPill extends StatelessWidget {
  const _DetailPill({required this.icon, required this.label});

  final IconData icon;
  final String label;

  @override
  Widget build(BuildContext context) {
    return ConstrainedBox(
      constraints: BoxConstraints(
        maxWidth: MediaQuery.sizeOf(context).width - 64,
      ),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
        decoration: BoxDecoration(
          color: Colors.white.withValues(alpha: 0.70),
          borderRadius: BorderRadius.circular(14),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(icon, size: 16, color: const Color(0xFF64748B)),
            const SizedBox(width: 6),
            Flexible(
              child: Text(
                label,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(
                  color: Color(0xFF334155),
                  fontWeight: FontWeight.w700,
                  fontSize: 13,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
