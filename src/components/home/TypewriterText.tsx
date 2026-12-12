"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  initialTypewriterState,
  nextTypewriterState,
  type TypewriterState,
} from "@/components/home/typewriter";

const MESSAGE_SEPARATOR = "\u0001";

type TypewriterTextProps = {
  messages: readonly string[];
  className?: string;
};

function subscribeToReducedMotion(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function TypewriterText({ messages, className }: TypewriterTextProps) {
  const script = messages.join(MESSAGE_SEPARATOR);
  const lines = useMemo(
    () => (script ? script.split(MESSAGE_SEPARATOR) : []),
    [script],
  );
  const reduceMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const [state, setState] = useState<TypewriterState>(initialTypewriterState);

  useEffect(() => {
    if (reduceMotion || lines.length === 0) {
      return;
    }

    const message = lines[state.index] ?? "";
    const next = nextTypewriterState(state, message.length, lines.length);
    const timeout = window.setTimeout(() => setState(next.state), next.delay);
    return () => window.clearTimeout(timeout);
  }, [lines, reduceMotion, state]);

  const current = lines[state.index] ?? "";
  const visible = reduceMotion ? (lines[0] ?? "") : current.slice(0, state.count);
  const longest = lines.reduce(
    (best, line) => (line.length > best.length ? line : best),
    "",
  );

  return (
    <p className={`relative grid ${className ?? ""}`}>
      <span className="sr-only">{reduceMotion ? visible : current}</span>
      <span className="invisible col-start-1 row-start-1 select-none" aria-hidden="true">
        {longest}|
      </span>
      <span className="col-start-1 row-start-1" aria-hidden="true">
        {visible}
        {reduceMotion ? null : (
          <span className="typewriter-cursor">|</span>
        )}
      </span>
    </p>
  );
}
