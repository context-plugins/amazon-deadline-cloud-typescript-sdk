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
  farmsFleetsMembersPrincipalId20231012RequestSchema,
  type FarmsFleetsMembersPrincipalId20231012Request,
} from "../models/farms-fleets-members-principal-id20231012-request.js";
import {
  farmsMembers20231012RequestSchema,
  type FarmsMembers20231012Request,
} from "../models/farms-members20231012-request.js";
import {
  farmsQueuesJobsJobIdMembersPrincipalId20231012RequestSchema,
  type FarmsQueuesJobsJobIdMembersPrincipalId20231012Request,
} from "../models/farms-queues-jobs-job-id-members-principal-id20231012-request.js";
import {
  farmsQueuesMembersPrincipalId20231012RequestSchema,
  type FarmsQueuesMembersPrincipalId20231012Request,
} from "../models/farms-queues-members-principal-id20231012-request.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listFarmMembersResponseSchema,
  type ListFarmMembersResponse,
} from "../models/list-farm-members-response.js";
import {
  listFleetMembersResponseSchema,
  type ListFleetMembersResponse,
} from "../models/list-fleet-members-response.js";
import {
  listJobMembersResponseSchema,
  type ListJobMembersResponse,
} from "../models/list-job-members-response.js";
import {
  listQueueMembersResponseSchema,
  type ListQueueMembersResponse,
} from "../models/list-queue-members-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionAwsDeadlineCloudFleetsApiSchema,
  type ServiceQuotaExceededExceptionAwsDeadlineCloudFleetsApi,
} from "../models/service-quota-exceeded-exception-aws-deadline-cloud-fleets-api.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Members {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Member To Farm
   *
   * @remarks
   * Assigns a farm membership level to a member.
   *
   * @returns Success
   *
   * @throws {@link Members.AssociateMemberToFarmError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateMemberToFarm(
    request: Members.AssociateMemberToFarmRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Members.AssociateMemberToFarmError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/members/{principalId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "principalId", value: request.principalId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsMembers20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Members.AssociateMemberToFarmError,
      },
      options,
    );
  }

  /**
   * Associate Member To Fleet
   *
   * @remarks
   * Assigns a fleet membership level to a member.
   *
   * @returns Success
   *
   * @throws {@link Members.AssociateMemberToFleetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateMemberToFleet(
    request: Members.AssociateMemberToFleetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Members.AssociateMemberToFleetError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/fleets/{fleetId}/members/{principalId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "fleetId", value: request.fleetId, schema: s.string() },
          { name: "principalId", value: request.principalId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsFleetsMembersPrincipalId20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Members.AssociateMemberToFleetError,
      },
      options,
    );
  }

  /**
   * Associate Member To Job
   *
   * @remarks
   * Assigns a job membership level to a member
   *
   * @returns Success
   *
   * @throws {@link Members.AssociateMemberToJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateMemberToJob(
    request: Members.AssociateMemberToJobRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Members.AssociateMemberToJobError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/members/{principalId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "jobId", value: request.jobId, schema: s.string() },
          { name: "principalId", value: request.principalId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsQueuesJobsJobIdMembersPrincipalId20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Members.AssociateMemberToJobError,
      },
      options,
    );
  }

  /**
   * Associate Member To Queue
   *
   * @remarks
   * Assigns a queue membership level to a member
   *
   * @returns Success
   *
   * @throws {@link Members.AssociateMemberToQueueError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateMemberToQueue(
    request: Members.AssociateMemberToQueueRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Members.AssociateMemberToQueueError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queues/{queueId}/members/{principalId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "principalId", value: request.principalId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsQueuesMembersPrincipalId20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Members.AssociateMemberToQueueError,
      },
      options,
    );
  }

  /**
   * Disassociate Member From Farm
   *
   * @remarks
   * Disassociates a member from a farm.
   *
   * @returns Success
   *
   * @throws {@link Members.DisassociateMemberFromFarmError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateMemberFromFarm(
    request: Members.DisassociateMemberFromFarmRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Members.DisassociateMemberFromFarmError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/members/{principalId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "principalId", value: request.principalId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Members.DisassociateMemberFromFarmError,
      },
      options,
    );
  }

  /**
   * Disassociate Member From Fleet
   *
   * @remarks
   * Disassociates a member from a fleet.
   *
   * @returns Success
   *
   * @throws {@link Members.DisassociateMemberFromFleetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateMemberFromFleet(
    request: Members.DisassociateMemberFromFleetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Members.DisassociateMemberFromFleetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/fleets/{fleetId}/members/{principalId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "fleetId", value: request.fleetId, schema: s.string() },
          { name: "principalId", value: request.principalId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Members.DisassociateMemberFromFleetError,
      },
      options,
    );
  }

  /**
   * Disassociate Member From Job
   *
   * @remarks
   * Disassociates a member from a job.
   *
   * @returns Success
   *
   * @throws {@link Members.DisassociateMemberFromJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateMemberFromJob(
    request: Members.DisassociateMemberFromJobRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Members.DisassociateMemberFromJobError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/members/{principalId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "jobId", value: request.jobId, schema: s.string() },
          { name: "principalId", value: request.principalId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Members.DisassociateMemberFromJobError,
      },
      options,
    );
  }

  /**
   * Disassociate Member From Queue
   *
   * @remarks
   * Disassociates a member from a queue.
   *
   * @returns Success
   *
   * @throws {@link Members.DisassociateMemberFromQueueError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateMemberFromQueue(
    request: Members.DisassociateMemberFromQueueRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Members.DisassociateMemberFromQueueError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queues/{queueId}/members/{principalId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "principalId", value: request.principalId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Members.DisassociateMemberFromQueueError,
      },
      options,
    );
  }

  /**
   * List Farm Members
   *
   * @remarks
   * Lists the members of a farm.
   *
   * @returns Success
   *
   * @throws {@link Members.ListFarmMembersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFarmMembers(
    request: Members.ListFarmMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListFarmMembersResponse, Members.ListFarmMembersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/members"),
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
        success: { kind: "json", schema: listFarmMembersResponseSchema },
        errorFactory: Members.ListFarmMembersError,
      },
      options,
    );
  }

  /**
   * List Fleet Members
   *
   * @remarks
   * Lists fleet members.
   *
   * @returns Success
   *
   * @throws {@link Members.ListFleetMembersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFleetMembers(
    request: Members.ListFleetMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListFleetMembersResponse, Members.ListFleetMembersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/fleets/{fleetId}/members"),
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
        success: { kind: "json", schema: listFleetMembersResponseSchema },
        errorFactory: Members.ListFleetMembersError,
      },
      options,
    );
  }

  /**
   * List Job Members
   *
   * @remarks
   * Lists members on a job.
   *
   * @returns Success
   *
   * @throws {@link Members.ListJobMembersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listJobMembers(
    request: Members.ListJobMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListJobMembersResponse, Members.ListJobMembersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/members",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "jobId", value: request.jobId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listJobMembersResponseSchema },
        errorFactory: Members.ListJobMembersError,
      },
      options,
    );
  }

  /**
   * List Queue Members
   *
   * @remarks
   * Lists the members in a queue.
   *
   * @returns Success
   *
   * @throws {@link Members.ListQueueMembersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listQueueMembers(
    request: Members.ListQueueMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListQueueMembersResponse, Members.ListQueueMembersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/queues/{queueId}/members"),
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
        success: { kind: "json", schema: listQueueMembersResponseSchema },
        errorFactory: Members.ListQueueMembersError,
      },
      options,
    );
  }
}

export namespace Members {
  export type AssociateMemberToFarmRequest = {
    /** The ID of the farm to associate with the member. */
    farmId: string;
    /** The member's principal ID to associate with the farm. */
    principalId: string;
    body?: FarmsMembers20231012Request;
  };

  export class AssociateMemberToFarmError extends ApiError {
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

    static readonly errors: ErrorDecoders<AssociateMemberToFarmError> = [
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

  export type AssociateMemberToFleetRequest = {
    /** The farm ID of the fleet to associate with the member. */
    farmId: string;
    /** The ID of the fleet to associate with a member. */
    fleetId: string;
    /** The member's principal ID to associate with a fleet. */
    principalId: string;
    body?: FarmsFleetsMembersPrincipalId20231012Request;
  };

  export class AssociateMemberToFleetError extends ApiError {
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

    static readonly errors: ErrorDecoders<AssociateMemberToFleetError> = [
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

  export type AssociateMemberToJobRequest = {
    /** The farm ID of the job to associate with the member. */
    farmId: string;
    /** The queue ID to associate to the member. */
    queueId: string;
    /** The job ID to associate with the member. */
    jobId: string;
    /** The member's principal ID to associate with the job. */
    principalId: string;
    body?: FarmsQueuesJobsJobIdMembersPrincipalId20231012Request;
  };

  export class AssociateMemberToJobError extends ApiError {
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

    static readonly errors: ErrorDecoders<AssociateMemberToJobError> = [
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

  export type AssociateMemberToQueueRequest = {
    /** The farm ID of the queue to associate with the member. */
    farmId: string;
    /** The ID of the queue to associate to the member. */
    queueId: string;
    /** The member's principal ID to associate with the queue. */
    principalId: string;
    body?: FarmsQueuesMembersPrincipalId20231012Request;
  };

  export class AssociateMemberToQueueError extends ApiError {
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

    static readonly errors: ErrorDecoders<AssociateMemberToQueueError> = [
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

  export type DisassociateMemberFromFarmRequest = {
    /** The farm ID of the farm to disassociate from the member. */
    farmId: string;
    /** A member's principal ID to disassociate from a farm. */
    principalId: string;
  };

  export class DisassociateMemberFromFarmError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateMemberFromFarmError> = [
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

  export type DisassociateMemberFromFleetRequest = {
    /** The farm ID of the fleet to disassociate a member from. */
    farmId: string;
    /** The fleet ID of the fleet to from which to disassociate a member. */
    fleetId: string;
    /** A member's principal ID to disassociate from a fleet. */
    principalId: string;
  };

  export class DisassociateMemberFromFleetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateMemberFromFleetError> = [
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

  export type DisassociateMemberFromJobRequest = {
    /** The farm ID for the job to disassociate from the member. */
    farmId: string;
    /** The queue ID connected to a job for which you're disassociating a member. */
    queueId: string;
    /** The job ID to disassociate from a member in a job. */
    jobId: string;
    /** A member's principal ID to disassociate from a job. */
    principalId: string;
  };

  export class DisassociateMemberFromJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateMemberFromJobError> = [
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

  export type DisassociateMemberFromQueueRequest = {
    /** The farm ID for the queue to disassociate from a member. */
    farmId: string;
    /** The queue ID of the queue in which you're disassociating from a member. */
    queueId: string;
    /** A member's principal ID to disassociate from a queue. */
    principalId: string;
  };

  export class DisassociateMemberFromQueueError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateMemberFromQueueError> = [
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

  export type ListFarmMembersRequest = {
    /** The farm ID. */
    farmId: string;
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /**
     * The maximum number of results to return. Use this parameter with NextToken to get results as
     * a set of sequential pages.
     */
    maxResults?: number;
  };

  export class ListFarmMembersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFarmMembersError> = [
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

  export type ListFleetMembersRequest = {
    /** The farm ID of the fleet. */
    farmId: string;
    /** The fleet ID to include on the list. */
    fleetId: string;
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /**
     * The maximum number of results to return. Use this parameter with NextToken to get results as
     * a set of sequential pages.
     */
    maxResults?: number;
  };

  export class ListFleetMembersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFleetMembersError> = [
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

  export type ListJobMembersRequest = {
    /** The farm ID of the job to list. */
    farmId: string;
    /** The queue ID to include on the list. */
    queueId: string;
    /** The job ID to include on the list. */
    jobId: string;
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /**
     * The maximum number of results to return. Use this parameter with NextToken to get results as
     * a set of sequential pages.
     */
    maxResults?: number;
  };

  export class ListJobMembersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobMembersError> = [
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

  export type ListQueueMembersRequest = {
    /** The farm ID for the queue. */
    farmId: string;
    /** The queue ID to include on the list. */
    queueId: string;
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /**
     * The maximum number of results to return. Use this parameter with NextToken to get results as
     * a set of sequential pages.
     */
    maxResults?: number;
  };

  export class ListQueueMembersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListQueueMembersError> = [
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
