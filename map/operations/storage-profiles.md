<!-- Generated file — do not edit; regenerated with the SDK. -->

# StorageProfiles — operations

Accessor: `client.storageProfiles` · Source: `src/resources/storage-profiles.ts` · 7 operations · Request and error types: namespace `StorageProfiles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-deadline-cloud`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createStorageProfile

- **Signature**: `createStorageProfile(request: StorageProfiles.CreateStorageProfileRequest, options?: RequestOptions): ApiPromise<CreateStorageProfileResponse, StorageProfiles.CreateStorageProfileError>`
- **Wire**: `POST /2023-10-12/farms/{farmId}/storage-profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateStorageProfileResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `StorageProfiles.CreateStorageProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StorageProfiles.CreateStorageProfileRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `farmId` | `path` | — | `string` | yes |
| `xAmzClientToken` | `header` | `X-Amz-Client-Token` | `string` | no |
| `body` | `body` | — | `FarmsStorageProfiles20231012Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsStorageProfiles20231012Request` | `farmsStorageProfiles20231012RequestSchema` | `src/models/farms-storage-profiles20231012-request.ts` |
| `CreateStorageProfileResponse` | `createStorageProfileResponseSchema` | `src/models/create-storage-profile-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteStorageProfile

- **Signature**: `deleteStorageProfile(request: StorageProfiles.DeleteStorageProfileRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, StorageProfiles.DeleteStorageProfileError>`
- **Wire**: `DELETE /2023-10-12/farms/{farmId}/storage-profiles/{storageProfileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `StorageProfiles.DeleteStorageProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StorageProfiles.DeleteStorageProfileRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `storageProfileId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getStorageProfile

- **Signature**: `getStorageProfile(request: StorageProfiles.GetStorageProfileRequest, options?: RequestOptions): ApiPromise<GetStorageProfileResponse, StorageProfiles.GetStorageProfileError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/storage-profiles/{storageProfileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetStorageProfileResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `StorageProfiles.GetStorageProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StorageProfiles.GetStorageProfileRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `storageProfileId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetStorageProfileResponse` | `getStorageProfileResponseSchema` | `src/models/get-storage-profile-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getStorageProfileForQueue

- **Signature**: `getStorageProfileForQueue(request: StorageProfiles.GetStorageProfileForQueueRequest, options?: RequestOptions): ApiPromise<GetStorageProfileForQueueResponse, StorageProfiles.GetStorageProfileForQueueError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/queues/{queueId}/storage-profiles/{storageProfileId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetStorageProfileForQueueResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `StorageProfiles.GetStorageProfileForQueueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StorageProfiles.GetStorageProfileForQueueRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `storageProfileId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetStorageProfileForQueueResponse` | `getStorageProfileForQueueResponseSchema` | `src/models/get-storage-profile-for-queue-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listStorageProfiles

- **Signature**: `listStorageProfiles(request: StorageProfiles.ListStorageProfilesRequest, options?: RequestOptions): ApiPromise<ListStorageProfilesResponse, StorageProfiles.ListStorageProfilesError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/storage-profiles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListStorageProfilesResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `StorageProfiles.ListStorageProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StorageProfiles.ListStorageProfilesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListStorageProfilesResponse` | `listStorageProfilesResponseSchema` | `src/models/list-storage-profiles-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listStorageProfilesForQueue

- **Signature**: `listStorageProfilesForQueue(request: StorageProfiles.ListStorageProfilesForQueueRequest, options?: RequestOptions): ApiPromise<ListStorageProfilesForQueueResponse, StorageProfiles.ListStorageProfilesForQueueError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/queues/{queueId}/storage-profiles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListStorageProfilesForQueueResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `StorageProfiles.ListStorageProfilesForQueueError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StorageProfiles.ListStorageProfilesForQueueRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `queueId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListStorageProfilesForQueueResponse` | `listStorageProfilesForQueueResponseSchema` | `src/models/list-storage-profiles-for-queue-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateStorageProfile

- **Signature**: `updateStorageProfile(request: StorageProfiles.UpdateStorageProfileRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, StorageProfiles.UpdateStorageProfileError>`
- **Wire**: `PATCH /2023-10-12/farms/{farmId}/storage-profiles/{storageProfileId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `StorageProfiles.UpdateStorageProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StorageProfiles.UpdateStorageProfileRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `farmId` | `path` | — | `string` | yes |
| `storageProfileId` | `path` | — | `string` | yes |
| `xAmzClientToken` | `header` | `X-Amz-Client-Token` | `string` | no |
| `body` | `body` | — | `FarmsStorageProfiles20231012RequestUpdateStorageProfile` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FarmsStorageProfiles20231012RequestUpdateStorageProfile` | `farmsStorageProfiles20231012RequestUpdateStorageProfileSchema` | `src/models/farms-storage-profiles20231012-request-update-storage-profile.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

