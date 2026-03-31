import 'package:flutter/material.dart';

import '../theme/colors.dart';

class TeacherAssignmentsScreen extends StatelessWidget {
  const TeacherAssignmentsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      body: const Center(
        child: Text('Assignments', style: TextStyle(color: AppColors.text)),
      ),
    );
  }
}
