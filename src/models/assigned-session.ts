import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assignedSessionActionSchema, type AssignedSessionAction } from "./assigned-session-action.js";
import { logConfigurationSchema, type LogConfiguration } from "./log-configuration.js";

export type AssignedSession = {
  /** The queue ID of the assigned session. */
  queueId: string;
  /** The job ID for the assigned session. */
  jobId: string;
  /** The session actions to apply to the assigned session. */
  sessionActions: AssignedSessionAction[];
  logConfiguration: LogConfiguration;
  /**
   * Key-value hints that the service provides to guide how the session runs. This value is used by
   * the worker agent.
   */
  metadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assignedSessionSchema: Schema<AssignedSession> = s.object<AssignedSession>(
  {
    queueId: s.string(),
    jobId: s.string(),
    sessionActions: s.array(s.lazy(() => assignedSessionActionSchema)),
    logConfiguration: logConfigurationSchema,
    metadata: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
