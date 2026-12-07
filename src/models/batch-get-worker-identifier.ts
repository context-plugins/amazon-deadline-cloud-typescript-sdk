import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetWorkerIdentifier = {
  /** The farm ID of the worker. */
  farmId: string;
  /** The fleet ID of the worker. */
  fleetId: string;
  /** The worker ID. */
  workerId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetWorkerIdentifierSchema: Schema<BatchGetWorkerIdentifier> =
  s.object<BatchGetWorkerIdentifier>(
    {
      farmId: s.string(),
      fleetId: s.string(),
      workerId: s.string(),
    },
    { additionalProperties: s.json() },
  );
