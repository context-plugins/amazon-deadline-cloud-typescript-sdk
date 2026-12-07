import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operating system (OS) family. */
export const OsFamilyServiceManagedEc2InstanceCapabilities = {
  Windows: "WINDOWS",
  Linux: "LINUX",
} as const;
export type OsFamilyServiceManagedEc2InstanceCapabilities =
  | (typeof OsFamilyServiceManagedEc2InstanceCapabilities)[keyof typeof OsFamilyServiceManagedEc2InstanceCapabilities]
  | (string & {});

export const osFamilyServiceManagedEc2InstanceCapabilitiesSchema: EnumSchema<OsFamilyServiceManagedEc2InstanceCapabilities> =
  s.enumOf<OsFamilyServiceManagedEc2InstanceCapabilities>(OsFamilyServiceManagedEc2InstanceCapabilities);
