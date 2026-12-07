<!-- Generated file — do not edit; regenerated with the SDK. -->

# Fleets — operations

Accessor: `client.fleets` · Source: `src/resources/fleets.ts` · 5 operations · Request and error types: namespace `Fleets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-deadline-cloud`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createFleet

- **Signature**: `createFleet(request: Fleets.CreateFleetRequest, options?: RequestOptions): ApiPromise<CreateFleetResponse, Fleets.CreateFleetError>`
- **Wire**: `POST /2023-10-12/farms/{farmId}/fleets`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateFleetResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Fleets.CreateFleetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededExceptionAwsDeadlineCloudFleetsApi"` [402] `ServiceQuotaExceededExceptionAwsDeadlineCloudFleetsApi` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fleets.CreateFleetRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `farmId` | `path` | — | `string` | yes |
| `xAmzClientToken` | `header` | `X-Amz-Client-Token` | `string` | no |
| `body` | `body` | — | `FarmsFleets20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsFleets20231012Request` | `farmsFleets20231012RequestSchema` | `src/models/farms-fleets20231012-request.ts` |
| `CreateFleetResponse` | `createFleetResponseSchema` | `src/models/create-fleet-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededExceptionAwsDeadlineCloudFleetsApi` | `serviceQuotaExceededExceptionAwsDeadlineCloudFleetsApiSchema` | `src/models/service-quota-exceeded-exception-aws-deadline-cloud-fleets-api.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteFleet

- **Signature**: `deleteFleet(request: Fleets.DeleteFleetRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Fleets.DeleteFleetError>`
- **Wire**: `DELETE /2023-10-12/farms/{farmId}/fleets/{fleetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Fleets.DeleteFleetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fleets.DeleteFleetRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `farmId` | `path` | — | `string` | yes |
| `fleetId` | `path` | — | `string` | yes |
| `xAmzClientToken` | `header` | `X-Amz-Client-Token` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getFleet

- **Signature**: `getFleet(request: Fleets.GetFleetRequest, options?: RequestOptions): ApiPromise<GetFleetResponse, Fleets.GetFleetError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/fleets/{fleetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetFleetResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Fleets.GetFleetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fleets.GetFleetRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `fleetId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetFleetResponse` | `getFleetResponseSchema` | `src/models/get-fleet-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listFleets

- **Signature**: `listFleets(request: Fleets.ListFleetsRequest, options?: RequestOptions): ApiPromise<ListFleetsResponse, Fleets.ListFleetsError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/fleets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListFleetsResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Fleets.ListFleetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fleets.ListFleetsRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `principalId` | `query` | `string` | no |
| `displayName` | `query` | `string` | no |
| `status` | `query` | `StatusListFleets` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListFleets` | `statusListFleetsSchema` | `src/models/status-list-fleets.ts` |
| `ListFleetsResponse` | `listFleetsResponseSchema` | `src/models/list-fleets-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateFleet

- **Signature**: `updateFleet(request: Fleets.UpdateFleetRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Fleets.UpdateFleetError>`
- **Wire**: `PATCH /2023-10-12/farms/{farmId}/fleets/{fleetId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Fleets.UpdateFleetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededExceptionAwsDeadlineCloudFleetsApi"` [402] `ServiceQuotaExceededExceptionAwsDeadlineCloudFleetsApi` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Fleets.UpdateFleetRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `farmId` | `path` | — | `string` | yes |
| `fleetId` | `path` | — | `string` | yes |
| `xAmzClientToken` | `header` | `X-Amz-Client-Token` | `string` | no |
| `body` | `body` | — | `FarmsFleets20231012RequestUpdateFleet` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsFleets20231012RequestUpdateFleet` | `farmsFleets20231012RequestUpdateFleetSchema` | `src/models/farms-fleets20231012-request-update-fleet.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededExceptionAwsDeadlineCloudFleetsApi` | `serviceQuotaExceededExceptionAwsDeadlineCloudFleetsApiSchema` | `src/models/service-quota-exceeded-exception-aws-deadline-cloud-fleets-api.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

