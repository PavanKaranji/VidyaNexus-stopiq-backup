import 'package:flutter/material.dart';

import 'timetable_model.dart';

class DaySelectorWidget extends StatelessWidget {
  const DaySelectorWidget({
    super.key,
    required this.days,
    required this.selectedDay,
    required this.onSelected,
  });

  final List<TimetableDay> days;
  final int selectedDay;
  final ValueChanged<int> onSelected;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFF5F7FB),
      padding: const EdgeInsets.fromLTRB(16, 8, 16, 10),
      child: SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: Row(
          children:
              days.map((day) {
                final selected = selectedDay == day.dayOfWeek;
                return Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: AnimatedContainer(
                    duration: const Duration(milliseconds: 220),
                    curve: Curves.easeOutCubic,
                    child: ChoiceChip(
                      selected: selected,
                      label: Text(day.shortLabel),
                      onSelected: (_) => onSelected(day.dayOfWeek),
                      labelStyle: TextStyle(
                        fontWeight: FontWeight.w800,
                        color:
                            selected ? Colors.white : const Color(0xFF475569),
                      ),
                      selectedColor: const Color(0xFF6C63FF),
                      backgroundColor: Colors.white,
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(18),
                        side: BorderSide(
                          color:
                              selected
                                  ? const Color(0xFF6C63FF)
                                  : const Color(0xFFE5E7EB),
                        ),
                      ),
                      showCheckmark: false,
                      visualDensity: VisualDensity.compact,
                      materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
                      padding: const EdgeInsets.symmetric(
                        horizontal: 12,
                        vertical: 8,
                      ),
                    ),
                  ),
                );
              }).toList(),
        ),
      ),
    );
  }
}

class DaySelectorHeader extends StatelessWidget {
  const DaySelectorHeader({super.key, required this.child});

  final Widget child;

  @override
  Widget build(BuildContext context) {
    return ColoredBox(color: const Color(0xFFF5F7FB), child: child);
  }
}
