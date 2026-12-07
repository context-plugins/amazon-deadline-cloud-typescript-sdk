import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The step consumer status. */
export const StatusStepConsumer = {
  Resolved: "RESOLVED",
  Unresolved: "UNRESOLVED",
} as const;
export type StatusStepConsumer = (typeof StatusStepConsumer)[keyof typeof StatusStepConsumer] | (string & {});

export const statusStepConsumerSchema: EnumSchema<StatusStepConsumer> =
  s.enumOf<StatusStepConsumer>(StatusStepConsumer);
