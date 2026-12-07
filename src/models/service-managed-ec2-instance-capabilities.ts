import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { acceleratorCapabilitiesSchema, type AcceleratorCapabilities } from "./accelerator-capabilities.js";
import {
  cpuArchitectureTypeServiceManagedEc2InstanceCapabilitiesSchema,
  type CpuArchitectureTypeServiceManagedEc2InstanceCapabilities,
} from "./cpu-architecture-type-service-managed-ec2-instance-capabilities.js";
import { ec2EbsVolumeSchema, type Ec2EbsVolume } from "./ec2-ebs-volume.js";
import { fleetAmountCapabilitySchema, type FleetAmountCapability } from "./fleet-amount-capability.js";
import {
  fleetAttributeCapabilitySchema,
  type FleetAttributeCapability,
} from "./fleet-attribute-capability.js";
import { fleetSoftwareAddOnSchema, type FleetSoftwareAddOn } from "./fleet-software-add-on.js";
import { memoryMiBRangeSchema, type MemoryMiBRange } from "./memory-mi-brange.js";
import {
  osFamilyServiceManagedEc2InstanceCapabilitiesSchema,
  type OsFamilyServiceManagedEc2InstanceCapabilities,
} from "./os-family-service-managed-ec2-instance-capabilities.js";
import { vCpuCountRangeSchema, type VCpuCountRange } from "./vcpu-count-range.js";

export type ServiceManagedEc2InstanceCapabilities = {
  vCpuCount: VCpuCountRange;
  memoryMiB: MemoryMiBRange;
  /** The operating system (OS) family. */
  osFamily: OsFamilyServiceManagedEc2InstanceCapabilities;
  /** The CPU architecture type. */
  cpuArchitectureType: CpuArchitectureTypeServiceManagedEc2InstanceCapabilities;
  rootEbsVolume?: Ec2EbsVolume;
  acceleratorCapabilities?: AcceleratorCapabilities;
  /**
   * The allowable Amazon EC2 instance types. If you specify allowedInstanceTypes, you can't specify
   * excludedInstanceTypes.
   */
  allowedInstanceTypes?: string[];
  /**
   * The instance types to exclude from the fleet. If you specify excludedInstanceTypes, you can't
   * specify allowedInstanceTypes.
   */
  excludedInstanceTypes?: string[];
  /** The custom capability amounts to require for instances in this fleet. */
  customAmounts?: FleetAmountCapability[];
  /** The custom capability attributes to require for instances in this fleet. */
  customAttributes?: FleetAttributeCapability[];
  /** The software add-ons that the service installs on worker hosts when they launch. */
  softwareAddOns?: FleetSoftwareAddOn[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceManagedEc2InstanceCapabilitiesSchema: Schema<ServiceManagedEc2InstanceCapabilities> =
  s.object<ServiceManagedEc2InstanceCapabilities>(
    {
      vCpuCount: vCpuCountRangeSchema,
      memoryMiB: memoryMiBRangeSchema,
      osFamily: osFamilyServiceManagedEc2InstanceCapabilitiesSchema,
      cpuArchitectureType: cpuArchitectureTypeServiceManagedEc2InstanceCapabilitiesSchema,
      rootEbsVolume: s.optional(s.lazy(() => ec2EbsVolumeSchema)),
      acceleratorCapabilities: s.optional(s.lazy(() => acceleratorCapabilitiesSchema)),
      allowedInstanceTypes: s.optional(s.array(s.string())),
      excludedInstanceTypes: s.optional(s.array(s.string())),
      customAmounts: s.optional(s.array(s.lazy(() => fleetAmountCapabilitySchema))),
      customAttributes: s.optional(s.array(s.lazy(() => fleetAttributeCapabilitySchema))),
      softwareAddOns: s.optional(s.array(s.lazy(() => fleetSoftwareAddOnSchema))),
    },
    { additionalProperties: s.json() },
  );
