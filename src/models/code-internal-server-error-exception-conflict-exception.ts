import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code. */
export const CodeInternalServerErrorExceptionConflictException = {
  ConflictException: "ConflictException",
  InternalServerErrorException: "InternalServerErrorException",
  ResourceNotFoundException: "ResourceNotFoundException",
  ValidationException: "ValidationException",
  AccessDeniedException: "AccessDeniedException",
  ThrottlingException: "ThrottlingException",
} as const;
export type CodeInternalServerErrorExceptionConflictException =
  | (typeof CodeInternalServerErrorExceptionConflictException)[keyof typeof CodeInternalServerErrorExceptionConflictException]
  | (string & {});

export const codeInternalServerErrorExceptionConflictExceptionSchema: EnumSchema<CodeInternalServerErrorExceptionConflictException> =
  s.enumOf<CodeInternalServerErrorExceptionConflictException>(
    CodeInternalServerErrorExceptionConflictException,
  );
