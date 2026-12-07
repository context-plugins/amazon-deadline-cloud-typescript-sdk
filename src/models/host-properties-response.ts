import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipAddressesSchema, type IpAddresses } from "./ip-addresses.js";

export type HostPropertiesResponse = {
  ipAddresses?: IpAddresses;
  /** The host name. */
  hostName?: string;
  /** The ARN of the host EC2 instance. */
  ec2InstanceArn?: string;
  /** The instance type of the host EC2 instance. */
  ec2InstanceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hostPropertiesResponseSchema: Schema<HostPropertiesResponse> = s.object<HostPropertiesResponse>(
  {
    ipAddresses: s.optional(s.lazy(() => ipAddressesSchema)),
    hostName: s.optional(s.string()),
    ec2InstanceArn: s.optional(s.string()),
    ec2InstanceType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
