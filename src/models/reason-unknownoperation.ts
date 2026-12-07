import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason that the request failed validation. */
export const ReasonUnknownoperation = {
  UnknownOperation: "UNKNOWN_OPERATION",
  CannotParse: "CANNOT_PARSE",
  FieldValidationFailed: "FIELD_VALIDATION_FAILED",
  Other: "OTHER",
} as const;
export type ReasonUnknownoperation =
  | (typeof ReasonUnknownoperation)[keyof typeof ReasonUnknownoperation]
  | (string & {});

export const reasonUnknownoperationSchema: EnumSchema<ReasonUnknownoperation> =
  s.enumOf<ReasonUnknownoperation>(ReasonUnknownoperation);
