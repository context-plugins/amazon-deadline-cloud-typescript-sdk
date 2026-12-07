import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hostPropertiesResponseSchema, type HostPropertiesResponse } from "./host-properties-response.js";
import {
  lifecycleStatusBatchGetSessionItemSchema,
  type LifecycleStatusBatchGetSessionItem,
} from "./lifecycle-status-batch-get-session-item.js";
import { logConfigurationSchema, type LogConfiguration } from "./log-configuration.js";
import { targetLifecycleStatusSchema, type TargetLifecycleStatus } from "./target-lifecycle-status.js";

export type BatchGetSessionItem = {
  /** The farm ID of the session. */
  farmId: string;
  /** The queue ID of the session. */
  queueId: string;
  /** The job ID of the session. */
  jobId: string;
  /** The session ID. */
  sessionId: string;
  /** The fleet ID of the session. */
  fleetId: string;
  /** The worker ID of the session. */
  workerId: string;
  /** The date and time the resource started running. */
  startedAt: Date;
  /** The life cycle status of the session. */
  lifecycleStatus: LifecycleStatusBatchGetSessionItem;
  /** The date and time the resource ended running. */
  endedAt?: Date;
  /** The target life cycle status for the session. */
  targetLifecycleStatus?: TargetLifecycleStatus;
  /** The date and time the resource was updated. */
  updatedAt?: Date;
  /** The user or system that updated this resource. */
  updatedBy?: string;
  log: LogConfiguration;
  hostProperties?: HostPropertiesResponse;
  workerLog?: LogConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetSessionItemSchema: Schema<BatchGetSessionItem> = s.object<BatchGetSessionItem>(
  {
    farmId: s.string(),
    queueId: s.string(),
    jobId: s.string(),
    sessionId: s.string(),
    fleetId: s.string(),
    workerId: s.string(),
    startedAt: s.dateTime(),
    lifecycleStatus: lifecycleStatusBatchGetSessionItemSchema,
    endedAt: s.optional(s.dateTime()),
    targetLifecycleStatus: s.optional(s.lazy(() => targetLifecycleStatusSchema)),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    log: logConfigurationSchema,
    hostProperties: s.optional(s.lazy(() => hostPropertiesResponseSchema)),
    workerLog: s.optional(s.lazy(() => logConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
