import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SyncInputJobAttachmentsSessionActionDefinitionSummary = {
  /** The step ID for the sync input job attachments session action summary. */
  stepId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const syncInputJobAttachmentsSessionActionDefinitionSummarySchema: Schema<SyncInputJobAttachmentsSessionActionDefinitionSummary> =
  s.object<SyncInputJobAttachmentsSessionActionDefinitionSummary>(
    {
      stepId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
