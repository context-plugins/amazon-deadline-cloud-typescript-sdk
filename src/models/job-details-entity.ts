import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobDetailsJobAttachmentSettingsSchema,
  type JobDetailsJobAttachmentSettings,
} from "./job-details-job-attachment-settings.js";
import { jobParameterSchema, type JobParameter } from "./job-parameter.js";
import { jobRunAsUserSchema, type JobRunAsUser } from "./job-run-as-user.js";
import { pathMappingRuleSchema, type PathMappingRule } from "./path-mapping-rule.js";

export type JobDetailsEntity = {
  /** The job ID. */
  jobId: string;
  jobAttachmentSettings?: JobDetailsJobAttachmentSettings;
  jobRunAsUser?: JobRunAsUser;
  /** The log group name. */
  logGroupName: string;
  /** The queue role ARN. */
  queueRoleArn?: string;
  /** The parameters. */
  parameters?: Record<string, JobParameter>;
  /** The schema version. */
  schemaVersion: string;
  /**
   * The Open Job Description extensions that the job template uses. This value is used by the
   * worker agent.
   */
  extensions?: string[];
  /** The path mapping rules. */
  pathMappingRules?: PathMappingRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobDetailsEntitySchema: Schema<JobDetailsEntity> = s.object<JobDetailsEntity>(
  {
    jobId: s.string(),
    jobAttachmentSettings: s.optional(s.lazy(() => jobDetailsJobAttachmentSettingsSchema)),
    jobRunAsUser: s.optional(s.lazy(() => jobRunAsUserSchema)),
    logGroupName: s.string(),
    queueRoleArn: s.optional(s.string()),
    parameters: s.optional(
      s.record(
        s.string(),
        s.lazy(() => jobParameterSchema),
      ),
    ),
    schemaVersion: s.string(),
    extensions: s.optional(s.array(s.string())),
    pathMappingRules: s.optional(s.array(s.lazy(() => pathMappingRuleSchema))),
  },
  { additionalProperties: s.json() },
);
