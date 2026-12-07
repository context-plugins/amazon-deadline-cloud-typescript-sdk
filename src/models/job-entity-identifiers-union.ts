import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  environmentDetailsIdentifiersSchema,
  type EnvironmentDetailsIdentifiers,
} from "./environment-details-identifiers.js";
import {
  jobAttachmentDetailsIdentifiersSchema,
  type JobAttachmentDetailsIdentifiers,
} from "./job-attachment-details-identifiers.js";
import { jobDetailsIdentifiersSchema, type JobDetailsIdentifiers } from "./job-details-identifiers.js";
import { stepDetailsIdentifiersSchema, type StepDetailsIdentifiers } from "./step-details-identifiers.js";

/** Exactly one member is set. */
export type JobEntityIdentifiersUnion = {
  jobDetails?: JobDetailsIdentifiers;
  jobAttachmentDetails?: JobAttachmentDetailsIdentifiers;
  stepDetails?: StepDetailsIdentifiers;
  environmentDetails?: EnvironmentDetailsIdentifiers;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobEntityIdentifiersUnionSchema: Schema<JobEntityIdentifiersUnion> =
  s.object<JobEntityIdentifiersUnion>(
    {
      jobDetails: s.optional(s.lazy(() => jobDetailsIdentifiersSchema)),
      jobAttachmentDetails: s.optional(s.lazy(() => jobAttachmentDetailsIdentifiersSchema)),
      stepDetails: s.optional(s.lazy(() => stepDetailsIdentifiersSchema)),
      environmentDetails: s.optional(s.lazy(() => environmentDetailsIdentifiersSchema)),
    },
    { additionalProperties: s.json() },
  );
