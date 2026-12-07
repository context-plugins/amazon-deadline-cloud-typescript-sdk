import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assignedSessionActionDefinitionSchema,
  type AssignedSessionActionDefinition,
} from "./assigned-session-action-definition.js";

export type AssignedSessionAction = {
  /** The session action ID for the assigned session. */
  sessionActionId: string;
  /** Exactly one member is set. */
  definition: AssignedSessionActionDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assignedSessionActionSchema: Schema<AssignedSessionAction> = s.object<AssignedSessionAction>(
  {
    sessionActionId: s.string(),
    definition: assignedSessionActionDefinitionSchema,
  },
  { additionalProperties: s.json() },
);
