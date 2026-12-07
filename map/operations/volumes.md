<!-- Generated file — do not edit; regenerated with the SDK. -->

# Volumes — operations

Accessor: `client.volumes` · Source: `src/resources/volumes.ts` · 3 operations · Request and error types: namespace `Volumes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-deadline-cloud`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteVolume

- **Signature**: `deleteVolume(request: Volumes.DeleteVolumeRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Volumes.DeleteVolumeError>`
- **Wire**: `DELETE /2023-10-12/farms/{farmId}/fleets/{fleetId}/volumes/{volumeId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Volumes.DeleteVolumeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Volumes.DeleteVolumeRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `fleetId` | `path` | `string` | yes |
| `volumeId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getVolume

- **Signature**: `getVolume(request: Volumes.GetVolumeRequest, options?: RequestOptions): ApiPromise<GetVolumeResponse, Volumes.GetVolumeError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/fleets/{fleetId}/volumes/{volumeId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetVolumeResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Volumes.GetVolumeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Volumes.GetVolumeRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `fleetId` | `path` | `string` | yes |
| `volumeId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetVolumeResponse` | `getVolumeResponseSchema` | `src/models/get-volume-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listVolumes

- **Signature**: `listVolumes(request: Volumes.ListVolumesRequest, options?: RequestOptions): ApiPromise<ListVolumesResponse, Volumes.ListVolumesError>`
- **Wire**: `GET /2023-10-12/farms/{farmId}/fleets/{fleetId}/volumes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListVolumesResponse`
- **Error**: `AmazonDeadlineCloudError` with `kind: "api"`, an instance of `Volumes.ListVolumesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Volumes.ListVolumesRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `farmId` | `path` | `string` | yes |
| `fleetId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListVolumesResponse` | `listVolumesResponseSchema` | `src/models/list-volumes-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

