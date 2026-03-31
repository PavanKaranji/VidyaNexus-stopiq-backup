import 'package:flutter/material.dart';

import '../models/class_board_item.dart';
import '../services/class_board_service.dart';
import '../theme/colors.dart';
import '../theme/layout.dart';
import '../widgets/auth_scope.dart';

class ParentClassBoardScreen extends StatefulWidget {
  const ParentClassBoardScreen({super.key});

  @override
  State<ParentClassBoardScreen> createState() => _ParentClassBoardScreenState();
}

class _ParentClassBoardScreenState extends State<ParentClassBoardScreen> {
  final ClassBoardService _service = ClassBoardService.instance;
  String? _selectedChild;

  @override
  Widget build(BuildContext context) {
    final controller = AuthScope.of(context);
    final profile = controller.state.user;
    final children = (profile?.metadata['children'] as List?)?.cast<Map>() ?? const [];
    final padding = AppSpacing.responsiveScreenPadding(context);

    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            colors: [AppColors.background, AppColors.backgroundAlt],
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
          ),
        ),
        child: StreamBuilder<List<ClassBoardItem>>(
          stream: _service.watchItems(),
          initialData: _service.getItems(),
          builder: (context, snapshot) {
            final items = _filterItems(snapshot.data ?? _service.getItems(), children);
            return FocusTraversalGroup(
              child: CustomScrollView(
                slivers: [
                  SliverPadding(
                    padding: padding.copyWith(bottom: AppSpacing.large),
                    sliver: SliverList(
                      delegate: SliverChildListDelegate([
                      Text('ClassBoard', style: Theme.of(context).textTheme.headlineMedium?.copyWith(color: AppColors.text)),
                      const SizedBox(height: AppSpacing.small),
                      Text(
                        'Stories from your child\'s class over the last 15 days',
                        style: Theme.of(context).textTheme.bodyMedium?.copyWith(color: AppColors.mutedText),
                      ),
                      const SizedBox(height: AppSpacing.base),
                      if (children.isNotEmpty) _buildChildFilter(children),
                      const SizedBox(height: AppSpacing.base),
                      ...items.map((item) => Padding(
                            padding: const EdgeInsets.only(bottom: AppSpacing.base),
                            child: _ClassBoardCard(item: item, parentId: profile?.id ?? 'parent-temp'),
                          )),
                      if (items.isEmpty)
                        Padding(
                          padding: const EdgeInsets.only(top: AppSpacing.base),
                          child: Text(
                            'No ClassBoard posts match your filters.',
                            style: Theme.of(context).textTheme.bodyMedium?.copyWith(color: AppColors.mutedText),
                          ),
                        ),
                    ]),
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

  List<ClassBoardItem> _filterItems(List<ClassBoardItem> items, List<Map> children) {
    final selected = _selectedChild;
    if (selected == null || children.isEmpty) {
      return items;
    }
    return items.where((item) {
      if (item.audience.startsWith('class:')) {
        return true;
      }
      if (item.audience.startsWith('grade:')) {
        return true;
      }
      return true;
    }).toList();
  }

  Widget _buildChildFilter(List<Map> children) {
    final theme = Theme.of(context);
    return Wrap(
      spacing: AppSpacing.small,
      children: [
        ChoiceChip(
          label: const Text('All children'),
          selected: _selectedChild == null,
          onSelected: (_) => setState(() => _selectedChild = null),
        ),
        ...children.map((child) {
          final id = child['id'] as String? ?? '';
          final name = child['name'] as String? ?? 'Learner';
          return ChoiceChip(
            label: Text(name, overflow: TextOverflow.ellipsis),
            selected: _selectedChild == id,
            onSelected: (_) => setState(() => _selectedChild = id),
            labelStyle: theme.textTheme.bodySmall,
          );
        }),
      ],
    );
  }
}

class _ClassBoardCard extends StatefulWidget {
  const _ClassBoardCard({required this.item, required this.parentId});

  final ClassBoardItem item;
  final String parentId;

  @override
  State<_ClassBoardCard> createState() => _ClassBoardCardState();
}

class _ClassBoardCardState extends State<_ClassBoardCard> {
  bool _expanded = false;

  @override
  Widget build(BuildContext context) {
    final acknowledged = ClassBoardService.instance.isAcknowledged(widget.parentId, widget.item.id);
    final theme = Theme.of(context);
    return Container(
      padding: const EdgeInsets.all(AppSpacing.base),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(AppSpacing.cardRadius),
        border: Border.all(color: AppColors.border),
        boxShadow: const [BoxShadow(color: Color(0x0F000000), blurRadius: 12, offset: Offset(0, 10))],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(widget.item.title, style: theme.textTheme.titleMedium?.copyWith(color: AppColors.text), maxLines: 2, overflow: TextOverflow.ellipsis),
                    const SizedBox(height: AppSpacing.small / 2),
                    Text(
                      widget.item.summary,
                      style: theme.textTheme.bodyMedium?.copyWith(color: AppColors.mutedText),
                      maxLines: _expanded ? 4 : 2,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ],
                ),
              ),
              const SizedBox(width: AppSpacing.small),
              Column(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Text(_formatDate(widget.item.date), style: theme.textTheme.bodySmall?.copyWith(color: AppColors.mutedText)),
                  const SizedBox(height: 6),
                  Wrap(
                    spacing: 6,
                    runSpacing: 6,
                    children: widget.item.tags
                        .map(
                          (tag) => Container(
                            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                            decoration: BoxDecoration(
                              color: AppColors.primary.withOpacity(0.08),
                              borderRadius: BorderRadius.circular(999),
                            ),
                            child: Text(tag, style: theme.textTheme.bodySmall?.copyWith(color: AppColors.primary)),
                          ),
                        )
                        .toList(),
                  ),
                ],
              ),
            ],
          ),
          if (_expanded) ...[
            const SizedBox(height: AppSpacing.small),
            SelectableText(
              widget.item.content,
              style: theme.textTheme.bodyMedium?.copyWith(color: AppColors.text),
            ),
          ],
          const SizedBox(height: AppSpacing.small),
          Row(
            children: [
              TextButton(
                onPressed: () => setState(() => _expanded = !_expanded),
                child: Text(_expanded ? 'Collapse' : 'View details'),
              ),
              const SizedBox(width: AppSpacing.small),
              OutlinedButton.icon(
                icon: Icon(acknowledged ? Icons.favorite : Icons.favorite_border, color: acknowledged ? AppColors.secondary : AppColors.mutedText),
                label: Text(acknowledged ? 'Liked' : 'Acknowledge'),
                onPressed: () async {
                  await ClassBoardService.instance.toggleAcknowledge(
                    widget.parentId,
                    widget.item.id,
                    acknowledged: !acknowledged,
                  );
                  if (mounted) setState(() {});
                },
              ),
            ],
          ),
        ],
      ),
    );
  }

  String _formatDate(DateTime date) {
    return '${date.day.toString().padLeft(2, '0')}/${date.month.toString().padLeft(2, '0')}';
  }
}
