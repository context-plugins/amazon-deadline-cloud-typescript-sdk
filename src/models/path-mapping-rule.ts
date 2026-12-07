import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourcePathFormatSchema, type SourcePathFormat } from "./source-path-format.js";

export type PathMappingRule = {
  /** The source path format. */
  sourcePathFormat: SourcePathFormat;
  /** The source path. */
  sourcePath: string;
  /** The destination path. */
  destinationPath: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pathMappingRuleSchema: Schema<PathMappingRule> = s.object<PathMappingRule>(
  {
    sourcePathFormat: sourcePathFormatSchema,
    sourcePath: s.string(),
    destinationPath: s.string(),
  },
  { additionalProperties: s.json() },
);
