import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  templateTypeFarmsQueuesEnvironmentsQueueEnvironmentId20231012RequestSchema,
  type TemplateTypeFarmsQueuesEnvironmentsQueueEnvironmentId20231012Request,
} from "./template-type-farms-queues-environments-queue-environment-id20231012-request.js";

export type FarmsQueuesEnvironmentsQueueEnvironmentId20231012Request = {
  /** The priority to update. */
  priority?: number;
  /** The template type to update. */
  templateType?: TemplateTypeFarmsQueuesEnvironmentsQueueEnvironmentId20231012Request;
  /** The template to update. */
  template?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsQueuesEnvironmentsQueueEnvironmentId20231012RequestSchema: Schema<FarmsQueuesEnvironmentsQueueEnvironmentId20231012Request> =
  s.object<FarmsQueuesEnvironmentsQueueEnvironmentId20231012Request>(
    {
      priority: s.optional(s.int()),
      templateType: s.optional(
        s.lazy(() => templateTypeFarmsQueuesEnvironmentsQueueEnvironmentId20231012RequestSchema),
      ),
      template: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
