import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeInternalServerErrorExceptionWithoutAccessDeniedExceptionSchema,
  type CodeInternalServerErrorExceptionWithoutAccessDeniedException,
} from "./code-internal-server-error-exception-without-access-denied-exception.js";

export type BatchGetSessionActionError = {
  /** The farm ID of the session action that could not be retrieved. */
  farmId: string;
  /** The queue ID of the session action that could not be retrieved. */
  queueId: string;
  /** The job ID of the session action that could not be retrieved. */
  jobId: string;
  /** The session action ID of the session action that could not be retrieved. */
  sessionActionId: string;
  /** The error code. */
  code: CodeInternalServerErrorExceptionWithoutAccessDeniedException;
  /** The error message. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetSessionActionErrorSchema: Schema<BatchGetSessionActionError> =
  s.object<BatchGetSessionActionError>(
    {
      farmId: s.string(),
      queueId: s.string(),
      jobId: s.string(),
      sessionActionId: s.string(),
      code: codeInternalServerErrorExceptionWithoutAccessDeniedExceptionSchema,
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
