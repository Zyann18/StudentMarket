import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/config/demo_config.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_constants.dart';
import '../../../core/responsive/breakpoints.dart';
import '../../../core/validators/form_validators.dart';
import '../../../providers/app_providers.dart';
import '../../../shared/enums/app_enums.dart';
import '../../../shared/widgets/brand_logo.dart';
import '../../../shared/widgets/status_badge.dart';

class LoginScreen extends ConsumerStatefulWidget {
  const LoginScreen({super.key});

  @override
  ConsumerState<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends ConsumerState<LoginScreen> {
  final _formKey = GlobalKey<FormState>();
  late final TextEditingController _usernameController;
  late final TextEditingController _passwordController;

  UserRole _selectedRole = UserRole.buyer;
  bool _obscurePassword = true;
  bool _rememberMe = true;
  bool _isSubmitting = false;

  @override
  void initState() {
    super.initState();
    final auth = ref.read(authProvider);
    _rememberMe = auth.rememberMe;
    final creds =
        ref.read(authRepositoryProvider).credentialsForRole(_selectedRole);
    _usernameController = TextEditingController(
      text: auth.lastAttemptedUsername.isNotEmpty
          ? auth.lastAttemptedUsername
          : creds.username,
    );
    _passwordController = TextEditingController(text: creds.password);
  }

  @override
  void dispose() {
    _usernameController.dispose();
    _passwordController.dispose();
    super.dispose();
  }

  void _onRoleChanged(UserRole? role) {
    if (role == null) return;
    final creds = ref.read(authRepositoryProvider).credentialsForRole(role);
    setState(() {
      _selectedRole = role;
      _usernameController.text = creds.username;
      _passwordController.text = creds.password;
    });
    ref.read(authProvider.notifier).clearError();
  }

  Future<void> _submit() async {
    if (!_formKey.currentState!.validate()) return;
    setState(() => _isSubmitting = true);

    final ok = await ref.read(authProvider.notifier).login(
          username: _usernameController.text,
          password: _passwordController.text,
          rememberMe: _rememberMe,
        );

    if (!mounted) return;
    setState(() => _isSubmitting = false);

    if (ok) {
      final role = ref.read(authProvider).activeRole!;
      context.go(role.homeRoute);
    }
  }

  void _showForgotPasswordDialog() {
    showDialog<void>(
      context: context,
      builder: (dialogContext) => AlertDialog(
        title: const Text('Forgot Password (Demo Mode)'),
        content: const Text(
          'Password reset is simulated in mockup mode. No email is sent.\n\n'
          'Use the "Login as" dropdown to reload the demo credentials from .env.local.',
        ),
        actions: [
          ElevatedButton(
            onPressed: () => Navigator.of(dialogContext).pop(),
            child: const Text('Close'),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final auth = ref.watch(authProvider);
    final isWide =
        MediaQuery.sizeOf(context).width >= AppBreakpoints.smallDesktop;

    final formCard = Container(
      constraints: const BoxConstraints(maxWidth: 440),
      padding: const EdgeInsets.all(28),
      decoration: BoxDecoration(
        color: AppColors.white,
        borderRadius: BorderRadius.circular(AppConstants.radiusLg),
        border: Border.all(color: AppColors.border),
      ),
      child: Form(
        key: _formKey,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          mainAxisSize: MainAxisSize.min,
          children: [
            Row(
              children: [
                const Expanded(
                  child: BrandLogo(size: 38, showTagline: true),
                ),
                StatusBadge.demoMode(),
              ],
            ),
            const SizedBox(height: 24),
            Text(
              'Sign in to StudentMarket',
              style: Theme.of(context).textTheme.headlineSmall,
            ),
            const SizedBox(height: 4),
            Text(
              'Select a demo role to load local credentials from .env.local, then press Login.',
              style: Theme.of(context).textTheme.bodySmall,
            ),
            const SizedBox(height: 20),
            DropdownButtonFormField<UserRole>(
              key: ValueKey(_selectedRole),
              initialValue: _selectedRole,
              decoration: const InputDecoration(
                labelText: 'Login as',
                prefixIcon: Icon(Icons.badge_outlined),
              ),
              items: UserRole.values
                  .map(
                    (role) => DropdownMenuItem<UserRole>(
                      value: role,
                      child: Text('${role.label} (${role.indonesianLabel})'),
                    ),
                  )
                  .toList(),
              onChanged: _onRoleChanged,
            ),
            const SizedBox(height: 14),
            TextFormField(
              controller: _usernameController,
              keyboardType: TextInputType.emailAddress,
              textInputAction: TextInputAction.next,
              decoration: const InputDecoration(
                labelText: 'Username',
                hintText: 'email@studentmarket.test',
                prefixIcon: Icon(Icons.person_outline_rounded),
              ),
              validator: FormValidators.email,
            ),
            const SizedBox(height: 14),
            TextFormField(
              controller: _passwordController,
              obscureText: _obscurePassword,
              textInputAction: TextInputAction.done,
              onFieldSubmitted: (_) => _submit(),
              decoration: InputDecoration(
                labelText: 'Password',
                prefixIcon: const Icon(Icons.lock_outline_rounded),
                suffixIcon: IconButton(
                  tooltip: _obscurePassword ? 'Show password' : 'Hide password',
                  icon: Icon(
                    _obscurePassword
                        ? Icons.visibility_outlined
                        : Icons.visibility_off_outlined,
                  ),
                  onPressed: () =>
                      setState(() => _obscurePassword = !_obscurePassword),
                ),
              ),
              validator: (v) =>
                  FormValidators.requiredField(v, label: 'Password'),
            ),
            const SizedBox(height: 10),
            Wrap(
              alignment: WrapAlignment.spaceBetween,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: [
                Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Checkbox(
                      value: _rememberMe,
                      activeColor: AppColors.primaryDark,
                      onChanged: (v) =>
                          setState(() => _rememberMe = v ?? true),
                    ),
                    const Text(
                      'Remember me',
                      style: TextStyle(fontSize: 13),
                    ),
                  ],
                ),
                TextButton(
                  onPressed: _showForgotPasswordDialog,
                  child: const Text('Forgot password?'),
                ),
              ],
            ),
            if (!DemoConfig.isConfigured) ...[
              const SizedBox(height: 8),
              Container(
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  color: AppColors.warningLight,
                  borderRadius: BorderRadius.circular(8),
                ),
                child: const Text(
                  'Warning: .env.local credentials were not loaded. Verify pubspec.yaml assets and restart.',
                  style: TextStyle(fontSize: 12, color: AppColors.warning),
                ),
              ),
            ],
            if (auth.errorMessage != null) ...[
              const SizedBox(height: 10),
              Container(
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  color: AppColors.errorLight,
                  borderRadius: BorderRadius.circular(8),
                  border: Border.all(
                    color: AppColors.error.withValues(alpha: 0.35),
                  ),
                ),
                child: Row(
                  children: [
                    const Icon(
                      Icons.error_outline_rounded,
                      size: 18,
                      color: AppColors.error,
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Text(
                        auth.errorMessage!,
                        style: const TextStyle(
                          fontSize: 12.5,
                          color: AppColors.error,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ],
            const SizedBox(height: 16),
            ElevatedButton(
              onPressed: _isSubmitting ? null : _submit,
              child: _isSubmitting
                  ? const SizedBox(
                      width: 20,
                      height: 20,
                      child: CircularProgressIndicator(
                        strokeWidth: 2,
                        color: AppColors.white,
                      ),
                    )
                  : const Text('Login'),
            ),
            const SizedBox(height: 12),
            const Text(
              'Demo only: credentials loaded locally from .env.local. '
              'No real backend or cloud authentication is connected.',
              textAlign: TextAlign.center,
              style: TextStyle(fontSize: 11.5, color: AppColors.textSecondary),
            ),
          ],
        ),
      ),
    );

    return Scaffold(
      backgroundColor: AppColors.background,
      body: SafeArea(
        child: Center(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(20),
            child: isWide
                ? ConstrainedBox(
                    constraints: const BoxConstraints(maxWidth: 960),
                    child: Row(
                      children: [
                        Expanded(
                          child: Padding(
                            padding: const EdgeInsets.only(right: 40),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                const BrandLogo(size: 52, showText: false),
                                const SizedBox(height: 20),
                                Text(
                                  'Trade safely inside your campus community.',
                                  style:
                                      Theme.of(context).textTheme.displaySmall,
                                ),
                                const SizedBox(height: 12),
                                Text(
                                  'One interactive mockup supporting Buyer, Seller, and Admin workflows with local mock repositories.',
                                  style: Theme.of(context)
                                      .textTheme
                                      .bodyLarge
                                      ?.copyWith(
                                        color: AppColors.textSecondary,
                                      ),
                                ),
                                const SizedBox(height: 24),
                                const _RoleSummaryRow(
                                  icon: Icons.shopping_bag_outlined,
                                  title: 'Buyer (Pembeli)',
                                  subtitle:
                                      'Search products, inspect verified sellers, chat, and submit ratings.',
                                ),
                                const SizedBox(height: 12),
                                const _RoleSummaryRow(
                                  icon: Icons.store_outlined,
                                  title: 'Seller (Penjual)',
                                  subtitle:
                                      'Manage listings, control stock levels, handle orders, and reply to buyers.',
                                ),
                                const SizedBox(height: 12),
                                const _RoleSummaryRow(
                                  icon: Icons.admin_panel_settings_outlined,
                                  title: 'Admin',
                                  subtitle:
                                      'Verify seller applications, monitor products, manage users, and resolve reports.',
                                ),
                              ],
                            ),
                          ),
                        ),
                        formCard,
                      ],
                    ),
                  )
                : formCard,
          ),
        ),
      ),
    );
  }
}

class _RoleSummaryRow extends StatelessWidget {
  const _RoleSummaryRow({
    required this.icon,
    required this.title,
    required this.subtitle,
  });

  final IconData icon;
  final String title;
  final String subtitle;

  @override
  Widget build(BuildContext context) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          width: 38,
          height: 38,
          decoration: BoxDecoration(
            color: AppColors.primaryLight,
            borderRadius: BorderRadius.circular(10),
          ),
          child: Icon(icon, size: 20, color: AppColors.primaryDark),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(title, style: Theme.of(context).textTheme.titleSmall),
              Text(subtitle, style: Theme.of(context).textTheme.bodySmall),
            ],
          ),
        ),
      ],
    );
  }
}
