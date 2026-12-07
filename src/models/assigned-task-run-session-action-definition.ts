import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskParameterValueSchema, type TaskParameterValue } from "./task-parameter-value.js";

export type AssignedTaskRunSessionActionDefinition = {
  /** The task ID. */
  taskId?: string;
  /** The step ID. */
  stepId: string;
  /** The parameters to include. */
  parameters: Record<string, TaskParameterValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assignedTaskRunSessionActionDefinitionSchema: Schema<AssignedTaskRunSessionActionDefinition> =
  s.object<AssignedTaskRunSessionActionDefinition>(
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
