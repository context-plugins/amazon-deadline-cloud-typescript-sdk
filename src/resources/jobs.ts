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
import { createJobResponseSchema, type CreateJobResponse } from "../models/create-job-response.js";
import {
  farmsQueuesJobsJobId20231012RequestSchema,
  type FarmsQueuesJobsJobId20231012Request,
} from "../models/farms-queues-jobs-job-id20231012-request.js";
import {
  farmsQueuesJobs20231012RequestSchema,
  type FarmsQueuesJobs20231012Request,
} from "../models/farms-queues-jobs20231012-request.js";
import { getJobResponseSchema, type GetJobResponse } from "../models/get-job-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { listJobsResponseSchema, type ListJobsResponse } from "../models/list-jobs-response.js";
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

export class Jobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Job
   *
   * @remarks
   * Creates a job. A job is a set of instructions that Deadline Cloud uses to schedule and run work
   * on available workers. For more information, see Deadline Cloud jobs.
   *
   * @returns Success
   *
   * @throws {@link Jobs.CreateJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createJob(
    request: Jobs.CreateJobRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateJobResponse, Jobs.CreateJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/queues/{queueId}/jobs"),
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
          schema: s.optional(s.lazy(() => farmsQueuesJobs20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createJobResponseSchema },
        errorFactory: Jobs.CreateJobError,
      },
      options,
    );
  }

  /**
   * Get Job
   *
   * @remarks
   * Gets a Deadline Cloud job.
   *
   * @returns Success
   *
   * @throws {@link Jobs.GetJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getJob(
    request: Jobs.GetJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetJobResponse, Jobs.GetJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "jobId", value: request.jobId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getJobResponseSchema },
        errorFactory: Jobs.GetJobError,
      },
      options,
    );
  }

  /**
   * List Jobs
   *
   * @remarks
   * Lists jobs.
   *
   * @returns Success
   *
   * @throws {@link Jobs.ListJobsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listJobs(
    request: Jobs.ListJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListJobsResponse, Jobs.ListJobsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/queues/{queueId}/jobs"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "principalId", value: request.principalId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listJobsResponseSchema },
        errorFactory: Jobs.ListJobsError,
      },
      options,
    );
  }

  /**
   * Update Job
   *
   * @remarks
   * Updates a job. When you change the status of the job to ARCHIVED, the job can't be scheduled or
   * archived. An archived jobs and its steps and tasks are deleted after 120 days. The job can't be
   * recovered.
   *
   * @returns Success
   *
   * @throws {@link Jobs.UpdateJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateJob(
    request: Jobs.UpdateJobRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Jobs.UpdateJobError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "jobId", value: request.jobId, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "X-Amz-Client-Token", value: request.xAmzClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsQueuesJobsJobId20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Jobs.UpdateJobError,
      },
      options,
    );
  }
}

export namespace Jobs {
  export type CreateJobRequest = {
    /** The farm ID of the farm to connect to the job. */
    farmId: string;
    /** The ID of the queue that the job is submitted to. */
    queueId: string;
    /** The unique token which the server uses to recognize retries of the same request. */
    xAmzClientToken?: string;
    body?: FarmsQueuesJobs20231012Request;
  };

  export class CreateJobError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateJobError> = [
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

  export type GetJobRequest = {
    /** The farm ID of the farm in the job. */
    farmId: string;
    /** The queue ID associated with the job. */
    queueId: string;
    /** The job ID. */
    jobId: string;
  };

  export class GetJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetJobError> = [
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

  export type ListJobsRequest = {
    /** The farm ID for the jobs. */
    farmId: string;
    /** The queue ID for the job. */
    queueId: string;
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /**
     * The maximum number of results to return. Use this parameter with NextToken to get results as
     * a set of sequential pages.
     */
    maxResults?: number;
    /** The principal ID of the members on the jobs. */
    principalId?: string;
  };

  export class ListJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobsError> = [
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

  export type UpdateJobRequest = {
    /** The farm ID of the job to update. */
    farmId: string;
    /** The queue ID of the job to update. */
    queueId: string;
    /** The job ID to update. */
    jobId: string;
    /** The unique token which the server uses to recognize retries of the same request. */
    xAmzClientToken?: string;
    body?: FarmsQueuesJobsJobId20231012Request;
  };

  export class UpdateJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateJobError> = [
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
