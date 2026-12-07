import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the job template, either JSON or YAML. */
export const TemplateTypeAwsDeadlineCloudOperationsApi = {
  Json: "JSON",
  Yaml: "YAML",
} as const;
export type TemplateTypeAwsDeadlineCloudOperationsApi =
  | (typeof TemplateTypeAwsDeadlineCloudOperationsApi)[keyof typeof TemplateTypeAwsDeadlineCloudOperationsApi]
  | (string & {});

export const templateTypeAwsDeadlineCloudOperationsApiSchema: EnumSchema<TemplateTypeAwsDeadlineCloudOperationsApi> =
  s.enumOf<TemplateTypeAwsDeadlineCloudOperationsApi>(TemplateTypeAwsDeadlineCloudOperationsApi);
