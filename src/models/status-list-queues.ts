import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListQueues = {
  Idle: "IDLE",
  Scheduling: "SCHEDULING",
  SchedulingBlocked: "SCHEDULING_BLOCKED",
} as const;
export type StatusListQueues = (typeof StatusListQueues)[keyof typeof StatusListQueues] | (string & {});

export const statusListQueuesSchema: EnumSchema<StatusListQueues> =
  s.enumOf<StatusListQueues>(StatusListQueues);
