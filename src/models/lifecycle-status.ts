import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The life cycle status for the job. */
export const LifecycleStatus = {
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
export type LifecycleStatus = (typeof LifecycleStatus)[keyof typeof LifecycleStatus] | (string & {});

export const lifecycleStatusSchema: EnumSchema<LifecycleStatus> = s.enumOf<LifecycleStatus>(LifecycleStatus);
