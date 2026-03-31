import 'dart:ui';

import 'package:flutter/material.dart';

import '../theme/colors.dart';
import '../theme/layout.dart';

class ParentFeesScreen extends StatelessWidget {
  const ParentFeesScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final invoices = [
      {'month': 'January', 'status': 'Paid', 'amount': '₹12,500'},
      {'month': 'February', 'status': 'Due', 'amount': '₹12,500'},
      {'month': 'March', 'status': 'Overdue', 'amount': '₹12,500'},
    ];

    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            colors: [AppColors.background, AppColors.backgroundAlt],
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
          ),
        ),
        child: ListView.builder(
          padding: AppSpacing.responsiveScreenPadding(context),
          itemCount: invoices.length,
          itemBuilder: (context, index) {
            final invoice = invoices[index];
            final badgeColor = _statusColor(invoice['status'] as String);
            return Padding(
              padding: EdgeInsets.only(bottom: index == invoices.length - 1 ? 0 : AppSpacing.base),
              child: _GlassExpansionTile(
                title: Text('${invoice['month']} Invoice', style: Theme.of(context).textTheme.titleMedium?.copyWith(color: AppColors.text)),
                subtitle: Text('Amount: ${invoice['amount']}', style: Theme.of(context).textTheme.bodyMedium?.copyWith(color: AppColors.mutedText)),
                badgeColor: badgeColor,
                statusLabel: invoice['status'] as String,
                children: [
                  ListTile(
                    title: const Text('Invoice details'),
                    subtitle: const Text('Tuition • Transport • Activities'),
                  ),
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 12),
                    child: Row(
                      children: [
                        Expanded(
                          child: TextButton(
                            onPressed: () => _openInvoice(context, invoice),
                            child: const Text('View breakdown'),
                          ),
                        ),
                        const SizedBox(width: AppSpacing.base),
                        _MorphicButton(
                          label: 'Pay now',
                          onPressed: () => _openPaymentSheet(context, invoice),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            );
          },
        ),
      ),
    );
  }

  static Color _statusColor(String status) {
    switch (status.toLowerCase()) {
      case 'paid':
        return AppColors.positive;
      case 'due':
        return AppColors.neutral;
      default:
        return AppColors.negative;
    }
  }

  void _openInvoice(BuildContext context, Map<String, dynamic> invoice) {
    showModalBottomSheet<void>(
      context: context,
      backgroundColor: Colors.transparent,
      isScrollControlled: true,
      builder: (context) {
        return ConstrainedBox(
          constraints: BoxConstraints(maxHeight: MediaQuery.of(context).size.height * 0.88),
          child: _GlassSheet(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('${invoice['month']} Invoice', style: Theme.of(context).textTheme.titleLarge?.copyWith(color: AppColors.text)),
                  const SizedBox(height: 12),
                  ...['Tuition', 'Transport', 'Activities'].map(
                    (item) => ListTile(
                      leading: const Icon(Icons.receipt_long_rounded),
                      title: Text(item),
                      trailing: const Text('₹4,166'),
                    ),
                  ),
                  const SizedBox(height: 12),
                  Align(
                    alignment: Alignment.centerRight,
                    child: Text('Total: ${invoice['amount']}', style: Theme.of(context).textTheme.titleMedium?.copyWith(color: AppColors.text)),
                  ),
                ],
              ),
            ),
          ),
        );
      },
    );
  }

  void _openPaymentSheet(BuildContext context, Map<String, dynamic> invoice) {
    showModalBottomSheet<void>(
      context: context,
      backgroundColor: Colors.transparent,
      isScrollControlled: true,
      builder: (context) {
        return ConstrainedBox(
          constraints: BoxConstraints(maxHeight: MediaQuery.of(context).size.height * 0.88),
          child: _GlassSheet(
            child: Padding(
              padding: EdgeInsets.only(
                left: 24,
                right: 24,
                top: 24,
                bottom: 24 + MediaQuery.of(context).viewInsets.bottom,
              ),
              child: ListView(
                shrinkWrap: true,
                children: [
                  Row(
                    children: [
                      Expanded(
                        child: Text(
                          'Pay ${invoice['month']} fees',
                          style: Theme.of(context).textTheme.titleLarge?.copyWith(color: AppColors.text),
                        ),
                      ),
                      _StatusBadge(color: _statusColor(invoice['status'] as String), label: invoice['status'] as String),
                    ],
                  ),
                  const SizedBox(height: 24),
                  Center(
                    child: TweenAnimationBuilder<double>(
                      tween: Tween(begin: 0.85, end: 1),
                      duration: const Duration(milliseconds: 320),
                      curve: Curves.easeOut,
                      builder: (context, value, child) => Transform.scale(scale: value, child: child),
                      child: _QrPlaceholder(amount: invoice['amount'] as String),
                    ),
                  ),
                  const SizedBox(height: 24),
                  Text('Payment history', style: Theme.of(context).textTheme.titleMedium?.copyWith(color: AppColors.text)),
                  const SizedBox(height: 12),
                  ...List.generate(4, (index) {
                    return TweenAnimationBuilder<double>(
                      tween: Tween(begin: 0.95, end: 1),
                      duration: Duration(milliseconds: 240 + index * 80),
                      builder: (context, value, child) {
                        return Transform.scale(scale: value, child: child);
                      },
                      child: ListTile(
                        leading: CircleAvatar(backgroundColor: AppColors.primary.withOpacity(0.1), child: const Icon(Icons.check_circle_outline, color: AppColors.primary)),
                        title: Text('Paid via UPI', style: Theme.of(context).textTheme.bodyMedium?.copyWith(color: AppColors.text)),
                        subtitle: const Text('Ref: TXN2349087'),
                        trailing: Text('₹12,500', style: Theme.of(context).textTheme.bodyMedium?.copyWith(color: AppColors.text)),
                      ),
                    );
                  }),
                ],
              ),
            ),
          ),
        );
      },
    );
  }
}

