import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stepParameterSchema, type StepParameter } from "./step-parameter.js";

export type ParameterSpace = {
  /** The parameters to search for. */
  parameters: StepParameter[];
  /** The combination expression to use in the search. */
  combination?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parameterSpaceSchema: Schema<ParameterSpace> = s.object<ParameterSpace>(
  {
    parameters: s.array(s.lazy(() => stepParameterSchema)),
    combination: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
