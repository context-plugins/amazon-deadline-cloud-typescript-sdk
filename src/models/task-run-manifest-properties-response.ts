import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskRunManifestPropertiesResponse = {
  /** The manifest file path. */
  outputManifestPath?: string;
  /** The hash value of the file. */
  outputManifestHash?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskRunManifestPropertiesResponseSchema: Schema<TaskRunManifestPropertiesResponse> =
  s.object<TaskRunManifestPropertiesResponse>(
    {
      outputManifestPath: s.optional(s.string()),
      outputManifestHash: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
