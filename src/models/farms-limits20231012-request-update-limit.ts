import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FarmsLimits20231012RequestUpdateLimit = {
  /**
   * The new display name of the limit. This field can store any content. Escape or encode this
   * content before displaying it on a webpage or any other system that might interpret the content
   * of this field.
   */
  displayName?: string;
  /**
   * The new description of the limit. This field can store any content. Escape or encode this
   * content before displaying it on a webpage or any other system that might interpret the content
   * of this field.
   */
  description?: string;
  /**
   * The maximum number of resources constrained by this limit. When all of the resources are in
   * use, steps that require the limit won't be scheduled until the resource is available. If more
   * than the new maximum number is currently in use, running jobs finish but no new jobs are
   * started until the number of resources in use is below the new maximum number. The maxCount must
   * not be 0. If the value is -1, there is no restriction on the number of resources that can be
   * acquired for this limit.
   */
  maxCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsLimits20231012RequestUpdateLimitSchema: Schema<FarmsLimits20231012RequestUpdateLimit> =
  s.object<FarmsLimits20231012RequestUpdateLimit>(
    {
      displayName: s.optional(s.string()),
      description: s.optional(s.string()),
      maxCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
