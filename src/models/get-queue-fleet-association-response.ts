import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsDeadlineCloudQueueFleetAssociationsApiSchema,
  type StatusAwsDeadlineCloudQueueFleetAssociationsApi,
} from "./status-aws-deadline-cloud-queue-fleet-associations-api.js";

export type GetQueueFleetAssociationResponse = {
  /** The queue ID for the queue-fleet association. */
  queueId: string;
  /** The fleet ID for the queue-fleet association. */
  fleetId: string;
  /** The status of the queue-fleet association. */
  status: StatusAwsDeadlineCloudQueueFleetAssociationsApi;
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

export const getQueueFleetAssociationResponseSchema: Schema<GetQueueFleetAssociationResponse> =
  s.object<GetQueueFleetAssociationResponse>(
    {
      queueId: s.string(),
      fleetId: s.string(),
      status: statusAwsDeadlineCloudQueueFleetAssociationsApiSchema,
      createdAt: s.dateTime(),
      createdBy: s.string(),
      updatedAt: s.optional(s.dateTime()),
      updatedBy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
