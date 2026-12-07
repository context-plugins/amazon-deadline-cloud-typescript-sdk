import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  templateTypeAwsDeadlineCloudOperationsApiSchema,
  type TemplateTypeAwsDeadlineCloudOperationsApi,
} from "./template-type-aws-deadline-cloud-operations-api.js";

export type CopyJobTemplateResponse = {
  /** The format of the job template, either JSON or YAML. */
  templateType: TemplateTypeAwsDeadlineCloudOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const copyJobTemplateResponseSchema: Schema<CopyJobTemplateResponse> =
  s.object<CopyJobTemplateResponse>(
    {
      templateType: templateTypeAwsDeadlineCloudOperationsApiSchema,
    },
    { additionalProperties: s.json() },
  );
