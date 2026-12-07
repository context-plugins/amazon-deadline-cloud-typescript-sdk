import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The life cycle status. */
export const LifecycleStatusJobSummary = {
  CreateInProgress: "CREATE_IN_PROGRESS",
  CreateFailed: "CREATE_FAILED",
  CreateComplete: "CREATE_COMPLETE",
  UploadInProgress: "UPLOAD_IN_PROGRESS",
  UploadFailed: "UPLOAD_FAILED",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateFailed: "UPDATE_FAILED",
  UpdateSucceeded: "UPDATE_SUCCEEDED",
  Archived: "ARCHIVED",
} as const;
export type LifecycleStatusJobSummary =
  | (typeof LifecycleStatusJobSummary)[keyof typeof LifecycleStatusJobSummary]
  | (string & {});

export const lifecycleStatusJobSummarySchema: EnumSchema<LifecycleStatusJobSummary> =
  s.enumOf<LifecycleStatusJobSummary>(LifecycleStatusJobSummary);
