import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { createLimitResponseSchema, type CreateLimitResponse } from "../models/create-limit-response.js";
import {
  farmsLimits20231012RequestUpdateLimitSchema,
  type FarmsLimits20231012RequestUpdateLimit,
} from "../models/farms-limits20231012-request-update-limit.js";
import {
  farmsLimits20231012RequestSchema,
  type FarmsLimits20231012Request,
} from "../models/farms-limits20231012-request.js";
import { getLimitResponseSchema, type GetLimitResponse } from "../models/get-limit-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { listLimitsResponseSchema, type ListLimitsResponse } from "../models/list-limits-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Limits {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Limit
   *
   * @remarks
   * Creates a limit that manages the distribution of shared resources, such as floating licenses. A
   * limit can throttle work assignments, help manage workloads, and track current usage. Before you
   * use a limit, you must associate the limit with one or more queues. You must add the
   * amountRequirementName to a step in a job template to declare the limit requirement.
   *
   * @returns Success
   *
   * @throws {@link Limits.CreateLimitError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLimit(
    request: Limits.CreateLimitRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateLimitResponse, Limits.CreateLimitError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/limits"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "farmId", value: request.farmId, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Amz-Client-Token", value: request.xAmzClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsLimits20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createLimitResponseSchema },
        errorFactory: Limits.CreateLimitError,
      },
      options,
    );
  }

  /**
   * Delete Limit
   *
   * @remarks
   * Removes a limit from the specified farm. Before you delete a limit you must use the
   * DeleteQueueLimitAssociation operation to remove the association with any queues.
   *
   * @returns Success
   *
   * @throws {@link Limits.DeleteLimitError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLimit(
    request: Limits.DeleteLimitRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Limits.DeleteLimitError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/limits/{limitId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "limitId", value: request.limitId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Limits.DeleteLimitError,
      },
      options,
    );
  }

  /**
   * Get Limit
   *
   * @remarks
   * Gets information about a specific limit.
   *
   * @returns Success
   *
   * @throws {@link Limits.GetLimitError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLimit(
    request: Limits.GetLimitRequest,
    options?: RequestOptions,
  ): ApiPromise<GetLimitResponse, Limits.GetLimitError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/limits/{limitId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "limitId", value: request.limitId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getLimitResponseSchema },
        errorFactory: Limits.GetLimitError,
      },
      options,
    );
  }

  /**
   * List Limits
   *
   * @remarks
   * Gets a list of limits defined in the specified farm.
   *
   * @returns Success
   *
   * @throws {@link Limits.ListLimitsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLimits(
    request: Limits.ListLimitsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListLimitsResponse, Limits.ListLimitsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/limits"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "farmId", value: request.farmId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listLimitsResponseSchema },
        errorFactory: Limits.ListLimitsError,
      },
      options,
    );
  }

  /**
   * Update Limit
   *
   * @remarks
   * Updates the properties of the specified limit.
   *
   * @returns Success
   *
   * @throws {@link Limits.UpdateLimitError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateLimit(
    request: Limits.UpdateLimitRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Limits.UpdateLimitError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/limits/{limitId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "limitId", value: request.limitId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsLimits20231012RequestUpdateLimitSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Limits.UpdateLimitError,
      },
      options,
    );
  }
}

export namespace Limits {
  export type CreateLimitRequest = {
    /** The farm ID of the farm that contains the limit. */
    farmId: string;
    /** The unique token which the server uses to recognize retries of the same request. */
    xAmzClientToken?: string;
    body?: FarmsLimits20231012Request;
  };

  export class CreateLimitError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLimitError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteLimitRequest = {
    /** The unique identifier of the farm that contains the limit to delete. */
    farmId: string;
    /** The unique identifier of the limit to delete. */
    limitId: string;
  };

  export class DeleteLimitError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLimitError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetLimitRequest = {
    /** The unique identifier of the farm that contains the limit. */
    farmId: string;
    /** The unique identifier of the limit to return. */
    limitId: string;
  };

  export class GetLimitError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLimitError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListLimitsRequest = {
    /** The unique identifier of the farm that contains the limits. */
    farmId: string;
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /** The maximum number of limits to return in each page of results. */
    maxResults?: number;
  };

  export class ListLimitsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLimitsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateLimitRequest = {
    /** The unique identifier of the farm that contains the limit. */
    farmId: string;
    /** The unique identifier of the limit to update. */
    limitId: string;
    body?: FarmsLimits20231012RequestUpdateLimit;
  };

  export class UpdateLimitError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLimitError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
