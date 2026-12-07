import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The life cycle status. */
export const LifecycleStatusStepSummary = {
  CreateComplete: "CREATE_COMPLETE",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateFailed: "UPDATE_FAILED",
  UpdateSucceeded: "UPDATE_SUCCEEDED",
} as const;
export type LifecycleStatusStepSummary =
  | (typeof LifecycleStatusStepSummary)[keyof typeof LifecycleStatusStepSummary]
  | (string & {});

export const lifecycleStatusStepSummarySchema: EnumSchema<LifecycleStatusStepSummary> =
  s.enumOf<LifecycleStatusStepSummary>(LifecycleStatusStepSummary);
