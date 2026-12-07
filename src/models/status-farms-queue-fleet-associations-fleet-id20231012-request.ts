import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status to update. */
export const StatusFarmsQueueFleetAssociationsFleetId20231012Request = {
  Active: "ACTIVE",
  StopSchedulingAndCompleteTasks: "STOP_SCHEDULING_AND_COMPLETE_TASKS",
  StopSchedulingAndCancelTasks: "STOP_SCHEDULING_AND_CANCEL_TASKS",
} as const;
export type StatusFarmsQueueFleetAssociationsFleetId20231012Request =
  | (typeof StatusFarmsQueueFleetAssociationsFleetId20231012Request)[keyof typeof StatusFarmsQueueFleetAssociationsFleetId20231012Request]
  | (string & {});

export const statusFarmsQueueFleetAssociationsFleetId20231012RequestSchema: EnumSchema<StatusFarmsQueueFleetAssociationsFleetId20231012Request> =
  s.enumOf<StatusFarmsQueueFleetAssociationsFleetId20231012Request>(
    StatusFarmsQueueFleetAssociationsFleetId20231012Request,
  );
