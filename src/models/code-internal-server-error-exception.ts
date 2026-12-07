import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code. */
export const CodeInternalServerErrorException = {
  InternalServerErrorException: "InternalServerErrorException",
  ResourceNotFoundException: "ResourceNotFoundException",
  ValidationException: "ValidationException",
  AccessDeniedException: "AccessDeniedException",
  ThrottlingException: "ThrottlingException",
} as const;
export type CodeInternalServerErrorException =
  | (typeof CodeInternalServerErrorException)[keyof typeof CodeInternalServerErrorException]
  | (string & {});

export const codeInternalServerErrorExceptionSchema: EnumSchema<CodeInternalServerErrorException> =
  s.enumOf<CodeInternalServerErrorException>(CodeInternalServerErrorException);
