import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/constants/app_colors.dart';
import '../../../core/responsive/breakpoints.dart';
import '../../../core/validators/form_validators.dart';
import '../../../data/models/store_model.dart';
import '../../../providers/app_providers.dart';
import '../../../shared/enums/app_enums.dart';

class SellerRegistrationScreen extends ConsumerStatefulWidget {
  const SellerRegistrationScreen({super.key});

  @override
  ConsumerState<SellerRegistrationScreen> createState() =>
      _SellerRegistrationScreenState();
}

class _SellerRegistrationScreenState
    extends ConsumerState<SellerRegistrationScreen> {
  final _formKey = GlobalKey<FormState>();
  final _storeNameController = TextEditingController();
  final _descriptionController = TextEditingController();
  final _pickupController = TextEditingController();
  final _phoneController = TextEditingController();
  String _categoryFocus = 'Food and Beverages';

  @override
  void initState() {
    super.initState();
    final user = ref.read(authProvider).user;
    if (user != null) {
      _phoneController.text = user.phone;
    }
  }

  @override
  void dispose() {
    _storeNameController.dispose();
    _descriptionController.dispose();
    _pickupController.dispose();
    _phoneController.dispose();
    super.dispose();
  }

  void _submit() {
    if (!_formKey.currentState!.validate()) return;
    final user = ref.read(authProvider).user;
    if (user == null) return;

    final store = StoreModel(
      id: 'store_app_${DateTime.now().millisecondsSinceEpoch % 10000}',
      ownerUserId: user.id,
      ownerName: user.name,
      name: _storeNameController.text.trim(),
      description: _descriptionController.text.trim(),
      categoryFocus: _categoryFocus,
      contactPhone: _phoneController.text.trim(),
      contactEmail: user.email,
      pickupLocation: _pickupController.text.trim(),
      verificationStatus: VerificationStatus.pending,
      rating: 0.0,
      totalCompletedOrders: 0,
      submittedAt: DateTime.now(),
      accentHex: 0xFFF47721,
    );

    ref.read(storesProvider.notifier).submitApplication(store);

    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
        content: Text(
          'Application submitted with status Pending. Review it inside Admin > Sellers.',
        ),
      ),
    );
    context.pop();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Seller Registration')),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: AppBreakpoints.pagePadding(MediaQuery.sizeOf(context).width),
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 640),
              child: Container(
                padding: const EdgeInsets.all(24),
                decoration: BoxDecoration(
                  color: AppColors.white,
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(color: AppColors.border),
                ),
                child: Form(
                  key: _formKey,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      Text(
                        'Apply to sell on campus',
                        style: Theme.of(context).textTheme.headlineSmall,
                      ),
                      const SizedBox(height: 6),
                      Text(
                        'This application is stored in local mock state and immediately visible to Admin for verification.',
                        style: Theme.of(context).textTheme.bodySmall,
                      ),
                      const SizedBox(height: 20),
                      TextFormField(
                        controller: _storeNameController,
                        decoration: const InputDecoration(
                          labelText: 'Store Name',
                          hintText: 'Your campus store name',
                        ),
                        validator: (v) => FormValidators.requiredField(
                          v,
                          label: 'Store name',
                        ),
                      ),
                      const SizedBox(height: 14),
                      DropdownButtonFormField<String>(
                        key: ValueKey(_categoryFocus),
                        initialValue: _categoryFocus,
                        decoration: const InputDecoration(
                          labelText: 'Primary Category',
                        ),
                        items: const [
                          DropdownMenuItem(
                            value: 'Food and Beverages',
                            child: Text('Food and Beverages'),
                          ),
                          DropdownMenuItem(
                            value: 'Fashion',
                            child: Text('Fashion'),
                          ),
                          DropdownMenuItem(
                            value: 'Electronics',
                            child: Text('Electronics'),
                          ),
                          DropdownMenuItem(
                            value: 'Books',
                            child: Text('Books'),
                          ),
                          DropdownMenuItem(
                            value: 'Stationery',
                            child: Text('Stationery'),
                          ),
                          DropdownMenuItem(
                            value: 'Accessories',
                            child: Text('Accessories'),
                          ),
                          DropdownMenuItem(
                            value: 'Other',
                            child: Text('Other'),
                          ),
                        ],
                        onChanged: (v) {
                          if (v != null) setState(() => _categoryFocus = v);
                        },
                      ),
                      const SizedBox(height: 14),
                      TextFormField(
                        controller: _descriptionController,
                        maxLines: 3,
                        decoration: const InputDecoration(
                          labelText: 'Store Description',
                          hintText: 'Describe the products you plan to sell',
                        ),
                        validator: (v) => FormValidators.requiredField(
                          v,
                          label: 'Description',
                        ),
                      ),
                      const SizedBox(height: 14),
                      TextFormField(
                        controller: _pickupController,
                        decoration: const InputDecoration(
                          labelText: 'Campus Pickup Location',
                          hintText: 'e.g., Lobby Gedung C',
                        ),
                        validator: (v) => FormValidators.requiredField(
                          v,
                          label: 'Pickup location',
                        ),
                      ),
                      const SizedBox(height: 14),
                      TextFormField(
                        controller: _phoneController,
                        decoration: const InputDecoration(
                          labelText: 'Contact Phone',
                        ),
                        validator: (v) =>
                            FormValidators.requiredField(v, label: 'Phone'),
                      ),
                      const SizedBox(height: 18),
                      Container(
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          color: AppColors.background,
                          borderRadius: BorderRadius.circular(10),
                          border: Border.all(color: AppColors.border),
                        ),
                        child: const Row(
                          children: [
                            Icon(
                              Icons.description_outlined,
                              color: AppColors.primaryDark,
                            ),
                            SizedBox(width: 10),
                            Expanded(
                              child: Text(
                                'Demo verification documents (KTM & Active Enrollment Proof) are automatically attached as mock previews.',
                                style: TextStyle(fontSize: 12.5),
                              ),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(height: 20),
                      ElevatedButton(
                        onPressed: _submit,
                        child: const Text('Submit Application'),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
