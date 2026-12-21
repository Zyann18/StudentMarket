import '../../shared/enums/app_enums.dart';

class OrderModel {
  const OrderModel({
    required this.id,
    required this.storeId,
    required this.buyerUserId,
    required this.buyerName,
    required this.productId,
    required this.productName,
    required this.quantity,
    required this.unitPrice,
    required this.status,
    required this.pickupNote,
    required this.createdAt,
  });

  final String id;
  final String storeId;
  final String buyerUserId;
  final String buyerName;
  final String productId;
  final String productName;
  final int quantity;
  final int unitPrice;
  final OrderStatus status;
  final String pickupNote;
  final DateTime createdAt;

  int get totalAmount => quantity * unitPrice;

  OrderModel copyWith({
    OrderStatus? status,
    String? pickupNote,
  }) {
    return OrderModel(
      id: id,
      storeId: storeId,
      buyerUserId: buyerUserId,
      buyerName: buyerName,
      productId: productId,
      productName: productName,
      quantity: quantity,
      unitPrice: unitPrice,
      status: status ?? this.status,
      pickupNote: pickupNote ?? this.pickupNote,
      createdAt: createdAt,
    );
  }
}
