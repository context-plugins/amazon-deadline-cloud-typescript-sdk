<!-- Generated file — do not edit; regenerated with the SDK. -->

# QueueFleetAssociations — operations

Accessor: `client.queueFleetAssociations` · Source: `src/resources/queue-fleet-associations.ts` · 5 operations · Request and error types: namespace `QueueFleetAssociations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-deadline-cloud`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createQueueFleetAssociation

- **Signature**: `createQueueFleetAssociation(request: QueueFleetAssociations.CreateQueueFleetAssociationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, QueueFleetAssociations.CreateQueueFleetAssociationError>`
- **Wire**: `PUT /2023-10-12/farms/{farmId}/queue-fleet-associations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `QueueFleetAssociations.CreateQueueFleetAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueueFleetAssociations.CreateQueueFleetAssociationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `body` | `body` | `FarmsQueueFleetAssociations20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsQueueFleetAssociations20231012Request` | `farmsQueueFleetAssociations20231012RequestSchema` | `src/models/farms-queue-fleet-associations20231012-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteQueueFleetAssociation

- **Signature**: `deleteQueueFleetAssociation(request: QueueFleetAssociations.DeleteQueueFleetAssociationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, QueueFleetAssociations.DeleteQueueFleetAssociationError>`
- **Wire**: `DELETE /2023-10-12/farms/{farmId}/queue-fleet-associations/{queueId}/{fleetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `QueueFleetAssociations.DeleteQueueFleetAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueueFleetAssociations.DeleteQueueFleetAssociationRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `fleetId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getQueueFleetAssociation

- **Signature**: `getQueueFleetAssociation(request: QueueFleetAssociations.GetQueueFleetAssociationRequest, options?: RequestOptions): ApiPromise<GetQueueFleetAssociationResponse, QueueFleetAssociations.GetQueueFleetAssociationError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/queue-fleet-associations/{queueId}/{fleetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetQueueFleetAssociationResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `QueueFleetAssociations.GetQueueFleetAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueueFleetAssociations.GetQueueFleetAssociationRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `fleetId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetQueueFleetAssociationResponse` | `getQueueFleetAssociationResponseSchema` | `src/models/get-queue-fleet-association-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listQueueFleetAssociations

- **Signature**: `listQueueFleetAssociations(request: QueueFleetAssociations.ListQueueFleetAssociationsRequest, options?: RequestOptions): ApiPromise<ListQueueFleetAssociationsResponse, QueueFleetAssociations.ListQueueFleetAssociationsError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/queue-fleet-associations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListQueueFleetAssociationsResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `QueueFleetAssociations.ListQueueFleetAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueueFleetAssociations.ListQueueFleetAssociationsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `queueId` | `query` | `string` | no |
| `fleetId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListQueueFleetAssociationsResponse` | `listQueueFleetAssociationsResponseSchema` | `src/models/list-queue-fleet-associations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateQueueFleetAssociation

- **Signature**: `updateQueueFleetAssociation(request: QueueFleetAssociations.UpdateQueueFleetAssociationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, QueueFleetAssociations.UpdateQueueFleetAssociationError>`
- **Wire**: `PATCH /2023-10-12/farms/{farmId}/queue-fleet-associations/{queueId}/{fleetId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `QueueFleetAssociations.UpdateQueueFleetAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueueFleetAssociations.UpdateQueueFleetAssociationRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `fleetId` | `path` | `string` | yes |
| `body` | `body` | `FarmsQueueFleetAssociationsFleetId20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsQueueFleetAssociationsFleetId20231012Request` | `farmsQueueFleetAssociationsFleetId20231012RequestSchema` | `src/models/farms-queue-fleet-associations-fleet-id20231012-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

