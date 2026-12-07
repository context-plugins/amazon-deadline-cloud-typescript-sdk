import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updatedSessionActionInfoSchema,
  type UpdatedSessionActionInfo,
} from "./updated-session-action-info.js";

export type FarmsFleetsWorkersWorkerIdSchedule20231012Request = {
  /** The session actions associated with the worker schedule to update. */
  updatedSessionActions?: Record<string, UpdatedSessionActionInfo>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsFleetsWorkersWorkerIdSchedule20231012RequestSchema: Schema<FarmsFleetsWorkersWorkerIdSchedule20231012Request> =
  s.object<FarmsFleetsWorkersWorkerIdSchedule20231012Request>(
    {
      updatedSessionActions: s.optional(
        s.record(
          s.string(),
          s.lazy(() => updatedSessionActionInfoSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
