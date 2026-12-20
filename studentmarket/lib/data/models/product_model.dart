import '../../shared/enums/app_enums.dart';

class CategoryModel {
  const CategoryModel({
    required this.id,
    required this.name,
    required this.kind,
  });

  final String id;
  final String name;
  final ProductVisualKind kind;
}

class ProductModel {
  const ProductModel({
    required this.id,
    required this.storeId,
    required this.name,
    required this.description,
    required this.price,
    required this.categoryId,
    required this.stock,
    required this.isAvailable,
    required this.rating,
    required this.reviewCount,
    required this.visualKind,
    required this.accentHex,
    required this.createdAt,
    this.isFeatured = false,
    this.isPopular = false,
    this.condition = 'New',
    this.imageLabels = const ['Front View', 'Detail View', 'Packaging'],
  });

  final String id;
  final String storeId;
  final String name;
  final String description;
  final int price;
  final String categoryId;
  final int stock;
  final bool isAvailable;
  final double rating;
  final int reviewCount;
  final ProductVisualKind visualKind;
  final int accentHex;
  final DateTime createdAt;
  final bool isFeatured;
  final bool isPopular;
  final String condition;
  final List<String> imageLabels;

  bool get isInStock => isAvailable && stock > 0;
  bool get isLowStock => isAvailable && stock > 0 && stock <= 5;

  ProductModel copyWith({
    String? id,
    String? storeId,
    String? name,
    String? description,
    int? price,
    String? categoryId,
    int? stock,
    bool? isAvailable,
    double? rating,
    int? reviewCount,
    ProductVisualKind? visualKind,
    int? accentHex,
    DateTime? createdAt,
    bool? isFeatured,
    bool? isPopular,
    String? condition,
    List<String>? imageLabels,
  }) {
    return ProductModel(
      id: id ?? this.id,
      storeId: storeId ?? this.storeId,
      name: name ?? this.name,
      description: description ?? this.description,
      price: price ?? this.price,
      categoryId: categoryId ?? this.categoryId,
      stock: stock ?? this.stock,
      isAvailable: isAvailable ?? this.isAvailable,
      rating: rating ?? this.rating,
      reviewCount: reviewCount ?? this.reviewCount,
      visualKind: visualKind ?? this.visualKind,
      accentHex: accentHex ?? this.accentHex,
      createdAt: createdAt ?? this.createdAt,
      isFeatured: isFeatured ?? this.isFeatured,
      isPopular: isPopular ?? this.isPopular,
      condition: condition ?? this.condition,
      imageLabels: imageLabels ?? this.imageLabels,
    );
  }
}
