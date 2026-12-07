import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipAddressesSchema, type IpAddresses } from "./ip-addresses.js";

export type HostPropertiesRequest = {
  ipAddresses?: IpAddresses;
  /** The host name. */
  hostName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hostPropertiesRequestSchema: Schema<HostPropertiesRequest> = s.object<HostPropertiesRequest>(
  {
    ipAddresses: s.optional(s.lazy(() => ipAddressesSchema)),
    hostName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
