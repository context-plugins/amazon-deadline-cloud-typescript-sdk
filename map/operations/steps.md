<!-- Generated file — do not edit; regenerated with the SDK. -->

# Steps — operations

Accessor: `client.steps` · Source: `src/resources/steps.ts` · 3 operations · Request and error types: namespace `Steps`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-deadline-cloud`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getStep

- **Signature**: `getStep(request: Steps.GetStepRequest, options?: RequestOptions): ApiPromise<GetStepResponse, Steps.GetStepError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/steps/{stepId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetStepResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Steps.GetStepError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Steps.GetStepRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |
| `stepId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetStepResponse` | `getStepResponseSchema` | `src/models/get-step-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listSteps

- **Signature**: `listSteps(request: Steps.ListStepsRequest, options?: RequestOptions): ApiPromise<ListStepsResponse, Steps.ListStepsError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/steps`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListStepsResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Steps.ListStepsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Steps.ListStepsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListStepsResponse` | `listStepsResponseSchema` | `src/models/list-steps-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateStep

- **Signature**: `updateStep(request: Steps.UpdateStepRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Steps.UpdateStepError>`
- **Wire**: `PATCH /2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/steps/{stepId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Steps.UpdateStepError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Steps.UpdateStepRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `farmId` | `path` | — | `string` | yes |
| `queueId` | `path` | — | `string` | yes |
| `jobId` | `path` | — | `string` | yes |
| `stepId` | `path` | — | `string` | yes |
| `xAmzClientToken` | `header` | `X-Amz-Client-Token` | `string` | no |
| `body` | `body` | — | `FarmsQueuesJobsJobIdStepsStepId20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsQueuesJobsJobIdStepsStepId20231012Request` | `farmsQueuesJobsJobIdStepsStepId20231012RequestSchema` | `src/models/farms-queues-jobs-job-id-steps-step-id20231012-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

