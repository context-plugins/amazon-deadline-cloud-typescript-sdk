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
import { createQueueResponseSchema, type CreateQueueResponse } from "../models/create-queue-response.js";
import {
  farmsQueues20231012RequestUpdateQueueSchema,
  type FarmsQueues20231012RequestUpdateQueue,
} from "../models/farms-queues20231012-request-update-queue.js";
import {
  farmsQueues20231012RequestSchema,
  type FarmsQueues20231012Request,
} from "../models/farms-queues20231012-request.js";
import { getQueueResponseSchema, type GetQueueResponse } from "../models/get-queue-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { listQueuesResponseSchema, type ListQueuesResponse } from "../models/list-queues-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionAwsDeadlineCloudFleetsApiSchema,
  type ServiceQuotaExceededExceptionAwsDeadlineCloudFleetsApi,
} from "../models/service-quota-exceeded-exception-aws-deadline-cloud-fleets-api.js";
import { statusListQueuesSchema, type StatusListQueues } from "../models/status-list-queues.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Queues {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Queue
   *
   * @remarks
   * Creates a queue to coordinate the order in which jobs run on a farm. A queue can also specify
   * where to pull resources and indicate where to output completed jobs.
   *
   * @returns Success
   *
   * @throws {@link Queues.CreateQueueError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createQueue(
    request: Queues.CreateQueueRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateQueueResponse, Queues.CreateQueueError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/queues"),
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
          schema: s.optional(s.lazy(() => farmsQueues20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createQueueResponseSchema },
        errorFactory: Queues.CreateQueueError,
      },
      options,
    );
  }

  /**
   * Delete Queue
   *
   * @remarks
   * Deletes a queue. You can't recover the jobs in a queue if you delete the queue. Deleting the
   * queue also deletes the jobs in that queue.
   *
   * @returns Success
   *
   * @throws {@link Queues.DeleteQueueError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteQueue(
    request: Queues.DeleteQueueRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Queues.DeleteQueueError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/queues/{queueId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Queues.DeleteQueueError,
      },
      options,
    );
  }

  /**
   * Get Queue
   *
   * @remarks
   * Gets a queue.
   *
   * @returns Success
   *
   * @throws {@link Queues.GetQueueError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getQueue(
    request: Queues.GetQueueRequest,
    options?: RequestOptions,
  ): ApiPromise<GetQueueResponse, Queues.GetQueueError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/queues/{queueId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getQueueResponseSchema },
        errorFactory: Queues.GetQueueError,
      },
      options,
    );
  }

  /**
   * List Queues
   *
   * @remarks
   * Lists queues.
   *
   * @returns Success
   *
   * @throws {@link Queues.ListQueuesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listQueues(
    request: Queues.ListQueuesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListQueuesResponse, Queues.ListQueuesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/queues"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "farmId", value: request.farmId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "principalId", value: request.principalId, schema: s.optional(s.string()) },
          { name: "status", value: request.status, schema: s.optional(s.lazy(() => statusListQueuesSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listQueuesResponseSchema },
        errorFactory: Queues.ListQueuesError,
      },
      options,
    );
  }

  /**
   * Update Queue
   *
   * @remarks
   * Updates a queue.
   *
   * @returns Success
   *
   * @throws {@link Queues.UpdateQueueError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateQueue(
    request: Queues.UpdateQueueRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Queues.UpdateQueueError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/queues/{queueId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "X-Amz-Client-Token", value: request.xAmzClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsQueues20231012RequestUpdateQueueSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Queues.UpdateQueueError,
      },
      options,
    );
  }
}

export namespace Queues {
  export type CreateQueueRequest = {
    /** The farm ID of the farm to connect to the queue. */
    farmId: string;
    /** The unique token which the server uses to recognize retries of the same request. */
    xAmzClientToken?: string;
    body?: FarmsQueues20231012Request;
  };

  export class CreateQueueError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateQueueError> = [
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

  export type DeleteQueueRequest = {
    /** The ID of the farm from which to remove the queue. */
    farmId: string;
    /** The queue ID of the queue to delete. */
    queueId: string;
  };

  export class DeleteQueueError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteQueueError> = [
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

  export type GetQueueRequest = {
    /** The farm ID of the farm in the queue. */
    farmId: string;
    /** The queue ID for the queue to retrieve. */
    queueId: string;
  };

  export class GetQueueError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetQueueError> = [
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

  export type ListQueuesRequest = {
    /** The farm ID of the queue. */
    farmId: string;
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /**
     * The maximum number of results to return. Use this parameter with NextToken to get results as
     * a set of sequential pages.
     */
    maxResults?: number;
    /** The principal IDs to include in the list of queues. */
    principalId?: string;
    /**
     * The status of the queues listed. ACTIVE–The queues are active. SCHEDULING–The queues are
     * scheduling. SCHEDULING_BLOCKED–The queue scheduling is blocked for these queues.
     */
    status?: StatusListQueues;
  };

  export class ListQueuesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListQueuesError> = [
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

  export type UpdateQueueRequest = {
    /** The farm ID to update in the queue. */
    farmId: string;
    /** The queue ID to update. */
    queueId: string;
    /** The idempotency token to update in the queue. */
    xAmzClientToken?: string;
    body?: FarmsQueues20231012RequestUpdateQueue;
  };

  export class UpdateQueueError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateQueueError> = [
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
