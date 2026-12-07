import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The life cycle status. */
export const LifecycleStatusStepSearchSummary = {
  CreateComplete: "CREATE_COMPLETE",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateFailed: "UPDATE_FAILED",
  UpdateSucceeded: "UPDATE_SUCCEEDED",
} as const;
export type LifecycleStatusStepSearchSummary =
  | (typeof LifecycleStatusStepSearchSummary)[keyof typeof LifecycleStatusStepSearchSummary]
  | (string & {});

export const lifecycleStatusStepSearchSummarySchema: EnumSchema<LifecycleStatusStepSearchSummary> =
  s.enumOf<LifecycleStatusStepSearchSummary>(LifecycleStatusStepSearchSummary);
