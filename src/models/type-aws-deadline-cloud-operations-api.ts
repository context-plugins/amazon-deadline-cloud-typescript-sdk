import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the parameter. */
export const TypeAwsDeadlineCloudOperationsApi = {
  Int: "INT",
  Float: "FLOAT",
  String: "STRING",
  Path: "PATH",
  ChunkInt: "CHUNK_INT",
} as const;
export type TypeAwsDeadlineCloudOperationsApi =
  | (typeof TypeAwsDeadlineCloudOperationsApi)[keyof typeof TypeAwsDeadlineCloudOperationsApi]
  | (string & {});

export const typeAwsDeadlineCloudOperationsApiSchema: EnumSchema<TypeAwsDeadlineCloudOperationsApi> =
  s.enumOf<TypeAwsDeadlineCloudOperationsApi>(TypeAwsDeadlineCloudOperationsApi);
