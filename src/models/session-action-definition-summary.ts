import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  environmentEnterSessionActionDefinitionSummarySchema,
  type EnvironmentEnterSessionActionDefinitionSummary,
} from "./environment-enter-session-action-definition-summary.js";
import {
  environmentExitSessionActionDefinitionSummarySchema,
  type EnvironmentExitSessionActionDefinitionSummary,
} from "./environment-exit-session-action-definition-summary.js";
import {
  syncInputJobAttachmentsSessionActionDefinitionSummarySchema,
  type SyncInputJobAttachmentsSessionActionDefinitionSummary,
} from "./sync-input-job-attachments-session-action-definition-summary.js";
import {
  taskRunSessionActionDefinitionSummarySchema,
  type TaskRunSessionActionDefinitionSummary,
} from "./task-run-session-action-definition-summary.js";

/** Exactly one member is set. */
export type SessionActionDefinitionSummary = {
  envEnter?: EnvironmentEnterSessionActionDefinitionSummary;
  envExit?: EnvironmentExitSessionActionDefinitionSummary;
  taskRun?: TaskRunSessionActionDefinitionSummary;
  syncInputJobAttachments?: SyncInputJobAttachmentsSessionActionDefinitionSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionActionDefinitionSummarySchema: Schema<SessionActionDefinitionSummary> =
  s.object<SessionActionDefinitionSummary>(
    {
      envEnter: s.optional(s.lazy(() => environmentEnterSessionActionDefinitionSummarySchema)),
      envExit: s.optional(s.lazy(() => environmentExitSessionActionDefinitionSummarySchema)),
      taskRun: s.optional(s.lazy(() => taskRunSessionActionDefinitionSummarySchema)),
      syncInputJobAttachments: s.optional(
        s.lazy(() => syncInputJobAttachmentsSessionActionDefinitionSummarySchema),
      ),
    },
    { additionalProperties: s.json() },
  );
