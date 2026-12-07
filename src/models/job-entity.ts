import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  environmentDetailsEntitySchema,
  type EnvironmentDetailsEntity,
} from "./environment-details-entity.js";
import {
  jobAttachmentDetailsEntitySchema,
  type JobAttachmentDetailsEntity,
} from "./job-attachment-details-entity.js";
import { jobDetailsEntitySchema, type JobDetailsEntity } from "./job-details-entity.js";
import { stepDetailsEntitySchema, type StepDetailsEntity } from "./step-details-entity.js";

/** Exactly one member is set. */
export type JobEntity = {
  jobDetails?: JobDetailsEntity;
  jobAttachmentDetails?: JobAttachmentDetailsEntity;
  stepDetails?: StepDetailsEntity;
  environmentDetails?: EnvironmentDetailsEntity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobEntitySchema: Schema<JobEntity> = s.object<JobEntity>(
  {
    jobDetails: s.optional(s.lazy(() => jobDetailsEntitySchema)),
    jobAttachmentDetails: s.optional(s.lazy(() => jobAttachmentDetailsEntitySchema)),
    stepDetails: s.optional(s.lazy(() => stepDetailsEntitySchema)),
    environmentDetails: s.optional(s.lazy(() => environmentDetailsEntitySchema)),
  },
  { additionalProperties: s.json() },
);
