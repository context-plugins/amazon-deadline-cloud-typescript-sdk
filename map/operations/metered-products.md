<!-- Generated file — do not edit; regenerated with the SDK. -->

# MeteredProducts — operations

Accessor: `client.meteredProducts` · Source: `src/resources/metered-products.ts` · 4 operations · Request and error types: namespace `MeteredProducts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-deadline-cloud`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteMeteredProduct

- **Signature**: `deleteMeteredProduct(request: MeteredProducts.DeleteMeteredProductRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, MeteredProducts.DeleteMeteredProductError>`
- **Wire**: `DELETE /2023-10-12/license-endpoints/{licenseEndpointId}/metered-products/{productId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `MeteredProducts.DeleteMeteredProductError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MeteredProducts.DeleteMeteredProductRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `licenseEndpointId` | `path` | `string` | yes |
| `productId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAvailableMeteredProducts

- **Signature**: `listAvailableMeteredProducts(request?: MeteredProducts.ListAvailableMeteredProductsRequest, options?: RequestOptions): ApiPromise<ListAvailableMeteredProductsResponse, MeteredProducts.ListAvailableMeteredProductsError>`
- **Wire**: `GET /2023-10-12/metered-products`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAvailableMeteredProductsResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `MeteredProducts.ListAvailableMeteredProductsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerErrorException"` [500] `InternalServerErrorException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MeteredProducts.ListAvailableMeteredProductsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAvailableMeteredProductsResponse` | `listAvailableMeteredProductsResponseSchema` | `src/models/list-available-metered-products-response.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listMeteredProducts

- **Signature**: `listMeteredProducts(request: MeteredProducts.ListMeteredProductsRequest, options?: RequestOptions): ApiPromise<ListMeteredProductsResponse, MeteredProducts.ListMeteredProductsError>`
- **Wire**: `GET /2023-10-12/license-endpoints/{licenseEndpointId}/metered-products`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMeteredProductsResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `MeteredProducts.ListMeteredProductsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MeteredProducts.ListMeteredProductsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `licenseEndpointId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListMeteredProductsResponse` | `listMeteredProductsResponseSchema` | `src/models/list-metered-products-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### putMeteredProduct

- **Signature**: `putMeteredProduct(request: MeteredProducts.PutMeteredProductRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, MeteredProducts.PutMeteredProductError>`
- **Wire**: `PUT /2023-10-12/license-endpoints/{licenseEndpointId}/metered-products/{productId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `MeteredProducts.PutMeteredProductError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MeteredProducts.PutMeteredProductRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `licenseEndpointId` | `path` | `string` | yes |
| `productId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

