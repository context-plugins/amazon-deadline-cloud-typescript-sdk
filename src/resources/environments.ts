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
import {
  createQueueEnvironmentResponseSchema,
  type CreateQueueEnvironmentResponse,
} from "../models/create-queue-environment-response.js";
import {
  farmsQueuesEnvironmentsQueueEnvironmentId20231012RequestSchema,
  type FarmsQueuesEnvironmentsQueueEnvironmentId20231012Request,
} from "../models/farms-queues-environments-queue-environment-id20231012-request.js";
import {
  farmsQueuesEnvironments20231012RequestSchema,
  type FarmsQueuesEnvironments20231012Request,
} from "../models/farms-queues-environments20231012-request.js";
import {
  getQueueEnvironmentResponseSchema,
  type GetQueueEnvironmentResponse,
} from "../models/get-queue-environment-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listQueueEnvironmentsResponseSchema,
  type ListQueueEnvironmentsResponse,
} from "../models/list-queue-environments-response.js";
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

export class Environments {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Queue Environment
   *
   * @remarks
   * Creates an environment for a queue that defines how jobs in the queue run.
   *
   * @returns Success
   *
   * @throws {@link Environments.CreateQueueEnvironmentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createQueueEnvironment(
    request: Environments.CreateQueueEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateQueueEnvironmentResponse, Environments.CreateQueueEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/queues/{queueId}/environments"),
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
          schema: s.optional(s.lazy(() => farmsQueuesEnvironments20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createQueueEnvironmentResponseSchema },
        errorFactory: Environments.CreateQueueEnvironmentError,
      },
      options,
    );
  }

  /**
   * Delete Queue Environment
   *
   * @remarks
   * Deletes a queue environment.
   *
   * @returns Success
   *
   * @throws {@link Environments.DeleteQueueEnvironmentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteQueueEnvironment(
    request: Environments.DeleteQueueEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Environments.DeleteQueueEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queues/{queueId}/environments/{queueEnvironmentId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "queueEnvironmentId", value: request.queueEnvironmentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Environments.DeleteQueueEnvironmentError,
      },
      options,
    );
  }

  /**
   * Get Queue Environment
   *
   * @remarks
   * Gets a queue environment.
   *
   * @returns Success
   *
   * @throws {@link Environments.GetQueueEnvironmentError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getQueueEnvironment(
    request: Environments.GetQueueEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetQueueEnvironmentResponse, Environments.GetQueueEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queues/{queueId}/environments/{queueEnvironmentId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "queueEnvironmentId", value: request.queueEnvironmentId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getQueueEnvironmentResponseSchema },
        errorFactory: Environments.GetQueueEnvironmentError,
      },
      options,
    );
  }

  /**
   * List Queue Environments
   *
   * @remarks
   * Lists queue environments.
   *
   * @returns Success
   *
   * @throws {@link Environments.ListQueueEnvironmentsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listQueueEnvironments(
    request: Environments.ListQueueEnvironmentsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListQueueEnvironmentsResponse, Environments.ListQueueEnvironmentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/queues/{queueId}/environments"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listQueueEnvironmentsResponseSchema },
        errorFactory: Environments.ListQueueEnvironmentsError,
      },
      options,
    );
  }

  /**
   * Update Queue Environment
   *
   * @remarks
   * Updates the queue environment.
   *
   * @returns Success
   *
   * @throws {@link Environments.UpdateQueueEnvironmentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateQueueEnvironment(
    request: Environments.UpdateQueueEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Environments.UpdateQueueEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queues/{queueId}/environments/{queueEnvironmentId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "queueEnvironmentId", value: request.queueEnvironmentId, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "X-Amz-Client-Token", value: request.xAmzClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsQueuesEnvironmentsQueueEnvironmentId20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Environments.UpdateQueueEnvironmentError,
      },
      options,
    );
  }
}

export namespace Environments {
  export type CreateQueueEnvironmentRequest = {
    /** The farm ID of the farm to connect to the environment. */
    farmId: string;
    /** The queue ID to connect the queue and environment. */
    queueId: string;
    /** The unique token which the server uses to recognize retries of the same request. */
    xAmzClientToken?: string;
    body?: FarmsQueuesEnvironments20231012Request;
  };

  export class CreateQueueEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateQueueEnvironmentError> = [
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

  export type DeleteQueueEnvironmentRequest = {
    /** The farm ID of the farm from which to remove the queue environment. */
    farmId: string;
    /** The queue ID of the queue environment to delete. */
    queueId: string;
    /** The queue environment ID of the queue environment to delete. */
    queueEnvironmentId: string;
  };

  export class DeleteQueueEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteQueueEnvironmentError> = [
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

  export type GetQueueEnvironmentRequest = {
    /** The farm ID for the queue environment. */
    farmId: string;
    /** The queue ID for the queue environment. */
    queueId: string;
    /** The queue environment ID. */
    queueEnvironmentId: string;
  };

  export class GetQueueEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetQueueEnvironmentError> = [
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

  export type ListQueueEnvironmentsRequest = {
    /** The farm ID for the queue environment list. */
    farmId: string;
    /** The queue ID for the queue environment list. */
    queueId: string;
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /**
     * The maximum number of results to return. Use this parameter with NextToken to get results as
     * a set of sequential pages.
     */
    maxResults?: number;
  };

  export class ListQueueEnvironmentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListQueueEnvironmentsError> = [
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

  export type UpdateQueueEnvironmentRequest = {
    /** The farm ID of the queue environment to update. */
    farmId: string;
    /** The queue ID of the queue environment to update. */
    queueId: string;
    /** The queue environment ID to update. */
    queueEnvironmentId: string;
    /** The unique token which the server uses to recognize retries of the same request. */
    xAmzClientToken?: string;
    body?: FarmsQueuesEnvironmentsQueueEnvironmentId20231012Request;
  };

  export class UpdateQueueEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateQueueEnvironmentError> = [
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
