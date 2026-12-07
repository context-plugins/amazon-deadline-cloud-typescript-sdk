import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { budgetScheduleSchema, type BudgetSchedule } from "./budget-schedule.js";
import { consumedUsagesSchema, type ConsumedUsages } from "./consumed-usages.js";
import { responseBudgetActionSchema, type ResponseBudgetAction } from "./response-budget-action.js";
import { statusGetBudgetResponseSchema, type StatusGetBudgetResponse } from "./status-get-budget-response.js";
import { usageTrackingResourceSchema, type UsageTrackingResource } from "./usage-tracking-resource.js";

export type GetBudgetResponse = {
  /** The budget ID. */
  budgetId: string;
  /** Exactly one member is set. */
  usageTrackingResource: UsageTrackingResource;
  /**
   * The status of the budget. ACTIVE–Get a budget being evaluated. INACTIVE–Get an inactive budget.
   * This can include expired, canceled, or deleted statuses.
   */
  status: StatusGetBudgetResponse;
  /**
   * The display name of the budget. This field can store any content. Escape or encode this content
   * before displaying it on a webpage or any other system that might interpret the content of this
   * field.
   */
  displayName: string;
  /** The consumed usage limit for the budget. */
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
   * The description of the budget. This field can store any content. Escape or encode this content
   * before displaying it on a webpage or any other system that might interpret the content of this
   * field.
   */
  description?: string;
  /** The budget actions for the budget. */
  actions: ResponseBudgetAction[];
  /** Exactly one member is set. */
  schedule: BudgetSchedule;
  /** The date and time the queue stopped. */
  queueStoppedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBudgetResponseSchema: Schema<GetBudgetResponse> = s.object<GetBudgetResponse>(
  {
    budgetId: s.string(),
    usageTrackingResource: usageTrackingResourceSchema,
    status: statusGetBudgetResponseSchema,
    displayName: s.string(),
    approximateDollarLimit: s.float64(),
    usages: consumedUsagesSchema,
    createdBy: s.string(),
    createdAt: s.dateTime(),
    updatedBy: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    actions: s.array(s.lazy(() => responseBudgetActionSchema)),
    schedule: budgetScheduleSchema,
    queueStoppedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
