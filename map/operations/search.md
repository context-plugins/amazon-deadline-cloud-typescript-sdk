<!-- Generated file — do not edit; regenerated with the SDK. -->

# Search — operations

Accessor: `client.search` · Source: `src/resources/search.ts` · 4 operations · Request and error types: namespace `Search`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-deadline-cloud`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### searchJobs

- **Signature**: `searchJobs(request: Search.SearchJobsRequest, options?: RequestOptions): ApiPromise<SearchJobsResponse, Search.SearchJobsError>`
- **Wire**: `POST /2023-10-12/farms/{farmId}/search/jobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchJobsResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Search.SearchJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Search.SearchJobsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `body` | `body` | `FarmsSearchJobs20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsSearchJobs20231012Request` | `farmsSearchJobs20231012RequestSchema` | `src/models/farms-search-jobs20231012-request.ts` |
| `SearchJobsResponse` | `searchJobsResponseSchema` | `src/models/search-jobs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### searchSteps

- **Signature**: `searchSteps(request: Search.SearchStepsRequest, options?: RequestOptions): ApiPromise<SearchStepsResponse, Search.SearchStepsError>`
- **Wire**: `POST /2023-10-12/farms/{farmId}/search/steps`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchStepsResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Search.SearchStepsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Search.SearchStepsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `body` | `body` | `FarmsSearchSteps20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsSearchSteps20231012Request` | `farmsSearchSteps20231012RequestSchema` | `src/models/farms-search-steps20231012-request.ts` |
| `SearchStepsResponse` | `searchStepsResponseSchema` | `src/models/search-steps-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### searchTasks

- **Signature**: `searchTasks(request: Search.SearchTasksRequest, options?: RequestOptions): ApiPromise<SearchTasksResponse, Search.SearchTasksError>`
- **Wire**: `POST /2023-10-12/farms/{farmId}/search/tasks`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchTasksResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Search.SearchTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Search.SearchTasksRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `body` | `body` | `FarmsSearchTasks20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsSearchTasks20231012Request` | `farmsSearchTasks20231012RequestSchema` | `src/models/farms-search-tasks20231012-request.ts` |
| `SearchTasksResponse` | `searchTasksResponseSchema` | `src/models/search-tasks-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### searchWorkers

- **Signature**: `searchWorkers(request: Search.SearchWorkersRequest, options?: RequestOptions): ApiPromise<SearchWorkersResponse, Search.SearchWorkersError>`
- **Wire**: `POST /2023-10-12/farms/{farmId}/search/workers`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchWorkersResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Search.SearchWorkersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Search.SearchWorkersRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `body` | `body` | `FarmsSearchWorkers20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsSearchWorkers20231012Request` | `farmsSearchWorkers20231012RequestSchema` | `src/models/farms-search-workers20231012-request.ts` |
| `SearchWorkersResponse` | `searchWorkersResponseSchema` | `src/models/search-workers-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

