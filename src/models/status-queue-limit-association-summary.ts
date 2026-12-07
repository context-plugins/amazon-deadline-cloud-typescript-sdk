import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of task scheduling in the queue-limit association. ACTIVE - Association is active.
 * STOP_LIMIT_USAGE_AND_COMPLETE_TASKS - Association has stopped scheduling new tasks and is
 * completing current tasks. STOP_LIMIT_USAGE_AND_CANCEL_TASKS - Association has stopped scheduling
 * new tasks and is canceling current tasks. STOPPED - Association has been stopped.
 */
export const StatusQueueLimitAssociationSummary = {
  Active: "ACTIVE",
  StopLimitUsageAndCompleteTasks: "STOP_LIMIT_USAGE_AND_COMPLETE_TASKS",
  StopLimitUsageAndCancelTasks: "STOP_LIMIT_USAGE_AND_CANCEL_TASKS",
  Stopped: "STOPPED",
} as const;
export type StatusQueueLimitAssociationSummary =
  | (typeof StatusQueueLimitAssociationSummary)[keyof typeof StatusQueueLimitAssociationSummary]
  | (string & {});

export const statusQueueLimitAssociationSummarySchema: EnumSchema<StatusQueueLimitAssociationSummary> =
  s.enumOf<StatusQueueLimitAssociationSummary>(StatusQueueLimitAssociationSummary);
