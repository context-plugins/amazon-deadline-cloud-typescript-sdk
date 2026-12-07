import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action taken on the budget once scheduling stops. */
export const TypeResponseBudgetAction = {
  StopSchedulingAndCompleteTasks: "STOP_SCHEDULING_AND_COMPLETE_TASKS",
  StopSchedulingAndCancelTasks: "STOP_SCHEDULING_AND_CANCEL_TASKS",
} as const;
export type TypeResponseBudgetAction =
  | (typeof TypeResponseBudgetAction)[keyof typeof TypeResponseBudgetAction]
  | (string & {});

export const typeResponseBudgetActionSchema: EnumSchema<TypeResponseBudgetAction> =
  s.enumOf<TypeResponseBudgetAction>(TypeResponseBudgetAction);
