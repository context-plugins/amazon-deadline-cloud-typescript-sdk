import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reasonServicequotaexceededexceptionSchema,
  type ReasonServicequotaexceededexception,
} from "./reason-servicequotaexceededexception.js";

export type ServiceQuotaExceededExceptionErrorAwsDeadlineCloudFleetsApi = {
  message: string;
  /** A string that describes the reason the quota was exceeded. */
  reason: ReasonServicequotaexceededexception;
  /** The type of the affected resource */
  resourceType: string;
  /** Identifies the service that exceeded the quota. */
  serviceCode: string;
  /** Identifies the quota that has been exceeded. */
  quotaCode: string;
  /** The identifier of the affected resource. */
  resourceId?: string;
  /** Information about the resources in use when the exception was thrown. */
  context?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceQuotaExceededExceptionErrorAwsDeadlineCloudFleetsApiSchema: Schema<ServiceQuotaExceededExceptionErrorAwsDeadlineCloudFleetsApi> =
  s.object<ServiceQuotaExceededExceptionErrorAwsDeadlineCloudFleetsApi>(
    {
      message: s.string(),
      reason: reasonServicequotaexceededexceptionSchema,
      resourceType: s.string(),
      serviceCode: s.string(),
      quotaCode: s.string(),
      resourceId: s.optional(s.string()),
      context: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
