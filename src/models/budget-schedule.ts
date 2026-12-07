import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fixedBudgetScheduleSchema, type FixedBudgetSchedule } from "./fixed-budget-schedule.js";

/** Exactly one member is set. */
export type BudgetSchedule = {
  fixed?: FixedBudgetSchedule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const budgetScheduleSchema: Schema<BudgetSchedule> = s.object<BudgetSchedule>(
  {
    fixed: s.optional(s.lazy(() => fixedBudgetScheduleSchema)),
  },
  { additionalProperties: s.json() },
);
