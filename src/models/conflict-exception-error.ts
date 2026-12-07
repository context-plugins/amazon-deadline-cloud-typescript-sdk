import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reasonAwsDeadlineCloudFleetsApiSchema,
  type ReasonAwsDeadlineCloudFleetsApi,
} from "./reason-aws-deadline-cloud-fleets-api.js";

export type ConflictExceptionError = {
  message: string;
  /** A description of the error. */
  reason: ReasonAwsDeadlineCloudFleetsApi;
  /** The identifier of the resource in use. */
  resourceId: string;
  /** The type of the resource in use. */
  resourceType: string;
  /** Information about the resources in use when the exception was thrown. */
  context?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conflictExceptionErrorSchema: Schema<ConflictExceptionError> = s.object<ConflictExceptionError>(
  {
    message: s.string(),
    reason: reasonAwsDeadlineCloudFleetsApiSchema,
    resourceId: s.string(),
    resourceType: s.string(),
    context: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
