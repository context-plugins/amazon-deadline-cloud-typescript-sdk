import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueueEnvironmentSummary = {
  /** The queue environment ID. */
  queueEnvironmentId: string;
  /** The name of the queue environment. */
  name: string;
  /** The queue environment's priority. */
  priority: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queueEnvironmentSummarySchema: Schema<QueueEnvironmentSummary> =
  s.object<QueueEnvironmentSummary>(
    {
      queueEnvironmentId: s.string(),
      name: s.string(),
      priority: s.int(),
    },
    { additionalProperties: s.json() },
  );
