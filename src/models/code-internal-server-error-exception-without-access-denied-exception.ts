import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code. */
export const CodeInternalServerErrorExceptionWithoutAccessDeniedException = {
  InternalServerErrorException: "InternalServerErrorException",
  ResourceNotFoundException: "ResourceNotFoundException",
  ValidationException: "ValidationException",
} as const;
export type CodeInternalServerErrorExceptionWithoutAccessDeniedException =
  | (typeof CodeInternalServerErrorExceptionWithoutAccessDeniedException)[keyof typeof CodeInternalServerErrorExceptionWithoutAccessDeniedException]
  | (string & {});

export const codeInternalServerErrorExceptionWithoutAccessDeniedExceptionSchema: EnumSchema<CodeInternalServerErrorExceptionWithoutAccessDeniedException> =
  s.enumOf<CodeInternalServerErrorExceptionWithoutAccessDeniedException>(
    CodeInternalServerErrorExceptionWithoutAccessDeniedException,
  );
