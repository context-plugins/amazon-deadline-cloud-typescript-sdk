import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeInternalServerErrorExceptionSchema,
  type CodeInternalServerErrorException,
} from "./code-internal-server-error-exception.js";

export type BatchGetTaskError = {
  /** The farm ID of the task that could not be retrieved. */
  farmId: string;
  /** The queue ID of the task that could not be retrieved. */
  queueId: string;
  /** The job ID of the task that could not be retrieved. */
  jobId: string;
  /** The step ID of the task that could not be retrieved. */
  stepId: string;
  /** The task ID of the task that could not be retrieved. */
  taskId: string;
  /** The error code. */
  code: CodeInternalServerErrorException;
  /** The error message. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetTaskErrorSchema: Schema<BatchGetTaskError> = s.object<BatchGetTaskError>(
  {
    farmId: s.string(),
    queueId: s.string(),
    jobId: s.string(),
    stepId: s.string(),
    taskId: s.string(),
    code: codeInternalServerErrorExceptionSchema,
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
