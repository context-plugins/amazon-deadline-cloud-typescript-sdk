<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 26 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-deadline-cloud`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### assumeFleetRoleForRead

- **Signature**: `assumeFleetRoleForRead(request: Operations.AssumeFleetRoleForReadRequest, options?: RequestOptions): ApiPromise<AssumeFleetRoleForReadResponse, Operations.AssumeFleetRoleForReadError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/fleets/{fleetId}/read-roles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AssumeFleetRoleForReadResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.AssumeFleetRoleForReadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssumeFleetRoleForReadRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `fleetId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssumeFleetRoleForReadResponse` | `assumeFleetRoleForReadResponseSchema` | `src/models/assume-fleet-role-for-read-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### assumeFleetRoleForWorker

- **Signature**: `assumeFleetRoleForWorker(request: Operations.AssumeFleetRoleForWorkerRequest, options?: RequestOptions): ApiPromise<AssumeFleetRoleForWorkerResponse, Operations.AssumeFleetRoleForWorkerError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/fleets/{fleetId}/workers/{workerId}/fleet-roles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AssumeFleetRoleForWorkerResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.AssumeFleetRoleForWorkerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssumeFleetRoleForWorkerRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `fleetId` | `path` | `string` | yes |
| `workerId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssumeFleetRoleForWorkerResponse` | `assumeFleetRoleForWorkerResponseSchema` | `src/models/assume-fleet-role-for-worker-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### assumeQueueRoleForRead

- **Signature**: `assumeQueueRoleForRead(request: Operations.AssumeQueueRoleForReadRequest, options?: RequestOptions): ApiPromise<AssumeQueueRoleForReadResponse, Operations.AssumeQueueRoleForReadError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/queues/{queueId}/read-roles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AssumeQueueRoleForReadResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.AssumeQueueRoleForReadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssumeQueueRoleForReadRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssumeQueueRoleForReadResponse` | `assumeQueueRoleForReadResponseSchema` | `src/models/assume-queue-role-for-read-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### assumeQueueRoleForUser

- **Signature**: `assumeQueueRoleForUser(request: Operations.AssumeQueueRoleForUserRequest, options?: RequestOptions): ApiPromise<AssumeQueueRoleForUserResponse, Operations.AssumeQueueRoleForUserError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/queues/{queueId}/user-roles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AssumeQueueRoleForUserResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.AssumeQueueRoleForUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssumeQueueRoleForUserRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssumeQueueRoleForUserResponse` | `assumeQueueRoleForUserResponseSchema` | `src/models/assume-queue-role-for-user-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### assumeQueueRoleForWorker

- **Signature**: `assumeQueueRoleForWorker(request: Operations.AssumeQueueRoleForWorkerRequest, options?: RequestOptions): ApiPromise<AssumeQueueRoleForWorkerResponse, Operations.AssumeQueueRoleForWorkerError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/fleets/{fleetId}/workers/{workerId}/queue-roles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AssumeQueueRoleForWorkerResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.AssumeQueueRoleForWorkerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssumeQueueRoleForWorkerRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `fleetId` | `path` | `string` | yes |
| `workerId` | `path` | `string` | yes |
| `queueId` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssumeQueueRoleForWorkerResponse` | `assumeQueueRoleForWorkerResponseSchema` | `src/models/assume-queue-role-for-worker-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchGetJob

- **Signature**: `batchGetJob(request?: Operations.BatchGetJobRequest, options?: RequestOptions): ApiPromise<BatchGetJobResponse, Operations.BatchGetJobApiError>`
- **Wire**: `POST /2023-10-12/batch-get-job`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetJobResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.BatchGetJobApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetJobRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BatchGetJob20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchGetJob20231012Request` | `batchGetJob20231012RequestSchema` | `src/models/batch-get-job20231012-request.ts` |
| `BatchGetJobResponse` | `batchGetJobResponseSchema` | `src/models/batch-get-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchGetJobEntity

