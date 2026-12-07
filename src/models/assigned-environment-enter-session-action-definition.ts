import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssignedEnvironmentEnterSessionActionDefinition = {
  /** The environment ID of the assigned environment at the start of a session. */
  environmentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assignedEnvironmentEnterSessionActionDefinitionSchema: Schema<AssignedEnvironmentEnterSessionActionDefinition> =
  s.object<AssignedEnvironmentEnterSessionActionDefinition>(
    {
      environmentId: s.string(),
    },
    { additionalProperties: s.json() },
  );
