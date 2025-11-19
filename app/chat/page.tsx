'use client';

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { nanoid } from "nanoid";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { ScrollAnchor } from "@/app/chat/components/ScrollAnchor";
import { ChatInput } from "@/app/chat/components/ChatInput";
import { ChatMessage } from "@/app/chat/components/ChatMessage";
import { streamPerplexity } from "@/lib/api/stream-perplexity";
import type {
  StreamActionEvent,
  StreamContentEvent,
  StreamSourcesEvent,
  StreamUrlsEvent,
} from "@/lib/utils/parse-stream";
import type { ChatMessageModel } from "@/app/chat/types";

export default function ChatPage() {
  const [messages, setMessages] = React.useState<ChatMessageModel[]>([]);
  const [input, setInput] = React.useState("");
  const [autoScroll, setAutoScroll] = React.useState(true);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();
  const lastQueryRef = React.useRef<string | null>(null);

  const updateAssistant = React.useCallback(
    (
      assistantId: string,
      updater: (message: ChatMessageModel) => ChatMessageModel,
    ) => {
      setMessages((prev) =>
        prev.map((message) =>
          message.id === assistantId ? updater(message) : message,
        ),
      );
    },
    [],
  );

  const mutation = useMutation<void, Error, { question: string; assistantId: string }>({
    mutationFn: async ({
      question,
      assistantId,
    }: {
      question: string;
      assistantId: string;
    }) => {
      await streamPerplexity({
        question,
        onAction: (event) => handleAction(event, assistantId),
        onUrls: (event) => handleUrls(event, assistantId),
        onContent: (event) => handleContent(event, assistantId),
        onSources: (event) => handleSources(event, assistantId),
        onDone: () => finalizeAssistant(assistantId),
      });
    },
    onError: (_error, variables) => {
      updateAssistant(variables.assistantId, (prev) => ({
        ...prev,
        isStreaming: false,
        stage: undefined,
        content: prev.content || "Something went wrong. Please try again.",
      }));
    },
  });

  const handleAction = React.useCallback(
    (event: StreamActionEvent, assistantId: string) => {
      updateAssistant(assistantId, (prev) => ({
        ...prev,
        stage: event.label,
      }));
    },
    [updateAssistant],
  );

  const handleUrls = React.useCallback(
    (event: StreamUrlsEvent, assistantId: string) => {
      updateAssistant(assistantId, (prev) => ({
        ...prev,
        urls: event.urls,
      }));
    },
    [updateAssistant],
  );

  const handleContent = React.useCallback(
    (event: StreamContentEvent, assistantId: string) => {
      updateAssistant(assistantId, (prev) => ({
        ...prev,
        content: `${prev.content}${event.delta}`,
      }));
    },
    [updateAssistant],
  );

  const handleSources = React.useCallback(
    (event: StreamSourcesEvent, assistantId: string) => {
      updateAssistant(assistantId, (prev) => ({
        ...prev,
        sources: event.sources,
      }));
    },
    [updateAssistant],
  );

  const finalizeAssistant = React.useCallback(
    (assistantId: string) => {
      updateAssistant(assistantId, (prev) => ({
        ...prev,
        isStreaming: false,
        stage: undefined,
      }));
    },
    [updateAssistant],
  );

  const askQuestion = React.useCallback(
    (question: string) => {
      const trimmed = question.trim();
      if (!trimmed) return;

      const userMessage: ChatMessageModel = {
        id: nanoid(),
        role: "user",
        content: trimmed,
        createdAt: Date.now(),
      };
      const assistantId = nanoid();
      const assistantMessage: ChatMessageModel = {
        id: assistantId,
        role: "assistant",
        content: "",
        createdAt: Date.now(),
        isStreaming: true,
        stage: "Searching...",
      };

      setMessages((prev) => [...prev, userMessage, assistantMessage]);
      setInput("");
      setAutoScroll(true);
      mutation.mutate({ question: trimmed, assistantId });
    },
    [mutation],
  );

  React.useEffect(() => {
    const preset = searchParams.get("q");
    if (!preset || lastQueryRef.current === preset) return;
    lastQueryRef.current = preset;
    setInput(preset);
    askQuestion(preset);
  }, [searchParams, askQuestion]);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    const isAtBottom = scrollHeight - (scrollTop + clientHeight) < 160;
    setAutoScroll(isAtBottom);
  };

  const scrollDependencyKey = React.useMemo(() => {
    return messages
      .map(
        (message) =>
          `${message.id}-${message.content.length}-${message.stage ?? "idle"}`,
      )
      .join("|");
  }, [messages]);

  const resetConversation = () => {
    mutation.reset();
    setMessages([]);
    setInput("");
    setAutoScroll(true);
    lastQueryRef.current = null;
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f5f7fb]">
      <div className="sticky top-0 z-20 flex w-full items-center justify-between border-b border-white/60 bg-white/80 px-6 py-4 backdrop-blur-xl">
        <div className="flex flex-col text-xs font-semibold uppercase tracking-[0.4em] text-foreground/60">
          <span>Perplexity</span>
          <span className="text-[10px] tracking-[0.8em] text-foreground/40">
            Research mode
          </span>
        </div>
        <Button variant="outline" size="sm" onClick={resetConversation}>
          New Chat
        </Button>
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-4 pb-48 pt-8 md:px-0"
      >
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 pb-10">
          {messages.length === 0 && (
            <div className="mx-auto mt-16 max-w-2xl text-center text-base text-foreground/60">
              Ask anything to start a Perplexity-style conversation.
            </div>
          )}
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
        </div>
        <ScrollAnchor
          viewportRef={scrollRef}
          shouldScroll={autoScroll}
          dependencyKey={scrollDependencyKey}
        />
      </div>

      {!autoScroll && (
        <div className="pointer-events-none fixed bottom-32 left-0 right-0 flex justify-center">
          <Button
            type="button"
            size="sm"
            className="pointer-events-auto rounded-full bg-white/90 text-foreground shadow-subtle"
            onClick={() => {
              setAutoScroll(true);
              if (scrollRef.current) {
                scrollRef.current.scrollTo({
                  top: scrollRef.current.scrollHeight,
                  behavior: "smooth",
                });
              }
            }}
          >
            Jump to latest
          </Button>
        </div>
      )}

      <ChatInput
        value={input}
        onChange={setInput}
        onSubmit={() => askQuestion(input)}
        disabled={mutation.isPending}
      />
    </div>
  );
}

