import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The default action taken on a queue summary if a budget wasn't configured. */
export const DefaultBudgetActionQueueSummary = {
  None: "NONE",
  StopSchedulingAndCompleteTasks: "STOP_SCHEDULING_AND_COMPLETE_TASKS",
  StopSchedulingAndCancelTasks: "STOP_SCHEDULING_AND_CANCEL_TASKS",
} as const;
export type DefaultBudgetActionQueueSummary =
  | (typeof DefaultBudgetActionQueueSummary)[keyof typeof DefaultBudgetActionQueueSummary]
  | (string & {});

export const defaultBudgetActionQueueSummarySchema: EnumSchema<DefaultBudgetActionQueueSummary> =
  s.enumOf<DefaultBudgetActionQueueSummary>(DefaultBudgetActionQueueSummary);
