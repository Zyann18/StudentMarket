import 'package:flutter/material.dart';

class AppColors {
  AppColors._();

  // Brand palette
  static const Color primary = Color(0xFFF47721);
  static const Color primaryDark = Color(0xFFD95D13);
  static const Color primaryAccessible = Color(0xFFC24F0E);
  static const Color primaryLight = Color(0xFFFFF0E5);

  // Neutrals & surfaces
  static const Color white = Color(0xFFFFFFFF);
  static const Color background = Color(0xFFFFF8F3);
  static const Color surfaceSubtle = Color(0xFFFFF3EA);
  static const Color textPrimary = Color(0xFF252525);
  // Slightly deepened from #777777 to improve small-text legibility on #FFF8F3.
  static const Color textSecondary = Color(0xFF626262);
  static const Color textMuted = Color(0xFF777777);
  static const Color border = Color(0xFFEEEEEE);
  static const Color borderStrong = Color(0xFFE0D6CE);

  // Semantic colors
  static const Color success = Color(0xFF2E9B65);
  static const Color successLight = Color(0xFFE9F6EF);
  static const Color error = Color(0xFFD94A4A);
  static const Color errorLight = Color(0xFFFCECEC);
  static const Color warning = Color(0xFFC97A10);
  static const Color warningLight = Color(0xFFFFF4E0);
  static const Color info = Color(0xFF2C6EB2);
  static const Color infoLight = Color(0xFFEBF3FB);
}
