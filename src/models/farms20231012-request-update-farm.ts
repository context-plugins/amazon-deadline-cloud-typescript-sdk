import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Farms20231012RequestUpdateFarm = {
  /**
   * The display name of the farm to update. This field can store any content. Escape or encode this
   * content before displaying it on a webpage or any other system that might interpret the content
   * of this field.
   */
  displayName?: string;
  /**
   * The description of the farm to update. This field can store any content. Escape or encode this
   * content before displaying it on a webpage or any other system that might interpret the content
   * of this field.
   */
  description?: string;
  /**
   * A multiplier applied to the farm's calculated costs for usage data and budget tracking. A value
   * less than 1 represents a discount, a value greater than 1 represents a premium, and a value of
   * 1 represents no adjustment.
   */
  costScaleFactor?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farms20231012RequestUpdateFarmSchema: Schema<Farms20231012RequestUpdateFarm> =
  s.object<Farms20231012RequestUpdateFarm>(
    {
      displayName: s.optional(s.string()),
      description: s.optional(s.string()),
      costScaleFactor: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
