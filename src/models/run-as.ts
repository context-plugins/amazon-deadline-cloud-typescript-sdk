import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the job should run using the queue's system user or if the job should run using
 * the worker agent system user.
 */
export const RunAs = {
  QueueConfiguredUser: "QUEUE_CONFIGURED_USER",
  WorkerAgentUser: "WORKER_AGENT_USER",
} as const;
export type RunAs = (typeof RunAs)[keyof typeof RunAs] | (string & {});

export const runAsSchema: EnumSchema<RunAs> = s.enumOf<RunAs>(RunAs);
