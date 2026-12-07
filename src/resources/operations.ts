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
  assumeFleetRoleForReadResponseSchema,
  type AssumeFleetRoleForReadResponse,
} from "../models/assume-fleet-role-for-read-response.js";
import {
  assumeFleetRoleForWorkerResponseSchema,
  type AssumeFleetRoleForWorkerResponse,
} from "../models/assume-fleet-role-for-worker-response.js";
import {
  assumeQueueRoleForReadResponseSchema,
  type AssumeQueueRoleForReadResponse,
} from "../models/assume-queue-role-for-read-response.js";
import {
  assumeQueueRoleForUserResponseSchema,
  type AssumeQueueRoleForUserResponse,
} from "../models/assume-queue-role-for-user-response.js";
import {
  assumeQueueRoleForWorkerResponseSchema,
  type AssumeQueueRoleForWorkerResponse,
} from "../models/assume-queue-role-for-worker-response.js";
import {
  batchGetJobEntityResponseSchema,
  type BatchGetJobEntityResponse,
} from "../models/batch-get-job-entity-response.js";
import { batchGetJobResponseSchema, type BatchGetJobResponse } from "../models/batch-get-job-response.js";
import {
  batchGetJob20231012RequestSchema,
  type BatchGetJob20231012Request,
} from "../models/batch-get-job20231012-request.js";
import {
  batchGetSessionActionResponseSchema,
  type BatchGetSessionActionResponse,
} from "../models/batch-get-session-action-response.js";
import {
  batchGetSessionAction20231012RequestSchema,
  type BatchGetSessionAction20231012Request,
} from "../models/batch-get-session-action20231012-request.js";
import {
  batchGetSessionResponseSchema,
  type BatchGetSessionResponse,
} from "../models/batch-get-session-response.js";
import {
  batchGetSession20231012RequestSchema,
  type BatchGetSession20231012Request,
} from "../models/batch-get-session20231012-request.js";
import { batchGetStepResponseSchema, type BatchGetStepResponse } from "../models/batch-get-step-response.js";
import {
  batchGetStep20231012RequestSchema,
  type BatchGetStep20231012Request,
} from "../models/batch-get-step20231012-request.js";
import { batchGetTaskResponseSchema, type BatchGetTaskResponse } from "../models/batch-get-task-response.js";
import {
  batchGetTask20231012RequestSchema,
  type BatchGetTask20231012Request,
} from "../models/batch-get-task20231012-request.js";
import {
  batchGetWorkerResponseSchema,
  type BatchGetWorkerResponse,
} from "../models/batch-get-worker-response.js";
import {
  batchGetWorker20231012RequestSchema,
  type BatchGetWorker20231012Request,
} from "../models/batch-get-worker20231012-request.js";
import {
  batchUpdateJobResponseSchema,
  type BatchUpdateJobResponse,
} from "../models/batch-update-job-response.js";
import {
  batchUpdateJob20231012RequestSchema,
  type BatchUpdateJob20231012Request,
} from "../models/batch-update-job20231012-request.js";
import {
  batchUpdateTaskResponseSchema,
  type BatchUpdateTaskResponse,
} from "../models/batch-update-task-response.js";
import {
  batchUpdateTask20231012RequestSchema,
  type BatchUpdateTask20231012Request,
} from "../models/batch-update-task20231012-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  copyJobTemplateResponseSchema,
  type CopyJobTemplateResponse,
} from "../models/copy-job-template-response.js";
import {
  farmsFleetsWorkersWorkerIdBatchGetJobEntity20231012RequestSchema,
  type FarmsFleetsWorkersWorkerIdBatchGetJobEntity20231012Request,
} from "../models/farms-fleets-workers-worker-id-batch-get-job-entity20231012-request.js";
import {
  farmsFleetsWorkersWorkerIdSchedule20231012RequestSchema,
  type FarmsFleetsWorkersWorkerIdSchedule20231012Request,
} from "../models/farms-fleets-workers-worker-id-schedule20231012-request.js";
import {
  farmsQueuesJobsJobIdTemplate20231012RequestSchema,
  type FarmsQueuesJobsJobIdTemplate20231012Request,
} from "../models/farms-queues-jobs-job-id-template20231012-request.js";
import {
  farmsSessionsStatisticsAggregation20231012RequestSchema,
  type FarmsSessionsStatisticsAggregation20231012Request,
} from "../models/farms-sessions-statistics-aggregation20231012-request.js";
import {
  getMonitorSettingsResponseSchema,
  type GetMonitorSettingsResponse,
} from "../models/get-monitor-settings-response.js";
import {
  getSessionActionResponseSchema,
  type GetSessionActionResponse,
} from "../models/get-session-action-response.js";
import {
  getSessionsStatisticsAggregationResponseSchema,
  type GetSessionsStatisticsAggregationResponse,
} from "../models/get-sessions-statistics-aggregation-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listJobParameterDefinitionsResponseSchema,
  type ListJobParameterDefinitionsResponse,
} from "../models/list-job-parameter-definitions-response.js";
import {
  listMembershipsResponseSchema,
  type ListMembershipsResponse,
} from "../models/list-memberships-response.js";
import {
  listSessionActionsResponseSchema,
  type ListSessionActionsResponse,
} from "../models/list-session-actions-response.js";
import {
  listStepConsumersResponseSchema,
  type ListStepConsumersResponse,
} from "../models/list-step-consumers-response.js";
import {
  listStepDependenciesResponseSchema,
  type ListStepDependenciesResponse,
} from "../models/list-step-dependencies-response.js";
import {
  monitorsSettings20231012RequestSchema,
  type MonitorsSettings20231012Request,
} from "../models/monitors-settings20231012-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { resourceTypeSchema, type ResourceType } from "../models/resource-type.js";
import {
  startSessionsStatisticsAggregationResponseSchema,
  type StartSessionsStatisticsAggregationResponse,
} from "../models/start-sessions-statistics-aggregation-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateWorkerScheduleResponseSchema,
  type UpdateWorkerScheduleResponse,
} from "../models/update-worker-schedule-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Assume Fleet Role For Read
   *
   * @remarks
   * Get Amazon Web Services credentials from the fleet role. The IAM permissions of the credentials
   * are scoped down to have read-only access.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssumeFleetRoleForReadError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  assumeFleetRoleForRead(
    request: Operations.AssumeFleetRoleForReadRequest,
    options?: RequestOptions,
  ): ApiPromise<AssumeFleetRoleForReadResponse, Operations.AssumeFleetRoleForReadError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/fleets/{fleetId}/read-roles"),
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
        success: { kind: "json", schema: assumeFleetRoleForReadResponseSchema },
        errorFactory: Operations.AssumeFleetRoleForReadError,
      },
      options,
    );
  }

  /**
   * Assume Fleet Role For Worker
   *
   * @remarks
   * Get credentials from the fleet role for a worker.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssumeFleetRoleForWorkerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  assumeFleetRoleForWorker(
    request: Operations.AssumeFleetRoleForWorkerRequest,
    options?: RequestOptions,
  ): ApiPromise<AssumeFleetRoleForWorkerResponse, Operations.AssumeFleetRoleForWorkerError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/fleets/{fleetId}/workers/{workerId}/fleet-roles",
        ),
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
        success: { kind: "json", schema: assumeFleetRoleForWorkerResponseSchema },
        errorFactory: Operations.AssumeFleetRoleForWorkerError,
      },
      options,
    );
  }

  /**
   * Assume Queue Role For Read
   *
   * @remarks
   * Gets Amazon Web Services credentials from the queue role. The IAM permissions of the
   * credentials are scoped down to have read-only access.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssumeQueueRoleForReadError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  assumeQueueRoleForRead(
    request: Operations.AssumeQueueRoleForReadRequest,
    options?: RequestOptions,
  ): ApiPromise<AssumeQueueRoleForReadResponse, Operations.AssumeQueueRoleForReadError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/queues/{queueId}/read-roles"),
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
        success: { kind: "json", schema: assumeQueueRoleForReadResponseSchema },
        errorFactory: Operations.AssumeQueueRoleForReadError,
      },
      options,
    );
  }

  /**
   * Assume Queue Role For User
   *
   * @remarks
   * Allows a user to assume a role for a queue.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssumeQueueRoleForUserError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  assumeQueueRoleForUser(
    request: Operations.AssumeQueueRoleForUserRequest,
    options?: RequestOptions,
  ): ApiPromise<AssumeQueueRoleForUserResponse, Operations.AssumeQueueRoleForUserError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/queues/{queueId}/user-roles"),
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
        success: { kind: "json", schema: assumeQueueRoleForUserResponseSchema },
        errorFactory: Operations.AssumeQueueRoleForUserError,
      },
      options,
    );
  }

  /**
   * Assume Queue Role For Worker
   *
   * @remarks
   * Allows a worker to assume a queue role.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssumeQueueRoleForWorkerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  assumeQueueRoleForWorker(
    request: Operations.AssumeQueueRoleForWorkerRequest,
    options?: RequestOptions,
  ): ApiPromise<AssumeQueueRoleForWorkerResponse, Operations.AssumeQueueRoleForWorkerError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/fleets/{fleetId}/workers/{workerId}/queue-roles",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "fleetId", value: request.fleetId, schema: s.string() },
          { name: "workerId", value: request.workerId, schema: s.string() },
        ],
        query: [{ name: "queueId", value: request.queueId, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: assumeQueueRoleForWorkerResponseSchema },
        errorFactory: Operations.AssumeQueueRoleForWorkerError,
      },
      options,
    );
  }

  /**
   * Batch Get Job
   *
   * @remarks
   * Retrieves multiple jobs in a single request. This is a batch version of the GetJob API. The
   * result of getting each job is reported individually in the response. Because the batch request
   * can result in a combination of successful and unsuccessful actions, you should check for batch
   * errors even when the call returns an HTTP status code of 200.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetJobApiError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetJob(
    request: Operations.BatchGetJobRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchGetJobResponse, Operations.BatchGetJobApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2023-10-12/batch-get-job"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => batchGetJob20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetJobResponseSchema },
        errorFactory: Operations.BatchGetJobApiError,
      },
      options,
    );
  }

  /**
   * Batch Get Job Entity
   *
   * @remarks
   * Get batched job details for a worker.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetJobEntityError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetJobEntity(
    request: Operations.BatchGetJobEntityRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchGetJobEntityResponse, Operations.BatchGetJobEntityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/fleets/{fleetId}/workers/{workerId}/batchGetJobEntity",
        ),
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
          schema: s.optional(s.lazy(() => farmsFleetsWorkersWorkerIdBatchGetJobEntity20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetJobEntityResponseSchema },
        errorFactory: Operations.BatchGetJobEntityError,
      },
      options,
    );
  }

  /**
   * Batch Get Session
   *
   * @remarks
   * Retrieves multiple sessions in a single request. This is a batch version of the GetSession API.
   * The result of getting each session is reported individually in the response. Because the batch
   * request can result in a combination of successful and unsuccessful actions, you should check
   * for batch errors even when the call returns an HTTP status code of 200.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetSessionApiError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetSession(
    request: Operations.BatchGetSessionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchGetSessionResponse, Operations.BatchGetSessionApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2023-10-12/batch-get-session"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => batchGetSession20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetSessionResponseSchema },
        errorFactory: Operations.BatchGetSessionApiError,
      },
      options,
    );
  }

  /**
   * Batch Get Session Action
   *
   * @remarks
   * Retrieves multiple session actions in a single request. This is a batch version of the
   * GetSessionAction API. The result of getting each session action is reported individually in the
   * response. Because the batch request can result in a combination of successful and unsuccessful
   * actions, you should check for batch errors even when the call returns an HTTP status code of
   * 200.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetSessionActionApiError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetSessionAction(
    request: Operations.BatchGetSessionActionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchGetSessionActionResponse, Operations.BatchGetSessionActionApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2023-10-12/batch-get-session-action"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => batchGetSessionAction20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetSessionActionResponseSchema },
        errorFactory: Operations.BatchGetSessionActionApiError,
      },
      options,
    );
  }

  /**
   * Batch Get Step
   *
   * @remarks
   * Retrieves multiple steps in a single request. This is a batch version of the GetStep API. The
   * result of getting each step is reported individually in the response. Because the batch request
   * can result in a combination of successful and unsuccessful actions, you should check for batch
   * errors even when the call returns an HTTP status code of 200.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetStepApiError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetStep(
    request: Operations.BatchGetStepRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchGetStepResponse, Operations.BatchGetStepApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2023-10-12/batch-get-step"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => batchGetStep20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetStepResponseSchema },
        errorFactory: Operations.BatchGetStepApiError,
      },
      options,
    );
  }

  /**
   * Batch Get Task
   *
   * @remarks
   * Retrieves multiple tasks in a single request. This is a batch version of the GetTask API. The
   * result of getting each task is reported individually in the response. Because the batch request
   * can result in a combination of successful and unsuccessful actions, you should check for batch
   * errors even when the call returns an HTTP status code of 200.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetTaskApiError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetTask(
    request: Operations.BatchGetTaskRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchGetTaskResponse, Operations.BatchGetTaskApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2023-10-12/batch-get-task"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => batchGetTask20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetTaskResponseSchema },
        errorFactory: Operations.BatchGetTaskApiError,
      },
      options,
    );
  }

  /**
   * Batch Get Worker
   *
   * @remarks
   * Retrieves multiple workers in a single request. This is a batch version of the GetWorker API.
   * The result of getting each worker is reported individually in the response. Because the batch
   * request can result in a combination of successful and unsuccessful actions, you should check
   * for batch errors even when the call returns an HTTP status code of 200.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetWorkerApiError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetWorker(
    request: Operations.BatchGetWorkerRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchGetWorkerResponse, Operations.BatchGetWorkerApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2023-10-12/batch-get-worker"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => batchGetWorker20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetWorkerResponseSchema },
        errorFactory: Operations.BatchGetWorkerApiError,
      },
      options,
    );
  }

  /**
   * Batch Update Job
   *
   * @remarks
   * Updates multiple jobs in a single request. This is a batch version of the UpdateJob API. The
   * result of updating each job is reported individually in the response. Because the batch request
   * can result in a combination of successful and unsuccessful actions, you should check for batch
   * errors even when the call returns an HTTP status code of 200. When you change the status of a
   * job to ARCHIVED, the job can't be scheduled or archived. An archived job and its steps and
   * tasks are deleted after 120 days. The job can't be recovered.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchUpdateJobApiError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchUpdateJob(
    request: Operations.BatchUpdateJobRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchUpdateJobResponse, Operations.BatchUpdateJobApiError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/2023-10-12/batch-update-job"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Client-Token", value: request.xAmzClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => batchUpdateJob20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchUpdateJobResponseSchema },
        errorFactory: Operations.BatchUpdateJobApiError,
      },
      options,
    );
  }

  /**
   * Batch Update Task
   *
   * @remarks
   * Updates multiple tasks in a single request. This is a batch version of the UpdateTask API. The
   * result of updating each task is reported individually in the response. Because the batch
   * request can result in a combination of successful and unsuccessful actions, you should check
   * for batch errors even when the call returns an HTTP status code of 200.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchUpdateTaskApiError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchUpdateTask(
    request: Operations.BatchUpdateTaskRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchUpdateTaskResponse, Operations.BatchUpdateTaskApiError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/2023-10-12/batch-update-task"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Client-Token", value: request.xAmzClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => batchUpdateTask20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchUpdateTaskResponseSchema },
        errorFactory: Operations.BatchUpdateTaskApiError,
      },
      options,
    );
  }

  /**
   * Copy Job Template
   *
   * @remarks
   * Copies a job template to an Amazon S3 bucket.
   *
   * @returns Success
   *
   * @throws {@link Operations.CopyJobTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  copyJobTemplate(
    request: Operations.CopyJobTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<CopyJobTemplateResponse, Operations.CopyJobTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/template",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "jobId", value: request.jobId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsQueuesJobsJobIdTemplate20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: copyJobTemplateResponseSchema },
        errorFactory: Operations.CopyJobTemplateError,
      },
      options,
    );
  }

  /**
   * Get Monitor Settings
   *
   * @remarks
   * Gets the settings for a Deadline Cloud monitor.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetMonitorSettingsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMonitorSettings(
    request: Operations.GetMonitorSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMonitorSettingsResponse, Operations.GetMonitorSettingsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/monitors/{monitorId}/settings"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "monitorId", value: request.monitorId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getMonitorSettingsResponseSchema },
        errorFactory: Operations.GetMonitorSettingsError,
      },
      options,
    );
  }

  /**
   * Get Session Action
   *
   * @remarks
   * Gets a session action for the job.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSessionActionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSessionAction(
    request: Operations.GetSessionActionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSessionActionResponse, Operations.GetSessionActionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/session-actions/{sessionActionId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "jobId", value: request.jobId, schema: s.string() },
          { name: "sessionActionId", value: request.sessionActionId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSessionActionResponseSchema },
        errorFactory: Operations.GetSessionActionError,
      },
      options,
    );
  }

  /**
   * Get Sessions Statistics Aggregation
   *
   * @remarks
   * Gets a set of statistics for queues or farms. Before you can call the
   * GetSessionStatisticsAggregation operation, you must first call the
   * StartSessionsStatisticsAggregation operation. Statistics are available for 1 hour after you
   * call the StartSessionsStatisticsAggregation operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSessionsStatisticsAggregationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSessionsStatisticsAggregation(
    request: Operations.GetSessionsStatisticsAggregationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSessionsStatisticsAggregationResponse, Operations.GetSessionsStatisticsAggregationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/sessions-statistics-aggregation"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "farmId", value: request.farmId, schema: s.string() }],
        query: [
          { name: "aggregationId", value: request.aggregationId, schema: s.string() },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSessionsStatisticsAggregationResponseSchema },
        errorFactory: Operations.GetSessionsStatisticsAggregationError,
      },
      options,
    );
  }

  /**
   * List Job Parameter Definitions
   *
   * @remarks
   * Lists parameter definitions of a job.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListJobParameterDefinitionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listJobParameterDefinitions(
    request: Operations.ListJobParameterDefinitionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListJobParameterDefinitionsResponse, Operations.ListJobParameterDefinitionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/parameter-definitions",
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
        success: { kind: "json", schema: listJobParameterDefinitionsResponseSchema },
        errorFactory: Operations.ListJobParameterDefinitionsError,
      },
      options,
    );
  }

  /**
   * List Memberships
   *
   * @remarks
   * Lists the Deadline Cloud resource memberships associated with a specified IAM Identity Center
   * principal, optionally filtered by the requested resource types.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListMembershipsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMemberships(
    request: Operations.ListMembershipsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListMembershipsResponse, Operations.ListMembershipsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/memberships"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "principalId", value: request.principalId, schema: s.string() },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "identityStoreId", value: request.identityStoreId, schema: s.optional(s.string()) },
          {
            name: "identityCenterRegion",
            value: request.identityCenterRegion,
            schema: s.optional(s.string()),
          },
          {
            name: "resourceTypes",
            value: request.resourceTypes,
            schema: s.optional(s.array(s.lazy(() => resourceTypeSchema))),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listMembershipsResponseSchema },
        errorFactory: Operations.ListMembershipsError,
      },
      options,
    );
  }

  /**
   * List Session Actions
   *
   * @remarks
   * Lists session actions.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSessionActionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSessionActions(
    request: Operations.ListSessionActionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSessionActionsResponse, Operations.ListSessionActionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/session-actions",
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
          { name: "sessionId", value: request.sessionId, schema: s.optional(s.string()) },
          { name: "taskId", value: request.taskId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSessionActionsResponseSchema },
        errorFactory: Operations.ListSessionActionsError,
      },
      options,
    );
  }

  /**
   * List Step Consumers
   *
   * @remarks
   * Lists step consumers.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListStepConsumersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listStepConsumers(
    request: Operations.ListStepConsumersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListStepConsumersResponse, Operations.ListStepConsumersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/steps/{stepId}/consumers",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "jobId", value: request.jobId, schema: s.string() },
          { name: "stepId", value: request.stepId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listStepConsumersResponseSchema },
        errorFactory: Operations.ListStepConsumersError,
      },
      options,
    );
  }

  /**
   * List Step Dependencies
   *
   * @remarks
   * Lists the dependencies for a step.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListStepDependenciesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listStepDependencies(
    request: Operations.ListStepDependenciesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListStepDependenciesResponse, Operations.ListStepDependenciesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/steps/{stepId}/dependencies",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "queueId", value: request.queueId, schema: s.string() },
          { name: "jobId", value: request.jobId, schema: s.string() },
          { name: "stepId", value: request.stepId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listStepDependenciesResponseSchema },
        errorFactory: Operations.ListStepDependenciesError,
      },
      options,
    );
  }

  /**
   * Start Sessions Statistics Aggregation
   *
   * @remarks
   * Starts an asynchronous request for getting aggregated statistics about queues and farms. Get
   * the statistics using the GetSessionsStatisticsAggregation operation. You can only have one
   * running aggregation for your Deadline Cloud farm. Call the GetSessionsStatisticsAggregation
   * operation and check the status field to see if an aggregation is running. Statistics are
   * available for 1 hour after you call the StartSessionsStatisticsAggregation operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartSessionsStatisticsAggregationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startSessionsStatisticsAggregation(
    request: Operations.StartSessionsStatisticsAggregationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    StartSessionsStatisticsAggregationResponse,
    Operations.StartSessionsStatisticsAggregationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/sessions-statistics-aggregation"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "farmId", value: request.farmId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsSessionsStatisticsAggregation20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startSessionsStatisticsAggregationResponseSchema },
        errorFactory: Operations.StartSessionsStatisticsAggregationError,
      },
      options,
    );
  }

  /**
   * Update Monitor Settings
   *
   * @remarks
   * Updates the settings for a Deadline Cloud monitor. Keys present in the request are upserted;
   * keys absent are left unchanged. Send an empty string value to delete a key.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateMonitorSettingsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateMonitorSettings(
    request: Operations.UpdateMonitorSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UpdateMonitorSettingsError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/2023-10-12/monitors/{monitorId}/settings"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "monitorId", value: request.monitorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => monitorsSettings20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UpdateMonitorSettingsError,
      },
      options,
    );
  }

  /**
   * Update Worker Schedule
   *
   * @remarks
   * Updates the schedule for a worker.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateWorkerScheduleError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateWorkerSchedule(
    request: Operations.UpdateWorkerScheduleRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateWorkerScheduleResponse, Operations.UpdateWorkerScheduleError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/2023-10-12/farms/{farmId}/fleets/{fleetId}/workers/{workerId}/schedule",
        ),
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
          schema: s.optional(s.lazy(() => farmsFleetsWorkersWorkerIdSchedule20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateWorkerScheduleResponseSchema },
        errorFactory: Operations.UpdateWorkerScheduleError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AssumeFleetRoleForReadRequest = {
    /** The farm ID for the fleet's farm. */
    farmId: string;
    /** The fleet ID. */
    fleetId: string;
  };

  export class AssumeFleetRoleForReadError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssumeFleetRoleForReadError> = [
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

  export type AssumeFleetRoleForWorkerRequest = {
    /** The farm ID for the fleet's farm. */
    farmId: string;
    /** The fleet ID that contains the worker. */
    fleetId: string;
    /** The ID of the worker assuming the fleet role. */
    workerId: string;
  };

  export class AssumeFleetRoleForWorkerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssumeFleetRoleForWorkerError> = [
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

  export type AssumeQueueRoleForReadRequest = {
    /** The farm ID of the farm containing the queue. */
    farmId: string;
    /** The queue ID. */
    queueId: string;
  };

  export class AssumeQueueRoleForReadError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssumeQueueRoleForReadError> = [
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

  export type AssumeQueueRoleForUserRequest = {
    /** The farm ID of the queue that the user assumes the role for. */
    farmId: string;
    /** The queue ID of the queue that the user assumes the role for. */
    queueId: string;
  };

  export class AssumeQueueRoleForUserError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssumeQueueRoleForUserError> = [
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

  export type AssumeQueueRoleForWorkerRequest = {
    /** The farm ID of the worker assuming the queue role. */
    farmId: string;
    /** The fleet ID of the worker assuming the queue role. */
    fleetId: string;
    /** The worker ID of the worker assuming the queue role. */
    workerId: string;
    /** The queue ID of the worker assuming the queue role. */
    queueId: string;
  };

  export class AssumeQueueRoleForWorkerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssumeQueueRoleForWorkerError> = [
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

  export type BatchGetJobRequest = {
    body?: BatchGetJob20231012Request;
  };

  export class BatchGetJobApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetJobApiError> = [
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

  export type BatchGetJobEntityRequest = {
    /**
     * The farm ID of the worker that's fetching job details. The worker must have an assignment on
     * a job to fetch job details.
     */
    farmId: string;
    /**
     * The fleet ID of the worker that's fetching job details. The worker must have an assignment on
     * a job to fetch job details.
     */
    fleetId: string;
    /** The worker ID of the worker containing the job details to get. */
    workerId: string;
    body?: FarmsFleetsWorkersWorkerIdBatchGetJobEntity20231012Request;
  };

  export class BatchGetJobEntityError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetJobEntityError> = [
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

  export type BatchGetSessionRequest = {
    body?: BatchGetSession20231012Request;
  };

  export class BatchGetSessionApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetSessionApiError> = [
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

  export type BatchGetSessionActionRequest = {
    body?: BatchGetSessionAction20231012Request;
  };

  export class BatchGetSessionActionApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetSessionActionApiError> = [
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

  export type BatchGetStepRequest = {
    body?: BatchGetStep20231012Request;
  };

  export class BatchGetStepApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetStepApiError> = [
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

  export type BatchGetTaskRequest = {
    body?: BatchGetTask20231012Request;
  };

  export class BatchGetTaskApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetTaskApiError> = [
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

  export type BatchGetWorkerRequest = {
    body?: BatchGetWorker20231012Request;
  };

  export class BatchGetWorkerApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetWorkerApiError> = [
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

  export type BatchUpdateJobRequest = {
    /** The unique token which the server uses to recognize retries of the same request. */
    xAmzClientToken?: string;
    body?: BatchUpdateJob20231012Request;
  };

  export class BatchUpdateJobApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchUpdateJobApiError> = [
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

  export type BatchUpdateTaskRequest = {
    /** The unique token which the server uses to recognize retries of the same request. */
    xAmzClientToken?: string;
    body?: BatchUpdateTask20231012Request;
  };

  export class BatchUpdateTaskApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchUpdateTaskApiError> = [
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

  export type CopyJobTemplateRequest = {
    /** The farm ID to copy. */
    farmId: string;
    /** The queue ID to copy. */
    queueId: string;
    /** The job ID to copy. */
    jobId: string;
    body?: FarmsQueuesJobsJobIdTemplate20231012Request;
  };

  export class CopyJobTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CopyJobTemplateError> = [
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

  export type GetMonitorSettingsRequest = {
    /**
     * The unique identifier of the monitor. This ID is returned by the CreateMonitor operation, and
     * is included in the response to the ListMonitors operation.
     */
    monitorId: string;
  };

  export class GetMonitorSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMonitorSettingsError> = [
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

  export type GetSessionActionRequest = {
    /** The farm ID for the session action. */
    farmId: string;
    /** The queue ID for the session action. */
    queueId: string;
    /** The job ID for the session. */
    jobId: string;
    /** The session action ID for the session. */
    sessionActionId: string;
  };

  export class GetSessionActionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSessionActionError> = [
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

  export type GetSessionsStatisticsAggregationRequest = {
    /**
     * The identifier of the farm to include in the statistics. This should be the same as the farm
     * ID used in the call to the StartSessionsStatisticsAggregation operation.
     */
    farmId: string;
    /**
     * The identifier returned by the StartSessionsStatisticsAggregation operation that identifies
     * the aggregated statistics.
     */
    aggregationId: string;
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /**
     * The maximum number of results to return. Use this parameter with NextToken to get results as
     * a set of sequential pages.
     */
    maxResults?: number;
  };

  export class GetSessionsStatisticsAggregationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSessionsStatisticsAggregationError> = [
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

  export type ListJobParameterDefinitionsRequest = {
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

  export class ListJobParameterDefinitionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobParameterDefinitionsError> = [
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

  export type ListMembershipsRequest = {
    /**
     * The ID of the IAM Identity Center principal whose Deadline Cloud resource memberships you
     * want to list.
     */
    principalId: string;
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /**
     * The maximum number of results to return. Use this parameter with NextToken to get results as
     * a set of sequential pages.
     */
    maxResults?: number;
    /**
     * The identity store ID that contains the principal. This parameter is required for callers
     * that do not use a monitor session.
     */
    identityStoreId?: string;
    /**
     * The Region of the IAM Identity Center instance. If not provided, the service defaults to the
     * Amazon Web Services Region in which you make the request.
     */
    identityCenterRegion?: string;
    /**
     * The resource types to include when listing the principal's memberships. If not specified,
     * memberships for all supported resource types are returned.
     */
    resourceTypes?: ResourceType[];
  };

  export class ListMembershipsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMembershipsError> = [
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

  export type ListSessionActionsRequest = {
    /** The farm ID for the session actions list. */
    farmId: string;
    /** The queue ID for the session actions list. */
    queueId: string;
    /** The job ID for the session actions list. */
    jobId: string;
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /**
     * The maximum number of results to return. Use this parameter with NextToken to get results as
     * a set of sequential pages.
     */
    maxResults?: number;
    /** The session ID to include on the sessions action list. */
    sessionId?: string;
    /** The task ID for the session actions list. */
    taskId?: string;
  };

  export class ListSessionActionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSessionActionsError> = [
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

  export type ListStepConsumersRequest = {
    /** The farm ID for the list of step consumers. */
    farmId: string;
    /** The queue ID for the step consumer. */
    queueId: string;
    /** The job ID for the step consumer. */
    jobId: string;
    /** The step ID to include on the list. */
    stepId: string;
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /**
     * The maximum number of results to return. Use this parameter with NextToken to get results as
     * a set of sequential pages.
     */
    maxResults?: number;
  };

  export class ListStepConsumersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListStepConsumersError> = [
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

  export type ListStepDependenciesRequest = {
    /** The farm ID for the step dependencies list. */
    farmId: string;
    /** The queue ID for the step dependencies list. */
    queueId: string;
    /** The job ID for the step dependencies list. */
    jobId: string;
    /** The step ID to include on the list. */
    stepId: string;
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /**
     * The maximum number of results to return. Use this parameter with NextToken to get results as
     * a set of sequential pages.
     */
    maxResults?: number;
  };

  export class ListStepDependenciesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListStepDependenciesError> = [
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

  export type StartSessionsStatisticsAggregationRequest = {
    /** The identifier of the farm that contains queues or fleets to return statistics for. */
    farmId: string;
    body?: FarmsSessionsStatisticsAggregation20231012Request;
  };

  export class StartSessionsStatisticsAggregationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartSessionsStatisticsAggregationError> = [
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

  export type UpdateMonitorSettingsRequest = {
    /** The unique identifier of the monitor to update settings for. */
    monitorId: string;
    body?: MonitorsSettings20231012Request;
  };

  export class UpdateMonitorSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMonitorSettingsError> = [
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

  export type UpdateWorkerScheduleRequest = {
    /** The farm ID to update. */
    farmId: string;
    /** The fleet ID to update. */
    fleetId: string;
    /** The worker ID to update. */
    workerId: string;
    body?: FarmsFleetsWorkersWorkerIdSchedule20231012Request;
  };

  export class UpdateWorkerScheduleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWorkerScheduleError> = [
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
