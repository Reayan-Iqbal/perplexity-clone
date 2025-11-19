export type CrawlUrl = {
  url: string;
  status: "queued" | "fetching" | "done";
};

export type Source = {
  title: string;
  url: string;
};

export type ChatMessageModel = {
  id: string;
  role: "user" | "assistant";
  content: string;
  stage?: string;
  urls?: CrawlUrl[];
  sources?: Source[];
  isStreaming?: boolean;
  createdAt: number;
};

