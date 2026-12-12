/** Timings match the previous site's typewriter-effect setup. */
export const TYPE_DELAY_MS = 50;
export const DELETE_DELAY_MS = 30;
export const HOLD_DELAY_MS = 1500;

export type TypewriterPhase = "hold-before-type" | "type" | "delete";

export type TypewriterState = {
  index: number;
  count: number;
  phase: TypewriterPhase;
};

export const initialTypewriterState: TypewriterState = {
  index: 0,
  count: 0,
  phase: "hold-before-type",
};

export function nextTypewriterState(
  state: TypewriterState,
  messageLength: number,
  messageCount: number,
): { state: TypewriterState; delay: number } {
  if (messageCount <= 0) {
    return { state, delay: HOLD_DELAY_MS };
  }

  if (state.phase === "hold-before-type") {
    return {
      state: { ...state, phase: "type" },
      delay: HOLD_DELAY_MS,
    };
  }

  if (state.phase === "type" && state.count < messageLength) {
    return {
      state: { ...state, count: state.count + 1 },
      delay: TYPE_DELAY_MS,
    };
  }

  if (state.phase === "type") {
    return {
      state: { ...state, phase: "delete" },
      delay: HOLD_DELAY_MS,
    };
  }

  if (state.count > 0) {
    return {
      state: { ...state, count: state.count - 1 },
      delay: DELETE_DELAY_MS,
    };
  }

  const nextIndex = (state.index + 1) % messageCount;
  return {
    state: {
      index: nextIndex,
      count: 0,
      phase: nextIndex === 0 ? "hold-before-type" : "type",
    },
    delay: 0,
  };
}
