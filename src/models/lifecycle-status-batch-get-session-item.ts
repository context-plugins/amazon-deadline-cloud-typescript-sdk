import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The life cycle status of the session. */
export const LifecycleStatusBatchGetSessionItem = {
  Started: "STARTED",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateSucceeded: "UPDATE_SUCCEEDED",
  UpdateFailed: "UPDATE_FAILED",
  Ended: "ENDED",
} as const;
export type LifecycleStatusBatchGetSessionItem =
  | (typeof LifecycleStatusBatchGetSessionItem)[keyof typeof LifecycleStatusBatchGetSessionItem]
  | (string & {});

export const lifecycleStatusBatchGetSessionItemSchema: EnumSchema<LifecycleStatusBatchGetSessionItem> =
  s.enumOf<LifecycleStatusBatchGetSessionItem>(LifecycleStatusBatchGetSessionItem);
