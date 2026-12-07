import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code. */
export const Code = {
  AccessDeniedException: "AccessDeniedException",
  InternalServerException: "InternalServerException",
  ValidationException: "ValidationException",
  ResourceNotFoundException: "ResourceNotFoundException",
  MaxPayloadSizeExceeded: "MaxPayloadSizeExceeded",
  ConflictException: "ConflictException",
} as const;
export type Code = (typeof Code)[keyof typeof Code] | (string & {});

export const codeSchema: EnumSchema<Code> = s.enumOf<Code>(Code);
