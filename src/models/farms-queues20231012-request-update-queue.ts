import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  defaultBudgetActionFarmsQueues20231012RequestUpdateQueueSchema,
  type DefaultBudgetActionFarmsQueues20231012RequestUpdateQueue,
} from "./default-budget-action-farms-queues20231012-request-update-queue.js";
import { jobAttachmentSettingsSchema, type JobAttachmentSettings } from "./job-attachment-settings.js";
import { jobRunAsUserSchema, type JobRunAsUser } from "./job-run-as-user.js";
import { schedulingConfigurationSchema, type SchedulingConfiguration } from "./scheduling-configuration.js";

export type FarmsQueues20231012RequestUpdateQueue = {
  /**
   * The display name of the queue to update. This field can store any content. Escape or encode
   * this content before displaying it on a webpage or any other system that might interpret the
   * content of this field.
   */
  displayName?: string;
  /**
   * The description of the queue to update. This field can store any content. Escape or encode this
   * content before displaying it on a webpage or any other system that might interpret the content
   * of this field.
   */
  description?: string;
  /** The default action to take for a queue update if a budget isn't configured. */
  defaultBudgetAction?: DefaultBudgetActionFarmsQueues20231012RequestUpdateQueue;
  jobAttachmentSettings?: JobAttachmentSettings;
  /** The IAM role ARN that's used to run jobs from this queue. */
  roleArn?: string;
  jobRunAsUser?: JobRunAsUser;
  /** The required file system location names to add to the queue. */
  requiredFileSystemLocationNamesToAdd?: string[];
  /** The required file system location names to remove from the queue. */
  requiredFileSystemLocationNamesToRemove?: string[];
  /** The storage profile IDs to add. */
  allowedStorageProfileIdsToAdd?: string[];
  /** The storage profile ID to remove. */
  allowedStorageProfileIdsToRemove?: string[];
  /** Exactly one member is set. */
  schedulingConfiguration?: SchedulingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsQueues20231012RequestUpdateQueueSchema: Schema<FarmsQueues20231012RequestUpdateQueue> =
  s.object<FarmsQueues20231012RequestUpdateQueue>(
    {
      displayName: s.optional(s.string()),
      description: s.optional(s.string()),
      defaultBudgetAction: s.optional(
        s.lazy(() => defaultBudgetActionFarmsQueues20231012RequestUpdateQueueSchema),
      ),
      jobAttachmentSettings: s.optional(s.lazy(() => jobAttachmentSettingsSchema)),
      roleArn: s.optional(s.string()),
      jobRunAsUser: s.optional(s.lazy(() => jobRunAsUserSchema)),
      requiredFileSystemLocationNamesToAdd: s.optional(s.array(s.string())),
      requiredFileSystemLocationNamesToRemove: s.optional(s.array(s.string())),
      allowedStorageProfileIdsToAdd: s.optional(s.array(s.string())),
      allowedStorageProfileIdsToRemove: s.optional(s.array(s.string())),
      schedulingConfiguration: s.optional(s.lazy(() => schedulingConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
