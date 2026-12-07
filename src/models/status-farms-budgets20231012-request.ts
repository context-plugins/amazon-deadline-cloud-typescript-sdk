import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Updates the status of the budget. ACTIVE–The budget is being evaluated. INACTIVE–The budget is
 * inactive. This can include Expired, Canceled, or deleted Deleted statuses.
 */
export const StatusFarmsBudgets20231012Request = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusFarmsBudgets20231012Request =
  | (typeof StatusFarmsBudgets20231012Request)[keyof typeof StatusFarmsBudgets20231012Request]
  | (string & {});

export const statusFarmsBudgets20231012RequestSchema: EnumSchema<StatusFarmsBudgets20231012Request> =
  s.enumOf<StatusFarmsBudgets20231012Request>(StatusFarmsBudgets20231012Request);
