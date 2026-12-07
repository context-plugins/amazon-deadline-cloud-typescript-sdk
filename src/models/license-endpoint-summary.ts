import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsDeadlineCloudLicenseEndpointsApiSchema,
  type StatusAwsDeadlineCloudLicenseEndpointsApi,
} from "./status-aws-deadline-cloud-license-endpoints-api.js";

export type LicenseEndpointSummary = {
  /** The license endpoint ID. */
  licenseEndpointId?: string;
  /** The status of the license endpoint. */
  status?: StatusAwsDeadlineCloudLicenseEndpointsApi;
  /** The status message of the license endpoint. */
  statusMessage?: string;
  /** The VPC (virtual private cloud) ID associated with the license endpoint. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseEndpointSummarySchema: Schema<LicenseEndpointSummary> = s.object<LicenseEndpointSummary>(
  {
    licenseEndpointId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsDeadlineCloudLicenseEndpointsApiSchema)),
    statusMessage: s.optional(s.string()),
    vpcId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
