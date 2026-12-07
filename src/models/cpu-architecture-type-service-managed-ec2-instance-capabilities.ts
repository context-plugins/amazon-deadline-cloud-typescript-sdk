import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The CPU architecture type. */
export const CpuArchitectureTypeServiceManagedEc2InstanceCapabilities = {
  X8664: "x86_64",
  Arm64: "arm64",
} as const;
export type CpuArchitectureTypeServiceManagedEc2InstanceCapabilities =
  | (typeof CpuArchitectureTypeServiceManagedEc2InstanceCapabilities)[keyof typeof CpuArchitectureTypeServiceManagedEc2InstanceCapabilities]
  | (string & {});

export const cpuArchitectureTypeServiceManagedEc2InstanceCapabilitiesSchema: EnumSchema<CpuArchitectureTypeServiceManagedEc2InstanceCapabilities> =
  s.enumOf<CpuArchitectureTypeServiceManagedEc2InstanceCapabilities>(
    CpuArchitectureTypeServiceManagedEc2InstanceCapabilities,
  );
