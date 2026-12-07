import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { environmentDetailsErrorSchema, type EnvironmentDetailsError } from "./environment-details-error.js";
import {
  jobAttachmentDetailsErrorSchema,
  type JobAttachmentDetailsError,
} from "./job-attachment-details-error.js";
import { jobDetailsErrorSchema, type JobDetailsError } from "./job-details-error.js";
import { stepDetailsErrorSchema, type StepDetailsError } from "./step-details-error.js";

/** Exactly one member is set. */
export type GetJobEntityError = {
  jobDetails?: JobDetailsError;
  jobAttachmentDetails?: JobAttachmentDetailsError;
  stepDetails?: StepDetailsError;
  environmentDetails?: EnvironmentDetailsError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getJobEntityErrorSchema: Schema<GetJobEntityError> = s.object<GetJobEntityError>(
  {
    jobDetails: s.optional(s.lazy(() => jobDetailsErrorSchema)),
    jobAttachmentDetails: s.optional(s.lazy(() => jobAttachmentDetailsErrorSchema)),
    stepDetails: s.optional(s.lazy(() => stepDetailsErrorSchema)),
    environmentDetails: s.optional(s.lazy(() => environmentDetailsErrorSchema)),
  },
  { additionalProperties: s.json() },
);
