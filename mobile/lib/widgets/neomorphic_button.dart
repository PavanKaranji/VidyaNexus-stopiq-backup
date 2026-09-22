import 'package:flutter/material.dart';

import '../core/theme/colors.dart';

/// A neomorphic button with soft shadows and pressed states.
/// Provides a modern, tactile button experience with optional neon glow.
class NeomorphicButton extends StatefulWidget {
  const NeomorphicButton({
    super.key,
    required this.onPressed,
    required this.child,
    this.padding = const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
    this.borderRadius = 16,
    this.color,
    this.depth = 6,
  });

  final VoidCallback? onPressed;
  final Widget child;
  final EdgeInsetsGeometry padding;
  final double borderRadius;
  final Color? color;
  final double depth;

  @override
  State<NeomorphicButton> createState() => _NeomorphicButtonState();
}

class _NeomorphicButtonState extends State<NeomorphicButton> {
  bool _isPressed = false;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final isDark = theme.brightness == Brightness.dark;
    final baseColor =
        widget.color ?? (isDark ? AppColors.surfaceDark : AppColors.surface);

    final lightShadow = isDark ? Colors.white.withValues(alpha: 0.05) : Colors.white;
    final darkShadow =
        isDark ? Colors.black.withValues(alpha: 0.4) : Colors.black.withValues(alpha: 0.12);

    return GestureDetector(
      onTapDown:
          widget.onPressed != null
              ? (_) => setState(() => _isPressed = true)
              : null,
      onTapUp:
          widget.onPressed != null
              ? (_) => setState(() => _isPressed = false)
              : null,
      onTapCancel:
          widget.onPressed != null
              ? () => setState(() => _isPressed = false)
              : null,
      onTap: widget.onPressed,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 100),
        padding: widget.padding,
        decoration: BoxDecoration(
          color: baseColor,
          borderRadius: BorderRadius.circular(widget.borderRadius),
          border: Border.all(
            color:
                isDark
                    ? Colors.white.withValues(alpha: 0.08)
                    : Colors.white.withValues(alpha: 0.6),
            width: 1,
          ),
          boxShadow:
              _isPressed
                  ? [
                    BoxShadow(
                      color: darkShadow,
                      offset: const Offset(2, 2),
                      blurRadius: 4,
                      spreadRadius: -2,
                    ),
                  ]
                  : [
                    BoxShadow(
                      color: lightShadow,
                      offset: Offset(-widget.depth, -widget.depth),
                      blurRadius: widget.depth * 2,
                    ),
                    BoxShadow(
                      color: darkShadow,
                      offset: Offset(widget.depth, widget.depth),
                      blurRadius: widget.depth * 2,
                    ),
                  ],
        ),
        child: widget.child,
      ),
    );
  }
}

/// A primary neon gradient button with glow effect.
class NeonGradientButton extends StatefulWidget {
  const NeonGradientButton({
    super.key,
    required this.onPressed,
    required this.child,
    this.padding = const EdgeInsets.symmetric(horizontal: 28, vertical: 16),
    this.borderRadius = 14,
    this.gradientColors,
  });

  final VoidCallback? onPressed;
  final Widget child;
  final EdgeInsetsGeometry padding;
  final double borderRadius;
  final List<Color>? gradientColors;

  @override
  State<NeonGradientButton> createState() => _NeonGradientButtonState();
}

class _NeonGradientButtonState extends State<NeonGradientButton> {
  bool _isPressed = false;

  @override
  Widget build(BuildContext context) {
    final colors =
        widget.gradientColors ?? [AppColors.neonPink, AppColors.neonOrange];

    return GestureDetector(
      onTapDown:
          widget.onPressed != null
              ? (_) => setState(() => _isPressed = true)
              : null,
      onTapUp:
          widget.onPressed != null
              ? (_) => setState(() => _isPressed = false)
              : null,
      onTapCancel:
          widget.onPressed != null
              ? () => setState(() => _isPressed = false)
              : null,
      onTap: widget.onPressed,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 150),
        padding: widget.padding,
        decoration: BoxDecoration(
          gradient: LinearGradient(
            colors: colors,
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
          ),
          borderRadius: BorderRadius.circular(widget.borderRadius),
          boxShadow:
              _isPressed
                  ? [
                    BoxShadow(
                      color: colors.first.withValues(alpha: 0.3),
                      blurRadius: 8,
                      offset: const Offset(0, 2),
                    ),
                  ]
                  : [
                    BoxShadow(
                      color: colors.first.withValues(alpha: 0.5),
                      blurRadius: 16,
                      offset: const Offset(0, 6),
                    ),
                  ],
        ),
        child: DefaultTextStyle(
          style: Theme.of(context).textTheme.titleMedium!.copyWith(
            color: Colors.white,
            fontWeight: FontWeight.w600,
          ),
          child: widget.child,
        ),
      ),
    );
  }
}

/// A neomorphic icon button variant.
class NeomorphicIconButton extends StatelessWidget {
  const NeomorphicIconButton({
    super.key,
    required this.icon,
    required this.onPressed,
    this.size = 48,
    this.iconSize = 24,
    this.color,
    this.iconColor,
  });

