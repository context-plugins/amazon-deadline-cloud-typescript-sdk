import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListBudgets = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusListBudgets = (typeof StatusListBudgets)[keyof typeof StatusListBudgets] | (string & {});

export const statusListBudgetsSchema: EnumSchema<StatusListBudgets> =
  s.enumOf<StatusListBudgets>(StatusListBudgets);
