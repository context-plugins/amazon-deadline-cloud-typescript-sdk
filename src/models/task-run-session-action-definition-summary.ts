import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskParameterValueSchema, type TaskParameterValue } from "./task-parameter-value.js";

export type TaskRunSessionActionDefinitionSummary = {
  /** The task ID. */
  taskId?: string;
  /** The step ID. */
  stepId: string;
  /** The parameters of a task run in a session action. */
  parameters?: Record<string, TaskParameterValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskRunSessionActionDefinitionSummarySchema: Schema<TaskRunSessionActionDefinitionSummary> =
  s.object<TaskRunSessionActionDefinitionSummary>(
    {
      taskId: s.optional(s.string()),
      stepId: s.string(),
      parameters: s.optional(
        s.record(
          s.string(),
          s.lazy(() => taskParameterValueSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
