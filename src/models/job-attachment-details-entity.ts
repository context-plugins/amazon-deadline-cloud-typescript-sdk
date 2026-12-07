import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentsSchema, type Attachments } from "./attachments.js";

export type JobAttachmentDetailsEntity = {
  /** The job ID. */
  jobId: string;
  attachments: Attachments;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobAttachmentDetailsEntitySchema: Schema<JobAttachmentDetailsEntity> =
  s.object<JobAttachmentDetailsEntity>(
    {
      jobId: s.string(),
      attachments: attachmentsSchema,
    },
    { additionalProperties: s.json() },
  );
