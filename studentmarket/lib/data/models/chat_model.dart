class ConversationModel {
  const ConversationModel({
    required this.id,
    required this.buyerUserId,
    required this.buyerName,
    required this.storeId,
    required this.storeName,
    required this.productName,
    required this.lastMessage,
    required this.lastMessageAt,
    this.unreadCount = 0,
  });

  final String id;
  final String buyerUserId;
  final String buyerName;
  final String storeId;
  final String storeName;
  final String productName;
  final String lastMessage;
  final DateTime lastMessageAt;
  final int unreadCount;

  ConversationModel copyWith({
    String? lastMessage,
    DateTime? lastMessageAt,
    int? unreadCount,
  }) {
    return ConversationModel(
      id: id,
      buyerUserId: buyerUserId,
      buyerName: buyerName,
      storeId: storeId,
      storeName: storeName,
      productName: productName,
      lastMessage: lastMessage ?? this.lastMessage,
      lastMessageAt: lastMessageAt ?? this.lastMessageAt,
      unreadCount: unreadCount ?? this.unreadCount,
    );
  }
}

class ChatMessageModel {
  const ChatMessageModel({
    required this.id,
    required this.conversationId,
    required this.senderUserId,
    required this.senderName,
    required this.text,
    required this.sentAt,
    required this.isFromBuyer,
  });

  final String id;
  final String conversationId;
  final String senderUserId;
  final String senderName;
  final String text;
  final DateTime sentAt;
  final bool isFromBuyer;
}
