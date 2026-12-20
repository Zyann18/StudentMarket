import '../models/product_model.dart';
import '../../shared/enums/app_enums.dart';

const List<CategoryModel> mockCategories = [
  CategoryModel(
    id: 'cat_food',
    name: 'Food and Beverages',
    kind: ProductVisualKind.food,
  ),
  CategoryModel(
    id: 'cat_fashion',
    name: 'Fashion',
    kind: ProductVisualKind.fashion,
  ),
  CategoryModel(
    id: 'cat_electronics',
    name: 'Electronics',
    kind: ProductVisualKind.electronics,
  ),
  CategoryModel(
    id: 'cat_books',
    name: 'Books',
    kind: ProductVisualKind.books,
  ),
  CategoryModel(
    id: 'cat_stationery',
    name: 'Stationery',
    kind: ProductVisualKind.stationery,
  ),
  CategoryModel(
    id: 'cat_accessories',
    name: 'Accessories',
    kind: ProductVisualKind.accessories,
  ),
  CategoryModel(
    id: 'cat_other',
    name: 'Other',
    kind: ProductVisualKind.other,
  ),
];
