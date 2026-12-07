import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hostPropertiesResponseSchema, type HostPropertiesResponse } from "./host-properties-response.js";
import {
  lifecycleStatusBatchGetSessionItemSchema,
  type LifecycleStatusBatchGetSessionItem,
} from "./lifecycle-status-batch-get-session-item.js";
import { logConfigurationSchema, type LogConfiguration } from "./log-configuration.js";
import {
  targetLifecycleStatusAwsDeadlineCloudSessionsApiSchema,
  type TargetLifecycleStatusAwsDeadlineCloudSessionsApi,
} from "./target-lifecycle-status-aws-deadline-cloud-sessions-api.js";

export type GetSessionResponse = {
  /** The session ID. */
  sessionId: string;
  /** The fleet ID for the session. */
  fleetId: string;
  /** The worker ID for the session. */
  workerId: string;
  /** The date and time the resource started running. */
  startedAt: Date;
  /** The life cycle status of the session. */
  lifecycleStatus: LifecycleStatusBatchGetSessionItem;
  /** The date and time the resource ended running. */
  endedAt?: Date;
  /** The life cycle status with which the session started. */
  targetLifecycleStatus?: TargetLifecycleStatusAwsDeadlineCloudSessionsApi;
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

export const getSessionResponseSchema: Schema<GetSessionResponse> = s.object<GetSessionResponse>(
  {
    sessionId: s.string(),
    fleetId: s.string(),
    workerId: s.string(),
    startedAt: s.dateTime(),
    lifecycleStatus: lifecycleStatusBatchGetSessionItemSchema,
    endedAt: s.optional(s.dateTime()),
    targetLifecycleStatus: s.optional(s.lazy(() => targetLifecycleStatusAwsDeadlineCloudSessionsApiSchema)),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    log: logConfigurationSchema,
    hostProperties: s.optional(s.lazy(() => hostPropertiesResponseSchema)),
    workerLog: s.optional(s.lazy(() => logConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
