import { ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const quickPrompts = [
  "What happened in AI this week?",
  "Summarize the latest space discoveries",
  "Best cities for remote founders?",
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#fdfdff] via-[#f5f7fb] to-[#eef2fb]">
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.12),_rgba(255,255,255,0))]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(14,165,233,0.08),_transparent)] blur-3xl" />
      </div>

      <header className="relative z-10 flex w-full items-center justify-between px-6 py-5 md:px-10">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-black text-white shadow-subtle">
            <Sparkles className="h-4 w-4" />
          </div>
          <span>Perplexity Clone</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/chat"
            className="text-sm font-semibold text-foreground/70 transition-colors hover:text-foreground"
          >
            Explore
          </Link>
          <Button size="sm" className="h-9 px-4">
            New Chat
          </Button>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-10 px-6 pb-24 pt-16 text-center md:pt-24">
        <Badge variant="outline" className="border border-border/70 bg-white/60">
          Built for lightning-fast research
        </Badge>
        <div className="space-y-6">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            The fastest way to get expert answers
          </h1>
          <p className="text-lg leading-relaxed text-foreground/70 md:text-xl">
            Perplexity-level reasoning with multi-hop search, live sources, and
            beautiful streaming answers.
          </p>
        </div>

        <form
          action="/chat"
          className="glass-card relative flex w-full max-w-3xl items-center gap-3 rounded-full border border-white/70 px-6 py-3 shadow-subtle transition hover:shadow-[0_12px_45px_rgba(15,23,42,0.18)]"
        >
          <input
            autoComplete="off"
            placeholder="Ask anything..."
            name="q"
            required
            className="w-full bg-transparent text-base font-medium text-foreground/90 placeholder:text-muted-foreground focus-visible:outline-none"
          />
          <Button type="submit" size="sm" className="h-11 rounded-full px-5 text-sm">
            Ask
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </Button>
        </form>

        <div className="grid w-full gap-4 sm:grid-cols-3">
          {quickPrompts.map((prompt) => (
            <Link
              key={prompt}
              href={`/chat?q=${encodeURIComponent(prompt)}`}
              className="group rounded-3xl border border-white/70 bg-white/70 p-5 text-left shadow-subtle transition hover:-translate-y-0.5 hover:bg-white"
            >
              <p className="text-sm font-semibold text-foreground">
                {prompt}
              </p>
              <span className="mt-3 inline-flex items-center text-xs font-medium text-foreground/60">
                Try prompt
                <ArrowUpRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
