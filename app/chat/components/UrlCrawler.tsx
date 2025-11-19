'use client';

import { ExternalLink } from "lucide-react";
import type { CrawlUrl } from "@/app/chat/types";
import { cn } from "@/lib/utils";

type UrlCrawlerProps = {
  urls?: CrawlUrl[];
};

const statusBadge: Record<CrawlUrl["status"], string> = {
  queued: "bg-muted text-muted-foreground",
  fetching: "bg-blue-100 text-blue-700",
  done: "bg-emerald-100 text-emerald-700",
};

export function UrlCrawler({ urls }: UrlCrawlerProps) {
  if (!urls?.length) return null;
  return (
    <div className="mt-6 rounded-2xl border border-white/80 bg-white/70 p-3 text-sm text-foreground/70 shadow-inset">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-foreground/60">
        Crawling sources
      </p>
      <div className="space-y-2">
        {urls.map((item) => (
          <div key={item.url} className="flex items-center justify-between gap-3 text-sm">
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center gap-1.5 text-foreground/80 hover:text-foreground"
            >
              <ExternalLink className="h-3.5 w-3.5 opacity-60" />
              <span className="truncate">{item.url}</span>
            </a>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize",
                statusBadge[item.status],
              )}
            >
              {item.status === "fetching" ? "finding" : item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

