'use client';

import * as React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type StreamingAnswerProps = {
  content: string;
  isStreaming?: boolean;
};

export function StreamingAnswer({ content, isStreaming }: StreamingAnswerProps) {
  const [displayed, setDisplayed] = React.useState("");

  React.useEffect(() => {
    setDisplayed(content);
  }, [content]);

  return (
    <div
      className="prose prose-slate max-w-none text-[15px] leading-relaxed prose-p:my-2 prose-headings:mt-6 prose-headings:font-semibold prose-a:text-blue-600"
      data-streaming={isStreaming}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{displayed || ""}</ReactMarkdown>
      {isStreaming && !displayed && (
        <span className="text-muted-foreground">Thinking...</span>
      )}
    </div>
  );
}

