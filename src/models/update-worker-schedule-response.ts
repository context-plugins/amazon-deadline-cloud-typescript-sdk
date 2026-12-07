import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assignedSessionSchema, type AssignedSession } from "./assigned-session.js";
import { desiredWorkerStatusSchema, type DesiredWorkerStatus } from "./desired-worker-status.js";

export type UpdateWorkerScheduleResponse = {
  /** The assigned sessions to update. */
  assignedSessions: Record<string, AssignedSession>;
  /** The session actions associated with the worker schedule to cancel. */
  cancelSessionActions: Record<string, unknown>;
  /** The status to update the worker to. */
  desiredWorkerStatus?: DesiredWorkerStatus;
  /** Updates the time interval (in seconds) for the schedule. */
  updateIntervalSeconds: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateWorkerScheduleResponseSchema: Schema<UpdateWorkerScheduleResponse> =
  s.object<UpdateWorkerScheduleResponse>(
    {
      assignedSessions: s.record(
        s.string(),
        s.lazy(() => assignedSessionSchema),
      ),
      cancelSessionActions: s.record(s.string(), s.unknown()),
      desiredWorkerStatus: s.optional(s.lazy(() => desiredWorkerStatusSchema)),
      updateIntervalSeconds: s.int(),
    },
    { additionalProperties: s.json() },
  );
