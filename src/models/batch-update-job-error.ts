import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeInternalServerErrorExceptionConflictExceptionSchema,
  type CodeInternalServerErrorExceptionConflictException,
} from "./code-internal-server-error-exception-conflict-exception.js";

export type BatchUpdateJobError = {
  /** The farm ID of the job that could not be updated. */
  farmId: string;
  /** The queue ID of the job that could not be updated. */
  queueId: string;
  /** The job ID of the job that could not be updated. */
  jobId: string;
  /** The error code. */
  code: CodeInternalServerErrorExceptionConflictException;
  /** The error message. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateJobErrorSchema: Schema<BatchUpdateJobError> = s.object<BatchUpdateJobError>(
  {
    farmId: s.string(),
    queueId: s.string(),
    jobId: s.string(),
    code: codeInternalServerErrorExceptionConflictExceptionSchema,
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
