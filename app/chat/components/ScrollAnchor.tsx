'use client';

import * as React from "react";

type ScrollAnchorProps = {
  viewportRef: React.RefObject<HTMLDivElement>;
  shouldScroll: boolean;
  dependencyKey: string;
};

export function ScrollAnchor({
  viewportRef,
  shouldScroll,
  dependencyKey,
}: ScrollAnchorProps) {
  React.useEffect(() => {
    if (!shouldScroll || !viewportRef.current) return;
    const el = viewportRef.current;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: "smooth",
    });
  }, [dependencyKey, shouldScroll, viewportRef]);

  return null;
}

