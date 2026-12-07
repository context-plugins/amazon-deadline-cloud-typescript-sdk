import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusStepConsumerSchema, type StatusStepConsumer } from "./status-step-consumer.js";

export type StepConsumer = {
  /** The step ID. */
  stepId: string;
  /** The step consumer status. */
  status: StatusStepConsumer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepConsumerSchema: Schema<StepConsumer> = s.object<StepConsumer>(
  {
    stepId: s.string(),
    status: statusStepConsumerSchema,
  },
  { additionalProperties: s.json() },
);