  final IconData icon;
  final VoidCallback? onPressed;
  final double size;
  final double iconSize;
  final Color? color;
  final Color? iconColor;

  @override
  Widget build(BuildContext context) {
    return NeomorphicButton(
      onPressed: onPressed,
      padding: EdgeInsets.zero,
      borderRadius: size / 2,
      color: color,
      child: SizedBox(
        width: size,
        height: size,
        child: Center(
          child: Icon(
            icon,
            size: iconSize,
            color: iconColor ?? AppColors.neonPurple,
          ),
        ),
      ),
    );
  }
}

/// A neomorphic toggle/switch style button with neon highlight.
class NeomorphicToggleButton extends StatelessWidget {
  const NeomorphicToggleButton({
    super.key,
    required this.isSelected,
    required this.onPressed,
    required this.child,
    this.padding = const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
    this.borderRadius = 12,
    this.selectedColor,
    this.selectedGlow = true,
  });

  final bool isSelected;
  final VoidCallback onPressed;
  final Widget child;
  final EdgeInsetsGeometry padding;
  final double borderRadius;
  final Color? selectedColor;
  final bool selectedGlow;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final isDark = theme.brightness == Brightness.dark;
    final baseColor = isDark ? AppColors.surfaceDark : AppColors.surface;
    final activeColor = selectedColor ?? AppColors.neonPurple;

    return GestureDetector(
      onTap: onPressed,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 150),
        padding: padding,
        decoration: BoxDecoration(
          color: isSelected ? activeColor : baseColor,
          borderRadius: BorderRadius.circular(borderRadius),
          border: Border.all(
            color:
                isSelected
                    ? activeColor.withValues(alpha: 0.5)
                    : (isDark
                        ? Colors.white.withValues(alpha: 0.08)
                        : Colors.black.withValues(alpha: 0.06)),
            width: 1,
          ),
          boxShadow:
              isSelected
                  ? [
                    if (selectedGlow)
                      BoxShadow(
                        color: activeColor.withValues(alpha: 0.5),
                        offset: const Offset(0, 4),
                        blurRadius: 14,
                      ),
                  ]
                  : [
                    BoxShadow(
                      color:
                          isDark
                              ? Colors.white.withValues(alpha: 0.05)
                              : Colors.white,
                      offset: const Offset(-4, -4),
                      blurRadius: 8,
                    ),
                    BoxShadow(
                      color:
                          isDark
                              ? Colors.black.withValues(alpha: 0.4)
                              : Colors.black.withValues(alpha: 0.08),
                      offset: const Offset(4, 4),
                      blurRadius: 8,
                    ),
                  ],
        ),
        child: DefaultTextStyle(
          style: theme.textTheme.labelLarge!.copyWith(
            color:
                isSelected
                    ? Colors.white
                    : (isDark ? AppColors.mutedTextDark : AppColors.mutedText),
            fontWeight: FontWeight.w600,
          ),
          child: IconTheme(
            data: IconThemeData(
              color:
                  isSelected
                      ? Colors.white
                      : (isDark
                          ? AppColors.mutedTextDark
                          : AppColors.mutedText),
            ),
            child: child,
          ),
        ),
      ),
    );
  }
}

/// Attendance status button with neon styling for Present/Absent.
class AttendanceStatusButton extends StatelessWidget {
  const AttendanceStatusButton({
    super.key,
    required this.label,
    required this.isSelected,
    required this.onTap,
    required this.selectedColor,
    this.padding = const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
  });

  final String label;
  final bool isSelected;
  final VoidCallback onTap;
  final Color selectedColor;
  final EdgeInsetsGeometry padding;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final isDark = theme.brightness == Brightness.dark;
    final baseColor = isDark ? AppColors.surfaceDark : AppColors.surface;

    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 150),
        padding: padding,
        decoration: BoxDecoration(
          color: isSelected ? selectedColor : baseColor,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(
            color:
                isSelected
                    ? selectedColor.withValues(alpha: 0.6)
                    : (isDark ? AppColors.borderDark : AppColors.dividerLight),
            width: 1.2,
          ),
          boxShadow:
              isSelected
                  ? [
                    BoxShadow(
                      color: selectedColor.withValues(alpha: 0.5),
                      offset: const Offset(0, 4),
                      blurRadius: 12,
                    ),
                  ]
                  : [
                    BoxShadow(
                      color:
                          isDark
                              ? Colors.white.withValues(alpha: 0.03)
                              : Colors.white,
                      offset: const Offset(-3, -3),
                      blurRadius: 6,
                    ),
                    BoxShadow(
                      color:
                          isDark
                              ? Colors.black.withValues(alpha: 0.3)
                              : Colors.black.withValues(alpha: 0.08),
                      offset: const Offset(3, 3),
                      blurRadius: 6,
                    ),
                  ],
        ),
        child: Text(
          label,
          style: theme.textTheme.labelLarge?.copyWith(
            color:
                isSelected
                    ? Colors.white
                    : (isDark ? AppColors.mutedTextDark : AppColors.mutedText),
            fontWeight: FontWeight.w600,
          ),
        ),
      ),
    );
  }
}
