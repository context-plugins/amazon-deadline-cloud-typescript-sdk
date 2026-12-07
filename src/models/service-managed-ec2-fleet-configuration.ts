import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  persistentVolumeConfigurationSchema,
  type PersistentVolumeConfiguration,
} from "./persistent-volume-configuration.js";
import {
  serviceManagedEc2AutoScalingConfigurationSchema,
  type ServiceManagedEc2AutoScalingConfiguration,
} from "./service-managed-ec2-auto-scaling-configuration.js";
import {
  serviceManagedEc2InstanceCapabilitiesSchema,
  type ServiceManagedEc2InstanceCapabilities,
} from "./service-managed-ec2-instance-capabilities.js";
import {
  serviceManagedEc2InstanceMarketOptionsSchema,
  type ServiceManagedEc2InstanceMarketOptions,
} from "./service-managed-ec2-instance-market-options.js";
import { vpcConfigurationSchema, type VpcConfiguration } from "./vpc-configuration.js";

export type ServiceManagedEc2FleetConfiguration = {
  instanceCapabilities: ServiceManagedEc2InstanceCapabilities;
  instanceMarketOptions: ServiceManagedEc2InstanceMarketOptions;
  vpcConfiguration?: VpcConfiguration;
  /** The storage profile ID for the service managed EC2 fleet. */
  storageProfileId?: string;
  persistentVolumeConfiguration?: PersistentVolumeConfiguration;
  autoScalingConfiguration?: ServiceManagedEc2AutoScalingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceManagedEc2FleetConfigurationSchema: Schema<ServiceManagedEc2FleetConfiguration> =
  s.object<ServiceManagedEc2FleetConfiguration>(
    {
      instanceCapabilities: serviceManagedEc2InstanceCapabilitiesSchema,
      instanceMarketOptions: serviceManagedEc2InstanceMarketOptionsSchema,
      vpcConfiguration: s.optional(s.lazy(() => vpcConfigurationSchema)),
      storageProfileId: s.optional(s.string()),
      persistentVolumeConfiguration: s.optional(s.lazy(() => persistentVolumeConfigurationSchema)),
      autoScalingConfiguration: s.optional(s.lazy(() => serviceManagedEc2AutoScalingConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
