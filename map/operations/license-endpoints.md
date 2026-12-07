<!-- Generated file — do not edit; regenerated with the SDK. -->

# LicenseEndpoints — operations

Accessor: `client.licenseEndpoints` · Source: `src/resources/license-endpoints.ts` · 4 operations · Request and error types: namespace `LicenseEndpoints`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-deadline-cloud`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLicenseEndpoint

- **Signature**: `createLicenseEndpoint(request?: LicenseEndpoints.CreateLicenseEndpointRequest, options?: RequestOptions): ApiPromise<CreateLicenseEndpointResponse, LicenseEndpoints.CreateLicenseEndpointError>`
- **Wire**: `POST /2023-10-12/license-endpoints`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateLicenseEndpointResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `LicenseEndpoints.CreateLicenseEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceQuotaExceededExceptionAwsDeadlineCloudFleetsApi"` [402] `ServiceQuotaExceededExceptionAwsDeadlineCloudFleetsApi` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseEndpoints.CreateLicenseEndpointRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzClientToken` | `header` | `X-Amz-Client-Token` | `string` | no |
| `body` | `body` | — | `LicenseEndpoints20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `LicenseEndpoints20231012Request` | `licenseEndpoints20231012RequestSchema` | `src/models/license-endpoints20231012-request.ts` |
| `CreateLicenseEndpointResponse` | `createLicenseEndpointResponseSchema` | `src/models/create-license-endpoint-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceQuotaExceededExceptionAwsDeadlineCloudFleetsApi` | `serviceQuotaExceededExceptionAwsDeadlineCloudFleetsApiSchema` | `src/models/service-quota-exceeded-exception-aws-deadline-cloud-fleets-api.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteLicenseEndpoint

- **Signature**: `deleteLicenseEndpoint(request: LicenseEndpoints.DeleteLicenseEndpointRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, LicenseEndpoints.DeleteLicenseEndpointError>`
- **Wire**: `DELETE /2023-10-12/license-endpoints/{licenseEndpointId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `LicenseEndpoints.DeleteLicenseEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseEndpoints.DeleteLicenseEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `licenseEndpointId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getLicenseEndpoint

- **Signature**: `getLicenseEndpoint(request: LicenseEndpoints.GetLicenseEndpointRequest, options?: RequestOptions): ApiPromise<GetLicenseEndpointResponse, LicenseEndpoints.GetLicenseEndpointError>`
- **Wire**: `GET /2023-10-12/license-endpoints/{licenseEndpointId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetLicenseEndpointResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `LicenseEndpoints.GetLicenseEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseEndpoints.GetLicenseEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `licenseEndpointId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetLicenseEndpointResponse` | `getLicenseEndpointResponseSchema` | `src/models/get-license-endpoint-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listLicenseEndpoints

- **Signature**: `listLicenseEndpoints(request?: LicenseEndpoints.ListLicenseEndpointsRequest, options?: RequestOptions): ApiPromise<ListLicenseEndpointsResponse, LicenseEndpoints.ListLicenseEndpointsError>`
- **Wire**: `GET /2023-10-12/license-endpoints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListLicenseEndpointsResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `LicenseEndpoints.ListLicenseEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LicenseEndpoints.ListLicenseEndpointsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListLicenseEndpointsResponse` | `listLicenseEndpointsResponseSchema` | `src/models/list-license-endpoints-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

