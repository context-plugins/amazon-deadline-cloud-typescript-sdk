import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessDeniedExceptionError = {
  message: string;
  /** Information about the resources in use when the exception was thrown. */
  context?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessDeniedExceptionErrorSchema: Schema<AccessDeniedExceptionError> =
  s.object<AccessDeniedExceptionError>(
    {
      message: s.string(),
      context: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
