import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hostPropertiesResponseSchema, type HostPropertiesResponse } from "./host-properties-response.js";
import {
  statusAwsDeadlineCloudSearchApiSchema,
  type StatusAwsDeadlineCloudSearchApi,
} from "./status-aws-deadline-cloud-search-api.js";

export type WorkerSearchSummary = {
  /** The fleet ID. */
  fleetId?: string;
  /** The worker ID. */
  workerId?: string;
  /** The status of the worker search. */
  status?: StatusAwsDeadlineCloudSearchApi;
  hostProperties?: HostPropertiesResponse;
  /** The user or system that created this resource. */
  createdBy?: string;
  /** The date and time the resource was created. */
  createdAt?: Date;
  /** The user or system that updated this resource. */
  updatedBy?: string;
  /** The date and time the resource was updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workerSearchSummarySchema: Schema<WorkerSearchSummary> = s.object<WorkerSearchSummary>(
  {
    fleetId: s.optional(s.string()),
    workerId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsDeadlineCloudSearchApiSchema)),
    hostProperties: s.optional(s.lazy(() => hostPropertiesResponseSchema)),
    createdBy: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
