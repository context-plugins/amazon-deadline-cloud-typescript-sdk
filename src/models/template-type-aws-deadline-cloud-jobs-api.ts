import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The file type for the job template. */
export const TemplateTypeAwsDeadlineCloudJobsApi = {
  Json: "JSON",
  Yaml: "YAML",
} as const;
export type TemplateTypeAwsDeadlineCloudJobsApi =
  | (typeof TemplateTypeAwsDeadlineCloudJobsApi)[keyof typeof TemplateTypeAwsDeadlineCloudJobsApi]
  | (string & {});

export const templateTypeAwsDeadlineCloudJobsApiSchema: EnumSchema<TemplateTypeAwsDeadlineCloudJobsApi> =
  s.enumOf<TemplateTypeAwsDeadlineCloudJobsApi>(TemplateTypeAwsDeadlineCloudJobsApi);
