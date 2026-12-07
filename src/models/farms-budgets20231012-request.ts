import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { budgetActionToAddSchema, type BudgetActionToAdd } from "./budget-action-to-add.js";
import { budgetScheduleSchema, type BudgetSchedule } from "./budget-schedule.js";
import { usageTrackingResourceSchema, type UsageTrackingResource } from "./usage-tracking-resource.js";

export type FarmsBudgets20231012Request = {
  /**
   * The display name of the budget. This field can store any content. Escape or encode this content
   * before displaying it on a webpage or any other system that might interpret the content of this
   * field.
   */
  displayName: string;
  /**
   * The description of the budget. This field can store any content. Escape or encode this content
   * before displaying it on a webpage or any other system that might interpret the content of this
   * field.
   */
  description?: string;
  /** Exactly one member is set. */
  usageTrackingResource: UsageTrackingResource;
  /** The dollar limit based on consumed usage. */
  approximateDollarLimit: number;
  /** The budget actions to specify what happens when the budget runs out. */
  actions: BudgetActionToAdd[];
  /** Exactly one member is set. */
  schedule: BudgetSchedule;
  /**
   * Each tag consists of a tag key and a tag value. Tag keys and values are both required, but tag
   * values can be empty strings.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsBudgets20231012RequestSchema: Schema<FarmsBudgets20231012Request> =
  s.object<FarmsBudgets20231012Request>(
    {
      displayName: s.string(),
      description: s.optional(s.string()),
      usageTrackingResource: usageTrackingResourceSchema,
      approximateDollarLimit: s.float64(),
      actions: s.array(s.lazy(() => budgetActionToAddSchema)),
      schedule: budgetScheduleSchema,
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
