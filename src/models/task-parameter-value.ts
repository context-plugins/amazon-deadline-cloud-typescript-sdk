import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type TaskParameterValue = {
  /** A signed integer represented as a string. */
  int?: string;
  /** A double precision IEEE-754 floating point number represented as a string. */
  float?: string;
  /** A UTF-8 string. */
  string?: string;
  /** A file system path represented as a string. */
  path?: string;
  /**
   * A range (for example 1-10) or selection of specific (for example 1,3,7,8,10) integers
   * represented as a string.
   */
  chunkInt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskParameterValueSchema: Schema<TaskParameterValue> = s.object<TaskParameterValue>(
  {
    int: s.optional(s.string()),
    float: s.optional(s.string()),
    string: s.optional(s.string()),
    path: s.optional(s.string()),
    chunkInt: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
