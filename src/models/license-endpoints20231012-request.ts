import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LicenseEndpoints20231012Request = {
  /** The VPC (virtual private cloud) ID to use with the license endpoint. */
  vpcId: string;
  /** The subnet IDs. */
  subnetIds: string[];
  /** The security group IDs. */
  securityGroupIds: string[];
  /**
   * Each tag consists of a tag key and a tag value. Tag keys and values are both required, but tag
   * values can be empty strings.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseEndpoints20231012RequestSchema: Schema<LicenseEndpoints20231012Request> =
  s.object<LicenseEndpoints20231012Request>(
    {
      vpcId: s.string(),
      subnetIds: s.array(s.string()),
      securityGroupIds: s.array(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
