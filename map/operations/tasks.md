<!-- Generated file — do not edit; regenerated with the SDK. -->

# Tasks — operations

Accessor: `client.tasks` · Source: `src/resources/tasks.ts` · 3 operations · Request and error types: namespace `Tasks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-deadline-cloud`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getTask

- **Signature**: `getTask(request: Tasks.GetTaskRequest, options?: RequestOptions): ApiPromise<GetTaskResponse, Tasks.GetTaskError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/steps/{stepId}/tasks/{taskId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetTaskResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Tasks.GetTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.GetTaskRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |
| `stepId` | `path` | `string` | yes |
| `taskId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTaskResponse` | `getTaskResponseSchema` | `src/models/get-task-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listTasks

- **Signature**: `listTasks(request: Tasks.ListTasksRequest, options?: RequestOptions): ApiPromise<ListTasksResponse, Tasks.ListTasksError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/steps/{stepId}/tasks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTasksResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Tasks.ListTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.ListTasksRequest` (6):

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
| `ListTasksResponse` | `listTasksResponseSchema` | `src/models/list-tasks-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateTask

- **Signature**: `updateTask(request: Tasks.UpdateTaskRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tasks.UpdateTaskError>`
- **Wire**: `PATCH /2023-10-12/farms/{farmId}/queues/{queueId}/jobs/{jobId}/steps/{stepId}/tasks/{taskId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Tasks.UpdateTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.UpdateTaskRequest` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `farmId` | `path` | — | `string` | yes |
| `queueId` | `path` | — | `string` | yes |
| `jobId` | `path` | — | `string` | yes |
| `stepId` | `path` | — | `string` | yes |
| `taskId` | `path` | — | `string` | yes |
| `xAmzClientToken` | `header` | `X-Amz-Client-Token` | `string` | no |
| `body` | `body` | — | `FarmsQueuesJobsJobIdStepsStepIdTasksTaskId20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsQueuesJobsJobIdStepsStepIdTasksTaskId20231012Request` | `farmsQueuesJobsJobIdStepsStepIdTasksTaskId20231012RequestSchema` | `src/models/farms-queues-jobs-job-id-steps-step-id-tasks-task-id20231012-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

