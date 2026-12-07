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
  createLicenseEndpointResponseSchema,
  type CreateLicenseEndpointResponse,
} from "../models/create-license-endpoint-response.js";
import {
  getLicenseEndpointResponseSchema,
  type GetLicenseEndpointResponse,
} from "../models/get-license-endpoint-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  licenseEndpoints20231012RequestSchema,
  type LicenseEndpoints20231012Request,
} from "../models/license-endpoints20231012-request.js";
import {
  listLicenseEndpointsResponseSchema,
  type ListLicenseEndpointsResponse,
} from "../models/list-license-endpoints-response.js";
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

export class LicenseEndpoints {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create License Endpoint
   *
   * @remarks
   * Creates a license endpoint to integrate your various licensed software used for rendering on
   * Deadline Cloud.
   *
   * @returns Success
   *
   * @throws {@link LicenseEndpoints.CreateLicenseEndpointError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLicenseEndpoint(
    request: LicenseEndpoints.CreateLicenseEndpointRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateLicenseEndpointResponse, LicenseEndpoints.CreateLicenseEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2023-10-12/license-endpoints"),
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
          schema: s.optional(s.lazy(() => licenseEndpoints20231012RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createLicenseEndpointResponseSchema },
        errorFactory: LicenseEndpoints.CreateLicenseEndpointError,
      },
      options,
    );
  }

  /**
   * Delete License Endpoint
   *
   * @remarks
   * Deletes a license endpoint.
   *
   * @returns Success
   *
   * @throws {@link LicenseEndpoints.DeleteLicenseEndpointError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLicenseEndpoint(
    request: LicenseEndpoints.DeleteLicenseEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, LicenseEndpoints.DeleteLicenseEndpointError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/2023-10-12/license-endpoints/{licenseEndpointId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "licenseEndpointId", value: request.licenseEndpointId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: LicenseEndpoints.DeleteLicenseEndpointError,
      },
      options,
    );
  }

  /**
   * Get License Endpoint
   *
   * @remarks
   * Gets a licence endpoint.
   *
   * @returns Success
   *
   * @throws {@link LicenseEndpoints.GetLicenseEndpointError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLicenseEndpoint(
    request: LicenseEndpoints.GetLicenseEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<GetLicenseEndpointResponse, LicenseEndpoints.GetLicenseEndpointError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/license-endpoints/{licenseEndpointId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "licenseEndpointId", value: request.licenseEndpointId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getLicenseEndpointResponseSchema },
        errorFactory: LicenseEndpoints.GetLicenseEndpointError,
      },
      options,
    );
  }

  /**
   * List License Endpoints
   *
   * @remarks
   * Lists license endpoints.
   *
   * @returns Success
   *
   * @throws {@link LicenseEndpoints.ListLicenseEndpointsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLicenseEndpoints(
    request: LicenseEndpoints.ListLicenseEndpointsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListLicenseEndpointsResponse, LicenseEndpoints.ListLicenseEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/license-endpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listLicenseEndpointsResponseSchema },
        errorFactory: LicenseEndpoints.ListLicenseEndpointsError,
      },
      options,
    );
  }
}

export namespace LicenseEndpoints {
  export type CreateLicenseEndpointRequest = {
    /** The unique token which the server uses to recognize retries of the same request. */
    xAmzClientToken?: string;
    body?: LicenseEndpoints20231012Request;
  };

  export class CreateLicenseEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<
          "serviceQuotaExceededExceptionAwsDeadlineCloudFleetsApi",
          ServiceQuotaExceededExceptionAwsDeadlineCloudFleetsApi
        >
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLicenseEndpointError> = [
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
        on: 402,
        kind: "serviceQuotaExceededExceptionAwsDeadlineCloudFleetsApi",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionAwsDeadlineCloudFleetsApiSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteLicenseEndpointRequest = {
    /** The license endpoint ID of the license endpoint to delete. */
    licenseEndpointId: string;
  };

  export class DeleteLicenseEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLicenseEndpointError> = [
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

  export type GetLicenseEndpointRequest = {
    /** The license endpoint ID. */
    licenseEndpointId: string;
  };

  export class GetLicenseEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLicenseEndpointError> = [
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

  export type ListLicenseEndpointsRequest = {
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /**
     * The maximum number of results to return. Use this parameter with NextToken to get results as
     * a set of sequential pages.
     */
    maxResults?: number;
  };

  export class ListLicenseEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLicenseEndpointsError> = [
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
