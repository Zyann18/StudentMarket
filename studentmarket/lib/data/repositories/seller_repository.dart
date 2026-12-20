import '../../shared/enums/app_enums.dart';
import '../mock/mock_stores.dart';
import '../models/store_model.dart';

class SellerRepository {
  SellerRepository() : _stores = List.of(mockStores);

  final List<StoreModel> _stores;

  List<StoreModel> getAllStores() => List.unmodifiable(_stores);

  StoreModel? findById(String storeId) {
    for (final store in _stores) {
      if (store.id == storeId) return store;
    }
    return null;
  }

  StoreModel? findByOwner(String userId) {
    for (final store in _stores) {
      if (store.ownerUserId == userId) return store;
    }
    return null;
  }

  StoreModel submitApplication(StoreModel store) {
    final existing = _stores.indexWhere((s) => s.ownerUserId == store.ownerUserId);
    if (existing != -1) {
      _stores[existing] = store;
    } else {
      _stores.insert(0, store);
    }
    return store;
  }

  StoreModel updateStore(StoreModel store) {
    final index = _stores.indexWhere((s) => s.id == store.id);
    if (index == -1) throw StateError('Store not found: ${store.id}');
    _stores[index] = store;
    return store;
  }

  StoreModel verifyStore({
    required String storeId,
    required VerificationStatus status,
    String? rejectionReason,
  }) {
    final index = _stores.indexWhere((s) => s.id == storeId);
    if (index == -1) throw StateError('Store not found: $storeId');
    final updated = _stores[index].copyWith(
      verificationStatus: status,
      rejectionReason: status == VerificationStatus.rejected ? rejectionReason : null,
      clearRejectionReason: status != VerificationStatus.rejected,
    );
    _stores[index] = updated;
    return updated;
  }
}
