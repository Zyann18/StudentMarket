import 'package:flutter/material.dart';

import '../../core/constants/app_colors.dart';
import '../../core/constants/app_constants.dart';
import '../../core/utils/formatters.dart';
import '../../data/models/product_model.dart';
import '../../data/models/store_model.dart';
import 'status_badge.dart';

class ProductVisualArt extends StatelessWidget {
  const ProductVisualArt({
    super.key,
    required this.product,
    this.aspectRatio = 4 / 3,
    this.iconSize = 42,
    this.label,
  });

  final ProductModel product;
  final double aspectRatio;
  final double iconSize;
  final String? label;

  @override
  Widget build(BuildContext context) {
    final accent = Color(product.accentHex);
    return AspectRatio(
      aspectRatio: aspectRatio,
      child: Container(
        decoration: BoxDecoration(
          color: accent.withValues(alpha: 0.11),
          borderRadius: const BorderRadius.vertical(
            top: Radius.circular(AppConstants.radiusMd),
          ),
        ),
        child: Stack(
          children: [
            Center(
              child: Container(
                width: iconSize * 1.55,
                height: iconSize * 1.55,
                decoration: BoxDecoration(
                  color: AppColors.white.withValues(alpha: 0.85),
                  borderRadius: BorderRadius.circular(18),
                  border: Border.all(color: accent.withValues(alpha: 0.22)),
                ),
                child: Icon(
                  product.visualKind.icon,
                  size: iconSize,
                  color: accent,
                ),
              ),
            ),
            if (product.condition != 'New')
              Positioned(
                top: 8,
                left: 8,
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 3),
                  decoration: BoxDecoration(
                    color: AppColors.white.withValues(alpha: 0.94),
                    borderRadius: BorderRadius.circular(6),
                    border: Border.all(color: AppColors.border),
                  ),
                  child: Text(
                    product.condition,
                    style: const TextStyle(
                      fontSize: 10.5,
                      fontWeight: FontWeight.w600,
                      color: AppColors.textPrimary,
                    ),
                  ),
                ),
              ),
            if (!product.isInStock)
              Positioned(
                top: 8,
                right: 8,
                child: const StatusBadge(
                  label: 'Out of Stock',
                  backgroundColor: AppColors.errorLight,
                  foregroundColor: AppColors.error,
                ),
              )
            else if (product.isLowStock)
              Positioned(
                top: 8,
                right: 8,
                child: StatusBadge(
                  label: '${product.stock} left',
                  backgroundColor: AppColors.warningLight,
                  foregroundColor: AppColors.warning,
                ),
              ),
            if (label != null)
              Positioned(
                bottom: 8,
                right: 8,
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                  decoration: BoxDecoration(
                    color: AppColors.textPrimary.withValues(alpha: 0.72),
                    borderRadius: BorderRadius.circular(6),
                  ),
                  child: Text(
                    label!,
                    style: const TextStyle(
                      color: AppColors.white,
                      fontSize: 10.5,
                      fontWeight: FontWeight.w500,
                    ),
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }
}

class ProductCard extends StatelessWidget {
  const ProductCard({
    super.key,
    required this.product,
    required this.store,
    required this.onTap,
  });

  final ProductModel product;
  final StoreModel? store;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Material(
      color: AppColors.white,
      borderRadius: BorderRadius.circular(AppConstants.radiusMd),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(AppConstants.radiusMd),
        child: Container(
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(AppConstants.radiusMd),
            border: Border.all(color: AppColors.border),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              ProductVisualArt(product: product, aspectRatio: 4 / 3, iconSize: 34),
              Expanded(
                child: Padding(
                  padding: const EdgeInsets.all(10),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        product.name,
                        maxLines: 2,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                          fontSize: 13.5,
                          fontWeight: FontWeight.w600,
                          color: AppColors.textPrimary,
                          height: 1.25,
                        ),
                      ),
                      const SizedBox(height: 6),
                      Text(
                        AppFormatters.currency(product.price),
                        style: const TextStyle(
                          fontSize: 14,
                          fontWeight: FontWeight.w700,
                          color: AppColors.primaryAccessible,
                        ),
                      ),
                      const Spacer(),
                      Row(
                        children: [
                          if (store != null) ...[
                            Expanded(
                              child: Row(
                                children: [
                                  if (store!.isVerified) ...[
                                    const Icon(
                                      Icons.verified_rounded,
                                      size: 13,
                                      color: AppColors.success,
                                    ),
                                    const SizedBox(width: 3),
                                  ],
                                  Expanded(
                                    child: Text(
                                      store!.name,
                                      maxLines: 1,
                                      overflow: TextOverflow.ellipsis,
                                      style: const TextStyle(
                                        fontSize: 11.5,
                                        color: AppColors.textSecondary,
                                      ),
                                    ),
                                  ),
                                ],
                              ),
                            ),
                            const SizedBox(width: 6),
                          ],
                          const Icon(
                            Icons.star_rounded,
                            size: 14,
                            color: AppColors.warning,
                          ),
                          const SizedBox(width: 2),
                          Text(
                            product.rating.toStringAsFixed(1),
                            style: const TextStyle(
                              fontSize: 11.5,
                              fontWeight: FontWeight.w600,
                              color: AppColors.textPrimary,
                            ),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
