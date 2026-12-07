import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sets the status of the limit. You can mark the limit active, or you can stop usage of the limit
 * and either complete existing tasks or cancel any existing tasks immediately.
 */
export const StatusFarmsQueueLimitAssociationsLimitId20231012Request = {
  Active: "ACTIVE",
  StopLimitUsageAndCompleteTasks: "STOP_LIMIT_USAGE_AND_COMPLETE_TASKS",
  StopLimitUsageAndCancelTasks: "STOP_LIMIT_USAGE_AND_CANCEL_TASKS",
} as const;
export type StatusFarmsQueueLimitAssociationsLimitId20231012Request =
  | (typeof StatusFarmsQueueLimitAssociationsLimitId20231012Request)[keyof typeof StatusFarmsQueueLimitAssociationsLimitId20231012Request]
  | (string & {});

export const statusFarmsQueueLimitAssociationsLimitId20231012RequestSchema: EnumSchema<StatusFarmsQueueLimitAssociationsLimitId20231012Request> =
  s.enumOf<StatusFarmsQueueLimitAssociationsLimitId20231012Request>(
    StatusFarmsQueueLimitAssociationsLimitId20231012Request,
  );
