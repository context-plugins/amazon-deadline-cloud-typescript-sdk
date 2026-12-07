import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SyncInputJobAttachmentsSessionActionDefinition = {
  /** The step ID for the sync input job attachments session action. */
  stepId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const syncInputJobAttachmentsSessionActionDefinitionSchema: Schema<SyncInputJobAttachmentsSessionActionDefinition> =
  s.object<SyncInputJobAttachmentsSessionActionDefinition>(
    {
      stepId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
