import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchTypeSchema, type MatchType } from "./match-type.js";

export type SearchTermFilterExpression = {
  /** The term to search for. */
  searchTerm: string;
  /**
   * Specifies how Deadline Cloud matches your search term in the results. If you don't specify a
   * matchType the default is FUZZY_MATCH. FUZZY_MATCH - Matches if a portion of the search term is
   * found in the result. CONTAINS - Matches if the exact search term is contained in the result.
   */
  matchType?: MatchType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchTermFilterExpressionSchema: Schema<SearchTermFilterExpression> =
  s.object<SearchTermFilterExpression>(
    {
      searchTerm: s.string(),
      matchType: s.optional(s.lazy(() => matchTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
