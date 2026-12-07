import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FarmsLimits20231012Request = {
  /**
   * The display name of the limit. This field can store any content. Escape or encode this content
   * before displaying it on a webpage or any other system that might interpret the content of this
   * field.
   */
  displayName: string;
  /**
   * The value that you specify as the name in the amounts field of the hostRequirements in a step
   * of a job template to declare the limit requirement.
   */
  amountRequirementName: string;
  /**
   * The maximum number of resources constrained by this limit. When all of the resources are in
   * use, steps that require the limit won't be scheduled until the resource is available. The
   * maxCount must not be 0. If the value is -1, there is no restriction on the number of resources
   * that can be acquired for this limit.
   */
  maxCount: number;
  /**
   * A description of the limit. A description helps you identify the purpose of the limit. This
   * field can store any content. Escape or encode this content before displaying it on a webpage or
   * any other system that might interpret the content of this field.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsLimits20231012RequestSchema: Schema<FarmsLimits20231012Request> =
  s.object<FarmsLimits20231012Request>(
    {
      displayName: s.string(),
      amountRequirementName: s.string(),
      maxCount: s.int(),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
