import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the limit. */
export const StatusAwsDeadlineCloudQueueLimitAssociationsApi = {
  Active: "ACTIVE",
  StopLimitUsageAndCompleteTasks: "STOP_LIMIT_USAGE_AND_COMPLETE_TASKS",
  StopLimitUsageAndCancelTasks: "STOP_LIMIT_USAGE_AND_CANCEL_TASKS",
  Stopped: "STOPPED",
} as const;
export type StatusAwsDeadlineCloudQueueLimitAssociationsApi =
  | (typeof StatusAwsDeadlineCloudQueueLimitAssociationsApi)[keyof typeof StatusAwsDeadlineCloudQueueLimitAssociationsApi]
  | (string & {});

export const statusAwsDeadlineCloudQueueLimitAssociationsApiSchema: EnumSchema<StatusAwsDeadlineCloudQueueLimitAssociationsApi> =
  s.enumOf<StatusAwsDeadlineCloudQueueLimitAssociationsApi>(StatusAwsDeadlineCloudQueueLimitAssociationsApi);
