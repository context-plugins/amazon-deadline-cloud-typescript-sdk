import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StepAttributeCapability = {
  /** The name of the step attribute. */
  name: string;
  /** Requires any of the step attributes in a given list. */
  anyOf?: string[];
  /** Requires all of the step attribute values. */
  allOf?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepAttributeCapabilitySchema: Schema<StepAttributeCapability> =
  s.object<StepAttributeCapability>(
    {
      name: s.string(),
      anyOf: s.optional(s.array(s.string())),
      allOf: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
