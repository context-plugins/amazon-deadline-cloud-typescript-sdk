import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FixedBudgetSchedule = {
  /** When the budget starts. */
  startTime: Date;
  /** When the budget ends. */
  endTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fixedBudgetScheduleSchema: Schema<FixedBudgetSchedule> = s.object<FixedBudgetSchedule>(
  {
    startTime: s.dateTime(),
    endTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
