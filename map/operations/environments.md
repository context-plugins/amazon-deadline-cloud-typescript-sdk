<!-- Generated file — do not edit; regenerated with the SDK. -->

# Environments — operations

Accessor: `client.environments` · Source: `src/resources/environments.ts` · 5 operations · Request and error types: namespace `Environments`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-deadline-cloud`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createQueueEnvironment

- **Signature**: `createQueueEnvironment(request: Environments.CreateQueueEnvironmentRequest, options?: RequestOptions): ApiPromise<CreateQueueEnvironmentResponse, Environments.CreateQueueEnvironmentError>`
- **Wire**: `POST /2023-10-12/farms/{farmId}/queues/{queueId}/environments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateQueueEnvironmentResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Environments.CreateQueueEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Environments.CreateQueueEnvironmentRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `farmId` | `path` | — | `string` | yes |
| `queueId` | `path` | — | `string` | yes |
| `xAmzClientToken` | `header` | `X-Amz-Client-Token` | `string` | no |
| `body` | `body` | — | `FarmsQueuesEnvironments20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsQueuesEnvironments20231012Request` | `farmsQueuesEnvironments20231012RequestSchema` | `src/models/farms-queues-environments20231012-request.ts` |
| `CreateQueueEnvironmentResponse` | `createQueueEnvironmentResponseSchema` | `src/models/create-queue-environment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteQueueEnvironment

- **Signature**: `deleteQueueEnvironment(request: Environments.DeleteQueueEnvironmentRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Environments.DeleteQueueEnvironmentError>`
- **Wire**: `DELETE /2023-10-12/farms/{farmId}/queues/{queueId}/environments/{queueEnvironmentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Environments.DeleteQueueEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Environments.DeleteQueueEnvironmentRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `queueEnvironmentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getQueueEnvironment

- **Signature**: `getQueueEnvironment(request: Environments.GetQueueEnvironmentRequest, options?: RequestOptions): ApiPromise<GetQueueEnvironmentResponse, Environments.GetQueueEnvironmentError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/queues/{queueId}/environments/{queueEnvironmentId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetQueueEnvironmentResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Environments.GetQueueEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Environments.GetQueueEnvironmentRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `queueEnvironmentId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetQueueEnvironmentResponse` | `getQueueEnvironmentResponseSchema` | `src/models/get-queue-environment-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listQueueEnvironments

- **Signature**: `listQueueEnvironments(request: Environments.ListQueueEnvironmentsRequest, options?: RequestOptions): ApiPromise<ListQueueEnvironmentsResponse, Environments.ListQueueEnvironmentsError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/queues/{queueId}/environments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListQueueEnvironmentsResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Environments.ListQueueEnvironmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Environments.ListQueueEnvironmentsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListQueueEnvironmentsResponse` | `listQueueEnvironmentsResponseSchema` | `src/models/list-queue-environments-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateQueueEnvironment

- **Signature**: `updateQueueEnvironment(request: Environments.UpdateQueueEnvironmentRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Environments.UpdateQueueEnvironmentError>`
- **Wire**: `PATCH /2023-10-12/farms/{farmId}/queues/{queueId}/environments/{queueEnvironmentId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Environments.UpdateQueueEnvironmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Environments.UpdateQueueEnvironmentRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `farmId` | `path` | — | `string` | yes |
| `queueId` | `path` | — | `string` | yes |
| `queueEnvironmentId` | `path` | — | `string` | yes |
| `xAmzClientToken` | `header` | `X-Amz-Client-Token` | `string` | no |
| `body` | `body` | — | `FarmsQueuesEnvironmentsQueueEnvironmentId20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsQueuesEnvironmentsQueueEnvironmentId20231012Request` | `farmsQueuesEnvironmentsQueueEnvironmentId20231012RequestSchema` | `src/models/farms-queues-environments-queue-environment-id20231012-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

