import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/constants/app_colors.dart';
import '../../../core/responsive/breakpoints.dart';
import '../../../core/utils/formatters.dart';
import '../../../providers/app_providers.dart';
import '../../../shared/widgets/common_widgets.dart';

class BuyerChatListView extends ConsumerWidget {
  const BuyerChatListView({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final user = ref.watch(authProvider).user;
    final conversations = ref.watch(chatProvider).conversations.where((c) {
      if (user == null) return true;
      return c.buyerUserId == user.id;
    }).toList();

    return Padding(
      padding: AppBreakpoints.pagePadding(MediaQuery.sizeOf(context).width),
      child: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 880),
          child: conversations.isEmpty
              ? const EmptyStateView(
                  icon: Icons.chat_bubble_outline_rounded,
                  title: 'No conversations yet',
                  message:
                      'Open any product detail page and tap Chat Seller to start a local simulated conversation.',
                )
              : ListView.separated(
                  itemCount: conversations.length,
                  separatorBuilder: (_, __) => const SizedBox(height: 10),
                  itemBuilder: (context, index) {
                    final conv = conversations[index];
                    return Material(
                      color: AppColors.white,
                      borderRadius: BorderRadius.circular(12),
                      child: ListTile(
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(12),
                          side: const BorderSide(color: AppColors.border),
                        ),
                        leading: CircleAvatar(
                          backgroundColor: AppColors.primaryLight,
                          child: Text(
                            conv.storeName.substring(0, 1).toUpperCase(),
                            style: const TextStyle(
                              fontWeight: FontWeight.w700,
                              color: AppColors.primaryAccessible,
                            ),
                          ),
                        ),
                        title: Row(
                          children: [
                            Expanded(
                              child: Text(
                                conv.storeName,
                                overflow: TextOverflow.ellipsis,
                                style: const TextStyle(
                                  fontWeight: FontWeight.w600,
                                ),
                              ),
                            ),
                            Text(
                              AppFormatters.relativeTime(conv.lastMessageAt),
                              style: Theme.of(context).textTheme.bodySmall,
                            ),
                          ],
                        ),
                        subtitle: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              conv.productName,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: const TextStyle(
                                fontSize: 11.5,
                                fontWeight: FontWeight.w600,
                                color: AppColors.primaryAccessible,
                              ),
                            ),
                            Text(
                              conv.lastMessage,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                            ),
                          ],
                        ),
                        trailing: conv.unreadCount > 0
                            ? CircleAvatar(
                                radius: 10,
                                backgroundColor: AppColors.primaryDark,
                                child: Text(
                                  '${conv.unreadCount}',
                                  style: const TextStyle(
                                    color: AppColors.white,
                                    fontSize: 11,
                                  ),
                                ),
                              )
                            : const Icon(Icons.chevron_right_rounded),
                        onTap: () {
                          ref.read(chatProvider.notifier).markRead(conv.id);
                          context.push('/buyer/chat/${conv.id}');
                        },
                      ),
                    );
                  },
                ),
        ),
      ),
    );
  }
}
