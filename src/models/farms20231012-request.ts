import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Farms20231012Request = {
  /**
   * The display name of the farm. This field can store any content. Escape or encode this content
   * before displaying it on a webpage or any other system that might interpret the content of this
   * field.
   */
  displayName: string;
  /**
   * The description of the farm. This field can store any content. Escape or encode this content
   * before displaying it on a webpage or any other system that might interpret the content of this
   * field.
   */
  description?: string;
  /** The ARN of the KMS key to use on the farm. */
  kmsKeyArn?: string;
  /**
   * A multiplier applied to the farm's calculated costs for usage data and budget tracking. A value
   * less than 1 represents a discount, a value greater than 1 represents a premium, and a value of
   * 1 represents no adjustment. The default value is 1.
   */
  costScaleFactor?: number;
  /**
   * The tags to add to your farm. Each tag consists of a tag key and a tag value. Tag keys and
   * values are both required, but tag values can be empty strings.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farms20231012RequestSchema: Schema<Farms20231012Request> = s.object<Farms20231012Request>(
  {
    displayName: s.string(),
    description: s.optional(s.string()),
    kmsKeyArn: s.optional(s.string()),
    costScaleFactor: s.optional(s.float64()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
