import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeBudgetActionToRemoveSchema,
  type TypeBudgetActionToRemove,
} from "./type-budget-action-to-remove.js";

export type BudgetActionToRemove = {
  /** The type of budget action to remove. */
  type: TypeBudgetActionToRemove;
  /** The percentage threshold for the budget action to remove. */
  thresholdPercentage: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const budgetActionToRemoveSchema: Schema<BudgetActionToRemove> = s.object<BudgetActionToRemove>(
  {
    type: typeBudgetActionToRemoveSchema,
    thresholdPercentage: s.float64(),
  },
  { additionalProperties: s.json() },
);
