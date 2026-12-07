import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of task scheduling in the queue-fleet association. ACTIVE–Association is active.
 * STOP_SCHEDULING_AND_COMPLETE_TASKS–Association has stopped scheduling new tasks and is completing
 * current tasks. STOP_SCHEDULING_AND_CANCEL_TASKS–Association has stopped scheduling new tasks and
 * is canceling current tasks. STOPPED–Association has been stopped.
 */
export const StatusQueueFleetAssociationSummary = {
  Active: "ACTIVE",
  StopSchedulingAndCompleteTasks: "STOP_SCHEDULING_AND_COMPLETE_TASKS",
  StopSchedulingAndCancelTasks: "STOP_SCHEDULING_AND_CANCEL_TASKS",
  Stopped: "STOPPED",
} as const;
export type StatusQueueFleetAssociationSummary =
  | (typeof StatusQueueFleetAssociationSummary)[keyof typeof StatusQueueFleetAssociationSummary]
  | (string & {});

export const statusQueueFleetAssociationSummarySchema: EnumSchema<StatusQueueFleetAssociationSummary> =
  s.enumOf<StatusQueueFleetAssociationSummary>(StatusQueueFleetAssociationSummary);
