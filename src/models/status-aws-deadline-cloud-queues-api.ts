import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the queue. ACTIVE–The queue is active. SCHEDULING–The queue is scheduling.
 * SCHEDULING_BLOCKED–The queue scheduling is blocked. See the provided reason.
 */
export const StatusAwsDeadlineCloudQueuesApi = {
  Idle: "IDLE",
  Scheduling: "SCHEDULING",
  SchedulingBlocked: "SCHEDULING_BLOCKED",
} as const;
export type StatusAwsDeadlineCloudQueuesApi =
  | (typeof StatusAwsDeadlineCloudQueuesApi)[keyof typeof StatusAwsDeadlineCloudQueuesApi]
  | (string & {});

export const statusAwsDeadlineCloudQueuesApiSchema: EnumSchema<StatusAwsDeadlineCloudQueuesApi> =
  s.enumOf<StatusAwsDeadlineCloudQueuesApi>(StatusAwsDeadlineCloudQueuesApi);
