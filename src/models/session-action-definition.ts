import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  environmentEnterSessionActionDefinitionSchema,
  type EnvironmentEnterSessionActionDefinition,
} from "./environment-enter-session-action-definition.js";
import {
  environmentExitSessionActionDefinitionSchema,
  type EnvironmentExitSessionActionDefinition,
} from "./environment-exit-session-action-definition.js";
import {
  syncInputJobAttachmentsSessionActionDefinitionSchema,
  type SyncInputJobAttachmentsSessionActionDefinition,
} from "./sync-input-job-attachments-session-action-definition.js";
import {
  taskRunSessionActionDefinitionSchema,
  type TaskRunSessionActionDefinition,
} from "./task-run-session-action-definition.js";

/** Exactly one member is set. */
export type SessionActionDefinition = {
  envEnter?: EnvironmentEnterSessionActionDefinition;
  envExit?: EnvironmentExitSessionActionDefinition;
  taskRun?: TaskRunSessionActionDefinition;
  syncInputJobAttachments?: SyncInputJobAttachmentsSessionActionDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionActionDefinitionSchema: Schema<SessionActionDefinition> =
  s.object<SessionActionDefinition>(
    {
      envEnter: s.optional(s.lazy(() => environmentEnterSessionActionDefinitionSchema)),
      envExit: s.optional(s.lazy(() => environmentExitSessionActionDefinitionSchema)),
      taskRun: s.optional(s.lazy(() => taskRunSessionActionDefinitionSchema)),
      syncInputJobAttachments: s.optional(s.lazy(() => syncInputJobAttachmentsSessionActionDefinitionSchema)),
    },
    { additionalProperties: s.json() },
  );
