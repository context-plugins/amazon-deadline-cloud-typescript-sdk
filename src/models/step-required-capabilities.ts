import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stepAmountCapabilitySchema, type StepAmountCapability } from "./step-amount-capability.js";
import { stepAttributeCapabilitySchema, type StepAttributeCapability } from "./step-attribute-capability.js";

export type StepRequiredCapabilities = {
  /** The capability attributes that the step requires. */
  attributes: StepAttributeCapability[];
  /** The capability amounts that the step requires. */
  amounts: StepAmountCapability[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepRequiredCapabilitiesSchema: Schema<StepRequiredCapabilities> =
  s.object<StepRequiredCapabilities>(
    {
      attributes: s.array(s.lazy(() => stepAttributeCapabilitySchema)),
      amounts: s.array(s.lazy(() => stepAmountCapabilitySchema)),
    },
    { additionalProperties: s.json() },
  );
