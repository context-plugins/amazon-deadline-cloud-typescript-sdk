import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  blockedReasonQueueSummarySchema,
  type BlockedReasonQueueSummary,
} from "./blocked-reason-queue-summary.js";
import {
  defaultBudgetActionQueueSummarySchema,
  type DefaultBudgetActionQueueSummary,
} from "./default-budget-action-queue-summary.js";
import { statusQueueSummarySchema, type StatusQueueSummary } from "./status-queue-summary.js";

export type QueueSummary = {
  /** The farm ID. */
  farmId: string;
  /** The queue ID. */
  queueId: string;
  /**
   * The display name of the queue summary to update. This field can store any content. Escape or
   * encode this content before displaying it on a webpage or any other system that might interpret
   * the content of this field.
   */
  displayName: string;
  /** That status of the queue. */
  status: StatusQueueSummary;
  /** The default action taken on a queue summary if a budget wasn't configured. */
  defaultBudgetAction: DefaultBudgetActionQueueSummary;
  /** The reason the queue is blocked, if applicable. */
  blockedReason?: BlockedReasonQueueSummary;
  /** The date and time the resource was created. */
  createdAt: Date;
  /** The user or system that created this resource. */
  createdBy: string;
  /** The date and time the resource was updated. */
  updatedAt?: Date;
  /** The user or system that updated this resource. */
  updatedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queueSummarySchema: Schema<QueueSummary> = s.object<QueueSummary>(
  {
    farmId: s.string(),
    queueId: s.string(),
    displayName: s.string(),
    status: statusQueueSummarySchema,
    defaultBudgetAction: defaultBudgetActionQueueSummarySchema,
    blockedReason: s.optional(s.lazy(() => blockedReasonQueueSummarySchema)),
    createdAt: s.dateTime(),
    createdBy: s.string(),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
