/**
 * Perplexity streaming payloads include several event kinds.
 */
export type StreamActionEvent = {
  type: "action";
  label: string;
  detail?: string;
};

export type StreamUrlsEvent = {
  type: "urls";
  urls: Array<{
    url: string;
    status: "queued" | "fetching" | "done";
  }>;
};

export type StreamContentEvent = {
  type: "content";
  delta: string;
  format?: "markdown";
};

export type StreamSourcesEvent = {
  type: "sources";
  sources: Array<{ title: string; url: string }>;
};

export type StreamDoneEvent = {
  type: "done";
};

export type StreamEvent =
  | StreamActionEvent
  | StreamUrlsEvent
  | StreamContentEvent
  | StreamSourcesEvent
  | StreamDoneEvent;

export type StreamHandlers = {
  onAction?: (event: StreamActionEvent) => void;
  onUrls?: (event: StreamUrlsEvent) => void;
  onContent?: (event: StreamContentEvent) => void;
  onSources?: (event: StreamSourcesEvent) => void;
  onDone?: () => void;
};

/**
 * Parse a streaming response made up of JSON lines. Every line may optionally be
 * prefixed with "data:". Each parsed event triggers the provided handler.
 */
export async function parsePerplexityStream(
  stream: ReadableStream<Uint8Array>,
  handlers: StreamHandlers,
) {
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const lines = buffer.split(/\n+/);
    buffer = lines.pop() ?? "";

    for (const rawLine of lines) {
      const normalized = rawLine.replace(/^data:\s*/i, "").trim();
      if (!normalized || normalized === "[DONE]") continue;

      try {
        const payload = JSON.parse(normalized) as StreamEvent;
        routeEvent(payload, handlers);
      } catch {
        // If the line is an incomplete JSON snippet, add it back to the buffer.
        buffer = buffer ? `${normalized}\n${buffer}` : normalized;
        continue;
      }
    }
  }

  if (buffer.trim()) {
    try {
      const payload = JSON.parse(buffer) as StreamEvent;
      routeEvent(payload, handlers);
    } catch {
      // ignore trailing noise
    }
  }

  handlers.onDone?.();
}

function routeEvent(event: StreamEvent, handlers: StreamHandlers) {
  switch (event.type) {
    case "action":
      handlers.onAction?.(event);
      break;
    case "urls":
      handlers.onUrls?.(event);
      break;
    case "content":
      handlers.onContent?.(event);
      break;
    case "sources":
      handlers.onSources?.(event);
      break;
    case "done":
      handlers.onDone?.();
      break;
    default:
      break;
  }
}

