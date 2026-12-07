import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DependencyCounts = {
  /** The number of resolved dependencies. */
  dependenciesResolved: number;
  /** The number of unresolved dependencies. */
  dependenciesUnresolved: number;
  /** The number of consumers resolved. */
  consumersResolved: number;
  /** The number of unresolved consumers. */
  consumersUnresolved: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dependencyCountsSchema: Schema<DependencyCounts> = s.object<DependencyCounts>(
  {
    dependenciesResolved: s.int(),
    dependenciesUnresolved: s.int(),
    consumersResolved: s.int(),
    consumersUnresolved: s.int(),
  },
  { additionalProperties: s.json() },
);
