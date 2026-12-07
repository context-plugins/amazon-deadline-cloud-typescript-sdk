import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetSessionIdentifier = {
  /** The farm ID of the session. */
  farmId: string;
  /** The queue ID of the session. */
  queueId: string;
  /** The job ID of the session. */
  jobId: string;
  /** The session ID. */
  sessionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetSessionIdentifierSchema: Schema<BatchGetSessionIdentifier> =
  s.object<BatchGetSessionIdentifier>(
    {
      farmId: s.string(),
      queueId: s.string(),
      jobId: s.string(),
      sessionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
