import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The OS system to update. */
export const OsFamilyFarmsStorageProfiles20231012RequestUpdateStorageProfile = {
  Windows: "WINDOWS",
  Linux: "LINUX",
  Macos: "MACOS",
} as const;
export type OsFamilyFarmsStorageProfiles20231012RequestUpdateStorageProfile =
  | (typeof OsFamilyFarmsStorageProfiles20231012RequestUpdateStorageProfile)[keyof typeof OsFamilyFarmsStorageProfiles20231012RequestUpdateStorageProfile]
  | (string & {});

export const osFamilyFarmsStorageProfiles20231012RequestUpdateStorageProfileSchema: EnumSchema<OsFamilyFarmsStorageProfiles20231012RequestUpdateStorageProfile> =
  s.enumOf<OsFamilyFarmsStorageProfiles20231012RequestUpdateStorageProfile>(
    OsFamilyFarmsStorageProfiles20231012RequestUpdateStorageProfile,
  );
