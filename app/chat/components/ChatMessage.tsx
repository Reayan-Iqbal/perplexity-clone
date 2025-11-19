'use client';

import type { ChatMessageModel } from "@/app/chat/types";
import { StreamingAnswer } from "./StreamingAnswer";
import { UrlCrawler } from "./UrlCrawler";
import { Sources } from "./Sources";
import { LoadingDots } from "./LoadingDots";

type ChatMessageProps = {
  message: ChatMessageModel;
};

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex w-full justify-end">
        <div className="max-w-3xl rounded-3xl bg-foreground text-white px-5 py-4 text-[15px] font-medium shadow-subtle">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full justify-start">
      <div className="relative max-w-3xl rounded-3xl border border-white/70 bg-white/90 p-6 text-[15px] shadow-subtle">
        <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/50">
          Answer
        </div>
        <StreamingAnswer content={message.content} isStreaming={message.isStreaming} />
        {message.stage && (
          <div className="mt-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-foreground/55">
            {message.stage}
            {message.isStreaming && <LoadingDots />}
          </div>
        )}
        <UrlCrawler urls={message.urls} />
        <Sources sources={message.sources} visible={!message.isStreaming} />
      </div>
    </div>
  );
}

