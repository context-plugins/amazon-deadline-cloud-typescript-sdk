import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateWorkerResponse = {
  /** The worker ID. */
  workerId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWorkerResponseSchema: Schema<CreateWorkerResponse> = s.object<CreateWorkerResponse>(
  {
    workerId: s.string(),
  },
  { additionalProperties: s.json() },
);
