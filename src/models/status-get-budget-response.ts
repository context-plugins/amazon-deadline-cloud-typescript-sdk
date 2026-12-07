import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the budget. ACTIVE–Get a budget being evaluated. INACTIVE–Get an inactive budget.
 * This can include expired, canceled, or deleted statuses.
 */
export const StatusGetBudgetResponse = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusGetBudgetResponse =
  | (typeof StatusGetBudgetResponse)[keyof typeof StatusGetBudgetResponse]
  | (string & {});

export const statusGetBudgetResponseSchema: EnumSchema<StatusGetBudgetResponse> =
  s.enumOf<StatusGetBudgetResponse>(StatusGetBudgetResponse);
