import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateBudgetResponse = {
  /** The budget ID. */
  budgetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBudgetResponseSchema: Schema<CreateBudgetResponse> = s.object<CreateBudgetResponse>(
  {
    budgetId: s.string(),
  },
  { additionalProperties: s.json() },
);
