import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskParameterValueSchema, type TaskParameterValue } from "./task-parameter-value.js";

export type TaskRunSessionActionDefinition = {
  /** The task ID. */
  taskId?: string;
  /** The step ID. */
  stepId: string;
  /** The task parameters. */
  parameters: Record<string, TaskParameterValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskRunSessionActionDefinitionSchema: Schema<TaskRunSessionActionDefinition> =
  s.object<TaskRunSessionActionDefinition>(
    {
      taskId: s.optional(s.string()),
      stepId: s.string(),
      parameters: s.record(
        s.string(),
        s.lazy(() => taskParameterValueSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
