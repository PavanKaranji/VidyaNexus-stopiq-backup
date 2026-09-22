import 'dart:ui';

import 'package:flutter/material.dart';

import '../core/theme/colors.dart';
import '../core/theme/saas_tokens.dart';

/// A glassmorphic card widget with blur effect and subtle border.
/// Provides a modern, frosted glass aesthetic with navy-blue accents.
class GlassmorphicCard extends StatelessWidget {
  const GlassmorphicCard({
    super.key,
    required this.child,
    this.padding = const EdgeInsets.all(20),
    this.borderRadius = 16,
    this.blur = 22,
    this.opacity = 0.18,
    this.borderOpacity = 0.15,
    this.gradient,
    this.neonGlow = false,
    this.glowColor,
  });

  final Widget child;
  final EdgeInsetsGeometry padding;
  final double borderRadius;
  final double blur;
  final double opacity;
  final double borderOpacity;
  final Gradient? gradient;
  final bool neonGlow;
  final Color? glowColor;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final isDark = theme.brightness == Brightness.dark;

    final effectiveGlowColor = glowColor ?? SaaSColors.primary;

    return ClipRRect(
      borderRadius: BorderRadius.circular(borderRadius),
      child: BackdropFilter(
        filter: ImageFilter.blur(sigmaX: blur, sigmaY: blur),
        child: Container(
          padding: padding,
          decoration: BoxDecoration(
            gradient:
                gradient ??
                LinearGradient(
                  colors:
                      isDark
                          ? [
                            Colors.white.withValues(alpha: opacity),
                            Colors.white.withValues(alpha: opacity * 0.5),
                          ]
                          : [
                            Colors.white.withValues(alpha: 0.70),
                            Colors.white.withValues(alpha: 0.45),
                          ],
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
            borderRadius: BorderRadius.circular(borderRadius),
            border: Border.all(
              color:
                  isDark
                      ? Colors.white.withValues(alpha: borderOpacity)
                      : SaaSColors.borderLight.withValues(alpha: 0.5),
              width: 1,
            ),
            boxShadow: [
              BoxShadow(
                color:
                    isDark
                        ? Colors.black.withValues(alpha: 0.35)
                        : const Color(0x0A1E3A8A),
                blurRadius: isDark ? 22 : 20,
                offset: Offset(0, isDark ? 8 : 8),
              ),
              if (neonGlow)
                BoxShadow(
                  color: effectiveGlowColor.withValues(alpha: 0.18),
                  blurRadius: 20,
                  offset: const Offset(0, 0),
                ),
            ],
          ),
          child: child,
        ),
      ),
    );
  }
}

/// A colored variant of GlassmorphicCard with gradient background.
class GlassmorphicGradientCard extends StatelessWidget {
  const GlassmorphicGradientCard({
    super.key,
    required this.child,
    this.gradientColors,
    this.padding = const EdgeInsets.all(20),
    this.borderRadius = 16,
    this.blur = 12,
  });

  final Widget child;
  final List<Color>? gradientColors;
  final EdgeInsetsGeometry padding;
  final double borderRadius;
  final double blur;

  @override
  Widget build(BuildContext context) {
    final colors =
        gradientColors ?? [SaaSColors.gradientStart, SaaSColors.gradientEnd];

    return ClipRRect(
      borderRadius: BorderRadius.circular(borderRadius),
      child: BackdropFilter(
        filter: ImageFilter.blur(sigmaX: blur, sigmaY: blur),
        child: Container(
          padding: padding,
          decoration: BoxDecoration(
            gradient: LinearGradient(
              colors: colors.map((c) => c.withValues(alpha: 0.90)).toList(),
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            ),
            borderRadius: BorderRadius.circular(borderRadius),
            border: Border.all(color: Colors.white.withValues(alpha: 0.20), width: 1),
            boxShadow: [
              BoxShadow(
                color: colors.first.withValues(alpha: 0.35),
                blurRadius: 20,
                offset: const Offset(0, 8),
              ),
            ],
          ),
          child: child,
        ),
      ),
    );
  }
}

/// A glassmorphic container for dropdowns and input fields.
class GlassmorphicDropdown extends StatelessWidget {
  const GlassmorphicDropdown({
    super.key,
    required this.child,
    this.padding = const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
    this.borderRadius = 10,
    this.focused = false,
  });

  final Widget child;
  final EdgeInsetsGeometry padding;
  final double borderRadius;
  final bool focused;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final isDark = theme.brightness == Brightness.dark;

    return Container(
      padding: padding,
      decoration: BoxDecoration(
        color: isDark ? AppColors.cardGlassDark : AppColors.cardGlassLight,
        borderRadius: BorderRadius.circular(borderRadius),
        border: Border.all(
          color:
              focused
                  ? SaaSColors.primaryLight
                  : (isDark ? AppColors.borderDark : AppColors.dividerLight),
          width: focused ? 1.5 : 1,
        ),
        boxShadow: [
          BoxShadow(
            color:
                isDark
                    ? Colors.black.withValues(alpha: 0.3)
                    : const Color(0x0A1E3A8A),
            blurRadius: 12,
            offset: const Offset(0, 4),
          ),
          if (focused)
            BoxShadow(
              color: SaaSColors.primaryLight.withValues(alpha: 0.15),
              blurRadius: 12,
              offset: const Offset(0, 0),
            ),
        ],
      ),
      child: child,
    );
  }
}
