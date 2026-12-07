import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThrottlingExceptionError = {
  message: string;
  /** Identifies the service that is being throttled. */
  serviceCode?: string;
  /** Identifies the quota that is being throttled. */
  quotaCode?: string;
  /** The number of seconds a client should wait before retrying the request. */
  retryAfterSeconds?: number;
  /** Information about the resources in use when the exception was thrown. */
  context?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const throttlingExceptionErrorSchema: Schema<ThrottlingExceptionError> =
  s.object<ThrottlingExceptionError>(
    {
      message: s.string(),
      serviceCode: s.optional(s.string()),
      quotaCode: s.optional(s.string()),
      retryAfterSeconds: s.optional(s.int()),
      context: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
