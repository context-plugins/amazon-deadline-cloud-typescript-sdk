import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of template for the queue environment. */
export const TemplateType = {
  Json: "JSON",
  Yaml: "YAML",
} as const;
export type TemplateType = (typeof TemplateType)[keyof typeof TemplateType] | (string & {});

export const templateTypeSchema: EnumSchema<TemplateType> = s.enumOf<TemplateType>(TemplateType);
