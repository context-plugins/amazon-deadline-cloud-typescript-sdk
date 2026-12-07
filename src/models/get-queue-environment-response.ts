import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { templateTypeSchema, type TemplateType } from "./template-type.js";

export type GetQueueEnvironmentResponse = {
  /** The queue environment ID. */
  queueEnvironmentId: string;
  /** The name of the queue environment. */
  name: string;
  /** The priority of the queue environment. */
  priority: number;
  /** The type of template for the queue environment. */
  templateType: TemplateType;
  /** The template for the queue environment. */
  template: string;
  /** The date and time the resource was created. */
  createdAt: Date;
  /** The user or system that created this resource.&gt; */
  createdBy: string;
  /** The date and time the resource was updated. */
  updatedAt?: Date;
  /** The user or system that updated this resource. */
  updatedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getQueueEnvironmentResponseSchema: Schema<GetQueueEnvironmentResponse> =
  s.object<GetQueueEnvironmentResponse>(
    {
      queueEnvironmentId: s.string(),
      name: s.string(),
      priority: s.int(),
      templateType: templateTypeSchema,
      template: s.string(),
      createdAt: s.dateTime(),
      createdBy: s.string(),
      updatedAt: s.optional(s.dateTime()),
      updatedBy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
