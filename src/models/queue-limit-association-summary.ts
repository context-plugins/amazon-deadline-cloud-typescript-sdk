import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusQueueLimitAssociationSummarySchema,
  type StatusQueueLimitAssociationSummary,
} from "./status-queue-limit-association-summary.js";

export type QueueLimitAssociationSummary = {
  /** The unique identifier of the queue in the association. */
  queueId: string;
  /** The unique identifier of the limit in the association. */
  limitId: string;
  /**
   * The status of task scheduling in the queue-limit association. ACTIVE - Association is active.
   * STOP_LIMIT_USAGE_AND_COMPLETE_TASKS - Association has stopped scheduling new tasks and is
   * completing current tasks. STOP_LIMIT_USAGE_AND_CANCEL_TASKS - Association has stopped
   * scheduling new tasks and is canceling current tasks. STOPPED - Association has been stopped.
   */
  status: StatusQueueLimitAssociationSummary;
  /** The Unix timestamp of the date and time that the association was created. */
  createdAt: Date;
  /** The user identifier of the person that created the association. */
  createdBy: string;
  /** The Unix timestamp of the date and time that the association was last updated. */
  updatedAt?: Date;
  /** The user identifier of the person that updated the association. */
  updatedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queueLimitAssociationSummarySchema: Schema<QueueLimitAssociationSummary> =
  s.object<QueueLimitAssociationSummary>(
    {
      queueId: s.string(),
      limitId: s.string(),
      status: statusQueueLimitAssociationSummarySchema,
      createdAt: s.dateTime(),
      createdBy: s.string(),
      updatedAt: s.optional(s.dateTime()),
      updatedBy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
