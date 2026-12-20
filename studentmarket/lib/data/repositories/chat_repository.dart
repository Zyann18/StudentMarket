import '../mock/mock_chats.dart';
import '../mock/mock_messages.dart';
import '../models/chat_model.dart';

class ChatRepository {
  ChatRepository()
      : _conversations = List.of(mockConversations),
        _messages = List.of(mockMessages);

  final List<ConversationModel> _conversations;
  final List<ChatMessageModel> _messages;

  List<ConversationModel> getAllConversations() =>
      List.unmodifiable(_conversations);

  List<ChatMessageModel> getAllMessages() => List.unmodifiable(_messages);

  ConversationModel ensureConversation({
    required String buyerUserId,
    required String buyerName,
    required String storeId,
    required String storeName,
    required String productName,
  }) {
    final existing = _conversations.where(
      (c) => c.buyerUserId == buyerUserId && c.storeId == storeId,
    );
    if (existing.isNotEmpty) return existing.first;

    final created = ConversationModel(
      id: 'conv_${DateTime.now().microsecondsSinceEpoch}',
      buyerUserId: buyerUserId,
      buyerName: buyerName,
      storeId: storeId,
      storeName: storeName,
      productName: productName,
      lastMessage: 'Conversation started regarding $productName.',
      lastMessageAt: DateTime.now(),
    );
    _conversations.insert(0, created);
    return created;
  }

  ChatMessageModel sendMessage({
    required String conversationId,
    required String senderUserId,
    required String senderName,
    required String text,
    required bool isFromBuyer,
  }) {
    final now = DateTime.now();
    final msg = ChatMessageModel(
      id: 'msg_${now.microsecondsSinceEpoch}',
      conversationId: conversationId,
      senderUserId: senderUserId,
      senderName: senderName,
      text: text.trim(),
      sentAt: now,
      isFromBuyer: isFromBuyer,
    );
    _messages.add(msg);

    final index = _conversations.indexWhere((c) => c.id == conversationId);
    if (index != -1) {
      final updated = _conversations[index].copyWith(
        lastMessage: msg.text,
        lastMessageAt: now,
        unreadCount: 0,
      );
      _conversations.removeAt(index);
      _conversations.insert(0, updated);
    }
    return msg;
  }

  void markRead(String conversationId) {
    final index = _conversations.indexWhere((c) => c.id == conversationId);
    if (index != -1) {
      _conversations[index] = _conversations[index].copyWith(unreadCount: 0);
    }
  }
}
