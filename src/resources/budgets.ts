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
import { createBudgetResponseSchema, type CreateBudgetResponse } from "../models/create-budget-response.js";
import {
  farmsBudgets20231012RequestUpdateBudgetSchema,
  type FarmsBudgets20231012RequestUpdateBudget,
} from "../models/farms-budgets20231012-request-update-budget.js";
import {
  farmsBudgets20231012RequestSchema,
  type FarmsBudgets20231012Request,
} from "../models/farms-budgets20231012-request.js";
import { getBudgetResponseSchema, type GetBudgetResponse } from "../models/get-budget-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { listBudgetsResponseSchema, type ListBudgetsResponse } from "../models/list-budgets-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { statusListBudgetsSchema, type StatusListBudgets } from "../models/status-list-budgets.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Budgets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Budget
   *
   * @remarks
   * Creates a budget to set spending thresholds for your rendering activity.
   *
   * @returns Success
   *
   * @throws {@link Budgets.CreateBudgetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createBudget(
    request: Budgets.CreateBudgetRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateBudgetResponse, Budgets.CreateBudgetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/budgets"),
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
          schema: s.optional(s.lazy(() => farmsBudgets20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createBudgetResponseSchema },
        errorFactory: Budgets.CreateBudgetError,
      },
      options,
    );
  }

  /**
   * Delete Budget
   *
   * @remarks
   * Deletes a budget.
   *
   * @returns Success
   *
   * @throws {@link Budgets.DeleteBudgetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteBudget(
    request: Budgets.DeleteBudgetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Budgets.DeleteBudgetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/budgets/{budgetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "budgetId", value: request.budgetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Budgets.DeleteBudgetError,
      },
      options,
    );
  }

  /**
   * Get Budget
   *
   * @remarks
   * Get a budget.
   *
   * @returns Success
   *
   * @throws {@link Budgets.GetBudgetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getBudget(
    request: Budgets.GetBudgetRequest,
    options?: RequestOptions,
  ): ApiPromise<GetBudgetResponse, Budgets.GetBudgetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/budgets/{budgetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "budgetId", value: request.budgetId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getBudgetResponseSchema },
        errorFactory: Budgets.GetBudgetError,
      },
      options,
    );
  }

  /**
   * List Budgets
   *
   * @remarks
   * A list of budgets in a farm.
   *
   * @returns Success
   *
   * @throws {@link Budgets.ListBudgetsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listBudgets(
    request: Budgets.ListBudgetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListBudgetsResponse, Budgets.ListBudgetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/budgets"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "farmId", value: request.farmId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListBudgetsSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listBudgetsResponseSchema },
        errorFactory: Budgets.ListBudgetsError,
      },
      options,
    );
  }

  /**
   * Update Budget
   *
   * @remarks
   * Updates a budget that sets spending thresholds for rendering activity.
   *
   * @returns Success
   *
   * @throws {@link Budgets.UpdateBudgetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateBudget(
    request: Budgets.UpdateBudgetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Budgets.UpdateBudgetError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/2023-10-12/farms/{farmId}/budgets/{budgetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "farmId", value: request.farmId, schema: s.string() },
          { name: "budgetId", value: request.budgetId, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "X-Amz-Client-Token", value: request.xAmzClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => farmsBudgets20231012RequestUpdateBudgetSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Budgets.UpdateBudgetError,
      },
      options,
    );
  }
}

export namespace Budgets {
  export type CreateBudgetRequest = {
    /** The farm ID to include in this budget. */
    farmId: string;
    /** The unique token which the server uses to recognize retries of the same request. */
    xAmzClientToken?: string;
    body?: FarmsBudgets20231012Request;
  };

  export class CreateBudgetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBudgetError> = [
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

  export type DeleteBudgetRequest = {
    /** The farm ID of the farm to remove from the budget. */
    farmId: string;
    /** The budget ID of the budget to delete. */
    budgetId: string;
  };

  export class DeleteBudgetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBudgetError> = [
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

  export type GetBudgetRequest = {
    /** The farm ID of the farm connected to the budget. */
    farmId: string;
    /** The budget ID. */
    budgetId: string;
  };

  export class GetBudgetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBudgetError> = [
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

  export type ListBudgetsRequest = {
    /** The farm ID associated with the budgets. */
    farmId: string;
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /**
     * The maximum number of results to return. Use this parameter with NextToken to get results as
     * a set of sequential pages.
     */
    maxResults?: number;
    /** The status to list for the budgets. */
    status?: StatusListBudgets;
  };

  export class ListBudgetsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBudgetsError> = [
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

  export type UpdateBudgetRequest = {
    /** The farm ID of the budget to update. */
    farmId: string;
    /** The budget ID to update. */
    budgetId: string;
    /** The unique token which the server uses to recognize retries of the same request. */
    xAmzClientToken?: string;
    body?: FarmsBudgets20231012RequestUpdateBudget;
  };

  export class UpdateBudgetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBudgetError> = [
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
