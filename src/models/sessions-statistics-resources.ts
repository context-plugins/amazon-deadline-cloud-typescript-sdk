import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type SessionsStatisticsResources = {
  /**
   * One to 10 queue IDs that specify the queues to return statistics for. If you specify the
   * queueIds field, you can't specify the fleetIds field.
   */
  queueIds?: string[];
  /**
   * One to 10 fleet IDs that specify the fleets to return statistics for. If you specify the
   * fleetIds field, you can't specify the queueIds field.
   */
  fleetIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionsStatisticsResourcesSchema: Schema<SessionsStatisticsResources> =
  s.object<SessionsStatisticsResources>(
    {
      queueIds: s.optional(s.array(s.string())),
      fleetIds: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
