import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blockedReasonSchema, type BlockedReason } from "./blocked-reason.js";
import { defaultBudgetActionSchema, type DefaultBudgetAction } from "./default-budget-action.js";
import { jobAttachmentSettingsSchema, type JobAttachmentSettings } from "./job-attachment-settings.js";
import { jobRunAsUserSchema, type JobRunAsUser } from "./job-run-as-user.js";
import { schedulingConfigurationSchema, type SchedulingConfiguration } from "./scheduling-configuration.js";
import {
  statusAwsDeadlineCloudQueuesApiSchema,
  type StatusAwsDeadlineCloudQueuesApi,
} from "./status-aws-deadline-cloud-queues-api.js";

export type GetQueueResponse = {
  /** The farm ID for the queue. */
  farmId: string;
  /** The queue ID. */
  queueId: string;
  /**
   * The display name of the queue. This field can store any content. Escape or encode this content
   * before displaying it on a webpage or any other system that might interpret the content of this
   * field.
   */
  displayName: string;
  /**
   * The status of the queue. ACTIVE–The queue is active. SCHEDULING–The queue is scheduling.
   * SCHEDULING_BLOCKED–The queue scheduling is blocked. See the provided reason.
   */
  status: StatusAwsDeadlineCloudQueuesApi;
  /** The default action taken on a queue if a budget wasn't configured. */
  defaultBudgetAction: DefaultBudgetAction;
  /** The reason the queue was blocked. */
  blockedReason?: BlockedReason;
  /** The date and time the resource was created. */
  createdAt: Date;
  /** The user or system that created this resource. */
  createdBy: string;
  /** The date and time the resource was updated. */
  updatedAt?: Date;
  /** The user or system that updated this resource. */
  updatedBy?: string;
  /**
   * The description of the queue. This field can store any content. Escape or encode this content
   * before displaying it on a webpage or any other system that might interpret the content of this
   * field.
   */
  description?: string;
  jobAttachmentSettings?: JobAttachmentSettings;
  /** The IAM role ARN. */
  roleArn?: string;
  /** A list of the required file system location names in the queue. */
  requiredFileSystemLocationNames?: string[];
  /** The storage profile IDs for the queue. */
  allowedStorageProfileIds?: string[];
  jobRunAsUser?: JobRunAsUser;
  /** Exactly one member is set. */
  schedulingConfiguration?: SchedulingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getQueueResponseSchema: Schema<GetQueueResponse> = s.object<GetQueueResponse>(
  {
    farmId: s.string(),
    queueId: s.string(),
    displayName: s.string(),
    status: statusAwsDeadlineCloudQueuesApiSchema,
    defaultBudgetAction: defaultBudgetActionSchema,
    blockedReason: s.optional(s.lazy(() => blockedReasonSchema)),
    createdAt: s.dateTime(),
    createdBy: s.string(),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    description: s.optional(s.string()),
    jobAttachmentSettings: s.optional(s.lazy(() => jobAttachmentSettingsSchema)),
    roleArn: s.optional(s.string()),
    requiredFileSystemLocationNames: s.optional(s.array(s.string())),
    allowedStorageProfileIds: s.optional(s.array(s.string())),
    jobRunAsUser: s.optional(s.lazy(() => jobRunAsUserSchema)),
    schedulingConfiguration: s.optional(s.lazy(() => schedulingConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
