import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customerManagedFleetConfigurationSchema,
  type CustomerManagedFleetConfiguration,
} from "./customer-managed-fleet-configuration.js";
import {
  serviceManagedEc2FleetConfigurationSchema,
  type ServiceManagedEc2FleetConfiguration,
} from "./service-managed-ec2-fleet-configuration.js";

/** Exactly one member is set. */
export type FleetConfiguration = {
  customerManaged?: CustomerManagedFleetConfiguration;
  serviceManagedEc2?: ServiceManagedEc2FleetConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetConfigurationSchema: Schema<FleetConfiguration> = s.object<FleetConfiguration>(
  {
    customerManaged: s.optional(s.lazy(() => customerManagedFleetConfigurationSchema)),
    serviceManagedEc2: s.optional(s.lazy(() => serviceManagedEc2FleetConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
