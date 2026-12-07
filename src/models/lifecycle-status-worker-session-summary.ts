import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The life cycle status for the worker's session. */
export const LifecycleStatusWorkerSessionSummary = {
  Started: "STARTED",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateSucceeded: "UPDATE_SUCCEEDED",
  UpdateFailed: "UPDATE_FAILED",
  Ended: "ENDED",
} as const;
export type LifecycleStatusWorkerSessionSummary =
  | (typeof LifecycleStatusWorkerSessionSummary)[keyof typeof LifecycleStatusWorkerSessionSummary]
  | (string & {});

export const lifecycleStatusWorkerSessionSummarySchema: EnumSchema<LifecycleStatusWorkerSessionSummary> =
  s.enumOf<LifecycleStatusWorkerSessionSummary>(LifecycleStatusWorkerSessionSummary);
