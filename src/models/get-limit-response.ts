import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLimitResponse = {
  /** The unique identifier of the farm that contains the limit. */
  farmId: string;
  /** The unique identifier of the limit. */
  limitId: string;
  /**
   * The number of resources from the limit that are being used by jobs. The result is delayed and
   * may not be the count at the time that you called the operation.
   */
  currentCount: number;
  /** The Unix timestamp of the date and time that the limit was created. */
  createdAt: Date;
  /** The user identifier of the person that created the limit. */
  createdBy: string;
  /** The Unix timestamp of the date and time that the limit was last updated. */
  updatedAt?: Date;
  /** The user identifier of the person that last updated the limit. */
  updatedBy?: string;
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
   * maxValue must not be 0. If the value is -1, there is no restriction on the number of resources
   * that can be acquired for this limit.
   */
  maxCount: number;
  /**
   * The description of the limit that helps identify what the limit is used for. This field can
   * store any content. Escape or encode this content before displaying it on a webpage or any other
   * system that might interpret the content of this field.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLimitResponseSchema: Schema<GetLimitResponse> = s.object<GetLimitResponse>(
  {
    farmId: s.string(),
    limitId: s.string(),
    currentCount: s.int(),
    createdAt: s.dateTime(),
    createdBy: s.string(),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    displayName: s.string(),
    amountRequirementName: s.string(),
    maxCount: s.int(),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
