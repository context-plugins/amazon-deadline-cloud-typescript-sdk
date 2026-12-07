import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type JobParameter = {
  /** A signed integer represented as a string. */
  int?: string;
  /** A double precision IEEE-754 floating point number represented as a string. */
  float?: string;
  /** A UTF-8 string. */
  string?: string;
  /** A file system path represented as a string. */
  path?: string;
  /**
   * A boolean value represented as a string. Accepted values are true, false, yes, no, on, off, 1,
   * and 0, case-insensitive.
   */
  bool?: string;
  /** An Open Job Description range expression represented as a string, such as 1-10:2. */
  rangeExpr?: string;
  /** A list of UTF-8 strings. */
  stringList?: string[];
  /** A list of file system paths, each represented as a string. */
  pathList?: string[];
  /** A list of signed integers, each represented as a string. */
  intList?: string[];
  /** A list of double precision IEEE-754 floating point numbers, each represented as a string. */
  floatList?: string[];
  /** A list of boolean values, each represented as a string. */
  boolList?: string[];
  /** A list of lists of signed integers, each represented as a string. */
  intListList?: string[][];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobParameterSchema: Schema<JobParameter> = s.object<JobParameter>(
  {
    int: s.optional(s.string()),
    float: s.optional(s.string()),
    string: s.optional(s.string()),
    path: s.optional(s.string()),
    bool: s.optional(s.string()),
    rangeExpr: s.optional(s.string()),
    stringList: s.optional(s.array(s.string())),
    pathList: s.optional(s.array(s.string())),
    intList: s.optional(s.array(s.string())),
    floatList: s.optional(s.array(s.string())),
    boolList: s.optional(s.array(s.string())),
    intListList: s.optional(s.array(s.array(s.string()))),
  },
  { additionalProperties: s.json() },
);
