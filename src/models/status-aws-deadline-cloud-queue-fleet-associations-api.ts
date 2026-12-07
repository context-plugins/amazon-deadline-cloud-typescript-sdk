import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the queue-fleet association. */
export const StatusAwsDeadlineCloudQueueFleetAssociationsApi = {
  Active: "ACTIVE",
  StopSchedulingAndCompleteTasks: "STOP_SCHEDULING_AND_COMPLETE_TASKS",
  StopSchedulingAndCancelTasks: "STOP_SCHEDULING_AND_CANCEL_TASKS",
  Stopped: "STOPPED",
} as const;
export type StatusAwsDeadlineCloudQueueFleetAssociationsApi =
  | (typeof StatusAwsDeadlineCloudQueueFleetAssociationsApi)[keyof typeof StatusAwsDeadlineCloudQueueFleetAssociationsApi]
  | (string & {});

export const statusAwsDeadlineCloudQueueFleetAssociationsApiSchema: EnumSchema<StatusAwsDeadlineCloudQueueFleetAssociationsApi> =
  s.enumOf<StatusAwsDeadlineCloudQueueFleetAssociationsApi>(StatusAwsDeadlineCloudQueueFleetAssociationsApi);
