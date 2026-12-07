import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { acceleratorCountRangeSchema, type AcceleratorCountRange } from "./accelerator-count-range.js";
import {
  acceleratorTotalMemoryMiBRangeSchema,
  type AcceleratorTotalMemoryMiBRange,
} from "./accelerator-total-memory-mi-brange.js";
import { acceleratorTypeSchema, type AcceleratorType } from "./accelerator-type.js";
import { cpuArchitectureTypeSchema, type CpuArchitectureType } from "./cpu-architecture-type.js";
import { fleetAmountCapabilitySchema, type FleetAmountCapability } from "./fleet-amount-capability.js";
import {
  fleetAttributeCapabilitySchema,
  type FleetAttributeCapability,
} from "./fleet-attribute-capability.js";
import { memoryMiBRangeSchema, type MemoryMiBRange } from "./memory-mi-brange.js";
import { osFamilySchema, type OsFamily } from "./os-family.js";
import { vCpuCountRangeSchema, type VCpuCountRange } from "./vcpu-count-range.js";

export type CustomerManagedWorkerCapabilities = {
  vCpuCount: VCpuCountRange;
  memoryMiB: MemoryMiBRange;
  /** The accelerator types for the customer managed worker capabilities. */
  acceleratorTypes?: AcceleratorType[];
  acceleratorCount?: AcceleratorCountRange;
  acceleratorTotalMemoryMiB?: AcceleratorTotalMemoryMiBRange;
  /** The operating system (OS) family. */
  osFamily: OsFamily;
  /** The CPU architecture type for the customer managed worker capabilities. */
  cpuArchitectureType: CpuArchitectureType;
  /** Custom requirement ranges for customer managed worker capabilities. */
  customAmounts?: FleetAmountCapability[];
  /** Custom attributes for the customer manged worker capabilities. */
  customAttributes?: FleetAttributeCapability[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customerManagedWorkerCapabilitiesSchema: Schema<CustomerManagedWorkerCapabilities> =
  s.object<CustomerManagedWorkerCapabilities>(
    {
      vCpuCount: vCpuCountRangeSchema,
      memoryMiB: memoryMiBRangeSchema,
      acceleratorTypes: s.optional(s.array(s.lazy(() => acceleratorTypeSchema))),
      acceleratorCount: s.optional(s.lazy(() => acceleratorCountRangeSchema)),
      acceleratorTotalMemoryMiB: s.optional(s.lazy(() => acceleratorTotalMemoryMiBRangeSchema)),
      osFamily: osFamilySchema,
      cpuArchitectureType: cpuArchitectureTypeSchema,
      customAmounts: s.optional(s.array(s.lazy(() => fleetAmountCapabilitySchema))),
      customAttributes: s.optional(s.array(s.lazy(() => fleetAttributeCapabilitySchema))),
    },
    { additionalProperties: s.json() },
  );
