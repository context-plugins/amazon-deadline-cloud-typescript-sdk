import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpAddresses = {
  /** The IpV4 address of the network. */
  ipV4Addresses?: string[];
  /** The IpV6 address for the network and node component. */
  ipV6Addresses?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipAddressesSchema: Schema<IpAddresses> = s.object<IpAddresses>(
  {
    ipV4Addresses: s.optional(s.array(s.string())),
    ipV6Addresses: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
