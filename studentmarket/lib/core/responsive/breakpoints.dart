import 'package:flutter/material.dart';

enum ScreenSizeClass { mobile, tablet, smallDesktop, desktop, largeDesktop }

class AppBreakpoints {
  AppBreakpoints._();

  static const double tablet = 600;
  static const double smallDesktop = 900;
  static const double desktop = 1200;
  static const double largeDesktop = 1600;

  static ScreenSizeClass classify(double width) {
    if (width < tablet) return ScreenSizeClass.mobile;
    if (width < smallDesktop) return ScreenSizeClass.tablet;
    if (width < desktop) return ScreenSizeClass.smallDesktop;
    if (width < largeDesktop) return ScreenSizeClass.desktop;
    return ScreenSizeClass.largeDesktop;
  }

  static bool isMobile(BuildContext context) =>
      MediaQuery.sizeOf(context).width < tablet;

  static bool isTablet(BuildContext context) {
    final w = MediaQuery.sizeOf(context).width;
    return w >= tablet && w < smallDesktop;
  }

  static bool isDesktop(BuildContext context) =>
      MediaQuery.sizeOf(context).width >= smallDesktop;

  static int productGridColumns(double width) {
    if (width < 340) return 1;
    if (width < tablet) return 2;
    if (width < smallDesktop) return 3;
    if (width < desktop) return 3;
    if (width < largeDesktop) return 4;
    return 5;
  }

  static int statsGridColumns(double width) {
    if (width < 520) return 2;
    if (width < desktop) return 3;
    return 4;
  }

  static EdgeInsets pagePadding(double width) {
    if (width < tablet) return const EdgeInsets.all(16);
    if (width < desktop) return const EdgeInsets.symmetric(horizontal: 24, vertical: 20);
    return const EdgeInsets.symmetric(horizontal: 32, vertical: 24);
  }
}
