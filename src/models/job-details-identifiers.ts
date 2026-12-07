import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobDetailsIdentifiers = {
  /** The job ID. */
  jobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobDetailsIdentifiersSchema: Schema<JobDetailsIdentifiers> = s.object<JobDetailsIdentifiers>(
  {
    jobId: s.string(),
  },
  { additionalProperties: s.json() },
);
