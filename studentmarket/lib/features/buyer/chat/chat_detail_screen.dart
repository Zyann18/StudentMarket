import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/constants/app_colors.dart';
import '../../../core/utils/formatters.dart';
import '../../../data/models/chat_model.dart';
import '../../../providers/app_providers.dart';
import '../../../shared/widgets/common_widgets.dart';

class ChatDetailScreen extends ConsumerStatefulWidget {
  const ChatDetailScreen({
    super.key,
    required this.conversationId,
    required this.asBuyer,
  });

  final String conversationId;
  final bool asBuyer;

  @override
  ConsumerState<ChatDetailScreen> createState() => _ChatDetailScreenState();
}

class _ChatDetailScreenState extends ConsumerState<ChatDetailScreen> {
  final _messageController = TextEditingController();
  final _scrollController = ScrollController();

  @override
  void dispose() {
    _messageController.dispose();
    _scrollController.dispose();
    super.dispose();
  }

  ConversationModel? _findConversation(List<ConversationModel> list) {
    for (final c in list) {
      if (c.id == widget.conversationId) return c;
    }
    return null;
  }

  void _send() {
    final text = _messageController.text.trim();
    if (text.isEmpty) return;
    final user = ref.read(authProvider).user;
    if (user == null) return;

    ref.read(chatProvider.notifier).sendMessage(
          conversationId: widget.conversationId,
          senderUserId: user.id,
          senderName: user.name,
          text: text,
          isFromBuyer: widget.asBuyer,
        );
    _messageController.clear();

    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (_scrollController.hasClients) {
        _scrollController.animateTo(
          _scrollController.position.maxScrollExtent,
          duration: const Duration(milliseconds: 220),
          curve: Curves.easeOut,
        );
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    final chatState = ref.watch(chatProvider);
    final conv = _findConversation(chatState.conversations);
    if (conv == null) {
      return Scaffold(
        appBar: AppBar(title: const Text('Chat')),
        body: const EmptyStateView(
          icon: Icons.chat_outlined,
          title: 'Conversation unavailable',
          message: 'This conversation is not present in local mock history.',
        ),
      );
    }

    final messages = chatState.messagesFor(widget.conversationId);
    final title = widget.asBuyer ? conv.storeName : conv.buyerName;

    return Scaffold(
      appBar: AppBar(
        title: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(title, overflow: TextOverflow.ellipsis),
            Text(
              conv.productName,
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(
                fontSize: 12,
                fontWeight: FontWeight.w400,
                color: AppColors.textSecondary,
              ),
            ),
          ],
        ),
      ),
      body: SafeArea(
        child: Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 880),
            child: Column(
              children: [
                Expanded(
                  child: messages.isEmpty
                      ? const EmptyStateView(
                          icon: Icons.mark_chat_unread_outlined,
                          title: 'Start the conversation',
                          message:
                              'Messages sent here are stored locally in memory during this demo session.',
                        )
                      : ListView.builder(
                          controller: _scrollController,
                          padding: const EdgeInsets.all(16),
                          itemCount: messages.length,
                          itemBuilder: (context, index) {
                            final msg = messages[index];
                            final isMine = widget.asBuyer
                                ? msg.isFromBuyer
                                : !msg.isFromBuyer;
                            return Align(
                              alignment: isMine
                                  ? Alignment.centerRight
                                  : Alignment.centerLeft,
                              child: Container(
                                constraints:
                                    const BoxConstraints(maxWidth: 520),
                                margin: const EdgeInsets.only(bottom: 10),
                                padding: const EdgeInsets.symmetric(
                                  horizontal: 14,
                                  vertical: 10,
                                ),
                                decoration: BoxDecoration(
                                  color: isMine
                                      ? AppColors.primaryDark
                                      : AppColors.white,
                                  borderRadius: BorderRadius.circular(14),
                                  border: isMine
                                      ? null
                                      : Border.all(color: AppColors.border),
                                ),
                                child: Column(
                                  crossAxisAlignment: isMine
                                      ? CrossAxisAlignment.end
                                      : CrossAxisAlignment.start,
                                  children: [
                                    Text(
                                      msg.text,
                                      style: TextStyle(
                                        color: isMine
                                            ? AppColors.white
                                            : AppColors.textPrimary,
                                      ),
                                    ),
                                    const SizedBox(height: 4),
                                    Text(
                                      AppFormatters.time(msg.sentAt),
                                      style: TextStyle(
                                        fontSize: 10.5,
                                        color: isMine
                                            ? AppColors.white
                                                .withValues(alpha: 0.85)
                                            : AppColors.textSecondary,
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                            );
                          },
                        ),
                ),
                Container(
                  padding: const EdgeInsets.all(12),
                  decoration: const BoxDecoration(
                    color: AppColors.white,
                    border: Border(top: BorderSide(color: AppColors.border)),
                  ),
                  child: Row(
                    children: [
                      Expanded(
                        child: TextField(
                          controller: _messageController,
                          textInputAction: TextInputAction.send,
                          onSubmitted: (_) => _send(),
                          decoration: const InputDecoration(
                            hintText: 'Write a message (simulated local chat)...',
                          ),
                        ),
                      ),
                      const SizedBox(width: 8),
                      ElevatedButton.icon(
                        onPressed: _send,
                        icon: const Icon(Icons.send_rounded, size: 18),
                        label: const Text('Send'),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
