class FormValidators {
  FormValidators._();

  static String? requiredField(String? value, {String label = 'This field'}) {
    if (value == null || value.trim().isEmpty) {
      return '$label is required.';
    }
    return null;
  }

  static String? email(String? value) {
    final text = value?.trim() ?? '';
    if (text.isEmpty) return 'Username or email is required.';
    if (!text.contains('@') || !text.contains('.')) {
      return 'Enter a valid email address.';
    }
    return null;
  }

  static String? positiveInt(String? value, {String label = 'Value'}) {
    final text = value?.trim() ?? '';
    if (text.isEmpty) return '$label is required.';
    final parsed = int.tryParse(text);
    if (parsed == null || parsed <= 0) {
      return '$label must be greater than 0.';
    }
    return null;
  }

  static String? nonNegativeInt(String? value, {String label = 'Stock'}) {
    final text = value?.trim() ?? '';
    if (text.isEmpty) return '$label is required.';
    final parsed = int.tryParse(text);
    if (parsed == null || parsed < 0) {
      return '$label cannot be negative.';
    }
    return null;
  }
}
