import 'package:flutter/material.dart';

class OnboardingScreen extends StatelessWidget {
  const OnboardingScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final textTheme = Theme.of(context).textTheme;
    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('Welcome to VidyaNexus', style: textTheme.headlineMedium),
              const SizedBox(height: 12),
              Text(
                'Complete a quick tour to personalise your dashboard and learn about attendance, memos, and maintenance tools.',
                style: textTheme.bodyLarge,
              ),
              const Spacer(),
              FilledButton(
                onPressed: () => Navigator.of(context).maybePop(),
                child: const Text('Start exploring'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
