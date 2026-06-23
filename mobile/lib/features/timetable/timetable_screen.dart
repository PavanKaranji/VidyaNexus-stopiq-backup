import 'package:flutter/material.dart';

import '../../widgets/mobile_workspace_widgets.dart';
import 'current_period_service.dart';
import 'day_selector_widget.dart';
import 'period_card_widget.dart';
import 'responsive_ui.dart';
import 'timetable_model.dart';

class TimetableScreen extends StatefulWidget {
  const TimetableScreen({
    super.key,
    required this.model,
    required this.onRefresh,
    this.isLoading = false,
    this.errorMessage,
  });

  final TimetableModel model;
  final Future<void> Function() onRefresh;
  final bool isLoading;
  final String? errorMessage;

  @override
  State<TimetableScreen> createState() => _TimetableScreenState();
}

class _TimetableScreenState extends State<TimetableScreen> {
  late final CurrentPeriodService _periodService;
  late final PageController _pageController;
  late int _selectedDay;

  @override
  void initState() {
    super.initState();
    _periodService = CurrentPeriodService()..addListener(_handleMinuteTick);
    _selectedDay = _initialDay;
    _pageController = PageController(initialPage: _dayIndex(_selectedDay));
  }

  @override
  void didUpdateWidget(covariant TimetableScreen oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (!widget.model.days.any((day) => day.dayOfWeek == _selectedDay)) {
      _selectedDay = _initialDay;
      _pageController.jumpToPage(_dayIndex(_selectedDay));
    }
  }

  @override
  void dispose() {
    _periodService.removeListener(_handleMinuteTick);
    _periodService.dispose();
    _pageController.dispose();
    super.dispose();
  }

  int get _initialDay {
    final today = DateTime.now().weekday;
    return widget.model.days.any((day) => day.dayOfWeek == today) ? today : 1;
  }

  int _dayIndex(int dayOfWeek) {
    final index = widget.model.days.indexWhere(
      (day) => day.dayOfWeek == dayOfWeek,
    );
    return index < 0 ? 0 : index;
  }

  void _handleMinuteTick() {
    if (mounted) setState(() {});
  }

  void _selectDay(int dayOfWeek) {
    if (_selectedDay == dayOfWeek) return;
    setState(() => _selectedDay = dayOfWeek);
    _pageController.animateToPage(
      _dayIndex(dayOfWeek),
      duration: const Duration(milliseconds: 260),
      curve: Curves.easeOutCubic,
    );
  }

  @override
  Widget build(BuildContext context) {
    if (widget.isLoading) {
      return const WorkspaceShimmer(cardHeights: [72, 72, 118, 118, 118, 118]);
    }

    final hasAnyPeriods = widget.model.periodsByDay.values.any(
      (items) => items.any((period) => !period.isBreak),
    );
    if (!hasAnyPeriods) {
      return RefreshIndicator(
        onRefresh: widget.onRefresh,
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            WorkspaceEmptyCard(
              title: 'No timetable published yet',
              message:
                  widget.errorMessage?.isNotEmpty == true
                      ? widget.errorMessage!
                      : 'Once the school saves the class timetable, period cards will appear here automatically.',
              icon: Icons.event_note_rounded,
            ),
          ],
        ),
      );
    }

    return AnimatedBuilder(
      animation: _periodService,
      builder: (context, _) {
        return PageView.builder(
          controller: _pageController,
          itemCount: widget.model.days.length,
          onPageChanged: (index) {
            setState(() => _selectedDay = widget.model.days[index].dayOfWeek);
          },
          itemBuilder: (context, index) {
            final day = widget.model.days[index];
            final periods = widget.model.periodsForDay(day.dayOfWeek);
            return RefreshIndicator(
              onRefresh: widget.onRefresh,
              child: CustomScrollView(
                physics: const AlwaysScrollableScrollPhysics(),
                slivers: [
                  SliverAppBar(
                    pinned: true,
                    floating: false,
                    automaticallyImplyLeading: false,
                    backgroundColor: const Color(0xFFF5F7FB),
                    surfaceTintColor: Colors.transparent,
                    elevation: 0,
                    titleSpacing: 16,
                    title: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        const Text(
                          'Timetable',
                          style: TextStyle(
                            color: Color(0xFF111827),
                            fontWeight: FontWeight.w900,
                            fontSize: 20,
                          ),
                        ),
                        Text(
                          '${widget.model.classLabel} · ${day.label}',
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(
                            color: Color(0xFF64748B),
                            fontWeight: FontWeight.w700,
                            fontSize: 12,
                          ),
                        ),
                      ],
                    ),
                  ),
                  SliverToBoxAdapter(
                    child: DaySelectorHeader(
                      child: DaySelectorWidget(
                        days: widget.model.days,
                        selectedDay: _selectedDay,
                        onSelected: _selectDay,
                      ),
                    ),
                  ),
                  if (periods.isEmpty)
                    SliverPadding(
                      padding: ResponsiveTimetable.screenPadding(context),
                      sliver: const SliverToBoxAdapter(
                        child: WorkspaceEmptyCard(
                          title: 'No periods for this day',
                          message:
                              'This day does not have any timetable periods configured.',
                          icon: Icons.event_busy_rounded,
                        ),
                      ),
                    )
                  else
                    SliverPadding(
                      padding: ResponsiveTimetable.screenPadding(context),
                      sliver: SliverList.builder(
                        itemCount: periods.length,
                        itemBuilder: (context, periodIndex) {
                          final period = periods[periodIndex];
                          final status = period.statusAt(_periodService.now);
                          return PeriodCardWidget(
                            key: ValueKey(period.heroTag),
                            period: period,
                            status: status,
                            index: periodIndex,
                          );
                        },
                      ),
                    ),
                ],
              ),
            );
          },
        );
      },
    );
  }
}
