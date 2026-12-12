import { describe, expect, it } from "vitest";
import {
  DELETE_DELAY_MS,
  HOLD_DELAY_MS,
  TYPE_DELAY_MS,
  initialTypewriterState,
  nextTypewriterState,
  type TypewriterState,
} from "@/components/home/typewriter";

function play(messages: string[], steps: number) {
  let state: TypewriterState = initialTypewriterState;
  const seen: { text: string; delay: number }[] = [];

  for (let step = 0; step < steps; step += 1) {
    const message = messages[state.index] ?? "";
    const next = nextTypewriterState(state, message.length, messages.length);
    seen.push({ text: message.slice(0, state.count), delay: next.delay });
    state = next.state;
  }

  return seen;
}

describe("typewriter sequence", () => {
  it("types, holds, deletes, and loops like the previous site", () => {
    const seen = play(["ab", "c"], 12);

    expect(seen.map((frame) => frame.text)).toEqual([
      "",
      "",
      "a",
      "ab",
      "ab",
      "a",
      "",
      "",
      "c",
      "c",
      "",
      "",
    ]);
    expect(seen.map((frame) => frame.delay)).toEqual([
      HOLD_DELAY_MS,
      TYPE_DELAY_MS,
      TYPE_DELAY_MS,
      HOLD_DELAY_MS,
      DELETE_DELAY_MS,
      DELETE_DELAY_MS,
      0,
      TYPE_DELAY_MS,
      HOLD_DELAY_MS,
      DELETE_DELAY_MS,
      0,
      HOLD_DELAY_MS,
    ]);
  });
});
