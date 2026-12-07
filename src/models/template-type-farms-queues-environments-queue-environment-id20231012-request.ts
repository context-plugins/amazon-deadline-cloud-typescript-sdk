import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The template type to update. */
export const TemplateTypeFarmsQueuesEnvironmentsQueueEnvironmentId20231012Request = {
  Json: "JSON",
  Yaml: "YAML",
} as const;
export type TemplateTypeFarmsQueuesEnvironmentsQueueEnvironmentId20231012Request =
  | (typeof TemplateTypeFarmsQueuesEnvironmentsQueueEnvironmentId20231012Request)[keyof typeof TemplateTypeFarmsQueuesEnvironmentsQueueEnvironmentId20231012Request]
  | (string & {});

export const templateTypeFarmsQueuesEnvironmentsQueueEnvironmentId20231012RequestSchema: EnumSchema<TemplateTypeFarmsQueuesEnvironmentsQueueEnvironmentId20231012Request> =
  s.enumOf<TemplateTypeFarmsQueuesEnvironmentsQueueEnvironmentId20231012Request>(
    TemplateTypeFarmsQueuesEnvironmentsQueueEnvironmentId20231012Request,
  );
