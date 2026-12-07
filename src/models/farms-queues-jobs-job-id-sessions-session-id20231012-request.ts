import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FarmsQueuesJobsJobIdSessionsSessionId20231012Request = {
  /** The life cycle status to update in the session. @default "ENDED" */
  targetLifecycleStatus?: "ENDED";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsQueuesJobsJobIdSessionsSessionId20231012RequestSchema: Schema<FarmsQueuesJobsJobIdSessionsSessionId20231012Request> =
  s.object<FarmsQueuesJobsJobIdSessionsSessionId20231012Request>(
    {
      targetLifecycleStatus: s.defaulted(s.literal("ENDED"), "ENDED"),
    },
    { additionalProperties: s.json() },
  );
