import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the worker. */
export const StatusBatchGetWorkerItem = {
  Created: "CREATED",
  Started: "STARTED",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
  NotResponding: "NOT_RESPONDING",
  NotCompatible: "NOT_COMPATIBLE",
  Running: "RUNNING",
  Idle: "IDLE",
} as const;
export type StatusBatchGetWorkerItem =
  | (typeof StatusBatchGetWorkerItem)[keyof typeof StatusBatchGetWorkerItem]
  | (string & {});

export const statusBatchGetWorkerItemSchema: EnumSchema<StatusBatchGetWorkerItem> =
  s.enumOf<StatusBatchGetWorkerItem>(StatusBatchGetWorkerItem);
