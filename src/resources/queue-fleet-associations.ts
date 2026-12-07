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
  farmsQueueFleetAssociationsFleetId20231012RequestSchema,
  type FarmsQueueFleetAssociationsFleetId20231012Request,
} from "../models/farms-queue-fleet-associations-fleet-id20231012-request.js";
import {
  farmsQueueFleetAssociations20231012RequestSchema,
  type FarmsQueueFleetAssociations20231012Request,
} from "../models/farms-queue-fleet-associations20231012-request.js";
import {
  getQueueFleetAssociationResponseSchema,
  type GetQueueFleetAssociationResponse,
} from "../models/get-queue-fleet-association-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listQueueFleetAssociationsResponseSchema,
  type ListQueueFleetAssociationsResponse,
} from "../models/list-queue-fleet-associations-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class QueueFleetAssociations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Queue Fleet Association
   *
   * @remarks
   * Creates an association between a queue and a fleet.
   *
   * @returns Success
   *
   * @throws {@link QueueFleetAssociations.CreateQueueFleetAssociationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createQueueFleetAssociation(
    request: QueueFleetAssociations.CreateQueueFleetAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, QueueFleetAssociations.CreateQueueFleetAssociationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/queue-fleet-associations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "farmId", value: request.farmId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsQueueFleetAssociations20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: QueueFleetAssociations.CreateQueueFleetAssociationError,
      },
      options,
    );
  }

  /**
   * Delete Queue Fleet Association
   *
   * @remarks
   * Deletes a queue-fleet association.
   *
   * @returns Success
   *
   * @throws {@link QueueFleetAssociations.DeleteQueueFleetAssociationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteQueueFleetAssociation(
    request: QueueFleetAssociations.DeleteQueueFleetAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, QueueFleetAssociations.DeleteQueueFleetAssociationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queue-fleet-associations/{queueId}/{fleetId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "fleetId", value: request.fleetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: QueueFleetAssociations.DeleteQueueFleetAssociationError,
      },
      options,
    );
  }

  /**
   * Get Queue Fleet Association
   *
   * @remarks
   * Gets a queue-fleet association.
   *
   * @returns Success
   *
   * @throws {@link QueueFleetAssociations.GetQueueFleetAssociationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getQueueFleetAssociation(
    request: QueueFleetAssociations.GetQueueFleetAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetQueueFleetAssociationResponse, QueueFleetAssociations.GetQueueFleetAssociationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queue-fleet-associations/{queueId}/{fleetId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "fleetId", value: request.fleetId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getQueueFleetAssociationResponseSchema },
        errorFactory: QueueFleetAssociations.GetQueueFleetAssociationError,
      },
      options,
    );
  }

  /**
   * List Queue Fleet Associations
   *
   * @remarks
   * Lists queue-fleet associations.
   *
   * @returns Success
   *
   * @throws {@link QueueFleetAssociations.ListQueueFleetAssociationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listQueueFleetAssociations(
    request: QueueFleetAssociations.ListQueueFleetAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListQueueFleetAssociationsResponse, QueueFleetAssociations.ListQueueFleetAssociationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/queue-fleet-associations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "farmId", value: request.farmId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "queueId", value: request.queueId, schema: s.optional(s.string()) },
          { name: "fleetId", value: request.fleetId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listQueueFleetAssociationsResponseSchema },
        errorFactory: QueueFleetAssociations.ListQueueFleetAssociationsError,
      },
      options,
    );
  }

  /**
   * Update Queue Fleet Association
   *
   * @remarks
   * Updates a queue-fleet association.
   *
   * @returns Success
   *
   * @throws {@link QueueFleetAssociations.UpdateQueueFleetAssociationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateQueueFleetAssociation(
    request: QueueFleetAssociations.UpdateQueueFleetAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, QueueFleetAssociations.UpdateQueueFleetAssociationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queue-fleet-associations/{queueId}/{fleetId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "fleetId", value: request.fleetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsQueueFleetAssociationsFleetId20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: QueueFleetAssociations.UpdateQueueFleetAssociationError,
      },
      options,
    );
  }
}

export namespace QueueFleetAssociations {
  export type CreateQueueFleetAssociationRequest = {
    /** The ID of the farm that the queue and fleet belong to. */
    farmId: string;
    body?: FarmsQueueFleetAssociations20231012Request;
  };

  export class CreateQueueFleetAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateQueueFleetAssociationError> = [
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

  export type DeleteQueueFleetAssociationRequest = {
    /** The farm ID of the farm that holds the queue-fleet association. */
    farmId: string;
    /** The queue ID of the queue-fleet association. */
    queueId: string;
    /** The fleet ID of the queue-fleet association. */
    fleetId: string;
  };

  export class DeleteQueueFleetAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteQueueFleetAssociationError> = [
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

  export type GetQueueFleetAssociationRequest = {
    /** The farm ID of the farm that contains the queue-fleet association. */
    farmId: string;
    /** The queue ID for the queue-fleet association. */
    queueId: string;
    /** The fleet ID for the queue-fleet association. */
    fleetId: string;
  };

  export class GetQueueFleetAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetQueueFleetAssociationError> = [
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

  export type ListQueueFleetAssociationsRequest = {
    /** The farm ID for the queue-fleet association list. */
    farmId: string;
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /**
     * The maximum number of results to return. Use this parameter with NextToken to get results as
     * a set of sequential pages.
     */
    maxResults?: number;
    /** The queue ID for the queue-fleet association list. */
    queueId?: string;
    /** The fleet ID for the queue-fleet association list. */
    fleetId?: string;
  };

  export class ListQueueFleetAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListQueueFleetAssociationsError> = [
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

  export type UpdateQueueFleetAssociationRequest = {
    /** The farm ID to update. */
    farmId: string;
    /** The queue ID to update. */
    queueId: string;
    /** The fleet ID to update. */
    fleetId: string;
    body?: FarmsQueueFleetAssociationsFleetId20231012Request;
  };

  export class UpdateQueueFleetAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateQueueFleetAssociationError> = [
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
