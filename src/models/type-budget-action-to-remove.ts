import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of budget action to remove. */
export const TypeBudgetActionToRemove = {
  StopSchedulingAndCompleteTasks: "STOP_SCHEDULING_AND_COMPLETE_TASKS",
  StopSchedulingAndCancelTasks: "STOP_SCHEDULING_AND_CANCEL_TASKS",
} as const;
export type TypeBudgetActionToRemove =
  | (typeof TypeBudgetActionToRemove)[keyof typeof TypeBudgetActionToRemove]
  | (string & {});

export const typeBudgetActionToRemoveSchema: EnumSchema<TypeBudgetActionToRemove> =
  s.enumOf<TypeBudgetActionToRemove>(TypeBudgetActionToRemove);
