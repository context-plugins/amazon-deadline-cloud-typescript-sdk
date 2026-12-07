import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type BudgetActionToAdd = {
  /** The type of budget action to add. */
  type: Type;
  /** The percentage threshold for the budget action to add. */
  thresholdPercentage: number;
  /**
   * A description for the budget action to add. This field can store any content. Escape or encode
   * this content before displaying it on a webpage or any other system that might interpret the
   * content of this field.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const budgetActionToAddSchema: Schema<BudgetActionToAdd> = s.object<BudgetActionToAdd>(
  {
    type: typeSchema,
    thresholdPercentage: s.float64(),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
