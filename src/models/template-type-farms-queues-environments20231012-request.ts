import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The template's file type, JSON or YAML. */
export const TemplateTypeFarmsQueuesEnvironments20231012Request = {
  Json: "JSON",
  Yaml: "YAML",
} as const;
export type TemplateTypeFarmsQueuesEnvironments20231012Request =
  | (typeof TemplateTypeFarmsQueuesEnvironments20231012Request)[keyof typeof TemplateTypeFarmsQueuesEnvironments20231012Request]
  | (string & {});

export const templateTypeFarmsQueuesEnvironments20231012RequestSchema: EnumSchema<TemplateTypeFarmsQueuesEnvironments20231012Request> =
  s.enumOf<TemplateTypeFarmsQueuesEnvironments20231012Request>(
    TemplateTypeFarmsQueuesEnvironments20231012Request,
  );
