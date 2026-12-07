import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The task status to start with on the job. */
export const TargetTaskRunStatusAwsDeadlineCloudOperationsApi = {
  Ready: "READY",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
  Canceled: "CANCELED",
  Suspended: "SUSPENDED",
  Pending: "PENDING",
} as const;
export type TargetTaskRunStatusAwsDeadlineCloudOperationsApi =
  | (typeof TargetTaskRunStatusAwsDeadlineCloudOperationsApi)[keyof typeof TargetTaskRunStatusAwsDeadlineCloudOperationsApi]
  | (string & {});

export const targetTaskRunStatusAwsDeadlineCloudOperationsApiSchema: EnumSchema<TargetTaskRunStatusAwsDeadlineCloudOperationsApi> =
  s.enumOf<TargetTaskRunStatusAwsDeadlineCloudOperationsApi>(
    TargetTaskRunStatusAwsDeadlineCloudOperationsApi,
  );
