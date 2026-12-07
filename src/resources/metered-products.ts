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
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listAvailableMeteredProductsResponseSchema,
  type ListAvailableMeteredProductsResponse,
} from "../models/list-available-metered-products-response.js";
import {
  listMeteredProductsResponseSchema,
  type ListMeteredProductsResponse,
} from "../models/list-metered-products-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class MeteredProducts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Metered Product
   *
   * @remarks
   * Deletes a metered product.
   *
   * @returns Success
   *
   * @throws {@link MeteredProducts.DeleteMeteredProductError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteMeteredProduct(
    request: MeteredProducts.DeleteMeteredProductRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, MeteredProducts.DeleteMeteredProductError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/2023-10-12/license-endpoints/{licenseEndpointId}/metered-products/{productId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "licenseEndpointId", value: request.licenseEndpointId, schema: s.string() },
          { name: "productId", value: request.productId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: MeteredProducts.DeleteMeteredProductError,
      },
      options,
    );
  }

  /**
   * List Available Metered Products
   *
   * @remarks
   * A list of the available metered products.
   *
   * @returns Success
   *
   * @throws {@link MeteredProducts.ListAvailableMeteredProductsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAvailableMeteredProducts(
    request: MeteredProducts.ListAvailableMeteredProductsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAvailableMeteredProductsResponse, MeteredProducts.ListAvailableMeteredProductsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2023-10-12/metered-products"),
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
        success: { kind: "json", schema: listAvailableMeteredProductsResponseSchema },
        errorFactory: MeteredProducts.ListAvailableMeteredProductsError,
      },
      options,
    );
  }

  /**
   * List Metered Products
   *
   * @remarks
   * Lists metered products.
   *
   * @returns Success
   *
   * @throws {@link MeteredProducts.ListMeteredProductsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMeteredProducts(
    request: MeteredProducts.ListMeteredProductsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListMeteredProductsResponse, MeteredProducts.ListMeteredProductsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/2023-10-12/license-endpoints/{licenseEndpointId}/metered-products",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "licenseEndpointId", value: request.licenseEndpointId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listMeteredProductsResponseSchema },
        errorFactory: MeteredProducts.ListMeteredProductsError,
      },
      options,
    );
  }

  /**
   * Put Metered Product
   *
   * @remarks
   * Adds a metered product.
   *
   * @returns Success
   *
   * @throws {@link MeteredProducts.PutMeteredProductError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDeadlineCloudError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putMeteredProduct(
    request: MeteredProducts.PutMeteredProductRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, MeteredProducts.PutMeteredProductError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/2023-10-12/license-endpoints/{licenseEndpointId}/metered-products/{productId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "licenseEndpointId", value: request.licenseEndpointId, schema: s.string() },
          { name: "productId", value: request.productId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: MeteredProducts.PutMeteredProductError,
      },
      options,
    );
  }
}

export namespace MeteredProducts {
  export type DeleteMeteredProductRequest = {
    /** The ID of the license endpoint from which to remove the metered product. */
    licenseEndpointId: string;
    /** The product ID to remove from the license endpoint. */
    productId: string;
  };

  export class DeleteMeteredProductError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMeteredProductError> = [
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

  export type ListAvailableMeteredProductsRequest = {
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /**
     * The maximum number of results to return. Use this parameter with NextToken to get results as
     * a set of sequential pages.
     */
    maxResults?: number;
  };

  export class ListAvailableMeteredProductsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAvailableMeteredProductsError> = [
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListMeteredProductsRequest = {
    /** The license endpoint ID to include on the list of metered products. */
    licenseEndpointId: string;
    /** The token for the next set of results, or null to start from the beginning. */
    nextToken?: string;
    /**
     * The maximum number of results to return. Use this parameter with NextToken to get results as
     * a set of sequential pages.
     */
    maxResults?: number;
  };

  export class ListMeteredProductsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMeteredProductsError> = [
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

  export type PutMeteredProductRequest = {
    /** The license endpoint ID to add to the metered product. */
    licenseEndpointId: string;
    /** The product ID to add to the metered product. */
    productId: string;
  };

  export class PutMeteredProductError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutMeteredProductError> = [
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
