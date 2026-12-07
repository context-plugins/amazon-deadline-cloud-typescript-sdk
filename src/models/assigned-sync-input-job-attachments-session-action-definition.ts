import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssignedSyncInputJobAttachmentsSessionActionDefinition = {
  /** The step ID for the assigned sync input job attachments session action. */
  stepId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assignedSyncInputJobAttachmentsSessionActionDefinitionSchema: Schema<AssignedSyncInputJobAttachmentsSessionActionDefinition> =
  s.object<AssignedSyncInputJobAttachmentsSessionActionDefinition>(
    {
      stepId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
