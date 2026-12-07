import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The default action taken on a queue if a budget wasn't configured. */
export const DefaultBudgetAction = {
  None: "NONE",
  StopSchedulingAndCompleteTasks: "STOP_SCHEDULING_AND_COMPLETE_TASKS",
  StopSchedulingAndCancelTasks: "STOP_SCHEDULING_AND_CANCEL_TASKS",
} as const;
export type DefaultBudgetAction =
  | (typeof DefaultBudgetAction)[keyof typeof DefaultBudgetAction]
  | (string & {});

export const defaultBudgetActionSchema: EnumSchema<DefaultBudgetAction> =
  s.enumOf<DefaultBudgetAction>(DefaultBudgetAction);
