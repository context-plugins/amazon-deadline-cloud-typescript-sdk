import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Auto Scaling mode for the customer managed fleet. */
export const Mode = {
  NoScaling: "NO_SCALING",
  EventBasedAutoScaling: "EVENT_BASED_AUTO_SCALING",
} as const;
export type Mode = (typeof Mode)[keyof typeof Mode] | (string & {});

export const modeSchema: EnumSchema<Mode> = s.enumOf<Mode>(Mode);
