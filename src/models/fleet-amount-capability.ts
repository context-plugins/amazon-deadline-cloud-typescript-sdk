import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FleetAmountCapability = {
  /** The name of the fleet capability. */
  name: string;
  /** The minimum amount of fleet worker capability. */
  min: number;
  /** The maximum amount of the fleet worker capability. */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetAmountCapabilitySchema: Schema<FleetAmountCapability> = s.object<FleetAmountCapability>(
  {
    name: s.string(),
    min: s.float64(),
    max: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
