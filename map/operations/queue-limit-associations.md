<!-- Generated file — do not edit; regenerated with the SDK. -->

# QueueLimitAssociations — operations

Accessor: `client.queueLimitAssociations` · Source: `src/resources/queue-limit-associations.ts` · 5 operations · Request and error types: namespace `QueueLimitAssociations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-deadline-cloud`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createQueueLimitAssociation

- **Signature**: `createQueueLimitAssociation(request: QueueLimitAssociations.CreateQueueLimitAssociationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, QueueLimitAssociations.CreateQueueLimitAssociationError>`
- **Wire**: `PUT /2023-10-12/farms/{farmId}/queue-limit-associations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `QueueLimitAssociations.CreateQueueLimitAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueueLimitAssociations.CreateQueueLimitAssociationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `body` | `body` | `FarmsQueueLimitAssociations20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsQueueLimitAssociations20231012Request` | `farmsQueueLimitAssociations20231012RequestSchema` | `src/models/farms-queue-limit-associations20231012-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteQueueLimitAssociation

- **Signature**: `deleteQueueLimitAssociation(request: QueueLimitAssociations.DeleteQueueLimitAssociationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, QueueLimitAssociations.DeleteQueueLimitAssociationError>`
- **Wire**: `DELETE /2023-10-12/farms/{farmId}/queue-limit-associations/{queueId}/{limitId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `QueueLimitAssociations.DeleteQueueLimitAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueueLimitAssociations.DeleteQueueLimitAssociationRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `limitId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getQueueLimitAssociation

- **Signature**: `getQueueLimitAssociation(request: QueueLimitAssociations.GetQueueLimitAssociationRequest, options?: RequestOptions): ApiPromise<GetQueueLimitAssociationResponse, QueueLimitAssociations.GetQueueLimitAssociationError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/queue-limit-associations/{queueId}/{limitId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetQueueLimitAssociationResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `QueueLimitAssociations.GetQueueLimitAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueueLimitAssociations.GetQueueLimitAssociationRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `limitId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetQueueLimitAssociationResponse` | `getQueueLimitAssociationResponseSchema` | `src/models/get-queue-limit-association-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listQueueLimitAssociations

- **Signature**: `listQueueLimitAssociations(request: QueueLimitAssociations.ListQueueLimitAssociationsRequest, options?: RequestOptions): ApiPromise<ListQueueLimitAssociationsResponse, QueueLimitAssociations.ListQueueLimitAssociationsError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/queue-limit-associations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListQueueLimitAssociationsResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `QueueLimitAssociations.ListQueueLimitAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueueLimitAssociations.ListQueueLimitAssociationsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `queueId` | `query` | `string` | no |
| `limitId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListQueueLimitAssociationsResponse` | `listQueueLimitAssociationsResponseSchema` | `src/models/list-queue-limit-associations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateQueueLimitAssociation

- **Signature**: `updateQueueLimitAssociation(request: QueueLimitAssociations.UpdateQueueLimitAssociationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, QueueLimitAssociations.UpdateQueueLimitAssociationError>`
- **Wire**: `PATCH /2023-10-12/farms/{farmId}/queue-limit-associations/{queueId}/{limitId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `QueueLimitAssociations.UpdateQueueLimitAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueueLimitAssociations.UpdateQueueLimitAssociationRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `limitId` | `path` | `string` | yes |
| `body` | `body` | `FarmsQueueLimitAssociationsLimitId20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsQueueLimitAssociationsLimitId20231012Request` | `farmsQueueLimitAssociationsLimitId20231012RequestSchema` | `src/models/farms-queue-limit-associations-limit-id20231012-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

