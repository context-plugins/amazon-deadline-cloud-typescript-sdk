import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The run status that the task is being updated to. */
export const TargetRunStatusAwsDeadlineCloudSearchApi = {
  Ready: "READY",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
  Canceled: "CANCELED",
  Suspended: "SUSPENDED",
  Pending: "PENDING",
} as const;
export type TargetRunStatusAwsDeadlineCloudSearchApi =
  | (typeof TargetRunStatusAwsDeadlineCloudSearchApi)[keyof typeof TargetRunStatusAwsDeadlineCloudSearchApi]
  | (string & {});

export const targetRunStatusAwsDeadlineCloudSearchApiSchema: EnumSchema<TargetRunStatusAwsDeadlineCloudSearchApi> =
  s.enumOf<TargetRunStatusAwsDeadlineCloudSearchApi>(TargetRunStatusAwsDeadlineCloudSearchApi);
