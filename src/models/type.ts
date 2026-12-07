import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of budget action to add. */
export const Type = {
  StopSchedulingAndCompleteTasks: "STOP_SCHEDULING_AND_COMPLETE_TASKS",
  StopSchedulingAndCancelTasks: "STOP_SCHEDULING_AND_CANCEL_TASKS",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
