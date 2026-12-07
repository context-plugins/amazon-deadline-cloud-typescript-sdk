import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  defaultBudgetActionFarmsQueues20231012RequestSchema,
  type DefaultBudgetActionFarmsQueues20231012Request,
} from "./default-budget-action-farms-queues20231012-request.js";
import { jobAttachmentSettingsSchema, type JobAttachmentSettings } from "./job-attachment-settings.js";
import { jobRunAsUserSchema, type JobRunAsUser } from "./job-run-as-user.js";
import { schedulingConfigurationSchema, type SchedulingConfiguration } from "./scheduling-configuration.js";

export type FarmsQueues20231012Request = {
  /**
   * The display name of the queue. This field can store any content. Escape or encode this content
   * before displaying it on a webpage or any other system that might interpret the content of this
   * field.
   */
  displayName: string;
  /**
   * The description of the queue. This field can store any content. Escape or encode this content
   * before displaying it on a webpage or any other system that might interpret the content of this
   * field.
   */
  description?: string;
  /** The default action to take on a queue if a budget isn't configured. */
  defaultBudgetAction?: DefaultBudgetActionFarmsQueues20231012Request;
  jobAttachmentSettings?: JobAttachmentSettings;
  /** The IAM role ARN that workers will use while running jobs for this queue. */
  roleArn?: string;
  jobRunAsUser?: JobRunAsUser;
  /** The file system location name to include in the queue. */
  requiredFileSystemLocationNames?: string[];
  /** The storage profile IDs to include in the queue. */
  allowedStorageProfileIds?: string[];
  /**
   * Each tag consists of a tag key and a tag value. Tag keys and values are both required, but tag
   * values can be empty strings.
   */
  tags?: Record<string, string>;
  /** Exactly one member is set. */
  schedulingConfiguration?: SchedulingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsQueues20231012RequestSchema: Schema<FarmsQueues20231012Request> =
  s.object<FarmsQueues20231012Request>(
    {
      displayName: s.string(),
      description: s.optional(s.string()),
      defaultBudgetAction: s.optional(s.lazy(() => defaultBudgetActionFarmsQueues20231012RequestSchema)),
      jobAttachmentSettings: s.optional(s.lazy(() => jobAttachmentSettingsSchema)),
      roleArn: s.optional(s.string()),
      jobRunAsUser: s.optional(s.lazy(() => jobRunAsUserSchema)),
      requiredFileSystemLocationNames: s.optional(s.array(s.string())),
      allowedStorageProfileIds: s.optional(s.array(s.string())),
      tags: s.optional(s.record(s.string(), s.string())),
      schedulingConfiguration: s.optional(s.lazy(() => schedulingConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
