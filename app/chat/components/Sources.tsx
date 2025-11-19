'use client';

import type { Source } from "@/app/chat/types";
import { Link2 } from "lucide-react";

type SourcesProps = {
  sources?: Source[];
  visible?: boolean;
};

export function Sources({ sources, visible }: SourcesProps) {
  if (!sources?.length) return null;
  return (
    <div
      className="mt-6 rounded-2xl border border-white/70 bg-white/80 p-4 text-sm text-foreground/80 shadow-subtle transition-opacity"
      style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(8px)" }}
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground/60">
        Sources
      </p>
      <div className="grid gap-3 md:grid-cols-2">
        {sources.map((source, index) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-2 rounded-2xl border border-border/60 bg-white/90 p-3 text-left hover:border-foreground/30"
          >
            <span className="text-xs font-semibold text-foreground/60">
              {index + 1}.
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">{source.title}</p>
              <p className="mt-1 text-xs text-foreground/60">{source.url}</p>
            </div>
            <Link2 className="ml-auto h-4 w-4 text-foreground/30 transition group-hover:text-foreground/60" />
          </a>
        ))}
      </div>
    </div>
  );
}

