import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/constants/app_colors.dart';
import '../../../core/responsive/breakpoints.dart';
import '../../../core/validators/form_validators.dart';
import '../../../providers/app_providers.dart';
import '../../../shared/widgets/common_widgets.dart';
import '../../../shared/widgets/status_badge.dart';
import '../../demo/role_switcher/demo_role_switcher.dart';

class SellerStoreView extends ConsumerStatefulWidget {
  const SellerStoreView({super.key});

  @override
  ConsumerState<SellerStoreView> createState() => _SellerStoreViewState();
}

class _SellerStoreViewState extends ConsumerState<SellerStoreView> {
  final _formKey = GlobalKey<FormState>();
  final _nameController = TextEditingController();
  final _descController = TextEditingController();
  final _phoneController = TextEditingController();
  final _emailController = TextEditingController();
  final _pickupController = TextEditingController();
  int _accentHex = 0xFFF47721;
  String? _loadedStoreId;

  static const List<int> _palettePresets = [
    0xFFF47721,
    0xFF2C6EB2,
    0xFF2E9B65,
    0xFF8C52B3,
    0xFFC97A10,
  ];

  @override
  void dispose() {
    _nameController.dispose();
    _descController.dispose();
    _phoneController.dispose();
    _emailController.dispose();
    _pickupController.dispose();
    super.dispose();
  }

  void _syncStoreFields() {
    final store = ref.read(activeSellerStoreProvider);
    if (store != null && _loadedStoreId != store.id) {
      _loadedStoreId = store.id;
      _nameController.text = store.name;
      _descController.text = store.description;
      _phoneController.text = store.contactPhone;
      _emailController.text = store.contactEmail;
      _pickupController.text = store.pickupLocation;
      _accentHex = store.accentHex;
    }
  }

  void _save() {
    if (!_formKey.currentState!.validate()) return;
    final store = ref.read(activeSellerStoreProvider);
    if (store == null) return;

    ref.read(storesProvider.notifier).updateStore(
          store.copyWith(
            name: _nameController.text.trim(),
            description: _descController.text.trim(),
            contactPhone: _phoneController.text.trim(),
            contactEmail: _emailController.text.trim(),
            pickupLocation: _pickupController.text.trim(),
            accentHex: _accentHex,
          ),
        );
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Store profile updated in local state.')),
    );
  }

  @override
  Widget build(BuildContext context) {
    final store = ref.watch(activeSellerStoreProvider);
    if (store == null) {
      return const EmptyStateView(
        icon: Icons.storefront_outlined,
        title: 'No store available',
        message: 'Switch to a verified Seller account to edit store details.',
      );
    }
    _syncStoreFields();

    return SingleChildScrollView(
      padding: AppBreakpoints.pagePadding(MediaQuery.sizeOf(context).width),
      child: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 760),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Container(
                padding: const EdgeInsets.all(20),
                decoration: BoxDecoration(
                  color: AppColors.white,
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(color: AppColors.border),
                ),
                child: Form(
                  key: _formKey,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          CircleAvatar(
                            radius: 26,
                            backgroundColor:
                                Color(_accentHex).withValues(alpha: 0.16),
                            child: Text(
                              store.initials,
                              style: TextStyle(
                                fontSize: 18,
                                fontWeight: FontWeight.w700,
                                color: Color(_accentHex),
                              ),
                            ),
                          ),
                          const SizedBox(width: 12),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  store.name,
                                  style: Theme.of(context).textTheme.titleLarge,
                                ),
                                StatusBadge.verification(
                                  store.verificationStatus,
                                ),
                              ],
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 16),
                      const Text(
                        'Store Emblem Color (Mock Image Preset)',
                        style: TextStyle(
                          fontSize: 12.5,
                          fontWeight: FontWeight.w500,
                          color: AppColors.textSecondary,
                        ),
                      ),
                      const SizedBox(height: 8),
                      Wrap(
                        spacing: 8,
                        children: _palettePresets
                            .map(
                              (hex) => ChoiceChip(
                                label: Container(
                                  width: 18,
                                  height: 18,
                                  decoration: BoxDecoration(
                                    color: Color(hex),
                                    shape: BoxShape.circle,
                                  ),
                                ),
                                selected: _accentHex == hex,
                                onSelected: (_) =>
                                    setState(() => _accentHex = hex),
                              ),
                            )
                            .toList(),
                      ),
                      const SizedBox(height: 16),
                      TextFormField(
                        controller: _nameController,
                        decoration:
                            const InputDecoration(labelText: 'Store Name'),
                        validator: (v) => FormValidators.requiredField(
                          v,
                          label: 'Store name',
                        ),
                      ),
                      const SizedBox(height: 12),
                      TextFormField(
                        controller: _descController,
                        maxLines: 3,
                        decoration:
                            const InputDecoration(labelText: 'Description'),
                        validator: (v) => FormValidators.requiredField(
                          v,
                          label: 'Description',
                        ),
                      ),
                      const SizedBox(height: 12),
                      TextFormField(
                        controller: _pickupController,
                        decoration:
                            const InputDecoration(labelText: 'Pickup Location'),
                        validator: (v) => FormValidators.requiredField(
                          v,
                          label: 'Pickup location',
                        ),
                      ),
                      const SizedBox(height: 12),
                      Row(
                        children: [
                          Expanded(
                            child: TextFormField(
                              controller: _phoneController,
                              decoration: const InputDecoration(
                                labelText: 'Contact Phone',
                              ),
                              validator: (v) => FormValidators.requiredField(
                                v,
                                label: 'Phone',
                              ),
                            ),
                          ),
                          const SizedBox(width: 10),
                          Expanded(
                            child: TextFormField(
                              controller: _emailController,
                              decoration: const InputDecoration(
                                labelText: 'Contact Email',
                              ),
                              validator: FormValidators.email,
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 18),
                      ElevatedButton(
                        onPressed: _save,
                        child: const Text('Save Store Profile'),
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 16),
              const DemoRoleSwitcher(),
            ],
          ),
        ),
      ),
    );
  }
}
