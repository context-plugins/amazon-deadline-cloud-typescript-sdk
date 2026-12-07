import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonUnknownoperationSchema, type ReasonUnknownoperation } from "./reason-unknownoperation.js";
import {
  validationExceptionFieldSchema,
  type ValidationExceptionField,
} from "./validation-exception-field.js";

export type ValidationExceptionError = {
  message: string;
  /** The reason that the request failed validation. */
  reason: ReasonUnknownoperation;
  /** A list of fields that failed validation. */
  fieldList?: ValidationExceptionField[];
  /** Information about the resources in use when the exception was thrown. */
  context?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationExceptionErrorSchema: Schema<ValidationExceptionError> =
  s.object<ValidationExceptionError>(
    {
      message: s.string(),
      reason: reasonUnknownoperationSchema,
      fieldList: s.optional(s.array(s.lazy(() => validationExceptionFieldSchema))),
      context: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
