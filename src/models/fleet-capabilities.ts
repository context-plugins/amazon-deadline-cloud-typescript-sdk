import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fleetAmountCapabilitySchema, type FleetAmountCapability } from "./fleet-amount-capability.js";
import {
  fleetAttributeCapabilitySchema,
  type FleetAttributeCapability,
} from "./fleet-attribute-capability.js";

export type FleetCapabilities = {
  /** Amount capabilities of the fleet. */
  amounts?: FleetAmountCapability[];
  /** Attribute capabilities of the fleet. */
  attributes?: FleetAttributeCapability[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetCapabilitiesSchema: Schema<FleetCapabilities> = s.object<FleetCapabilities>(
  {
    amounts: s.optional(s.array(s.lazy(() => fleetAmountCapabilitySchema))),
    attributes: s.optional(s.array(s.lazy(() => fleetAttributeCapabilitySchema))),
  },
  { additionalProperties: s.json() },
);
