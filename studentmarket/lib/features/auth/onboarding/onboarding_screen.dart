import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_constants.dart';
import '../../../providers/app_providers.dart';
import '../../../shared/widgets/brand_logo.dart';

class _OnboardingSlide {
  const _OnboardingSlide({
    required this.icon,
    required this.secondaryIcon,
    required this.title,
    required this.description,
    required this.tint,
  });

  final IconData icon;
  final IconData secondaryIcon;
  final String title;
  final String description;
  final Color tint;
}

const List<_OnboardingSlide> _slides = [
  _OnboardingSlide(
    icon: Icons.manage_search_rounded,
    secondaryIcon: Icons.menu_book_rounded,
    title: 'Discover products from your campus',
    description:
        'Browse textbooks, campus snacks, lab gear, and stationery listed by fellow students across faculties.',
    tint: AppColors.primary,
  ),
  _OnboardingSlide(
    icon: Icons.chat_bubble_outline_rounded,
    secondaryIcon: Icons.verified_rounded,
    title: 'Connect with student sellers',
    description:
        'Check seller verification status, view store ratings, and message sellers directly to arrange campus pickup.',
    tint: AppColors.success,
  ),
  _OnboardingSlide(
    icon: Icons.storefront_rounded,
    secondaryIcon: Icons.inventory_2_outlined,
    title: 'Sell products within your university community',
    description:
        'Submit a store application as a buyer, get verified by campus admins, and manage products, stock, and orders.',
    tint: AppColors.info,
  ),
];

class OnboardingScreen extends ConsumerStatefulWidget {
  const OnboardingScreen({super.key});

  @override
  ConsumerState<OnboardingScreen> createState() => _OnboardingScreenState();
}

class _OnboardingScreenState extends ConsumerState<OnboardingScreen> {
  final PageController _controller = PageController();
  int _index = 0;

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  Future<void> _finish() async {
    await ref.read(authProvider.notifier).completeOnboarding();
    if (mounted) context.go('/login');
  }

  void _next() {
    if (_index < _slides.length - 1) {
      _controller.nextPage(
        duration: const Duration(milliseconds: 260),
        curve: Curves.easeOut,
      );
    } else {
      _finish();
    }
  }

  @override
  Widget build(BuildContext context) {
    final isLast = _index == _slides.length - 1;

    return Scaffold(
      backgroundColor: AppColors.background,
      body: SafeArea(
        child: Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 640),
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                children: [
                  Row(
                    children: [
                      const BrandLogo(size: 32),
                      const Spacer(),
                      TextButton(
                        onPressed: _finish,
                        child: const Text('Skip'),
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
                  Expanded(
                    child: PageView.builder(
                      controller: _controller,
                      itemCount: _slides.length,
                      onPageChanged: (i) => setState(() => _index = i),
                      itemBuilder: (context, i) {
                        final slide = _slides[i];
                        return Column(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            Container(
                              width: 210,
                              height: 170,
                              decoration: BoxDecoration(
                                color: slide.tint.withValues(alpha: 0.1),
                                borderRadius:
                                    BorderRadius.circular(AppConstants.radiusXl),
                                border: Border.all(
                                  color: slide.tint.withValues(alpha: 0.22),
                                ),
                              ),
                              child: Stack(
                                alignment: Alignment.center,
                                children: [
                                  Icon(
                                    slide.icon,
                                    size: 74,
                                    color: slide.tint,
                                  ),
                                  Positioned(
                                    bottom: 20,
                                    right: 24,
                                    child: Container(
                                      padding: const EdgeInsets.all(10),
                                      decoration: BoxDecoration(
                                        color: AppColors.white,
                                        borderRadius: BorderRadius.circular(12),
                                        border: Border.all(color: AppColors.border),
                                      ),
                                      child: Icon(
                                        slide.secondaryIcon,
                                        size: 22,
                                        color: slide.tint,
                                      ),
                                    ),
                                  ),
                                ],
                              ),
                            ),
                            const SizedBox(height: 32),
                            Text(
                              slide.title,
                              textAlign: TextAlign.center,
                              style: Theme.of(context).textTheme.headlineMedium,
                            ),
                            const SizedBox(height: 12),
                            ConstrainedBox(
                              constraints: const BoxConstraints(maxWidth: 440),
                              child: Text(
                                slide.description,
                                textAlign: TextAlign.center,
                                style: Theme.of(context)
                                    .textTheme
                                    .bodyLarge
                                    ?.copyWith(color: AppColors.textSecondary),
                              ),
                            ),
                          ],
                        );
                      },
                    ),
                  ),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: List.generate(
                      _slides.length,
                      (i) => AnimatedContainer(
                        duration: const Duration(milliseconds: 200),
                        margin: const EdgeInsets.symmetric(horizontal: 4),
                        width: _index == i ? 24 : 8,
                        height: 8,
                        decoration: BoxDecoration(
                          color: _index == i
                              ? AppColors.primaryDark
                              : AppColors.borderStrong,
                          borderRadius: BorderRadius.circular(4),
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(height: 24),
                  SizedBox(
                    width: double.infinity,
                    child: ElevatedButton(
                      onPressed: _next,
                      child: Text(isLast ? 'Get Started' : 'Next'),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
