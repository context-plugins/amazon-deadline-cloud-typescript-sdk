import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The life cycle status */
export const TargetLifecycleStatusWorkerSessionSummary = {
  Ended: "ENDED",
} as const;
export type TargetLifecycleStatusWorkerSessionSummary =
  | (typeof TargetLifecycleStatusWorkerSessionSummary)[keyof typeof TargetLifecycleStatusWorkerSessionSummary]
  | (string & {});

export const targetLifecycleStatusWorkerSessionSummarySchema: EnumSchema<TargetLifecycleStatusWorkerSessionSummary> =
  s.enumOf<TargetLifecycleStatusWorkerSessionSummary>(TargetLifecycleStatusWorkerSessionSummary);
