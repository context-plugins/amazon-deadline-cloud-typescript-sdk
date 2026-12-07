import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of operating system (OS) for the storage profile. */
export const OsFamilyFarmsStorageProfiles20231012Request = {
  Windows: "WINDOWS",
  Linux: "LINUX",
  Macos: "MACOS",
} as const;
export type OsFamilyFarmsStorageProfiles20231012Request =
  | (typeof OsFamilyFarmsStorageProfiles20231012Request)[keyof typeof OsFamilyFarmsStorageProfiles20231012Request]
  | (string & {});

export const osFamilyFarmsStorageProfiles20231012RequestSchema: EnumSchema<OsFamilyFarmsStorageProfiles20231012Request> =
  s.enumOf<OsFamilyFarmsStorageProfiles20231012Request>(OsFamilyFarmsStorageProfiles20231012Request);
