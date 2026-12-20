import '../mock/mock_categories.dart';
import '../mock/mock_products.dart';
import '../mock/mock_reviews.dart';
import '../models/product_model.dart';
import '../models/review_model.dart';

class ProductRepository {
  ProductRepository()
      : _products = List.of(mockProducts),
        _reviews = List.of(mockReviews);

  final List<ProductModel> _products;
  final List<ReviewModel> _reviews;

  List<CategoryModel> getCategories() => mockCategories;

  List<ProductModel> getAllProducts() => List.unmodifiable(_products);

  List<ReviewModel> getAllReviews() => List.unmodifiable(_reviews);

  List<ReviewModel> getReviewsForProduct(String productId) =>
      _reviews.where((r) => r.productId == productId).toList()
        ..sort((a, b) => b.createdAt.compareTo(a.createdAt));

  ProductModel addProduct(ProductModel product) {
    _products.insert(0, product);
    return product;
  }

  ProductModel updateProduct(ProductModel product) {
    final index = _products.indexWhere((p) => p.id == product.id);
    if (index == -1) throw StateError('Product not found: ${product.id}');
    _products[index] = product;
    return product;
  }

  void deleteProduct(String productId) {
    _products.removeWhere((p) => p.id == productId);
  }

  ProductModel updateStock(String productId, int newStock) {
    final safeStock = newStock < 0 ? 0 : newStock;
    final index = _products.indexWhere((p) => p.id == productId);
    if (index == -1) throw StateError('Product not found: $productId');
    final current = _products[index];
    final updated = current.copyWith(
      stock: safeStock,
      isAvailable: safeStock > 0 ? current.isAvailable : false,
    );
    _products[index] = updated;
    return updated;
  }

  ReviewModel addReview(ReviewModel review) {
    _reviews.insert(0, review);
    final productReviews =
        _reviews.where((r) => r.productId == review.productId).toList();
    final avg = productReviews.fold<int>(0, (sum, r) => sum + r.rating) /
        productReviews.length;
    final index = _products.indexWhere((p) => p.id == review.productId);
    if (index != -1) {
      _products[index] = _products[index].copyWith(
        rating: double.parse(avg.toStringAsFixed(1)),
        reviewCount: productReviews.length,
      );
    }
    return review;
  }
}
