import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkerAttributeCapability = {
  /** The name of the worker attribute capability. */
  name: string;
  /** The values of the worker amount capability. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workerAttributeCapabilitySchema: Schema<WorkerAttributeCapability> =
  s.object<WorkerAttributeCapability>(
    {
      name: s.string(),
      values: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
