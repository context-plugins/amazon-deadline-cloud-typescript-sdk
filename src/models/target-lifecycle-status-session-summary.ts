import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The target life cycle status for the session. */
export const TargetLifecycleStatusSessionSummary = {
  Ended: "ENDED",
} as const;
export type TargetLifecycleStatusSessionSummary =
  | (typeof TargetLifecycleStatusSessionSummary)[keyof typeof TargetLifecycleStatusSessionSummary]
  | (string & {});

export const targetLifecycleStatusSessionSummarySchema: EnumSchema<TargetLifecycleStatusSessionSummary> =
  s.enumOf<TargetLifecycleStatusSessionSummary>(TargetLifecycleStatusSessionSummary);
