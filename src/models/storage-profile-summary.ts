import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  osFamilyStorageProfileSummarySchema,
  type OsFamilyStorageProfileSummary,
} from "./os-family-storage-profile-summary.js";

export type StorageProfileSummary = {
  /** The storage profile ID. */
  storageProfileId: string;
  /**
   * The display name of the storage profile summary to update. This field can store any content.
   * Escape or encode this content before displaying it on a webpage or any other system that might
   * interpret the content of this field.
   */
  displayName: string;
  /** The operating system (OS) family. */
  osFamily: OsFamilyStorageProfileSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storageProfileSummarySchema: Schema<StorageProfileSummary> = s.object<StorageProfileSummary>(
  {
    storageProfileId: s.string(),
    displayName: s.string(),
    osFamily: osFamilyStorageProfileSummarySchema,
  },
  { additionalProperties: s.json() },
);
