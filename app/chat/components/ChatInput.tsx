'use client';

import * as React from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

type ChatInputProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
};

export function ChatInput({ value, onChange, onSubmit, disabled }: ChatInputProps) {
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (!disabled && value.trim()) {
        onSubmit();
      }
    }
  };

  React.useEffect(() => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
  }, [value]);

  return (
    <div className="fixed inset-x-0 bottom-0 border-t border-white/60 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-3 px-4 py-4 md:px-0">
        <div className="rounded-3xl border border-white/70 bg-white/80 p-2 shadow-subtle">
          <div className="flex items-end gap-3">
            <textarea
              ref={textareaRef}
              value={value}
              rows={1}
              placeholder="Ask Perplexity anything..."
              disabled={disabled}
              onChange={(event) => onChange(event.target.value)}
              onKeyDown={handleKeyDown}
              className="min-h-[48px] w-full resize-none rounded-2xl border-none bg-transparent px-3 py-3 text-[15px] font-medium text-foreground placeholder:text-muted-foreground focus-visible:outline-none"
            />
            <Button
              type="button"
              size="icon"
              disabled={disabled || !value.trim()}
              className="h-11 w-11 rounded-2xl"
              onClick={onSubmit}
            >
              <ArrowUp className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <p className="text-center text-[12px] text-foreground/40">
          Searches use the mock Perplexity API for this assignment.
        </p>
      </div>
    </div>
  );
}

