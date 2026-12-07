import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobEntityIdentifiersUnionSchema,
  type JobEntityIdentifiersUnion,
} from "./job-entity-identifiers-union.js";

export type FarmsFleetsWorkersWorkerIdBatchGetJobEntity20231012Request = {
  /** The job identifiers to include within the job entity batch details. */
  identifiers: JobEntityIdentifiersUnion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsFleetsWorkersWorkerIdBatchGetJobEntity20231012RequestSchema: Schema<FarmsFleetsWorkersWorkerIdBatchGetJobEntity20231012Request> =
  s.object<FarmsFleetsWorkersWorkerIdBatchGetJobEntity20231012Request>(
    {
      identifiers: s.array(s.lazy(() => jobEntityIdentifiersUnionSchema)),
    },
    { additionalProperties: s.json() },
  );
