import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  templateTypeFarmsQueuesEnvironments20231012RequestSchema,
  type TemplateTypeFarmsQueuesEnvironments20231012Request,
} from "./template-type-farms-queues-environments20231012-request.js";

export type FarmsQueuesEnvironments20231012Request = {
  /**
   * Sets the priority of the environments in the queue from 0 to 10,000, where 0 is the highest
   * priority (activated first and deactivated last). If two environments share the same priority
   * value, the environment created first takes higher priority.
   */
  priority: number;
  /** The template's file type, JSON or YAML. */
  templateType: TemplateTypeFarmsQueuesEnvironments20231012Request;
  /** The environment template to use in the queue. */
  template: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsQueuesEnvironments20231012RequestSchema: Schema<FarmsQueuesEnvironments20231012Request> =
  s.object<FarmsQueuesEnvironments20231012Request>(
    {
      priority: s.int(),
      templateType: templateTypeFarmsQueuesEnvironments20231012RequestSchema,
      template: s.string(),
    },
    { additionalProperties: s.json() },
  );
