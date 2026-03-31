import 'package:flutter/material.dart';

import '../theme/colors.dart';

class ParentHomeworkScreen extends StatelessWidget {
  const ParentHomeworkScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      body: const Center(
        child: Text('Homework', style: TextStyle(color: AppColors.text)),
      ),
    );
  }
}
