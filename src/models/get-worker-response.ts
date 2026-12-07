import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hostPropertiesResponseSchema, type HostPropertiesResponse } from "./host-properties-response.js";
import { logConfigurationSchema, type LogConfiguration } from "./log-configuration.js";
import {
  statusBatchGetWorkerItemSchema,
  type StatusBatchGetWorkerItem,
} from "./status-batch-get-worker-item.js";

export type GetWorkerResponse = {
  /** The farm ID. */
  farmId: string;
  /** The fleet ID. */
  fleetId: string;
  /** The worker ID. */
  workerId: string;
  hostProperties?: HostPropertiesResponse;
  /** The status of the worker. */
  status: StatusBatchGetWorkerItem;
  log?: LogConfiguration;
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

export const getWorkerResponseSchema: Schema<GetWorkerResponse> = s.object<GetWorkerResponse>(
  {
    farmId: s.string(),
    fleetId: s.string(),
    workerId: s.string(),
    hostProperties: s.optional(s.lazy(() => hostPropertiesResponseSchema)),
    status: statusBatchGetWorkerItemSchema,
    log: s.optional(s.lazy(() => logConfigurationSchema)),
    createdAt: s.dateTime(),
    createdBy: s.string(),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
