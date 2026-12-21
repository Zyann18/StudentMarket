"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MessageSquare, Send } from "lucide-react";
import { EmptyState } from "@/components/shared/common-blocks";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formatTime, getInitials } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { useChatStore } from "@/stores/chat-store";

function BuyerChatContent() {
  const searchParams = useSearchParams();
  const user = useAuthStore((s) => s.user);
  const { conversations, messages, sendMessage, markRead } = useChatStore();

  const buyerConversations = useMemo(
    () =>
      conversations.filter((c) => !user || c.buyerUserId === user.id),
    [conversations, user]
  );

  const [selectedId, setSelectedId] = useState<string>(
    searchParams.get("conv") ?? buyerConversations[0]?.id ?? ""
  );
  const [draft, setDraft] = useState("");

  const activeConv =
    buyerConversations.find((c) => c.id === selectedId) ??
    buyerConversations[0];
  const activeMessages = activeConv
    ? messages.filter((m) => m.conversationId === activeConv.id)
    : [];

  if (buyerConversations.length === 0) {
    return (
      <EmptyState
        icon={MessageSquare}
        title="No conversations yet"
        message="Open a product detail page and click Contact Seller to start chatting."
      />
    );
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConv || !user || !draft.trim()) return;
    sendMessage({
      conversationId: activeConv.id,
      senderUserId: user.id,
      senderName: user.name,
      text: draft,
      isFromBuyer: true,
    });
    setDraft("");
  };

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <Card className="divide-y divide-[#EEEEEE] overflow-hidden lg:col-span-4">
        {buyerConversations.map((conv) => {
          const active = conv.id === activeConv?.id;
          return (
            <button
              key={conv.id}
              type="button"
              onClick={() => {
                setSelectedId(conv.id);
                markRead(conv.id);
              }}
              className={`flex w-full items-start gap-3 p-3.5 text-left transition-colors ${
                active ? "bg-[#FFF0E5]" : "hover:bg-[#FFF8F3]"
              }`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF0E5] text-xs font-semibold text-[#C24F0E]">
                {getInitials(conv.storeName)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-semibold text-[#252525]">
                    {conv.storeName}
                  </p>
                  {conv.unreadCount > 0 && (
                    <span className="rounded-full bg-[#D95D13] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                      {conv.unreadCount}
                    </span>
                  )}
                </div>
                <p className="truncate text-[11px] font-medium text-[#C24F0E]">
                  {conv.productName}
                </p>
                <p className="truncate text-xs text-[#626262]">
                  {conv.lastMessage}
                </p>
              </div>
            </button>
          );
        })}
      </Card>

      <Card className="flex min-h-[460px] flex-col overflow-hidden lg:col-span-8">
        {activeConv && (
          <>
            <div className="border-b border-[#EEEEEE] px-4 py-3">
              <p className="text-sm font-semibold text-[#252525]">
                {activeConv.storeName}
              </p>
              <p className="text-xs text-[#626262]">{activeConv.productName}</p>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto bg-[#FFF8F3] p-4">
              {activeMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.isFromBuyer ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[78%] rounded-2xl px-3.5 py-2 text-sm ${
                      msg.isFromBuyer
                        ? "bg-[#D95D13] text-white"
                        : "border border-[#EEEEEE] bg-white text-[#252525]"
                    }`}
                  >
                    <p>{msg.text}</p>
                    <p
                      className={`mt-1 text-[10px] ${
                        msg.isFromBuyer ? "text-white/80" : "text-[#626262]"
                      }`}
                    >
                      {formatTime(msg.sentAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <form
              onSubmit={handleSend}
              className="flex gap-2 border-t border-[#EEEEEE] bg-white p-3"
            >
              <Input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Type a message (auto-replies in demo mode)..."
              />
              <Button type="submit">
                <Send className="h-4 w-4" aria-hidden="true" />
                Send
              </Button>
            </form>
          </>
        )}
      </Card>
    </div>
  );
}

export default function BuyerChatPage() {
  return (
    <Suspense
      fallback={<p className="text-sm text-[#626262]">Loading chat...</p>}
    >
      <BuyerChatContent />
    </Suspense>
  );
}
