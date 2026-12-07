import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The default action to take on a queue if a budget isn't configured. */
export const DefaultBudgetActionFarmsQueues20231012Request = {
  None: "NONE",
  StopSchedulingAndCompleteTasks: "STOP_SCHEDULING_AND_COMPLETE_TASKS",
  StopSchedulingAndCancelTasks: "STOP_SCHEDULING_AND_CANCEL_TASKS",
} as const;
export type DefaultBudgetActionFarmsQueues20231012Request =
  | (typeof DefaultBudgetActionFarmsQueues20231012Request)[keyof typeof DefaultBudgetActionFarmsQueues20231012Request]
  | (string & {});

export const defaultBudgetActionFarmsQueues20231012RequestSchema: EnumSchema<DefaultBudgetActionFarmsQueues20231012Request> =
  s.enumOf<DefaultBudgetActionFarmsQueues20231012Request>(DefaultBudgetActionFarmsQueues20231012Request);
