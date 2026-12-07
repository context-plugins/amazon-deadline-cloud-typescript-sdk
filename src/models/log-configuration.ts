import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LogConfiguration = {
  /** The log drivers for worker related logs. */
  logDriver: string;
  /** The options for a log driver. */
  options?: Record<string, string>;
  /** The parameters for the log configuration. */
  parameters?: Record<string, string>;
  /** The log configuration error details. */
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logConfigurationSchema: Schema<LogConfiguration> = s.object<LogConfiguration>(
  {
    logDriver: s.string(),
    options: s.optional(s.record(s.string(), s.string())),
    parameters: s.optional(s.record(s.string(), s.string())),
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
