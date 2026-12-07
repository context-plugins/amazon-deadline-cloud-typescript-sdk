import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsDeadlineCloudLicenseEndpointsApiSchema,
  type StatusAwsDeadlineCloudLicenseEndpointsApi,
} from "./status-aws-deadline-cloud-license-endpoints-api.js";

export type GetLicenseEndpointResponse = {
  /** The license endpoint ID. */
  licenseEndpointId: string;
  /** The status of the license endpoint. */
  status: StatusAwsDeadlineCloudLicenseEndpointsApi;
  /** The status message of the license endpoint. */
  statusMessage: string;
  /** The VPC (virtual private cloud) ID associated with the license endpoint. */
  vpcId?: string;
  /** The DNS name. */
  dnsName?: string;
  /** The subnet IDs. */
  subnetIds?: string[];
  /** The security group IDs for the license endpoint. */
  securityGroupIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLicenseEndpointResponseSchema: Schema<GetLicenseEndpointResponse> =
  s.object<GetLicenseEndpointResponse>(
    {
      licenseEndpointId: s.string(),
      status: statusAwsDeadlineCloudLicenseEndpointsApiSchema,
      statusMessage: s.string(),
      vpcId: s.optional(s.string()),
      dnsName: s.optional(s.string()),
      subnetIds: s.optional(s.array(s.string())),
      securityGroupIds: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