- **Signature**: `batchGetJobEntity(request: Operations.BatchGetJobEntityRequest, options?: RequestOptions): ApiPromise<BatchGetJobEntityResponse, Operations.BatchGetJobEntityError>`
- **Wire**: `POST /2023-10-12/farms/{farmId}/fleets/{fleetId}/workers/{workerId}/batchGetJobEntity`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetJobEntityResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.BatchGetJobEntityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetJobEntityRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `fleetId` | `path` | `string` | yes |
| `workerId` | `path` | `string` | yes |
| `body` | `body` | `FarmsFleetsWorkersWorkerIdBatchGetJobEntity20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsFleetsWorkersWorkerIdBatchGetJobEntity20231012Request` | `farmsFleetsWorkersWorkerIdBatchGetJobEntity20231012RequestSchema` | `src/models/farms-fleets-workers-worker-id-batch-get-job-entity20231012-request.ts` |
| `BatchGetJobEntityResponse` | `batchGetJobEntityResponseSchema` | `src/models/batch-get-job-entity-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchGetSession

- **Signature**: `batchGetSession(request?: Operations.BatchGetSessionRequest, options?: RequestOptions): ApiPromise<BatchGetSessionResponse, Operations.BatchGetSessionApiError>`
- **Wire**: `POST /2023-10-12/batch-get-session`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetSessionResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.BatchGetSessionApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetSessionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BatchGetSession20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchGetSession20231012Request` | `batchGetSession20231012RequestSchema` | `src/models/batch-get-session20231012-request.ts` |
| `BatchGetSessionResponse` | `batchGetSessionResponseSchema` | `src/models/batch-get-session-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchGetSessionAction

- **Signature**: `batchGetSessionAction(request?: Operations.BatchGetSessionActionRequest, options?: RequestOptions): ApiPromise<BatchGetSessionActionResponse, Operations.BatchGetSessionActionApiError>`
- **Wire**: `POST /2023-10-12/batch-get-session-action`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetSessionActionResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.BatchGetSessionActionApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetSessionActionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BatchGetSessionAction20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchGetSessionAction20231012Request` | `batchGetSessionAction20231012RequestSchema` | `src/models/batch-get-session-action20231012-request.ts` |
| `BatchGetSessionActionResponse` | `batchGetSessionActionResponseSchema` | `src/models/batch-get-session-action-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchGetStep

- **Signature**: `batchGetStep(request?: Operations.BatchGetStepRequest, options?: RequestOptions): ApiPromise<BatchGetStepResponse, Operations.BatchGetStepApiError>`
- **Wire**: `POST /2023-10-12/batch-get-step`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetStepResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.BatchGetStepApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetStepRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BatchGetStep20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchGetStep20231012Request` | `batchGetStep20231012RequestSchema` | `src/models/batch-get-step20231012-request.ts` |
| `BatchGetStepResponse` | `batchGetStepResponseSchema` | `src/models/batch-get-step-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchGetTask

- **Signature**: `batchGetTask(request?: Operations.BatchGetTaskRequest, options?: RequestOptions): ApiPromise<BatchGetTaskResponse, Operations.BatchGetTaskApiError>`
- **Wire**: `POST /2023-10-12/batch-get-task`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetTaskResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.BatchGetTaskApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetTaskRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BatchGetTask20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchGetTask20231012Request` | `batchGetTask20231012RequestSchema` | `src/models/batch-get-task20231012-request.ts` |
| `BatchGetTaskResponse` | `batchGetTaskResponseSchema` | `src/models/batch-get-task-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchGetWorker

- **Signature**: `batchGetWorker(request?: Operations.BatchGetWorkerRequest, options?: RequestOptions): ApiPromise<BatchGetWorkerResponse, Operations.BatchGetWorkerApiError>`
- **Wire**: `POST /2023-10-12/batch-get-worker`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetWorkerResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.BatchGetWorkerApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetWorkerRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BatchGetWorker20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchGetWorker20231012Request` | `batchGetWorker20231012RequestSchema` | `src/models/batch-get-worker20231012-request.ts` |
| `BatchGetWorkerResponse` | `batchGetWorkerResponseSchema` | `src/models/batch-get-worker-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchUpdateJob

- **Signature**: `batchUpdateJob(request?: Operations.BatchUpdateJobRequest, options?: RequestOptions): ApiPromise<BatchUpdateJobResponse, Operations.BatchUpdateJobApiError>`
- **Wire**: `PATCH /2023-10-12/batch-update-job`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchUpdateJobResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.BatchUpdateJobApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchUpdateJobRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzClientToken` | `header` | `X-Amz-Client-Token` | `string` | no |
| `body` | `body` | — | `BatchUpdateJob20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchUpdateJob20231012Request` | `batchUpdateJob20231012RequestSchema` | `src/models/batch-update-job20231012-request.ts` |
| `BatchUpdateJobResponse` | `batchUpdateJobResponseSchema` | `src/models/batch-update-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchUpdateTask

- **Signature**: `batchUpdateTask(request?: Operations.BatchUpdateTaskRequest, options?: RequestOptions): ApiPromise<BatchUpdateTaskResponse, Operations.BatchUpdateTaskApiError>`
- **Wire**: `PATCH /2023-10-12/batch-update-task`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchUpdateTaskResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.BatchUpdateTaskApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchUpdateTaskRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzClientToken` | `header` | `X-Amz-Client-Token` | `string` | no |
| `body` | `body` | — | `BatchUpdateTask20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchUpdateTask20231012Request` | `batchUpdateTask20231012RequestSchema` | `src/models/batch-update-task20231012-request.ts` |
| `BatchUpdateTaskResponse` | `batchUpdateTaskResponseSchema` | `src/models/batch-update-task-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### copyJobTemplate

- **Signature**: `copyJobTemplate(request: Operations.CopyJobTemplateRequest, options?: RequestOptions): ApiPromise<CopyJobTemplateResponse, Operations.CopyJobTemplateError>`
- **Wire**: `POST /2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/template`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CopyJobTemplateResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.CopyJobTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CopyJobTemplateRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |
| `body` | `body` | `FarmsQueuesJobsJobIdTemplate20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsQueuesJobsJobIdTemplate20231012Request` | `farmsQueuesJobsJobIdTemplate20231012RequestSchema` | `src/models/farms-queues-jobs-job-id-template20231012-request.ts` |
| `CopyJobTemplateResponse` | `copyJobTemplateResponseSchema` | `src/models/copy-job-template-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getMonitorSettings

