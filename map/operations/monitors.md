<!-- Generated file — do not edit; regenerated with the SDK. -->

# Monitors — operations

Accessor: `client.monitors` · Source: `src/resources/monitors.ts` · 5 operations · Request and error types: namespace `Monitors`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-deadline-cloud`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMonitor

- **Signature**: `createMonitor(request?: Monitors.CreateMonitorRequest, options?: RequestOptions): ApiPromise<CreateMonitorResponse, Monitors.CreateMonitorError>`
- **Wire**: `POST /2023-10-12/monitors`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateMonitorResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Monitors.CreateMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitors.CreateMonitorRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzClientToken` | `header` | `X-Amz-Client-Token` | `string` | no |
| `body` | `body` | — | `Monitors20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Monitors20231012Request` | `monitors20231012RequestSchema` | `src/models/monitors20231012-request.ts` |
| `CreateMonitorResponse` | `createMonitorResponseSchema` | `src/models/create-monitor-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteMonitor

- **Signature**: `deleteMonitor(request: Monitors.DeleteMonitorRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Monitors.DeleteMonitorError>`
- **Wire**: `DELETE /2023-10-12/monitors/{monitorId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Monitors.DeleteMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitors.DeleteMonitorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `monitorId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getMonitor

- **Signature**: `getMonitor(request: Monitors.GetMonitorRequest, options?: RequestOptions): ApiPromise<GetMonitorResponse, Monitors.GetMonitorError>`
- **Wire**: `GET /2023-10-12/monitors/{monitorId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMonitorResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Monitors.GetMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitors.GetMonitorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `monitorId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMonitorResponse` | `getMonitorResponseSchema` | `src/models/get-monitor-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listMonitors

- **Signature**: `listMonitors(request?: Monitors.ListMonitorsRequest, options?: RequestOptions): ApiPromise<ListMonitorsResponse, Monitors.ListMonitorsError>`
- **Wire**: `GET /2023-10-12/monitors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMonitorsResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Monitors.ListMonitorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitors.ListMonitorsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListMonitorsResponse` | `listMonitorsResponseSchema` | `src/models/list-monitors-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateMonitor

- **Signature**: `updateMonitor(request: Monitors.UpdateMonitorRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Monitors.UpdateMonitorError>`
- **Wire**: `PATCH /2023-10-12/monitors/{monitorId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Monitors.UpdateMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Monitors.UpdateMonitorRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `monitorId` | `path` | `string` | yes |
| `body` | `body` | `Monitors20231012RequestUpdateMonitor` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Monitors20231012RequestUpdateMonitor` | `monitors20231012RequestUpdateMonitorSchema` | `src/models/monitors20231012-request-update-monitor.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

