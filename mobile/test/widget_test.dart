import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:vidya_nexus_mobile/widgets/text_fields_dialog.dart';

void main() {
  for (final submit in [true, false]) {
    testWidgets('text dialog ${submit ? "submits" : "cancels"} without disposal errors', (tester) async {
      Map<String, String>? result;
      await tester.pumpWidget(MaterialApp(home: Builder(builder: (context) {
        return Scaffold(body: TextButton(onPressed: () async {
          result = await showDialog<Map<String, String>>(context: context,
            builder: (_) => const TextFieldsDialog(title: 'Correction',
              labels: {'reason': 'Reason'}, action: 'Save'));
        }, child: const Text('Open')));
      })));
      await tester.tap(find.text('Open'));
      await tester.pumpAndSettle();
      await tester.enterText(find.byType(TextField), '  Verified correction  ');
      await tester.tap(find.text(submit ? 'Save' : 'Cancel'));
      await tester.pumpAndSettle();
      expect(result, submit ? {'reason': 'Verified correction'} : null);
      expect(find.byType(TextFieldsDialog), findsNothing);
      expect(tester.takeException(), isNull);
      await tester.tap(find.text('Open'));
      await tester.pumpAndSettle();
      expect(find.text('Verified correction'), findsNothing);
      await tester.tap(find.text('Cancel'));
      await tester.pumpAndSettle();
      expect(tester.takeException(), isNull);
    });
  }
}
