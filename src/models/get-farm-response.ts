import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetFarmResponse = {
  /** The farm ID of the farm to get. */
  farmId: string;
  /**
   * The display name of the farm. This field can store any content. Escape or encode this content
   * before displaying it on a webpage or any other system that might interpret the content of this
   * field.
   */
  displayName: string;
  /** The ARN of the KMS key used on the farm. */
  kmsKeyArn?: string;
  /** The date and time the resource was created. */
  createdAt: Date;
  /** The user or system that created this resource. */
  createdBy: string;
  /** The date and time the resource was updated. */
  updatedAt?: Date;
  /** The user or system that updated this resource. */
  updatedBy?: string;
  /**
   * The description of the farm. This field can store any content. Escape or encode this content
   * before displaying it on a webpage or any other system that might interpret the content of this
   * field.
   */
  description?: string;
  /**
   * A multiplier applied to the farm's calculated costs for usage data and budget tracking. A value
   * less than 1 represents a discount, a value greater than 1 represents a premium, and a value of
   * 1 represents no adjustment.
   */
  costScaleFactor: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFarmResponseSchema: Schema<GetFarmResponse> = s.object<GetFarmResponse>(
  {
    farmId: s.string(),
    displayName: s.string(),
    kmsKeyArn: s.optional(s.string()),
    createdAt: s.dateTime(),
    createdBy: s.string(),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    description: s.optional(s.string()),
    costScaleFactor: s.float64(),
  },
  { additionalProperties: s.json() },
);