class _GlassExpansionTile extends StatefulWidget {
  const _GlassExpansionTile({
    required this.title,
    required this.subtitle,
    required this.children,
    required this.badgeColor,
    required this.statusLabel,
  });

  final Widget title;
  final Widget subtitle;
  final List<Widget> children;
  final Color badgeColor;
  final String statusLabel;

  @override
  State<_GlassExpansionTile> createState() => _GlassExpansionTileState();
}

class _GlassExpansionTileState extends State<_GlassExpansionTile> {
  bool _expanded = false;

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(AppSpacing.cardRadius),
      child: BackdropFilter(
        filter: ImageFilter.blur(sigmaX: 16, sigmaY: 16),
        child: Container(
          decoration: BoxDecoration(
            color: Colors.white.withOpacity(0.78),
            borderRadius: BorderRadius.circular(AppSpacing.cardRadius),
            border: Border.all(color: Colors.white.withOpacity(0.4), width: 0.6),
            boxShadow: const [
              BoxShadow(color: Color(0x1A000000), blurRadius: 18, offset: Offset(0, 12)),
            ],
          ),
          child: ExpansionTile(
            initiallyExpanded: _expanded,
            onExpansionChanged: (value) => setState(() => _expanded = value),
            tilePadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 14),
            childrenPadding: const EdgeInsets.only(left: 12, right: 12, bottom: 12),
            title: widget.title,
            subtitle: widget.subtitle,
            trailing: _StatusBadge(color: widget.badgeColor, label: widget.statusLabel),
            children: widget.children,
          ),
        ),
      ),
    );
  }
}

class _GlassSheet extends StatelessWidget {
  const _GlassSheet({required this.child});

  final Widget child;

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: const BorderRadius.vertical(top: Radius.circular(28)),
      child: BackdropFilter(
        filter: ImageFilter.blur(sigmaX: 20, sigmaY: 20),
        child: Container(
          decoration: const BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.vertical(top: Radius.circular(28)),
          ),
          child: child,
        ),
      ),
    );
  }
}

class _StatusBadge extends StatelessWidget {
  const _StatusBadge({required this.color, required this.label});

  final Color color;
  final String label;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
      decoration: BoxDecoration(
        color: color.withOpacity(0.12),
        borderRadius: BorderRadius.circular(999),
      ),
      child: Text(label, style: Theme.of(context).textTheme.bodySmall?.copyWith(color: color, fontWeight: FontWeight.w600)),
    );
  }
}

class _MorphicButton extends StatelessWidget {
  const _MorphicButton({required this.label, required this.onPressed});

  final String label;
  final VoidCallback onPressed;

  @override
  Widget build(BuildContext context) {
    return ElevatedButton(
      onPressed: onPressed,
      style: ElevatedButton.styleFrom(
        backgroundColor: AppColors.button,
        foregroundColor: Colors.white,
        padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 14),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(AppSpacing.buttonRadius)),
      ),
      child: Text(label),
    );
  }
}

class _QrPlaceholder extends StatelessWidget {
  const _QrPlaceholder({required this.amount});

  final String amount;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 180,
      height: 180,
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(24),
        border: Border.all(color: AppColors.primary.withOpacity(0.3), width: 2),
        color: Colors.white,
        boxShadow: const [
          BoxShadow(color: Color(0x14000000), blurRadius: 16, offset: Offset(0, 12)),
        ],
      ),
      alignment: Alignment.center,
      child: Text('QR for $amount', style: Theme.of(context).textTheme.bodyMedium?.copyWith(color: AppColors.text)),
    );
  }
}
