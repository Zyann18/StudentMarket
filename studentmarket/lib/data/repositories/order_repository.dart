import '../../shared/enums/app_enums.dart';
import '../mock/mock_orders.dart';
import '../models/order_model.dart';

class OrderRepository {
  OrderRepository() : _orders = List.of(mockOrders);

  final List<OrderModel> _orders;

  List<OrderModel> getAllOrders() => List.unmodifiable(_orders);

  OrderModel addOrder(OrderModel order) {
    _orders.insert(0, order);
    return order;
  }

  OrderModel updateOrderStatus(String orderId, OrderStatus status) {
    final index = _orders.indexWhere((o) => o.id == orderId);
    if (index == -1) throw StateError('Order not found: $orderId');
    final updated = _orders[index].copyWith(status: status);
    _orders[index] = updated;
    return updated;
  }
}
