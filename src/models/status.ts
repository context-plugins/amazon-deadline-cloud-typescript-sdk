import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the budget. ACTIVE–The budget is being evaluated. INACTIVE–The budget is inactive.
 * This can include Expired, Canceled, or deleted Deleted statuses.
 */
export const Status = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
