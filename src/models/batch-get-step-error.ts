import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeInternalServerErrorExceptionSchema,
  type CodeInternalServerErrorException,
} from "./code-internal-server-error-exception.js";

export type BatchGetStepError = {
  /** The farm ID of the step that could not be retrieved. */
  farmId: string;
  /** The queue ID of the step that could not be retrieved. */
  queueId: string;
  /** The job ID of the step that could not be retrieved. */
  jobId: string;
  /** The step ID of the step that could not be retrieved. */
  stepId: string;
  /** The error code. */
  code: CodeInternalServerErrorException;
  /** The error message. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetStepErrorSchema: Schema<BatchGetStepError> = s.object<BatchGetStepError>(
  {
    farmId: s.string(),
    queueId: s.string(),
    jobId: s.string(),
    stepId: s.string(),
    code: codeInternalServerErrorExceptionSchema,
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
