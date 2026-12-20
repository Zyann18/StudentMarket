import 'package:flutter_dotenv/flutter_dotenv.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:studentmarket/core/services/demo_auth_service.dart';
import 'package:studentmarket/data/models/product_model.dart';
import 'package:studentmarket/data/repositories/product_repository.dart';
import 'package:studentmarket/data/repositories/seller_repository.dart';
import 'package:studentmarket/shared/enums/app_enums.dart';

void main() {
  setUpAll(() {
    dotenv.testLoad(
      fileInput: '''
APP_ENV=mockup
DEMO_MODE=true
DEMO_BUYER_USERNAME=buyer@studentmarket.test
DEMO_BUYER_PASSWORD=Buyer123!
DEMO_SELLER_USERNAME=seller@studentmarket.test
DEMO_SELLER_PASSWORD=Seller123!
DEMO_ADMIN_USERNAME=admin@studentmarket.test
DEMO_ADMIN_PASSWORD=Admin123!
''',
    );
  });

  group('DemoAuthService', () {
    const authService = DemoAuthService();

    test('authenticates Buyer credentials', () {
      expect(
        authService.authenticate(
          username: 'buyer@studentmarket.test',
          password: 'Buyer123!',
        ),
        UserRole.buyer,
      );
    });

    test('authenticates Seller credentials', () {
      expect(
        authService.authenticate(
          username: 'seller@studentmarket.test',
          password: 'Seller123!',
        ),
        UserRole.seller,
      );
    });

    test('authenticates Admin credentials', () {
      expect(
        authService.authenticate(
          username: 'admin@studentmarket.test',
          password: 'Admin123!',
        ),
        UserRole.admin,
      );
    });

    test('rejects invalid credentials', () {
      expect(
        authService.authenticate(
          username: 'buyer@studentmarket.test',
          password: 'WrongPassword',
        ),
        isNull,
      );
    });
  });

  group('ProductRepository', () {
    test('prevents negative stock values', () {
      final repo = ProductRepository();
      final updated = repo.updateStock('prod_01', -5);
      expect(updated.stock, 0);
      expect(updated.isAvailable, isFalse);
    });

    test('adds and deletes products in local state', () {
      final repo = ProductRepository();
      final initialCount = repo.getAllProducts().length;
      final added = ProductModel(
        id: 'prod_test',
        storeId: 'store_kopi_kantin',
        name: 'Test Item',
        description: 'Local unit test product',
        price: 15000,
        categoryId: 'cat_other',
        stock: 3,
        isAvailable: true,
        rating: 5.0,
        reviewCount: 0,
        visualKind: ProductVisualKind.other,
        accentHex: 0xFFF47721,
        createdAt: DateTime(2026, 12, 20),
      );
      repo.addProduct(added);
      expect(repo.getAllProducts().length, initialCount + 1);
      repo.deleteProduct('prod_test');
      expect(repo.getAllProducts().length, initialCount);
    });
  });

  group('SellerRepository', () {
    test('approves and rejects pending store applications', () {
      final repo = SellerRepository();
      final approved = repo.verifyStore(
        storeId: 'store_gaya_kampus',
        status: VerificationStatus.approved,
      );
      expect(approved.verificationStatus, VerificationStatus.approved);

      final rejected = repo.verifyStore(
        storeId: 'store_gaya_kampus',
        status: VerificationStatus.rejected,
        rejectionReason: 'Document preview unclear',
      );
      expect(rejected.verificationStatus, VerificationStatus.rejected);
      expect(rejected.rejectionReason, 'Document preview unclear');
    });
  });
}