- **Signature**: `getMonitorSettings(request: Operations.GetMonitorSettingsRequest, options?: RequestOptions): ApiPromise<GetMonitorSettingsResponse, Operations.GetMonitorSettingsError>`
- **Wire**: `GET /2023-10-12/monitors/{monitorId}/settings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMonitorSettingsResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.GetMonitorSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetMonitorSettingsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `monitorId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMonitorSettingsResponse` | `getMonitorSettingsResponseSchema` | `src/models/get-monitor-settings-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getSessionAction

- **Signature**: `getSessionAction(request: Operations.GetSessionActionRequest, options?: RequestOptions): ApiPromise<GetSessionActionResponse, Operations.GetSessionActionError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/session-actions/{sessionActionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSessionActionResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.GetSessionActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSessionActionRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |
| `sessionActionId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSessionActionResponse` | `getSessionActionResponseSchema` | `src/models/get-session-action-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getSessionsStatisticsAggregation

- **Signature**: `getSessionsStatisticsAggregation(request: Operations.GetSessionsStatisticsAggregationRequest, options?: RequestOptions): ApiPromise<GetSessionsStatisticsAggregationResponse, Operations.GetSessionsStatisticsAggregationError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/sessions-statistics-aggregation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSessionsStatisticsAggregationResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.GetSessionsStatisticsAggregationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSessionsStatisticsAggregationRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `aggregationId` | `query` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSessionsStatisticsAggregationResponse` | `getSessionsStatisticsAggregationResponseSchema` | `src/models/get-sessions-statistics-aggregation-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listJobParameterDefinitions

- **Signature**: `listJobParameterDefinitions(request: Operations.ListJobParameterDefinitionsRequest, options?: RequestOptions): ApiPromise<ListJobParameterDefinitionsResponse, Operations.ListJobParameterDefinitionsError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/parameter-definitions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListJobParameterDefinitionsResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.ListJobParameterDefinitionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListJobParameterDefinitionsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListJobParameterDefinitionsResponse` | `listJobParameterDefinitionsResponseSchema` | `src/models/list-job-parameter-definitions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listMemberships

