import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecycleStatusSessionSummarySchema,
  type LifecycleStatusSessionSummary,
} from "./lifecycle-status-session-summary.js";
import {
  targetLifecycleStatusSessionSummarySchema,
  type TargetLifecycleStatusSessionSummary,
} from "./target-lifecycle-status-session-summary.js";

export type SessionSummary = {
  /** The session ID. */
  sessionId: string;
  /** The fleet ID. */
  fleetId: string;
  /** The worker ID. */
  workerId: string;
  /** The date and time the resource started running. */
  startedAt: Date;
  /** The life cycle status for the session. */
  lifecycleStatus: LifecycleStatusSessionSummary;
  /** The date and time the resource ended running. */
  endedAt?: Date;
  /** The target life cycle status for the session. */
  targetLifecycleStatus?: TargetLifecycleStatusSessionSummary;
  /** The date and time the resource was updated. */
  updatedAt?: Date;
  /** The user or system that updated this resource. */
  updatedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionSummarySchema: Schema<SessionSummary> = s.object<SessionSummary>(
  {
    sessionId: s.string(),
    fleetId: s.string(),
    workerId: s.string(),
    startedAt: s.dateTime(),
    lifecycleStatus: lifecycleStatusSessionSummarySchema,
    endedAt: s.optional(s.dateTime()),
    targetLifecycleStatus: s.optional(s.lazy(() => targetLifecycleStatusSessionSummarySchema)),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
