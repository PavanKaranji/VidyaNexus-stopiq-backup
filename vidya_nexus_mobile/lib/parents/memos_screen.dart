import 'dart:ui';

import 'package:flutter/material.dart';

class ParentMemosScreen extends StatefulWidget {
  const ParentMemosScreen({super.key});

  @override
  State<ParentMemosScreen> createState() => _ParentMemosScreenState();
}

class _ParentMemosScreenState extends State<ParentMemosScreen> {
  final TextEditingController _search = TextEditingController();
  final List<_Memo> _memos = [
    _Memo(title: 'Sports Day Schedule', unread: true, body: 'Join us at 9 AM for the annual sports day. Wear comfortable attire.'),
    _Memo(title: 'Fee Reminder', unread: true, body: 'Please clear the pending February dues before 10th.'),
    _Memo(title: 'Class Trip Update', unread: false, body: 'The class trip permission slips are due tomorrow.'),
  ];

  @override
  void dispose() {
    _search.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final filtered = _memos
        .where(
          (memo) => memo.title.toLowerCase().contains(_search.text.toLowerCase()) ||
              memo.body.toLowerCase().contains(_search.text.toLowerCase()),
        )
        .toList();

    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          colors: [Color(0xFFF3F6FA), Color(0xFFEAF0F7)],
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
      ),
      child: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 24, 20, 12),
            child: ClipRRect(
              borderRadius: BorderRadius.circular(22),
              child: BackdropFilter(
                filter: ImageFilter.blur(sigmaX: 14, sigmaY: 14),
                child: TextField(
                  controller: _search,
                  decoration: InputDecoration(
                    filled: true,
                    fillColor: Colors.white.withOpacity(0.65),
                    prefixIcon: const Icon(Icons.search_rounded),
                    hintText: 'Search notices',
                    border: OutlineInputBorder(borderRadius: BorderRadius.circular(22), borderSide: BorderSide.none),
                  ),
                  onChanged: (_) => setState(() {}),
                ),
              ),
            ),
          ),
          Expanded(
            child: ListView.separated(
              padding: const EdgeInsets.fromLTRB(20, 0, 20, 24),
              itemBuilder: (context, index) {
                final memo = filtered[index];
                return _MemoTile(
                  memo: memo,
                  onOpen: () => _openMemo(context, memo),
                );
              },
              separatorBuilder: (_, __) => const SizedBox(height: 12),
              itemCount: filtered.length,
            ),
          ),
        ],
      ),
    );
  }

  Future<void> _openMemo(BuildContext context, _Memo memo) async {
    final acknowledged = await showModalBottomSheet<bool>(
      context: context,
      backgroundColor: Colors.transparent,
      isScrollControlled: true,
      builder: (context) {
        return _MemoSheet(memo: memo);
      },
    );
    if (acknowledged == true) {
      setState(() => memo.unread = false);
    }
  }
}

class _MemoTile extends StatelessWidget {
  const _MemoTile({required this.memo, required this.onOpen});

  final _Memo memo;
  final VoidCallback onOpen;

  @override
  Widget build(BuildContext context) {
    final accent = memo.unread ? const Color(0xFF20C997) : Colors.transparent;
    return Semantics(
      label: '${memo.title}${memo.unread ? ', unread' : ''}',
      child: GestureDetector(
        onTap: onOpen,
        child: Container(
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(20),
            color: Colors.white.withOpacity(0.8),
            boxShadow: const [BoxShadow(color: Color(0x14000000), blurRadius: 10, offset: Offset(0, 6))],
          ),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(width: 6, height: double.infinity, decoration: BoxDecoration(color: accent, borderRadius: const BorderRadius.horizontal(left: Radius.circular(20)))),
              Expanded(
                child: Padding(
                  padding: const EdgeInsets.fromLTRB(16, 14, 16, 14),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(memo.title, style: Theme.of(context).textTheme.titleMedium),
                      const SizedBox(height: 6),
                      Text(
                        memo.body,
                        maxLines: 2,
                        overflow: TextOverflow.ellipsis,
                        style: Theme.of(context).textTheme.bodyMedium,
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _MemoSheet extends StatefulWidget {
  const _MemoSheet({required this.memo});

  final _Memo memo;

  @override
  State<_MemoSheet> createState() => _MemoSheetState();
}

class _MemoSheetState extends State<_MemoSheet> {
  bool _acknowledged = false;

  @override
  Widget build(BuildContext context) {
    return DraggableScrollableSheet(
      initialChildSize: 0.65,
      maxChildSize: 0.9,
      minChildSize: 0.5,
      builder: (context, controller) {
        return ClipRRect(
          borderRadius: const BorderRadius.vertical(top: Radius.circular(32)),
          child: BackdropFilter(
            filter: ImageFilter.blur(sigmaX: 18, sigmaY: 18),
            child: Container(
              decoration: const BoxDecoration(
                gradient: LinearGradient(
                  colors: [Color(0xEEFFFFFF), Color(0x88FFFFFF)],
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
              ),
              child: TweenAnimationBuilder<Offset>(
                tween: Tween(begin: const Offset(0, 0.1), end: Offset.zero),
                duration: const Duration(milliseconds: 260),
                curve: Curves.easeInOut,
                builder: (context, offset, child) => Transform.translate(offset: Offset(0, offset.dy * 120), child: child),
                child: ListView(
                  controller: controller,
                  padding: const EdgeInsets.fromLTRB(24, 24, 24, 32),
                  children: [
                    Text(widget.memo.title, style: Theme.of(context).textTheme.titleLarge),
                    const SizedBox(height: 16),
                    Text(widget.memo.body, style: Theme.of(context).textTheme.bodyLarge),
                    const SizedBox(height: 24),
                    Container(
                      height: 160,
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(18),
                        color: Colors.white.withOpacity(0.6),
                      ),
                      child: const Center(child: Icon(Icons.image, size: 48, color: Colors.black26)),
                    ),
                    const SizedBox(height: 24),
                    AnimatedSwitcher(
                      duration: const Duration(milliseconds: 250),
                      transitionBuilder: (child, animation) => FadeTransition(opacity: animation, child: child),
                      child: _acknowledged
                          ? Row(
                              key: const ValueKey('ack'),
                              children: const [
                                Icon(Icons.check_circle, color: Colors.green),
                                SizedBox(width: 8),
                                Text('Acknowledged'),
                              ],
                            )
                          : ElevatedButton(
                              key: const ValueKey('btn'),
                              onPressed: () {
                                setState(() => _acknowledged = true);
                                Future.delayed(const Duration(milliseconds: 350), () {
                                  Navigator.of(context).pop(true);
                                });
                              },
                              child: const Text('Acknowledge'),
                            ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        );
      },
    );
  }
}

class _Memo {
  _Memo({required this.title, required this.unread, required this.body});

  final String title;
  final String body;
  bool unread;
}
