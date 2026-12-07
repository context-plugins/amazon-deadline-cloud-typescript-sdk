import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { budgetActionToAddSchema, type BudgetActionToAdd } from "./budget-action-to-add.js";
import { budgetActionToRemoveSchema, type BudgetActionToRemove } from "./budget-action-to-remove.js";
import { budgetScheduleSchema, type BudgetSchedule } from "./budget-schedule.js";
import {
  statusFarmsBudgets20231012RequestSchema,
  type StatusFarmsBudgets20231012Request,
} from "./status-farms-budgets20231012-request.js";

export type FarmsBudgets20231012RequestUpdateBudget = {
  /**
   * The display name of the budget to update. This field can store any content. Escape or encode
   * this content before displaying it on a webpage or any other system that might interpret the
   * content of this field.
   */
  displayName?: string;
  /**
   * The description of the budget to update. This field can store any content. Escape or encode
   * this content before displaying it on a webpage or any other system that might interpret the
   * content of this field.
   */
  description?: string;
  /**
   * Updates the status of the budget. ACTIVE–The budget is being evaluated. INACTIVE–The budget is
   * inactive. This can include Expired, Canceled, or deleted Deleted statuses.
   */
  status?: StatusFarmsBudgets20231012Request;
  /** The dollar limit to update on the budget. Based on consumed usage. */
  approximateDollarLimit?: number;
  /** The budget actions to add. Budget actions specify what happens when the budget runs out. */
  actionsToAdd?: BudgetActionToAdd[];
  /** The budget actions to remove from the budget. */
  actionsToRemove?: BudgetActionToRemove[];
  /** Exactly one member is set. */
  schedule?: BudgetSchedule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsBudgets20231012RequestUpdateBudgetSchema: Schema<FarmsBudgets20231012RequestUpdateBudget> =
  s.object<FarmsBudgets20231012RequestUpdateBudget>(
    {
      displayName: s.optional(s.string()),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusFarmsBudgets20231012RequestSchema)),
      approximateDollarLimit: s.optional(s.float64()),
      actionsToAdd: s.optional(s.array(s.lazy(() => budgetActionToAddSchema))),
      actionsToRemove: s.optional(s.array(s.lazy(() => budgetActionToRemoveSchema))),
      schedule: s.optional(s.lazy(() => budgetScheduleSchema)),
    },
    { additionalProperties: s.json() },
  );
