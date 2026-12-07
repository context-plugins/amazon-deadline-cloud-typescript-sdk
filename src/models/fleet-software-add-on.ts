import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FleetSoftwareAddOn = {
  /** The name of the software add-on. The supported value is docker. @default "docker" */
  name?: "docker";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetSoftwareAddOnSchema: Schema<FleetSoftwareAddOn> = s.object<FleetSoftwareAddOn>(
  {
    name: s.defaulted(s.literal("docker"), "docker"),
  },
  { additionalProperties: s.json() },
);
