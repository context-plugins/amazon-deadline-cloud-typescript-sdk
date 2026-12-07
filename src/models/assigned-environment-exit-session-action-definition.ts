import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssignedEnvironmentExitSessionActionDefinition = {
  /** The environment ID of the assigned environment when exiting a session. */
  environmentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assignedEnvironmentExitSessionActionDefinitionSchema: Schema<AssignedEnvironmentExitSessionActionDefinition> =
  s.object<AssignedEnvironmentExitSessionActionDefinition>(
    {
      environmentId: s.string(),
    },
    { additionalProperties: s.json() },
  );
