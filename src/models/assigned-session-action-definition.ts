import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assignedEnvironmentEnterSessionActionDefinitionSchema,
  type AssignedEnvironmentEnterSessionActionDefinition,
} from "./assigned-environment-enter-session-action-definition.js";
import {
  assignedEnvironmentExitSessionActionDefinitionSchema,
  type AssignedEnvironmentExitSessionActionDefinition,
} from "./assigned-environment-exit-session-action-definition.js";
import {
  assignedSyncInputJobAttachmentsSessionActionDefinitionSchema,
  type AssignedSyncInputJobAttachmentsSessionActionDefinition,
} from "./assigned-sync-input-job-attachments-session-action-definition.js";
import {
  assignedTaskRunSessionActionDefinitionSchema,
  type AssignedTaskRunSessionActionDefinition,
} from "./assigned-task-run-session-action-definition.js";

/** Exactly one member is set. */
export type AssignedSessionActionDefinition = {
  envEnter?: AssignedEnvironmentEnterSessionActionDefinition;
  envExit?: AssignedEnvironmentExitSessionActionDefinition;
  taskRun?: AssignedTaskRunSessionActionDefinition;
  syncInputJobAttachments?: AssignedSyncInputJobAttachmentsSessionActionDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assignedSessionActionDefinitionSchema: Schema<AssignedSessionActionDefinition> =
  s.object<AssignedSessionActionDefinition>(
    {
      envEnter: s.optional(s.lazy(() => assignedEnvironmentEnterSessionActionDefinitionSchema)),
      envExit: s.optional(s.lazy(() => assignedEnvironmentExitSessionActionDefinitionSchema)),
      taskRun: s.optional(s.lazy(() => assignedTaskRunSessionActionDefinitionSchema)),
      syncInputJobAttachments: s.optional(
        s.lazy(() => assignedSyncInputJobAttachmentsSessionActionDefinitionSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
