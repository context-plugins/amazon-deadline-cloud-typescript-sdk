import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecycleStatusWorkerSessionSummarySchema,
  type LifecycleStatusWorkerSessionSummary,
} from "./lifecycle-status-worker-session-summary.js";
import {
  targetLifecycleStatusWorkerSessionSummarySchema,
  type TargetLifecycleStatusWorkerSessionSummary,
} from "./target-lifecycle-status-worker-session-summary.js";

export type WorkerSessionSummary = {
  /** The session ID for the session action. */
  sessionId: string;
  /** The queue ID for the queue associated to the worker. */
  queueId: string;
  /** The job ID for the job associated with the worker's session. */
  jobId: string;
  /** The date and time the resource started running. */
  startedAt: Date;
  /** The life cycle status for the worker's session. */
  lifecycleStatus: LifecycleStatusWorkerSessionSummary;
  /** The date and time the resource ended running. */
  endedAt?: Date;
  /** The life cycle status */
  targetLifecycleStatus?: TargetLifecycleStatusWorkerSessionSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workerSessionSummarySchema: Schema<WorkerSessionSummary> = s.object<WorkerSessionSummary>(
  {
    sessionId: s.string(),
    queueId: s.string(),
    jobId: s.string(),
    startedAt: s.dateTime(),
    lifecycleStatus: lifecycleStatusWorkerSessionSummarySchema,
    endedAt: s.optional(s.dateTime()),
    targetLifecycleStatus: s.optional(s.lazy(() => targetLifecycleStatusWorkerSessionSummarySchema)),
  },
  { additionalProperties: s.json() },
);
