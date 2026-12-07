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
import {
  farmsQueueLimitAssociationsLimitId20231012RequestSchema,
  type FarmsQueueLimitAssociationsLimitId20231012Request,
} from "../models/farms-queue-limit-associations-limit-id20231012-request.js";
import {
  farmsQueueLimitAssociations20231012RequestSchema,
  type FarmsQueueLimitAssociations20231012Request,
} from "../models/farms-queue-limit-associations20231012-request.js";
import {
  getQueueLimitAssociationResponseSchema,
  type GetQueueLimitAssociationResponse,
} from "../models/get-queue-limit-association-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listQueueLimitAssociationsResponseSchema,
  type ListQueueLimitAssociationsResponse,
} from "../models/list-queue-limit-associations-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class QueueLimitAssociations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Queue Limit Association
   *
   * @remarks
   * Associates a limit with a particular queue. After the limit is associated, all workers for jobs
   * that specify the limit associated with the queue are subject to the limit. You can't associate
   * two limits with the same amountRequirementName to the same queue.
   *
   * @returns Success
   *
   * @throws {@link QueueLimitAssociations.CreateQueueLimitAssociationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createQueueLimitAssociation(
    request: QueueLimitAssociations.CreateQueueLimitAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, QueueLimitAssociations.CreateQueueLimitAssociationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/queue-limit-associations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "farmId", value: request.farmId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsQueueLimitAssociations20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: QueueLimitAssociations.CreateQueueLimitAssociationError,
      },
      options,
    );
  }

  /**
   * Delete Queue Limit Association
   *
   * @remarks
   * Removes the association between a queue and a limit. You must use the
   * UpdateQueueLimitAssociation operation to set the status to STOP_LIMIT_USAGE_AND_COMPLETE_TASKS
   * or STOP_LIMIT_USAGE_AND_CANCEL_TASKS. The status does not change immediately. Use the
   * GetQueueLimitAssociation operation to see if the status changed to STOPPED before deleting the
   * association.
   *
   * @returns Success
   *
   * @throws {@link QueueLimitAssociations.DeleteQueueLimitAssociationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteQueueLimitAssociation(
    request: QueueLimitAssociations.DeleteQueueLimitAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, QueueLimitAssociations.DeleteQueueLimitAssociationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queue-limit-associations/{queueId}/{limitId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "limitId", value: request.limitId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: QueueLimitAssociations.DeleteQueueLimitAssociationError,
      },
      options,
    );
  }

  /**
   * Get Queue Limit Association
   *
   * @remarks
   * Gets information about a specific association between a queue and a limit.
   *
   * @returns Success
   *
   * @throws {@link QueueLimitAssociations.GetQueueLimitAssociationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getQueueLimitAssociation(
    request: QueueLimitAssociations.GetQueueLimitAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetQueueLimitAssociationResponse, QueueLimitAssociations.GetQueueLimitAssociationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queue-limit-associations/{queueId}/{limitId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "limitId", value: request.limitId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getQueueLimitAssociationResponseSchema },
        errorFactory: QueueLimitAssociations.GetQueueLimitAssociationError,
      },
      options,
    );
  }

  /**
   * List Queue Limit Associations
   *
   * @remarks
   * Gets a list of the associations between queues and limits defined in a farm.
   *
   * @returns Success
   *
   * @throws {@link QueueLimitAssociations.ListQueueLimitAssociationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listQueueLimitAssociations(
    request: QueueLimitAssociations.ListQueueLimitAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListQueueLimitAssociationsResponse, QueueLimitAssociations.ListQueueLimitAssociationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/queue-limit-associations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "farmId", value: request.farmId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "queueId", value: request.queueId, schema: s.optional(s.string()) },
          { name: "limitId", value: request.limitId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listQueueLimitAssociationsResponseSchema },
        errorFactory: QueueLimitAssociations.ListQueueLimitAssociationsError,
      },
      options,
    );
  }

  /**
   * Update Queue Limit Association
   *
   * @remarks
   * Updates the status of the queue. If you set the status to one of the STOP_LIMIT_USAGE* values,
   * there will be a delay before the status transitions to the STOPPED state.
   *
   * @returns Success
   *
   * @throws {@link QueueLimitAssociations.UpdateQueueLimitAssociationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateQueueLimitAssociation(
    request: QueueLimitAssociations.UpdateQueueLimitAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, QueueLimitAssociations.UpdateQueueLimitAssociationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queue-limit-associations/{queueId}/{limitId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "limitId", value: request.limitId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsQueueLimitAssociationsLimitId20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: QueueLimitAssociations.UpdateQueueLimitAssociationError,
      },
      options,
    );
  }
}

export namespace QueueLimitAssociations {
  export type CreateQueueLimitAssociationRequest = {
    /** The unique identifier of the farm that contains the queue and limit to associate. */
    farmId: string;
    body?: FarmsQueueLimitAssociations20231012Request;
  };

  export class CreateQueueLimitAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateQueueLimitAssociationError> = [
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

  export type DeleteQueueLimitAssociationRequest = {
    /** The unique identifier of the farm that contains the queue and limit to disassociate. */
    farmId: string;
    /** The unique identifier of the queue to disassociate. */
    queueId: string;
    /** The unique identifier of the limit to disassociate. */
    limitId: string;
  };

  export class DeleteQueueLimitAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteQueueLimitAssociationError> = [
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

  export type GetQueueLimitAssociationRequest = {
    /** The unique identifier of the farm that contains the associated queue and limit. */
    farmId: string;
    /** The unique identifier of the queue associated with the limit. */
    queueId: string;
    /** The unique identifier of the limit associated with the queue. */
    limitId: string;
  };

  export class GetQueueLimitAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetQueueLimitAssociationError> = [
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

  export type ListQueueLimitAssociationsRequest = {
    /** The unique identifier of the farm that contains the limits and associations. */
    farmId: string;
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /** The maximum number of associations to return in each page of results. */
    maxResults?: number;
    /**
     * Specifies that the operation should return only the queue limit associations for the
     * specified queue. If you specify both the queueId and the limitId, only the specified limit is
     * returned if it exists.
     */
    queueId?: string;
    /**
     * Specifies that the operation should return only the queue limit associations for the
     * specified limit. If you specify both the queueId and the limitId, only the specified limit is
     * returned if it exists.
     */
    limitId?: string;
  };

  export class ListQueueLimitAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListQueueLimitAssociationsError> = [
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
    ];
  }

  export type UpdateQueueLimitAssociationRequest = {
    /** The unique identifier of the farm that contains the associated queues and limits. */
    farmId: string;
    /** The unique identifier of the queue associated to the limit. */
    queueId: string;
    /** The unique identifier of the limit associated to the queue. */
    limitId: string;
    body?: FarmsQueueLimitAssociationsLimitId20231012Request;
  };

  export class UpdateQueueLimitAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateQueueLimitAssociationError> = [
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
