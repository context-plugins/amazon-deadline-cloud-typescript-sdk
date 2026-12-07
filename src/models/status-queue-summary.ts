import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** That status of the queue. */
export const StatusQueueSummary = {
  Idle: "IDLE",
  Scheduling: "SCHEDULING",
  SchedulingBlocked: "SCHEDULING_BLOCKED",
} as const;
export type StatusQueueSummary = (typeof StatusQueueSummary)[keyof typeof StatusQueueSummary] | (string & {});

export const statusQueueSummarySchema: EnumSchema<StatusQueueSummary> =
  s.enumOf<StatusQueueSummary>(StatusQueueSummary);
