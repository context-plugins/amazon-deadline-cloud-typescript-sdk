import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The life cycle status of the step. */
export const LifecycleStatusBatchGetStepItem = {
  CreateComplete: "CREATE_COMPLETE",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateFailed: "UPDATE_FAILED",
  UpdateSucceeded: "UPDATE_SUCCEEDED",
} as const;
export type LifecycleStatusBatchGetStepItem =
  | (typeof LifecycleStatusBatchGetStepItem)[keyof typeof LifecycleStatusBatchGetStepItem]
  | (string & {});

export const lifecycleStatusBatchGetStepItemSchema: EnumSchema<LifecycleStatusBatchGetStepItem> =
  s.enumOf<LifecycleStatusBatchGetStepItem>(LifecycleStatusBatchGetStepItem);
