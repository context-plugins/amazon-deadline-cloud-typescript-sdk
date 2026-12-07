import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MeteredProductSummary = {
  /** The product ID. */
  productId: string;
  /** The family to which the metered product belongs. */
  family: string;
  /** The vendor. */
  vendor: string;
  /** The port on which the metered product should run. */
  port: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const meteredProductSummarySchema: Schema<MeteredProductSummary> = s.object<MeteredProductSummary>(
  {
    productId: s.string(),
    family: s.string(),
    vendor: s.string(),
    port: s.int(),
  },
  { additionalProperties: s.json() },
);
