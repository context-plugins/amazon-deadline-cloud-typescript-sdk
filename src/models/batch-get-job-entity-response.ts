import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { getJobEntityErrorSchema, type GetJobEntityError } from "./get-job-entity-error.js";
import { jobEntitySchema, type JobEntity } from "./job-entity.js";

export type BatchGetJobEntityResponse = {
  /** A list of the job entities, or details, in the batch. */
  entities: JobEntity[];
  /** A list of errors from the job error logs for the batch. */
  errors: GetJobEntityError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetJobEntityResponseSchema: Schema<BatchGetJobEntityResponse> =
  s.object<BatchGetJobEntityResponse>(
    {
      entities: s.array(s.lazy(() => jobEntitySchema)),
      errors: s.array(s.lazy(() => getJobEntityErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
