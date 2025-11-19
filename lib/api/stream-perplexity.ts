import { parsePerplexityStream, type StreamHandlers } from "@/lib/utils/parse-stream";

export type StreamPerplexityOptions = {
  question: string;
  signal?: AbortSignal;
} & StreamHandlers;

const API_URL = "https://mock-askperplexity.piyushhhxyz.deno.net";

/**
 * Call the mock Perplexity streaming endpoint and pipe every event
 * into the provided callbacks.
 */
export async function streamPerplexity({
  question,
  signal,
  onAction,
  onUrls,
  onContent,
  onSources,
  onDone,
}: StreamPerplexityOptions) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ question }),
    signal,
    cache: "no-store",
  });

  if (!response.ok || !response.body) {
    throw new Error("Unable to reach Perplexity mock API.");
  }

  await parsePerplexityStream(response.body, {
    onAction,
    onUrls,
    onContent,
    onSources,
    onDone,
  });
}

