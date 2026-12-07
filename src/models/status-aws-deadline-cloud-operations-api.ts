import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the session action. */
export const StatusAwsDeadlineCloudOperationsApi = {
  Assigned: "ASSIGNED",
  Running: "RUNNING",
  Canceling: "CANCELING",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Interrupted: "INTERRUPTED",
  Canceled: "CANCELED",
  NeverAttempted: "NEVER_ATTEMPTED",
  Scheduled: "SCHEDULED",
  Reclaiming: "RECLAIMING",
  Reclaimed: "RECLAIMED",
} as const;
export type StatusAwsDeadlineCloudOperationsApi =
  | (typeof StatusAwsDeadlineCloudOperationsApi)[keyof typeof StatusAwsDeadlineCloudOperationsApi]
  | (string & {});

export const statusAwsDeadlineCloudOperationsApiSchema: EnumSchema<StatusAwsDeadlineCloudOperationsApi> =
  s.enumOf<StatusAwsDeadlineCloudOperationsApi>(StatusAwsDeadlineCloudOperationsApi);
