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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createFleetResponseSchema, type CreateFleetResponse } from "../models/create-fleet-response.js";
import {
  farmsFleets20231012RequestUpdateFleetSchema,
  type FarmsFleets20231012RequestUpdateFleet,
} from "../models/farms-fleets20231012-request-update-fleet.js";
import {
  farmsFleets20231012RequestSchema,
  type FarmsFleets20231012Request,
} from "../models/farms-fleets20231012-request.js";
import { getFleetResponseSchema, type GetFleetResponse } from "../models/get-fleet-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { listFleetsResponseSchema, type ListFleetsResponse } from "../models/list-fleets-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionAwsDeadlineCloudFleetsApiSchema,
  type ServiceQuotaExceededExceptionAwsDeadlineCloudFleetsApi,
} from "../models/service-quota-exceeded-exception-aws-deadline-cloud-fleets-api.js";
import { statusListFleetsSchema, type StatusListFleets } from "../models/status-list-fleets.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Fleets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Fleet
   *
   * @remarks
   * Creates a fleet. Fleets gather information relating to compute, or capacity, for renders within
   * your farms. You can choose to manage your own capacity or opt to have fleets fully managed by
   * Deadline Cloud.
   *
   * @returns Success
   *
   * @throws {@link Fleets.CreateFleetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createFleet(
    request: Fleets.CreateFleetRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateFleetResponse, Fleets.CreateFleetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/fleets"),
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
          schema: s.optional(s.lazy(() => farmsFleets20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createFleetResponseSchema },
        errorFactory: Fleets.CreateFleetError,
      },
      options,
    );
  }

  /**
   * Delete Fleet
   *
   * @remarks
   * Deletes a fleet.
   *
   * @returns Success
   *
   * @throws {@link Fleets.DeleteFleetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteFleet(
    request: Fleets.DeleteFleetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Fleets.DeleteFleetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/fleets/{fleetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "fleetId", value: request.fleetId, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "X-Amz-Client-Token", value: request.xAmzClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Fleets.DeleteFleetError,
      },
      options,
    );
  }

  /**
   * Get Fleet
   *
   * @remarks
   * Get a fleet.
   *
   * @returns Success
   *
   * @throws {@link Fleets.GetFleetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getFleet(
    request: Fleets.GetFleetRequest,
    options?: RequestOptions,
  ): ApiPromise<GetFleetResponse, Fleets.GetFleetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/fleets/{fleetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "fleetId", value: request.fleetId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getFleetResponseSchema },
        errorFactory: Fleets.GetFleetError,
      },
      options,
    );
  }

  /**
   * List Fleets
   *
   * @remarks
   * Lists fleets.
   *
   * @returns Success
   *
   * @throws {@link Fleets.ListFleetsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFleets(
    request: Fleets.ListFleetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListFleetsResponse, Fleets.ListFleetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/fleets"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "farmId", value: request.farmId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "principalId", value: request.principalId, schema: s.optional(s.string()) },
          { name: "displayName", value: request.displayName, schema: s.optional(s.string()) },
          { name: "status", value: request.status, schema: s.optional(s.lazy(() => statusListFleetsSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listFleetsResponseSchema },
        errorFactory: Fleets.ListFleetsError,
      },
      options,
    );
  }

  /**
   * Update Fleet
   *
   * @remarks
   * Updates a fleet. Workers that are running when you call UpdateFleet keep the instance type and
   * capabilities that they launched with until they scale in. Deadline Cloud can schedule jobs that
   * you submit after the update on these existing workers, so the new configuration might not take
   * effect immediately. To make sure that all workers use the new configuration, set maxWorkerCount
   * to 0, use the ListWorkers operation to confirm that the fleet has no workers, and then restore
   * maxWorkerCount.
   *
   * @returns Success
   *
   * @throws {@link Fleets.UpdateFleetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFleet(
    request: Fleets.UpdateFleetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Fleets.UpdateFleetError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/fleets/{fleetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "fleetId", value: request.fleetId, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "X-Amz-Client-Token", value: request.xAmzClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsFleets20231012RequestUpdateFleetSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Fleets.UpdateFleetError,
      },
      options,
    );
  }
}

export namespace Fleets {
  export type CreateFleetRequest = {
    /** The farm ID of the farm to connect to the fleet. */
    farmId: string;
    /** The unique token which the server uses to recognize retries of the same request. */
    xAmzClientToken?: string;
    body?: FarmsFleets20231012Request;
  };

  export class CreateFleetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<
          "serviceQuotaExceededExceptionAwsDeadlineCloudFleetsApi",
          ServiceQuotaExceededExceptionAwsDeadlineCloudFleetsApi
        >
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFleetError> = [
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
        kind: "serviceQuotaExceededExceptionAwsDeadlineCloudFleetsApi",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionAwsDeadlineCloudFleetsApiSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteFleetRequest = {
    /** The farm ID of the farm to remove from the fleet. */
    farmId: string;
    /** The fleet ID of the fleet to delete. */
    fleetId: string;
    /** The unique token which the server uses to recognize retries of the same request. */
    xAmzClientToken?: string;
  };

  export class DeleteFleetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFleetError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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

  export type GetFleetRequest = {
    /** The farm ID of the farm in the fleet. */
    farmId: string;
    /** The fleet ID of the fleet to get. */
    fleetId: string;
  };

  export class GetFleetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFleetError> = [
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

  export type ListFleetsRequest = {
    /** The farm ID of the fleets. */
    farmId: string;
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /**
     * The maximum number of results to return. Use this parameter with NextToken to get results as
     * a set of sequential pages.
     */
    maxResults?: number;
    /** The principal ID of the members to include in the fleet. */
    principalId?: string;
    /**
     * The display names of a list of fleets. This field can store any content. Escape or encode
     * this content before displaying it on a webpage or any other system that might interpret the
     * content of this field.
     */
    displayName?: string;
    /** The status of the fleet. */
    status?: StatusListFleets;
  };

  export class ListFleetsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFleetsError> = [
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

  export type UpdateFleetRequest = {
    /** The farm ID to update. */
    farmId: string;
    /** The fleet ID to update. */
    fleetId: string;
    /** The unique token which the server uses to recognize retries of the same request. */
    xAmzClientToken?: string;
    body?: FarmsFleets20231012RequestUpdateFleet;
  };

  export class UpdateFleetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<
          "serviceQuotaExceededExceptionAwsDeadlineCloudFleetsApi",
          ServiceQuotaExceededExceptionAwsDeadlineCloudFleetsApi
        >
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFleetError> = [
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
        kind: "serviceQuotaExceededExceptionAwsDeadlineCloudFleetsApi",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionAwsDeadlineCloudFleetsApiSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
