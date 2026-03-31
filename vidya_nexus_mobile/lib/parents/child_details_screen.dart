import 'dart:ui';

import 'package:flutter/material.dart';
import 'package:table_calendar/table_calendar.dart';

class ParentChildDetailsScreen extends StatefulWidget {
  const ParentChildDetailsScreen({super.key});

  @override
  State<ParentChildDetailsScreen> createState() => _ParentChildDetailsScreenState();
}

class _ParentChildDetailsScreenState extends State<ParentChildDetailsScreen>
    with SingleTickerProviderStateMixin {
  final List<String> _children = ['Aanya Sharma', 'Vihaan Sharma'];
  String _selectedChild = 'Aanya Sharma';
  late final TabController _tabController;
  DateTime _focusedDay = DateTime.now();
  DateTime? _selectedDay;
  bool _showSummary = false;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 3, vsync: this);
  }

  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final backgroundGradient = Theme.of(context).brightness == Brightness.dark
        ? const LinearGradient(colors: [Color(0xFF101214), Color(0xFF181A1F)], begin: Alignment.topLeft, end: Alignment.bottomRight)
        : const LinearGradient(colors: [Color(0xFFF3F6FA), Color(0xFFEAF0F7)], begin: Alignment.topLeft, end: Alignment.bottomRight);

    return Container(
      decoration: BoxDecoration(gradient: backgroundGradient),
      child: SafeArea(
        child: Scaffold(
          backgroundColor: Colors.transparent,
          body: CustomScrollView(
            slivers: [
              SliverAppBar(
                backgroundColor: Colors.transparent,
                expandedHeight: 240,
                pinned: true,
                elevation: 0,
                flexibleSpace: FlexibleSpaceBar(
                  background: Stack(
                    fit: StackFit.expand,
                    children: [
                      Container(
                        decoration: const BoxDecoration(
                          gradient: LinearGradient(
                            colors: [Color(0xFF8EC5FC), Color(0xFFE0C3FC)],
                            begin: Alignment.topLeft,
                            end: Alignment.bottomRight,
                          ),
                        ),
                      ),
                      Positioned(
                        left: 24,
                        right: 24,
                        bottom: 32,
                        child: _GlassPanel(
                          child: Row(
                            children: [
                              CircleAvatar(
                                radius: 32,
                                backgroundColor: Colors.white.withOpacity(0.6),
                                child: Text(
                                  _selectedChild.substring(0, 1),
                                  style: const TextStyle(fontSize: 26, fontWeight: FontWeight.w600),
                                ),
                              ),
                              const SizedBox(width: 16),
                              Expanded(
                                child: AnimatedSwitcher(
                                  duration: const Duration(milliseconds: 250),
                                  child: Text(
                                    _selectedChild,
                                    key: ValueKey(_selectedChild),
                                    style: Theme.of(context)
                                        .textTheme
                                        .titleLarge
                                        ?.copyWith(color: Colors.white, fontWeight: FontWeight.w600),
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
                title: Row(
                  children: [
                    const SizedBox(width: 12),
                    Expanded(child: _buildChildSelector()),
                  ],
                ),
              ),
              SliverToBoxAdapter(
                child: Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                  child: _GlassPanel(
                    child: TabBar(
                      controller: _tabController,
                      labelColor: Theme.of(context).colorScheme.primary,
                      unselectedLabelColor: Theme.of(context).textTheme.bodyMedium?.color,
                      indicator: BoxDecoration(
                        borderRadius: BorderRadius.circular(18),
                        gradient: const LinearGradient(
                          colors: [Color(0xFF8EC5FC), Color(0xFFE0C3FC)],
                          begin: Alignment.topLeft,
                          end: Alignment.bottomRight,
                        ),
                      ),
                      indicatorSize: TabBarIndicatorSize.tab,
                      tabs: const [
                        Tab(text: 'Attendance'),
                        Tab(text: 'Timetable'),
                        Tab(text: 'Performance'),
                      ],
                    ),
                  ),
                ),
              ),
              SliverFillRemaining(
                child: TabBarView(
                  controller: _tabController,
                  children: [
                    _buildAttendanceTab(),
                    const _TimetableTab(),
                    const _PerformanceTab(),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildChildSelector() {
    return Semantics(
      label: 'Select child profile',
      child: DropdownButtonHideUnderline(
        child: DropdownButton<String>(
          value: _selectedChild,
          icon: const Icon(Icons.keyboard_arrow_down_rounded, color: Colors.white),
          dropdownColor: Colors.white,
          items: _children
              .map(
                (name) => DropdownMenuItem(
                  value: name,
                  child: Row(
                    children: [
                      CircleAvatar(radius: 14, child: Text(name.substring(0, 1))),
                      const SizedBox(width: 8),
                      Text(name),
                    ],
                  ),
                ),
              )
              .toList(),
          onChanged: (value) {
            if (value == null) return;
            setState(() => _selectedChild = value);
          },
        ),
      ),
    );
  }

  Widget _buildAttendanceTab() {
    return Padding(
      padding: const EdgeInsets.all(16),
      child: Column(
        children: [
          _GlassPanel(
            child: TableCalendar(
              focusedDay: _focusedDay,
              firstDay: DateTime.utc(2020, 1, 1),
              lastDay: DateTime.utc(2030, 12, 31),
              calendarFormat: CalendarFormat.month,
              selectedDayPredicate: (day) => isSameDay(_selectedDay, day),
              onDaySelected: (selectedDay, focusedDay) {
                setState(() {
                  _selectedDay = selectedDay;
                  _focusedDay = focusedDay;
                  _showSummary = true;
                });
              },
              calendarStyle: CalendarStyle(
                defaultDecoration: _calendarDecoration(Colors.transparent),
                todayDecoration: _calendarDecoration(const Color(0x338EC5FC)),
                selectedDecoration: _calendarDecoration(const Color(0xFF8EC5FC)),
                markerDecoration: const BoxDecoration(color: Color(0xFFE0C3FC), shape: BoxShape.circle),
              ),
              headerStyle: const HeaderStyle(titleCentered: true, formatButtonVisible: false),
            ),
          ),
          const SizedBox(height: 16),
          Expanded(
            child: AnimatedSwitcher(
              duration: const Duration(milliseconds: 250),
              child: !_showSummary
                  ? Center(
                      key: const ValueKey('placeholder'),
                      child: Text('Tap on a date to view attendance summary',
                          style: Theme.of(context).textTheme.bodyMedium),
                    )
                  : _AttendanceSummary(selectedDay: _selectedDay ?? _focusedDay),
            ),
          ),
        ],
      ),
    );
  }

  BoxDecoration _calendarDecoration(Color color) {
    return BoxDecoration(
      color: color,
      borderRadius: BorderRadius.circular(14),
      border: Border.all(color: Colors.white.withOpacity(0.3), width: 0.5),
    );
  }
}

class _GlassPanel extends StatelessWidget {
  const _GlassPanel({required this.child});

  final Widget child;

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(24),
      child: BackdropFilter(
        filter: ImageFilter.blur(sigmaX: 16, sigmaY: 16),
        child: Container(
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(24),
            border: Border.all(color: Colors.white.withOpacity(0.3), width: 0.5),
            gradient: const LinearGradient(
              colors: [Color(0xCCFFFFFF), Color(0x77FFFFFF)],
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            ),
          ),
          child: child,
        ),
      ),
    );
  }
}

class _AttendanceSummary extends StatefulWidget {
  const _AttendanceSummary({required this.selectedDay, super.key});

  final DateTime selectedDay;

  @override
  State<_AttendanceSummary> createState() => _AttendanceSummaryState();
}

class _AttendanceSummaryState extends State<_AttendanceSummary> {
  @override
  Widget build(BuildContext context) {
    final entries = List.generate(3, (index) => 'Period ${index + 1}: Present');
    return TweenAnimationBuilder<Offset>(
      tween: Tween(begin: const Offset(0, 0.1), end: Offset.zero),
      duration: const Duration(milliseconds: 260),
      curve: Curves.easeInOut,
      builder: (context, offset, child) {
        return Transform.translate(offset: Offset(0, offset.dy * 80), child: child);
      },
      child: _GlassPanel(
        child: ListView.separated(
          padding: const EdgeInsets.all(16),
          itemBuilder: (context, index) {
            return ListTile(
              title: Text(entries[index]),
              subtitle: Text('Summary for ${widget.selectedDay.toLocal().toString().split(' ').first}'),
            );
          },
          separatorBuilder: (_, __) => const Divider(height: 1),
          itemCount: entries.length,
        ),
      ),
    );
  }
}

class _TimetableTab extends StatefulWidget {
  const _TimetableTab();

  @override
  State<_TimetableTab> createState() => _TimetableTabState();
}

class _TimetableTabState extends State<_TimetableTab> {
  final List<bool> _expanded = List<bool>.filled(8, false);

  @override
  Widget build(BuildContext context) {
    return GridView.builder(
      padding: const EdgeInsets.all(16),
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 2,
        crossAxisSpacing: 14,
        mainAxisSpacing: 14,
      ),
      itemCount: _expanded.length,
      itemBuilder: (context, index) {
        final expanded = _expanded[index];
        return GestureDetector(
          onTap: () => setState(() => _expanded[index] = !expanded),
          child: AnimatedContainer(
            duration: const Duration(milliseconds: 250),
            curve: Curves.easeInOut,
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(20),
              gradient: LinearGradient(
                colors: expanded
                    ? const [Color(0xFFE0C3FC), Color(0xFF8EC5FC)]
                    : const [Color(0xCCFFFFFF), Color(0x88FFFFFF)],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              boxShadow: const [
                BoxShadow(color: Color(0x14000000), blurRadius: 12, offset: Offset(0, 8)),
              ],
            ),
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('Subject ${index + 1}', style: Theme.of(context).textTheme.titleMedium),
                const Spacer(),
                AnimatedCrossFade(
                  crossFadeState: expanded ? CrossFadeState.showSecond : CrossFadeState.showFirst,
                  duration: const Duration(milliseconds: 250),
                  firstChild: const Text('Tap for details'),
                  secondChild: const Text('Room 302 • Ms. Rao'),
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}

class _PerformanceTab extends StatelessWidget {
  const _PerformanceTab();

  @override
  Widget build(BuildContext context) {
    final data = [
      const Offset(0, 0.5),
      const Offset(1, 0.65),
      const Offset(2, 0.7),
      const Offset(3, 0.82),
      const Offset(4, 0.88),
    ];
    return Padding(
      padding: const EdgeInsets.all(16),
      child: _GlassPanel(
        child: Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('Performance Trend', style: Theme.of(context).textTheme.titleMedium),
              const SizedBox(height: 16),
              Expanded(
                child: TweenAnimationBuilder<double>(
                  tween: Tween(begin: 0, end: 1),
                  duration: const Duration(milliseconds: 600),
                  builder: (context, progress, child) {
                    return CustomPaint(
                      painter: _PerformancePainter(data: data, progress: progress),
                      child: child,
                    );
                  },
                  child: const SizedBox.expand(),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _PerformancePainter extends CustomPainter {
  _PerformancePainter({required this.data, required this.progress});

  final List<Offset> data;
  final double progress;

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = const Color(0xFF8EC5FC)
      ..strokeWidth = 3
      ..style = PaintingStyle.stroke
      ..strokeCap = StrokeCap.round;
    final path = Path();
    if (data.isEmpty) return;
    final dx = size.width / (data.length - 1);
    final dy = size.height;
    path.moveTo(0, dy * (1 - data.first.dy));
    for (int i = 1; i < data.length; i++) {
      final x = dx * i;
      final y = dy * (1 - data[i].dy);
      path.lineTo(x, y);
    }
    final metric = path.computeMetrics().first;
    final extract = metric.extractPath(0, metric.length * progress);
    canvas.drawPath(extract, paint);
  }

  @override
  bool shouldRepaint(covariant _PerformancePainter oldDelegate) {
    return oldDelegate.progress != progress || oldDelegate.data != data;
  }
}
