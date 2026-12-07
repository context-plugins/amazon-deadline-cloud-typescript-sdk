import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the session upon completion. */
export const CompletedStatus = {
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Interrupted: "INTERRUPTED",
  Canceled: "CANCELED",
  NeverAttempted: "NEVER_ATTEMPTED",
} as const;
export type CompletedStatus = (typeof CompletedStatus)[keyof typeof CompletedStatus] | (string & {});

export const completedStatusSchema: EnumSchema<CompletedStatus> = s.enumOf<CompletedStatus>(CompletedStatus);
