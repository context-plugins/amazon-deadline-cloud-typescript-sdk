import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The default action to take for a queue update if a budget isn't configured. */
export const DefaultBudgetActionFarmsQueues20231012RequestUpdateQueue = {
  None: "NONE",
  StopSchedulingAndCompleteTasks: "STOP_SCHEDULING_AND_COMPLETE_TASKS",
  StopSchedulingAndCancelTasks: "STOP_SCHEDULING_AND_CANCEL_TASKS",
} as const;
export type DefaultBudgetActionFarmsQueues20231012RequestUpdateQueue =
  | (typeof DefaultBudgetActionFarmsQueues20231012RequestUpdateQueue)[keyof typeof DefaultBudgetActionFarmsQueues20231012RequestUpdateQueue]
  | (string & {});

export const defaultBudgetActionFarmsQueues20231012RequestUpdateQueueSchema: EnumSchema<DefaultBudgetActionFarmsQueues20231012RequestUpdateQueue> =
  s.enumOf<DefaultBudgetActionFarmsQueues20231012RequestUpdateQueue>(
    DefaultBudgetActionFarmsQueues20231012RequestUpdateQueue,
  );
