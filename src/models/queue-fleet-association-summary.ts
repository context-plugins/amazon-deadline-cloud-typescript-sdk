import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusQueueFleetAssociationSummarySchema,
  type StatusQueueFleetAssociationSummary,
} from "./status-queue-fleet-association-summary.js";

export type QueueFleetAssociationSummary = {
  /** The queue ID. */
  queueId: string;
  /** The fleet ID. */
  fleetId: string;
  /**
   * The status of task scheduling in the queue-fleet association. ACTIVE–Association is active.
   * STOP_SCHEDULING_AND_COMPLETE_TASKS–Association has stopped scheduling new tasks and is
   * completing current tasks. STOP_SCHEDULING_AND_CANCEL_TASKS–Association has stopped scheduling
   * new tasks and is canceling current tasks. STOPPED–Association has been stopped.
   */
  status: StatusQueueFleetAssociationSummary;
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

export const queueFleetAssociationSummarySchema: Schema<QueueFleetAssociationSummary> =
  s.object<QueueFleetAssociationSummary>(
    {
      queueId: s.string(),
      fleetId: s.string(),
      status: statusQueueFleetAssociationSummarySchema,
      createdAt: s.dateTime(),
      createdBy: s.string(),
      updatedAt: s.optional(s.dateTime()),
      updatedBy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
