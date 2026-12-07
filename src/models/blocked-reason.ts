import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason the queue was blocked. */
export const BlockedReason = {
  NoBudgetConfigured: "NO_BUDGET_CONFIGURED",
  BudgetThresholdReached: "BUDGET_THRESHOLD_REACHED",
} as const;
export type BlockedReason = (typeof BlockedReason)[keyof typeof BlockedReason] | (string & {});

export const blockedReasonSchema: EnumSchema<BlockedReason> = s.enumOf<BlockedReason>(BlockedReason);
