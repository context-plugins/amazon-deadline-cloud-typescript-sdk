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
import { createWorkerResponseSchema, type CreateWorkerResponse } from "../models/create-worker-response.js";
import {
  farmsFleetsWorkersWorkerId20231012RequestSchema,
  type FarmsFleetsWorkersWorkerId20231012Request,
} from "../models/farms-fleets-workers-worker-id20231012-request.js";
import {
  farmsFleetsWorkers20231012RequestSchema,
  type FarmsFleetsWorkers20231012Request,
} from "../models/farms-fleets-workers20231012-request.js";
import { getWorkerResponseSchema, type GetWorkerResponse } from "../models/get-worker-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { listWorkersResponseSchema, type ListWorkersResponse } from "../models/list-workers-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { updateWorkerResponseSchema, type UpdateWorkerResponse } from "../models/update-worker-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Workers {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Worker
   *
   * @remarks
   * Creates a worker. A worker tells your instance how much processing power (vCPU), and memory
   * (GiB) you’ll need to assemble the digital assets held within a particular instance. You can
   * specify certain instance types to use, or let the worker know which instances types to exclude.
   * Deadline Cloud limits the number of workers to less than or equal to the fleet's maximum worker
   * count. The service maintains eventual consistency for the worker count. If you make multiple
   * rapid calls to CreateWorker before the field updates, you might exceed your fleet's maximum
   * worker count. For example, if your maxWorkerCount is 10 and you currently have 9 workers,
   * making two quick CreateWorker calls might successfully create 2 workers instead of 1, resulting
   * in 11 total workers.
   *
   * @returns Success
   *
   * @throws {@link Workers.CreateWorkerError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createWorker(
    request: Workers.CreateWorkerRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateWorkerResponse, Workers.CreateWorkerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/fleets/{fleetId}/workers"),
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
          schema: s.optional(s.lazy(() => farmsFleetsWorkers20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createWorkerResponseSchema },
        errorFactory: Workers.CreateWorkerError,
      },
      options,
    );
  }

  /**
   * Delete Worker
   *
   * @remarks
   * Deletes a worker.
   *
   * @returns Success
   *
   * @throws {@link Workers.DeleteWorkerError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteWorker(
    request: Workers.DeleteWorkerRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Workers.DeleteWorkerError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/fleets/{fleetId}/workers/{workerId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "fleetId", value: request.fleetId, schema: s.string() },
          { name: "workerId", value: request.workerId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Workers.DeleteWorkerError,
      },
      options,
    );
  }

  /**
   * Get Worker
   *
   * @remarks
   * Gets a worker.
   *
   * @returns Success
   *
   * @throws {@link Workers.GetWorkerError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getWorker(
    request: Workers.GetWorkerRequest,
    options?: RequestOptions,
  ): ApiPromise<GetWorkerResponse, Workers.GetWorkerError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/fleets/{fleetId}/workers/{workerId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "fleetId", value: request.fleetId, schema: s.string() },
          { name: "workerId", value: request.workerId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getWorkerResponseSchema },
        errorFactory: Workers.GetWorkerError,
      },
      options,
    );
  }

  /**
   * List Workers
   *
   * @remarks
   * Lists workers.
   *
   * @returns Success
   *
   * @throws {@link Workers.ListWorkersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listWorkers(
    request: Workers.ListWorkersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListWorkersResponse, Workers.ListWorkersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/fleets/{fleetId}/workers"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "fleetId", value: request.fleetId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listWorkersResponseSchema },
        errorFactory: Workers.ListWorkersError,
      },
      options,
    );
  }

  /**
   * Update Worker
   *
   * @remarks
   * Updates a worker.
   *
   * @returns Success
   *
   * @throws {@link Workers.UpdateWorkerError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateWorker(
    request: Workers.UpdateWorkerRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateWorkerResponse, Workers.UpdateWorkerError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/fleets/{fleetId}/workers/{workerId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "fleetId", value: request.fleetId, schema: s.string() },
          { name: "workerId", value: request.workerId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsFleetsWorkersWorkerId20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateWorkerResponseSchema },
        errorFactory: Workers.UpdateWorkerError,
      },
      options,
    );
  }
}

export namespace Workers {
  export type CreateWorkerRequest = {
    /** The farm ID of the farm to connect to the worker. */
    farmId: string;
    /** The fleet ID to connect to the worker. */
    fleetId: string;
    /** The unique token which the server uses to recognize retries of the same request. */
    xAmzClientToken?: string;
    body?: FarmsFleetsWorkers20231012Request;
  };

  export class CreateWorkerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWorkerError> = [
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

  export type DeleteWorkerRequest = {
    /** The farm ID of the worker to delete. */
    farmId: string;
    /** The fleet ID of the worker to delete. */
    fleetId: string;
    /** The worker ID of the worker to delete. */
    workerId: string;
  };

  export class DeleteWorkerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWorkerError> = [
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

  export type GetWorkerRequest = {
    /** The farm ID for the worker. */
    farmId: string;
    /** The fleet ID of the worker. */
    fleetId: string;
    /** The worker ID. */
    workerId: string;
  };

  export class GetWorkerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWorkerError> = [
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

  export type ListWorkersRequest = {
    /** The farm ID connected to the workers. */
    farmId: string;
    /** The fleet ID of the workers. */
    fleetId: string;
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /**
     * The maximum number of results to return. Use this parameter with NextToken to get results as
     * a set of sequential pages.
     */
    maxResults?: number;
  };

  export class ListWorkersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWorkersError> = [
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

  export type UpdateWorkerRequest = {
    /** The farm ID to update. */
    farmId: string;
    /** The fleet ID to update. */
    fleetId: string;
    /** The worker ID to update. */
    workerId: string;
    body?: FarmsFleetsWorkersWorkerId20231012Request;
  };

  export class UpdateWorkerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWorkerError> = [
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
}
