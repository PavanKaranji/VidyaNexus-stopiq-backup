import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';
import '../../dataconnect-sdk/schoolerp.dart';
import '../../providers/auth_controller.dart';
import '../../providers/parent_workspace_controller.dart';
import '../../services/dataconnect_service/dataconnect_service.dart';
import '../../services/fee_receipt_pdf_service.dart';

class ParentProfileTab extends StatelessWidget {
  const ParentProfileTab({super.key});

  @override
  Widget build(BuildContext context) {
    final controller = Provider.of<AuthController>(context);
    final workspace = Provider.of<ParentWorkspaceController>(context);
    final user = controller.currentUser;

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        const CircleAvatar(
          radius: 50,
          backgroundColor: Colors.purple,
          child: Icon(Icons.family_restroom, size: 50, color: Colors.white),
        ),
        const SizedBox(height: 16),
        Text(
          user?.name ?? 'Parent Name',
          textAlign: TextAlign.center,
          style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
        ),
        Text(
          user?.phone ?? '+91 9876543210',
          textAlign: TextAlign.center,
          style: const TextStyle(color: Colors.grey),
        ),
        const SizedBox(height: 32),
        const Divider(),
        ListTile(
          leading: const Icon(Icons.payment),
          title: const Text('Fee Receipts'),
          subtitle: Text(
            workspace.selectedFeeReceipts.isEmpty
                ? 'No receipts issued yet'
                : '${workspace.selectedFeeReceipts.length} receipt${workspace.selectedFeeReceipts.length == 1 ? '' : 's'} available',
          ),
          trailing: const Icon(Icons.chevron_right),
          onTap:
              () => _showReceiptsSheet(
                context,
                workspace.selectedFeeReceipts,
                userId: user?.id,
              ),
        ),
        ListTile(
          leading: const Icon(Icons.contact_support),
          title: const Text('Contact School Admin'),
          trailing: const Icon(Icons.chevron_right),
          onTap: () {},
        ),
        ListTile(
          leading: const Icon(Icons.settings),
          title: const Text('App Settings'),
          trailing: const Icon(Icons.chevron_right),
          onTap: () {},
        ),
      ],
    );
  }

  void _showReceiptsSheet(
    BuildContext context,
    List<GetParentWorkspaceFeeReceipts> receipts, {
    required String? userId,
  }) {
    showModalBottomSheet<void>(
      context: context,
      showDragHandle: true,
      isScrollControlled: true,
      builder: (sheetContext) {
        return SafeArea(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
            child: receipts.isEmpty
                ? const _EmptyReceipts()
                : ListView.separated(
                    shrinkWrap: true,
                    itemCount: receipts.length,
                    separatorBuilder: (_, __) => const Divider(height: 1),
                    itemBuilder: (context, index) {
                      final receipt = receipts[index];
                      return ListTile(
                        contentPadding: EdgeInsets.zero,
                        leading: const CircleAvatar(
                          backgroundColor: Color(0xFFEDE9FE),
                          foregroundColor: Color(0xFF4F46E5),
                          child: Icon(Icons.picture_as_pdf_rounded),
                        ),
                        title: Text(
                          receipt.receiptNumber,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                        ),
                        subtitle: Text(
                          '${receipt.feeTitle} · ₹${receipt.paidAmount.toStringAsFixed(0)} · ${DateFormat('dd MMM yyyy').format(receipt.issuedAt.toDateTime())}',
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                        ),
                        trailing: FilledButton.icon(
                          onPressed: () async {
                            await _downloadReceipt(
                              sheetContext,
                              receipt,
                              userId: userId,
                            );
                          },
                          icon: const Icon(Icons.download_rounded, size: 18),
                          label: const Text('PDF'),
                        ),
                      );
                    },
                  ),
          ),
        );
      },
    );
  }

  Future<void> _downloadReceipt(
    BuildContext context,
    GetParentWorkspaceFeeReceipts receipt, {
    required String? userId,
  }) async {
    final messenger = ScaffoldMessenger.of(context);
    try {
      final file = await FeeReceiptPdfService.saveReceipt(receipt);
      final dataConnect = DataConnectService.instance;
      await dataConnect.markFeeReceiptDownloaded(receipt.id);
      if (userId != null) {
        await dataConnect.createNotification(
          userId: userId,
          title: 'Fee receipt downloaded',
          message: '${receipt.receiptNumber} PDF was downloaded on this device.',
          type: 'fee_receipt_downloaded',
          studentId: receipt.studentId,
          clickAction: 'fee_receipts',
          metadata:
              '{"receiptId":"${receipt.id}","receiptNumber":"${receipt.receiptNumber}"}',
        );
      }
      messenger.showSnackBar(
        SnackBar(content: Text('Receipt saved: ${file.path}')),
      );
    } catch (error) {
      messenger.showSnackBar(
        SnackBar(
          backgroundColor: Colors.red.shade700,
          content: Text('Could not download receipt: $error'),
        ),
      );
    }
  }
}

class _EmptyReceipts extends StatelessWidget {
  const _EmptyReceipts();

  @override
  Widget build(BuildContext context) {
    return const Padding(
      padding: EdgeInsets.symmetric(vertical: 32),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(Icons.receipt_long_rounded, size: 42, color: Color(0xFF4F46E5)),
          SizedBox(height: 12),
          Text(
            'No receipts issued yet',
            style: TextStyle(fontSize: 18, fontWeight: FontWeight.w800),
          ),
          SizedBox(height: 6),
          Text(
            'Paid fee receipts will appear here after the school records payment.',
            textAlign: TextAlign.center,
          ),
        ],
      ),
    );
  }
}
