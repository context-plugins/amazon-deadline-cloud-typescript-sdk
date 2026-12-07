import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsDeadlineCloudQueueLimitAssociationsApiSchema,
  type StatusAwsDeadlineCloudQueueLimitAssociationsApi,
} from "./status-aws-deadline-cloud-queue-limit-associations-api.js";

export type GetQueueLimitAssociationResponse = {
  /** The unique identifier of the queue associated with the limit. */
  queueId: string;
  /** The unique identifier of the limit associated with the queue. */
  limitId: string;
  /** The current status of the limit. */
  status: StatusAwsDeadlineCloudQueueLimitAssociationsApi;
  /** The Unix timestamp of the date and time that the association was created. */
  createdAt: Date;
  /** The user identifier of the person that created the association. */
  createdBy: string;
  /** The Unix timestamp of the date and time that the association was last updated. */
  updatedAt?: Date;
  /** The user identifier of the person that last updated the association. */
  updatedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getQueueLimitAssociationResponseSchema: Schema<GetQueueLimitAssociationResponse> =
  s.object<GetQueueLimitAssociationResponse>(
    {
      queueId: s.string(),
      limitId: s.string(),
      status: statusAwsDeadlineCloudQueueLimitAssociationsApiSchema,
      createdAt: s.dateTime(),
      createdBy: s.string(),
      updatedAt: s.optional(s.dateTime()),
      updatedBy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
