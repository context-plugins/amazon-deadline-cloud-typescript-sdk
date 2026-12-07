import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason the queue is blocked, if applicable. */
export const BlockedReasonQueueSummary = {
  NoBudgetConfigured: "NO_BUDGET_CONFIGURED",
  BudgetThresholdReached: "BUDGET_THRESHOLD_REACHED",
} as const;
export type BlockedReasonQueueSummary =
  | (typeof BlockedReasonQueueSummary)[keyof typeof BlockedReasonQueueSummary]
  | (string & {});

export const blockedReasonQueueSummarySchema: EnumSchema<BlockedReasonQueueSummary> =
  s.enumOf<BlockedReasonQueueSummary>(BlockedReasonQueueSummary);
