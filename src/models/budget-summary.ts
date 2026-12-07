import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { consumedUsagesSchema, type ConsumedUsages } from "./consumed-usages.js";
import { statusSchema, type Status } from "./status.js";
import { usageTrackingResourceSchema, type UsageTrackingResource } from "./usage-tracking-resource.js";

export type BudgetSummary = {
  /** The budget ID. */
  budgetId: string;
  /** Exactly one member is set. */
  usageTrackingResource: UsageTrackingResource;
  /**
   * The status of the budget. ACTIVE–The budget is being evaluated. INACTIVE–The budget is
   * inactive. This can include Expired, Canceled, or deleted Deleted statuses.
   */
  status: Status;
  /**
   * The display name of the budget summary to update. This field can store any content. Escape or
   * encode this content before displaying it on a webpage or any other system that might interpret
   * the content of this field.
   */
  displayName: string;
  /** The approximate dollar limit of the budget. */
  approximateDollarLimit: number;
  usages: ConsumedUsages;
  /** The user or system that created this resource. */
  createdBy: string;
  /** The date and time the resource was created. */
  createdAt: Date;
  /** The user or system that updated this resource. */
  updatedBy?: string;
  /** The date and time the resource was updated. */
  updatedAt?: Date;
  /**
   * The description of the budget summary. This field can store any content. Escape or encode this
   * content before displaying it on a webpage or any other system that might interpret the content
   * of this field.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const budgetSummarySchema: Schema<BudgetSummary> = s.object<BudgetSummary>(
  {
    budgetId: s.string(),
    usageTrackingResource: usageTrackingResourceSchema,
    status: statusSchema,
    displayName: s.string(),
    approximateDollarLimit: s.float64(),
    usages: consumedUsagesSchema,
    createdBy: s.string(),
    createdAt: s.dateTime(),
    updatedBy: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
