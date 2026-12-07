import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcConfiguration = {
  /** The ARNs of the VPC Lattice resource configurations attached to the fleet. */
  resourceConfigurationArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcConfigurationSchema: Schema<VpcConfiguration> = s.object<VpcConfiguration>(
  {
    resourceConfigurationArns: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
