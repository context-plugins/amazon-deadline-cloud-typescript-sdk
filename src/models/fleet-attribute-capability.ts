import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FleetAttributeCapability = {
  /** The name of the fleet attribute capability for the worker. */
  name: string;
  /** The number of fleet attribute capabilities. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetAttributeCapabilitySchema: Schema<FleetAttributeCapability> =
  s.object<FleetAttributeCapability>(
    {
      name: s.string(),
      values: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
