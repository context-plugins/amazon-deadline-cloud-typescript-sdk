import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeResponseBudgetActionSchema,
  type TypeResponseBudgetAction,
} from "./type-response-budget-action.js";

export type ResponseBudgetAction = {
  /** The action taken on the budget once scheduling stops. */
  type: TypeResponseBudgetAction;
  /** The percentage threshold for the budget. */
  thresholdPercentage: number;
  /**
   * The budget action description. This field can store any content. Escape or encode this content
   * before displaying it on a webpage or any other system that might interpret the content of this
   * field.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const responseBudgetActionSchema: Schema<ResponseBudgetAction> = s.object<ResponseBudgetAction>(
  {
    type: typeResponseBudgetActionSchema,
    thresholdPercentage: s.float64(),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
