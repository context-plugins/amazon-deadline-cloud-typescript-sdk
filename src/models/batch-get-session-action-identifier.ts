import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetSessionActionIdentifier = {
  /** The farm ID of the session action. */
  farmId: string;
  /** The queue ID of the session action. */
  queueId: string;
  /** The job ID of the session action. */
  jobId: string;
  /** The session action ID. */
  sessionActionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetSessionActionIdentifierSchema: Schema<BatchGetSessionActionIdentifier> =
  s.object<BatchGetSessionActionIdentifier>(
    {
      farmId: s.string(),
      queueId: s.string(),
      jobId: s.string(),
      sessionActionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