- **Signature**: `listMemberships(request: Operations.ListMembershipsRequest, options?: RequestOptions): ApiPromise<ListMembershipsResponse, Operations.ListMembershipsError>`
- **Wire**: `GET /2023-10-12/memberships`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMembershipsResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.ListMembershipsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListMembershipsRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `principalId` | `query` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `identityStoreId` | `query` | `string` | no |
| `identityCenterRegion` | `query` | `string` | no |
| `resourceTypes` | `query` | `ResourceType[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceType` | `resourceTypeSchema` | `src/models/resource-type.ts` |
| `ListMembershipsResponse` | `listMembershipsResponseSchema` | `src/models/list-memberships-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listSessionActions

- **Signature**: `listSessionActions(request: Operations.ListSessionActionsRequest, options?: RequestOptions): ApiPromise<ListSessionActionsResponse, Operations.ListSessionActionsError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/session-actions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSessionActionsResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.ListSessionActionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSessionActionsRequest` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `sessionId` | `query` | `string` | no |
| `taskId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSessionActionsResponse` | `listSessionActionsResponseSchema` | `src/models/list-session-actions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listStepConsumers

- **Signature**: `listStepConsumers(request: Operations.ListStepConsumersRequest, options?: RequestOptions): ApiPromise<ListStepConsumersResponse, Operations.ListStepConsumersError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/steps/{stepId}/consumers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListStepConsumersResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.ListStepConsumersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListStepConsumersRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |
| `stepId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListStepConsumersResponse` | `listStepConsumersResponseSchema` | `src/models/list-step-consumers-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listStepDependencies

- **Signature**: `listStepDependencies(request: Operations.ListStepDependenciesRequest, options?: RequestOptions): ApiPromise<ListStepDependenciesResponse, Operations.ListStepDependenciesError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/steps/{stepId}/dependencies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListStepDependenciesResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.ListStepDependenciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListStepDependenciesRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |
| `stepId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListStepDependenciesResponse` | `listStepDependenciesResponseSchema` | `src/models/list-step-dependencies-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startSessionsStatisticsAggregation

- **Signature**: `startSessionsStatisticsAggregation(request: Operations.StartSessionsStatisticsAggregationRequest, options?: RequestOptions): ApiPromise<StartSessionsStatisticsAggregationResponse, Operations.StartSessionsStatisticsAggregationError>`
- **Wire**: `POST /2023-10-12/farms/{farmId}/sessions-statistics-aggregation`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartSessionsStatisticsAggregationResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.StartSessionsStatisticsAggregationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartSessionsStatisticsAggregationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `body` | `body` | `FarmsSessionsStatisticsAggregation20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsSessionsStatisticsAggregation20231012Request` | `farmsSessionsStatisticsAggregation20231012RequestSchema` | `src/models/farms-sessions-statistics-aggregation20231012-request.ts` |
| `StartSessionsStatisticsAggregationResponse` | `startSessionsStatisticsAggregationResponseSchema` | `src/models/start-sessions-statistics-aggregation-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateMonitorSettings

- **Signature**: `updateMonitorSettings(request: Operations.UpdateMonitorSettingsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UpdateMonitorSettingsError>`
- **Wire**: `PATCH /2023-10-12/monitors/{monitorId}/settings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.UpdateMonitorSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateMonitorSettingsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `monitorId` | `path` | `string` | yes |
| `body` | `body` | `MonitorsSettings20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MonitorsSettings20231012Request` | `monitorsSettings20231012RequestSchema` | `src/models/monitors-settings20231012-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateWorkerSchedule

- **Signature**: `updateWorkerSchedule(request: Operations.UpdateWorkerScheduleRequest, options?: RequestOptions): ApiPromise<UpdateWorkerScheduleResponse, Operations.UpdateWorkerScheduleError>`
- **Wire**: `PATCH /2023-10-12/farms/{farmId}/fleets/{fleetId}/workers/{workerId}/schedule`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateWorkerScheduleResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Operations.UpdateWorkerScheduleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateWorkerScheduleRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `fleetId` | `path` | `string` | yes |
| `workerId` | `path` | `string` | yes |
| `body` | `body` | `FarmsFleetsWorkersWorkerIdSchedule20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsFleetsWorkersWorkerIdSchedule20231012Request` | `farmsFleetsWorkersWorkerIdSchedule20231012RequestSchema` | `src/models/farms-fleets-workers-worker-id-schedule20231012-request.ts` |
| `UpdateWorkerScheduleResponse` | `updateWorkerScheduleResponseSchema` | `src/models/update-worker-schedule-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

