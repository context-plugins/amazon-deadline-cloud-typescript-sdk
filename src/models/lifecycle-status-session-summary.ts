import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The life cycle status for the session. */
export const LifecycleStatusSessionSummary = {
  Started: "STARTED",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateSucceeded: "UPDATE_SUCCEEDED",
  UpdateFailed: "UPDATE_FAILED",
  Ended: "ENDED",
} as const;
export type LifecycleStatusSessionSummary =
  | (typeof LifecycleStatusSessionSummary)[keyof typeof LifecycleStatusSessionSummary]
  | (string & {});

export const lifecycleStatusSessionSummarySchema: EnumSchema<LifecycleStatusSessionSummary> =
  s.enumOf<LifecycleStatusSessionSummary>(LifecycleStatusSessionSummary);
