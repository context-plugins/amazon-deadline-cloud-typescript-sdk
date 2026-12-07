import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeInternalServerErrorExceptionWithoutAccessDeniedExceptionSchema,
  type CodeInternalServerErrorExceptionWithoutAccessDeniedException,
} from "./code-internal-server-error-exception-without-access-denied-exception.js";

export type BatchGetWorkerError = {
  /** The farm ID of the worker that could not be retrieved. */
  farmId: string;
  /** The fleet ID of the worker that could not be retrieved. */
  fleetId: string;
  /** The worker ID of the worker that could not be retrieved. */
  workerId: string;
  /** The error code. */
  code: CodeInternalServerErrorExceptionWithoutAccessDeniedException;
  /** The error message. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetWorkerErrorSchema: Schema<BatchGetWorkerError> = s.object<BatchGetWorkerError>(
  {
    farmId: s.string(),
    fleetId: s.string(),
    workerId: s.string(),
    code: codeInternalServerErrorExceptionWithoutAccessDeniedExceptionSchema,
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
