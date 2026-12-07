import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stepParameterChunksSchema, type StepParameterChunks } from "./step-parameter-chunks.js";
import {
  typeAwsDeadlineCloudOperationsApiSchema,
  type TypeAwsDeadlineCloudOperationsApi,
} from "./type-aws-deadline-cloud-operations-api.js";

export type StepParameter = {
  /** The name of the parameter. */
  name: string;
  /** The data type of the parameter. */
  type: TypeAwsDeadlineCloudOperationsApi;
  chunks?: StepParameterChunks;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepParameterSchema: Schema<StepParameter> = s.object<StepParameter>(
  {
    name: s.string(),
    type: typeAwsDeadlineCloudOperationsApiSchema,
    chunks: s.optional(s.lazy(() => stepParameterChunksSchema)),
  },
  { additionalProperties: s.json() },
);
