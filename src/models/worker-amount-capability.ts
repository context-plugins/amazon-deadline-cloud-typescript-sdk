import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkerAmountCapability = {
  /** The name of the worker amount capability. */
  name: string;
  /** The value of the worker amount capability. */
  value: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workerAmountCapabilitySchema: Schema<WorkerAmountCapability> = s.object<WorkerAmountCapability>(
  {
    name: s.string(),
    value: s.float64(),
  },
  { additionalProperties: s.json() },
);
