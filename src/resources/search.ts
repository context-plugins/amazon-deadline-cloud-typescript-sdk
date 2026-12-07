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
  farmsSearchJobs20231012RequestSchema,
  type FarmsSearchJobs20231012Request,
} from "../models/farms-search-jobs20231012-request.js";
import {
  farmsSearchSteps20231012RequestSchema,
  type FarmsSearchSteps20231012Request,
} from "../models/farms-search-steps20231012-request.js";
import {
  farmsSearchTasks20231012RequestSchema,
  type FarmsSearchTasks20231012Request,
} from "../models/farms-search-tasks20231012-request.js";
import {
  farmsSearchWorkers20231012RequestSchema,
  type FarmsSearchWorkers20231012Request,
} from "../models/farms-search-workers20231012-request.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { searchJobsResponseSchema, type SearchJobsResponse } from "../models/search-jobs-response.js";
import { searchStepsResponseSchema, type SearchStepsResponse } from "../models/search-steps-response.js";
import { searchTasksResponseSchema, type SearchTasksResponse } from "../models/search-tasks-response.js";
import {
  searchWorkersResponseSchema,
  type SearchWorkersResponse,
} from "../models/search-workers-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Search {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Search Jobs
   *
   * @remarks
   * Searches for jobs.
   *
   * @returns Success
   *
   * @throws {@link Search.SearchJobsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  searchJobs(
    request: Search.SearchJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchJobsResponse, Search.SearchJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/search/jobs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "farmId", value: request.farmId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsSearchJobs20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchJobsResponseSchema },
        errorFactory: Search.SearchJobsError,
      },
      options,
    );
  }

  /**
   * Search Steps
   *
   * @remarks
   * Searches for steps.
   *
   * @returns Success
   *
   * @throws {@link Search.SearchStepsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  searchSteps(
    request: Search.SearchStepsRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchStepsResponse, Search.SearchStepsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/search/steps"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "farmId", value: request.farmId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsSearchSteps20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchStepsResponseSchema },
        errorFactory: Search.SearchStepsError,
      },
      options,
    );
  }

  /**
   * Search Tasks
   *
   * @remarks
   * Searches for tasks.
   *
   * @returns Success
   *
   * @throws {@link Search.SearchTasksError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  searchTasks(
    request: Search.SearchTasksRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchTasksResponse, Search.SearchTasksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/search/tasks"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "farmId", value: request.farmId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsSearchTasks20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchTasksResponseSchema },
        errorFactory: Search.SearchTasksError,
      },
      options,
    );
  }

  /**
   * Search Workers
   *
   * @remarks
   * Searches for workers.
   *
   * @returns Success
   *
   * @throws {@link Search.SearchWorkersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  searchWorkers(
    request: Search.SearchWorkersRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchWorkersResponse, Search.SearchWorkersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/search/workers"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "farmId", value: request.farmId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsSearchWorkers20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchWorkersResponseSchema },
        errorFactory: Search.SearchWorkersError,
      },
      options,
    );
  }
}

export namespace Search {
  export type SearchJobsRequest = {
    /** The farm ID of the job. */
    farmId: string;
    body?: FarmsSearchJobs20231012Request;
  };

  export class SearchJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchJobsError> = [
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

  export type SearchStepsRequest = {
    /** The farm ID to use for the step search. */
    farmId: string;
    body?: FarmsSearchSteps20231012Request;
  };

  export class SearchStepsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchStepsError> = [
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

  export type SearchTasksRequest = {
    /** The farm ID of the task. */
    farmId: string;
    body?: FarmsSearchTasks20231012Request;
  };

  export class SearchTasksError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchTasksError> = [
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

  export type SearchWorkersRequest = {
    /** The farm ID in the workers search. */
    farmId: string;
    body?: FarmsSearchWorkers20231012Request;
  };

  export class SearchWorkersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchWorkersError> = [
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
