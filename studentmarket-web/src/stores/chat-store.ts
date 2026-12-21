"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { INITIAL_CONVERSATIONS } from "@/data/chats";
import { INITIAL_MESSAGES } from "@/data/messages";
import { STORAGE_KEYS } from "@/lib/constants";
import type { ChatMessage, Conversation } from "@/types";

interface ChatState {
  conversations: Conversation[];
  messages: ChatMessage[];
  ensureConversation: (params: {
    buyerUserId: string;
    buyerName: string;
    sellerId: string;
    storeName: string;
    productName: string;
  }) => Conversation;
  sendMessage: (params: {
    conversationId: string;
    senderUserId: string;
    senderName: string;
    text: string;
    isFromBuyer: boolean;
  }) => void;
  markRead: (conversationId: string) => void;
  reset: () => void;
}

const BUYER_AUTO_REPLIES = [
  "Thanks for the quick update. I will swing by during class break.",
  "Noted! Is it fine if I confirm pickup 15 minutes before arriving?",
  "Sounds good, see you at the campus pickup spot.",
];

const SELLER_AUTO_REPLIES = [
  "Thanks for reaching out! Yes, the item is still available for campus pickup.",
  "Sure, I can hold it for you until your next class break.",
  "Feel free to drop by the pickup point and send a quick ping when you arrive.",
];

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      conversations: INITIAL_CONVERSATIONS,
      messages: INITIAL_MESSAGES,
      ensureConversation: ({
        buyerUserId,
        buyerName,
        sellerId,
        storeName,
        productName,
      }) => {
        const existing = get().conversations.find(
          (c) => c.buyerUserId === buyerUserId && c.sellerId === sellerId
        );
        if (existing) return existing;
        const created: Conversation = {
          id: `conv_${Date.now()}`,
          buyerUserId,
          buyerName,
          sellerId,
          storeName,
          productName,
          lastMessage: `Started inquiry about ${productName}`,
          lastMessageAt: new Date().toISOString(),
          unreadCount: 0,
        };
        set((state) => ({
          conversations: [created, ...state.conversations],
        }));
        return created;
      },
      sendMessage: ({
        conversationId,
        senderUserId,
        senderName,
        text,
        isFromBuyer,
      }) => {
        const trimmed = text.trim();
        if (!trimmed) return;
        const now = new Date().toISOString();
        const message: ChatMessage = {
          id: `msg_${Date.now()}`,
          conversationId,
          senderUserId,
          senderName,
          text: trimmed,
          sentAt: now,
          isFromBuyer,
        };
        set((state) => {
          const target = state.conversations.find((c) => c.id === conversationId);
          const rest = state.conversations.filter((c) => c.id !== conversationId);
          const updated: Conversation[] = target
            ? [
                {
                  ...target,
                  lastMessage: trimmed,
                  lastMessageAt: now,
                  unreadCount: 0,
                },
                ...rest,
              ]
            : state.conversations;
          return {
            messages: [...state.messages, message],
            conversations: updated,
          };
        });

        // Simulated reply so presentations feel interactive without a backend.
        setTimeout(() => {
          const conv = get().conversations.find((c) => c.id === conversationId);
          if (!conv) return;
          const pool = isFromBuyer ? SELLER_AUTO_REPLIES : BUYER_AUTO_REPLIES;
          const replyText = pool[get().messages.length % pool.length];
          const replyNow = new Date().toISOString();
          const reply: ChatMessage = {
            id: `msg_auto_${Date.now()}`,
            conversationId,
            senderUserId: isFromBuyer ? conv.sellerId : conv.buyerUserId,
            senderName: isFromBuyer ? conv.storeName : conv.buyerName,
            text: replyText,
            sentAt: replyNow,
            isFromBuyer: !isFromBuyer,
          };
          set((state) => ({
            messages: [...state.messages, reply],
            conversations: state.conversations.map((c) =>
              c.id === conversationId
                ? { ...c, lastMessage: replyText, lastMessageAt: replyNow }
                : c
            ),
          }));
        }, 700);
      },
      markRead: (conversationId) =>
        set((state) => ({
          conversations: state.conversations.map((c) =>
            c.id === conversationId ? { ...c, unreadCount: 0 } : c
          ),
        })),
      reset: () =>
        set({
          conversations: INITIAL_CONVERSATIONS,
          messages: INITIAL_MESSAGES,
        }),
    }),
    { name: STORAGE_KEYS.chat }
  )
);
