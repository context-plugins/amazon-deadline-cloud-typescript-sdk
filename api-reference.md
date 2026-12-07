# Reference

> Source: [AmazonDeadlineCloudClient](src/client.ts)

## Budgets

> Source: [Budgets](src/resources/budgets.ts)

<details>
<summary><code>createBudget(request: Budgets.CreateBudgetRequest, options?: RequestOptions): ApiPromise&lt;CreateBudgetResponse, Budgets.CreateBudgetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a budget to set spending thresholds for your rendering activity.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.budgets.createBudget({ farmId: "some example string" });
  // TODO: Handle 'response' of type CreateBudgetResponse
} catch (err) {
  // TODO: Handle 'err' of type Budgets.CreateBudgetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.budgets.createBudget({ farmId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateBudgetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID to include in this budget. |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[FarmsBudgets20231012Request](src/models/farms-budgets20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.budgets.createBudget(request)`

- **OnSuccess**: <code>[CreateBudgetResponse](src/models/create-budget-response.ts)</code>
- **OnError**: throws <code>[Budgets.CreateBudgetError](src/resources/budgets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.budgets.createBudget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateBudgetResponse, Budgets.CreateBudgetError&gt;</code>, with `result.value` of type <code>[CreateBudgetResponse](src/models/create-budget-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBudget(request: Budgets.DeleteBudgetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Budgets.DeleteBudgetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a budget.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.budgets.deleteBudget({
    farmId: "some example string",
    budgetId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Budgets.DeleteBudgetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.budgets
  .deleteBudget({ farmId: "some example string", budgetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm to remove from the budget. |
| <code>budgetId</code> | <code>string</code> | The budget ID of the budget to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.budgets.deleteBudget(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Budgets.DeleteBudgetError](src/resources/budgets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.budgets.deleteBudget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Budgets.DeleteBudgetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBudget(request: Budgets.GetBudgetRequest, options?: RequestOptions): ApiPromise&lt;GetBudgetResponse, Budgets.GetBudgetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a budget.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.budgets.getBudget({
    farmId: "some example string",
    budgetId: "some example string",
  });
  // TODO: Handle 'response' of type GetBudgetResponse
} catch (err) {
  // TODO: Handle 'err' of type Budgets.GetBudgetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.budgets
  .getBudget({ farmId: "some example string", budgetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetBudgetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm connected to the budget. |
| <code>budgetId</code> | <code>string</code> | The budget ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.budgets.getBudget(request)`

- **OnSuccess**: <code>[GetBudgetResponse](src/models/get-budget-response.ts)</code>
- **OnError**: throws <code>[Budgets.GetBudgetError](src/resources/budgets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.budgets.getBudget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetBudgetResponse, Budgets.GetBudgetError&gt;</code>, with `result.value` of type <code>[GetBudgetResponse](src/models/get-budget-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBudgets(request: Budgets.ListBudgetsRequest, options?: RequestOptions): ApiPromise&lt;ListBudgetsResponse, Budgets.ListBudgetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A list of budgets in a farm.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.budgets.listBudgets({ farmId: "some example string" });
  // TODO: Handle 'response' of type ListBudgetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Budgets.ListBudgetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.budgets.listBudgets({ farmId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListBudgetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID associated with the budgets. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |
| <code>status?</code> | <code>[StatusListBudgets](src/models/status-list-budgets.ts)</code> | The status to list for the budgets. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.budgets.listBudgets(request)`

- **OnSuccess**: <code>[ListBudgetsResponse](src/models/list-budgets-response.ts)</code>
- **OnError**: throws <code>[Budgets.ListBudgetsError](src/resources/budgets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.budgets.listBudgets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListBudgetsResponse, Budgets.ListBudgetsError&gt;</code>, with `result.value` of type <code>[ListBudgetsResponse](src/models/list-budgets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBudget(request: Budgets.UpdateBudgetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Budgets.UpdateBudgetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a budget that sets spending thresholds for rendering activity.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.budgets.updateBudget({
    farmId: "some example string",
    budgetId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Budgets.UpdateBudgetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.budgets
  .updateBudget({ farmId: "some example string", budgetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the budget to update. |
| <code>budgetId</code> | <code>string</code> | The budget ID to update. |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[FarmsBudgets20231012RequestUpdateBudget](src/models/farms-budgets20231012-request-update-budget.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.budgets.updateBudget(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Budgets.UpdateBudgetError](src/resources/budgets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.budgets.updateBudget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Budgets.UpdateBudgetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Environments

> Source: [Environments](src/resources/environments.ts)

<details>
<summary><code>createQueueEnvironment(request: Environments.CreateQueueEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;CreateQueueEnvironmentResponse, Environments.CreateQueueEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an environment for a queue that defines how jobs in the queue run.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environments.createQueueEnvironment({
    farmId: "some example string",
    queueId: "some example string",
  });
  // TODO: Handle 'response' of type CreateQueueEnvironmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Environments.CreateQueueEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments
  .createQueueEnvironment({ farmId: "some example string", queueId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateQueueEnvironmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm to connect to the environment. |
| <code>queueId</code> | <code>string</code> | The queue ID to connect the queue and environment. |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[FarmsQueuesEnvironments20231012Request](src/models/farms-queues-environments20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.createQueueEnvironment(request)`

- **OnSuccess**: <code>[CreateQueueEnvironmentResponse](src/models/create-queue-environment-response.ts)</code>
- **OnError**: throws <code>[Environments.CreateQueueEnvironmentError](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.createQueueEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateQueueEnvironmentResponse, Environments.CreateQueueEnvironmentError&gt;</code>, with `result.value` of type <code>[CreateQueueEnvironmentResponse](src/models/create-queue-environment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteQueueEnvironment(request: Environments.DeleteQueueEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Environments.DeleteQueueEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a queue environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environments.deleteQueueEnvironment({
    farmId: "some example string",
    queueId: "some example string",
    queueEnvironmentId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Environments.DeleteQueueEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments
  .deleteQueueEnvironment({
    farmId: "some example string",
    queueId: "some example string",
    queueEnvironmentId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm from which to remove the queue environment. |
| <code>queueId</code> | <code>string</code> | The queue ID of the queue environment to delete. |
| <code>queueEnvironmentId</code> | <code>string</code> | The queue environment ID of the queue environment to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.deleteQueueEnvironment(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Environments.DeleteQueueEnvironmentError](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.deleteQueueEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Environments.DeleteQueueEnvironmentError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getQueueEnvironment(request: Environments.GetQueueEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;GetQueueEnvironmentResponse, Environments.GetQueueEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a queue environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environments.getQueueEnvironment({
    farmId: "some example string",
    queueId: "some example string",
    queueEnvironmentId: "some example string",
  });
  // TODO: Handle 'response' of type GetQueueEnvironmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Environments.GetQueueEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments
  .getQueueEnvironment({
    farmId: "some example string",
    queueId: "some example string",
    queueEnvironmentId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetQueueEnvironmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the queue environment. |
| <code>queueId</code> | <code>string</code> | The queue ID for the queue environment. |
| <code>queueEnvironmentId</code> | <code>string</code> | The queue environment ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.getQueueEnvironment(request)`

- **OnSuccess**: <code>[GetQueueEnvironmentResponse](src/models/get-queue-environment-response.ts)</code>
- **OnError**: throws <code>[Environments.GetQueueEnvironmentError](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.getQueueEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetQueueEnvironmentResponse, Environments.GetQueueEnvironmentError&gt;</code>, with `result.value` of type <code>[GetQueueEnvironmentResponse](src/models/get-queue-environment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listQueueEnvironments(request: Environments.ListQueueEnvironmentsRequest, options?: RequestOptions): ApiPromise&lt;ListQueueEnvironmentsResponse, Environments.ListQueueEnvironmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists queue environments.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environments.listQueueEnvironments({
    farmId: "some example string",
    queueId: "some example string",
  });
  // TODO: Handle 'response' of type ListQueueEnvironmentsResponse
} catch (err) {
  // TODO: Handle 'err' of type Environments.ListQueueEnvironmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments
  .listQueueEnvironments({ farmId: "some example string", queueId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListQueueEnvironmentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the queue environment list. |
| <code>queueId</code> | <code>string</code> | The queue ID for the queue environment list. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.listQueueEnvironments(request)`

- **OnSuccess**: <code>[ListQueueEnvironmentsResponse](src/models/list-queue-environments-response.ts)</code>
- **OnError**: throws <code>[Environments.ListQueueEnvironmentsError](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.listQueueEnvironments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListQueueEnvironmentsResponse, Environments.ListQueueEnvironmentsError&gt;</code>, with `result.value` of type <code>[ListQueueEnvironmentsResponse](src/models/list-queue-environments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateQueueEnvironment(request: Environments.UpdateQueueEnvironmentRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Environments.UpdateQueueEnvironmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the queue environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.environments.updateQueueEnvironment({
    farmId: "some example string",
    queueId: "some example string",
    queueEnvironmentId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Environments.UpdateQueueEnvironmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.environments
  .updateQueueEnvironment({
    farmId: "some example string",
    queueId: "some example string",
    queueEnvironmentId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the queue environment to update. |
| <code>queueId</code> | <code>string</code> | The queue ID of the queue environment to update. |
| <code>queueEnvironmentId</code> | <code>string</code> | The queue environment ID to update. |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[FarmsQueuesEnvironmentsQueueEnvironmentId20231012Request](src/models/farms-queues-environments-queue-environment-id20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.environments.updateQueueEnvironment(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Environments.UpdateQueueEnvironmentError](src/resources/environments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.environments.updateQueueEnvironment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Environments.UpdateQueueEnvironmentError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Farms

> Source: [Farms](src/resources/farms.ts)

<details>
<summary><code>createFarm(request?: Farms.CreateFarmRequest, options?: RequestOptions): ApiPromise&lt;CreateFarmResponse, Farms.CreateFarmError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a farm to allow space for queues and fleets. Farms are the space where the components of your renders gather and are pieced together in the cloud. Farms contain budgets and allow you to enforce permissions. Deadline Cloud farms are a useful container for large projects.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.farms.createFarm();
  // TODO: Handle 'response' of type CreateFarmResponse
} catch (err) {
  // TODO: Handle 'err' of type Farms.CreateFarmError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.farms.createFarm().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateFarmResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[Farms20231012Request](src/models/farms20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.farms.createFarm(request)`

- **OnSuccess**: <code>[CreateFarmResponse](src/models/create-farm-response.ts)</code>
- **OnError**: throws <code>[Farms.CreateFarmError](src/resources/farms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.farms.createFarm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateFarmResponse, Farms.CreateFarmError&gt;</code>, with `result.value` of type <code>[CreateFarmResponse](src/models/create-farm-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFarm(request: Farms.DeleteFarmRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Farms.DeleteFarmError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a farm.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.farms.deleteFarm({ farmId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Farms.DeleteFarmError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.farms.deleteFarm({ farmId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.farms.deleteFarm(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Farms.DeleteFarmError](src/resources/farms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.farms.deleteFarm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Farms.DeleteFarmError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFarm(request: Farms.GetFarmRequest, options?: RequestOptions): ApiPromise&lt;GetFarmResponse, Farms.GetFarmError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a farm.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.farms.getFarm({ farmId: "some example string" });
  // TODO: Handle 'response' of type GetFarmResponse
} catch (err) {
  // TODO: Handle 'err' of type Farms.GetFarmError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.farms.getFarm({ farmId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFarmResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.farms.getFarm(request)`

- **OnSuccess**: <code>[GetFarmResponse](src/models/get-farm-response.ts)</code>
- **OnError**: throws <code>[Farms.GetFarmError](src/resources/farms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.farms.getFarm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFarmResponse, Farms.GetFarmError&gt;</code>, with `result.value` of type <code>[GetFarmResponse](src/models/get-farm-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFarms(request?: Farms.ListFarmsRequest, options?: RequestOptions): ApiPromise&lt;ListFarmsResponse, Farms.ListFarmsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists farms.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.farms.listFarms();
  // TODO: Handle 'response' of type ListFarmsResponse
} catch (err) {
  // TODO: Handle 'err' of type Farms.ListFarmsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.farms.listFarms().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFarmsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |
| <code>principalId?</code> | <code>string</code> | The principal ID of the member to list on the farm. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.farms.listFarms(request)`

- **OnSuccess**: <code>[ListFarmsResponse](src/models/list-farms-response.ts)</code>
- **OnError**: throws <code>[Farms.ListFarmsError](src/resources/farms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.farms.listFarms(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFarmsResponse, Farms.ListFarmsError&gt;</code>, with `result.value` of type <code>[ListFarmsResponse](src/models/list-farms-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFarm(request: Farms.UpdateFarmRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Farms.UpdateFarmError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a farm.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.farms.updateFarm({ farmId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Farms.UpdateFarmError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.farms.updateFarm({ farmId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID to update. |
| <code>body?</code> | <code>[Farms20231012RequestUpdateFarm](src/models/farms20231012-request-update-farm.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.farms.updateFarm(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Farms.UpdateFarmError](src/resources/farms.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.farms.updateFarm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Farms.UpdateFarmError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Fleets

> Source: [Fleets](src/resources/fleets.ts)

<details>
<summary><code>createFleet(request: Fleets.CreateFleetRequest, options?: RequestOptions): ApiPromise&lt;CreateFleetResponse, Fleets.CreateFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a fleet. Fleets gather information relating to compute, or capacity, for renders within your farms. You can choose to manage your own capacity or opt to have fleets fully managed by Deadline Cloud.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fleets.createFleet({ farmId: "some example string" });
  // TODO: Handle 'response' of type CreateFleetResponse
} catch (err) {
  // TODO: Handle 'err' of type Fleets.CreateFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fleets.createFleet({ farmId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateFleetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm to connect to the fleet. |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[FarmsFleets20231012Request](src/models/farms-fleets20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fleets.createFleet(request)`

- **OnSuccess**: <code>[CreateFleetResponse](src/models/create-fleet-response.ts)</code>
- **OnError**: throws <code>[Fleets.CreateFleetError](src/resources/fleets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fleets.createFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateFleetResponse, Fleets.CreateFleetError&gt;</code>, with `result.value` of type <code>[CreateFleetResponse](src/models/create-fleet-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFleet(request: Fleets.DeleteFleetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Fleets.DeleteFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a fleet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fleets.deleteFleet({
    farmId: "some example string",
    fleetId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Fleets.DeleteFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fleets
  .deleteFleet({ farmId: "some example string", fleetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm to remove from the fleet. |
| <code>fleetId</code> | <code>string</code> | The fleet ID of the fleet to delete. |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fleets.deleteFleet(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Fleets.DeleteFleetError](src/resources/fleets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fleets.deleteFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Fleets.DeleteFleetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFleet(request: Fleets.GetFleetRequest, options?: RequestOptions): ApiPromise&lt;GetFleetResponse, Fleets.GetFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a fleet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fleets.getFleet({
    farmId: "some example string",
    fleetId: "some example string",
  });
  // TODO: Handle 'response' of type GetFleetResponse
} catch (err) {
  // TODO: Handle 'err' of type Fleets.GetFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fleets
  .getFleet({ farmId: "some example string", fleetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFleetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm in the fleet. |
| <code>fleetId</code> | <code>string</code> | The fleet ID of the fleet to get. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fleets.getFleet(request)`

- **OnSuccess**: <code>[GetFleetResponse](src/models/get-fleet-response.ts)</code>
- **OnError**: throws <code>[Fleets.GetFleetError](src/resources/fleets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fleets.getFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFleetResponse, Fleets.GetFleetError&gt;</code>, with `result.value` of type <code>[GetFleetResponse](src/models/get-fleet-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFleets(request: Fleets.ListFleetsRequest, options?: RequestOptions): ApiPromise&lt;ListFleetsResponse, Fleets.ListFleetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists fleets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fleets.listFleets({ farmId: "some example string" });
  // TODO: Handle 'response' of type ListFleetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Fleets.ListFleetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fleets.listFleets({ farmId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFleetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the fleets. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |
| <code>principalId?</code> | <code>string</code> | The principal ID of the members to include in the fleet. |
| <code>displayName?</code> | <code>string</code> | The display names of a list of fleets. This field can store any content. Escape or encode this content before displaying it on a webpage or any other system that might interpret the content of this field. |
| <code>status?</code> | <code>[StatusListFleets](src/models/status-list-fleets.ts)</code> | The status of the fleet. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fleets.listFleets(request)`

- **OnSuccess**: <code>[ListFleetsResponse](src/models/list-fleets-response.ts)</code>
- **OnError**: throws <code>[Fleets.ListFleetsError](src/resources/fleets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fleets.listFleets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFleetsResponse, Fleets.ListFleetsError&gt;</code>, with `result.value` of type <code>[ListFleetsResponse](src/models/list-fleets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFleet(request: Fleets.UpdateFleetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Fleets.UpdateFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a fleet. Workers that are running when you call UpdateFleet keep the instance type and capabilities that they launched with until they scale in. Deadline Cloud can schedule jobs that you submit after the update on these existing workers, so the new configuration might not take effect immediately. To make sure that all workers use the new configuration, set maxWorkerCount to 0, use the ListWorkers operation to confirm that the fleet has no workers, and then restore maxWorkerCount.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fleets.updateFleet({
    farmId: "some example string",
    fleetId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Fleets.UpdateFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fleets
  .updateFleet({ farmId: "some example string", fleetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID to update. |
| <code>fleetId</code> | <code>string</code> | The fleet ID to update. |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[FarmsFleets20231012RequestUpdateFleet](src/models/farms-fleets20231012-request-update-fleet.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fleets.updateFleet(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Fleets.UpdateFleetError](src/resources/fleets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fleets.updateFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Fleets.UpdateFleetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Jobs

> Source: [Jobs](src/resources/jobs.ts)

<details>
<summary><code>createJob(request: Jobs.CreateJobRequest, options?: RequestOptions): ApiPromise&lt;CreateJobResponse, Jobs.CreateJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a job. A job is a set of instructions that Deadline Cloud uses to schedule and run work on available workers. For more information, see Deadline Cloud jobs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.createJob({
    farmId: "some example string",
    queueId: "some example string",
  });
  // TODO: Handle 'response' of type CreateJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.CreateJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs
  .createJob({ farmId: "some example string", queueId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm to connect to the job. |
| <code>queueId</code> | <code>string</code> | The ID of the queue that the job is submitted to. |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[FarmsQueuesJobs20231012Request](src/models/farms-queues-jobs20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.createJob(request)`

- **OnSuccess**: <code>[CreateJobResponse](src/models/create-job-response.ts)</code>
- **OnError**: throws <code>[Jobs.CreateJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.createJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateJobResponse, Jobs.CreateJobError&gt;</code>, with `result.value` of type <code>[CreateJobResponse](src/models/create-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getJob(request: Jobs.GetJobRequest, options?: RequestOptions): ApiPromise&lt;GetJobResponse, Jobs.GetJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a Deadline Cloud job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.getJob({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type GetJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.GetJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs
  .getJob({ farmId: "some example string", queueId: "some example string", jobId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm in the job. |
| <code>queueId</code> | <code>string</code> | The queue ID associated with the job. |
| <code>jobId</code> | <code>string</code> | The job ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.getJob(request)`

- **OnSuccess**: <code>[GetJobResponse](src/models/get-job-response.ts)</code>
- **OnError**: throws <code>[Jobs.GetJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.getJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetJobResponse, Jobs.GetJobError&gt;</code>, with `result.value` of type <code>[GetJobResponse](src/models/get-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listJobs(request: Jobs.ListJobsRequest, options?: RequestOptions): ApiPromise&lt;ListJobsResponse, Jobs.ListJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists jobs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.listJobs({
    farmId: "some example string",
    queueId: "some example string",
  });
  // TODO: Handle 'response' of type ListJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.ListJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs
  .listJobs({ farmId: "some example string", queueId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the jobs. |
| <code>queueId</code> | <code>string</code> | The queue ID for the job. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |
| <code>principalId?</code> | <code>string</code> | The principal ID of the members on the jobs. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.listJobs(request)`

- **OnSuccess**: <code>[ListJobsResponse](src/models/list-jobs-response.ts)</code>
- **OnError**: throws <code>[Jobs.ListJobsError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.listJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListJobsResponse, Jobs.ListJobsError&gt;</code>, with `result.value` of type <code>[ListJobsResponse](src/models/list-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateJob(request: Jobs.UpdateJobRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Jobs.UpdateJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a job. When you change the status of the job to ARCHIVED, the job can't be scheduled or archived. An archived jobs and its steps and tasks are deleted after 120 days. The job can't be recovered.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.updateJob({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Jobs.UpdateJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs
  .updateJob({ farmId: "some example string", queueId: "some example string", jobId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the job to update. |
| <code>queueId</code> | <code>string</code> | The queue ID of the job to update. |
| <code>jobId</code> | <code>string</code> | The job ID to update. |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[FarmsQueuesJobsJobId20231012Request](src/models/farms-queues-jobs-job-id20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.updateJob(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Jobs.UpdateJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.updateJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Jobs.UpdateJobError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LicenseEndpoints

> Source: [LicenseEndpoints](src/resources/license-endpoints.ts)

<details>
<summary><code>createLicenseEndpoint(request?: LicenseEndpoints.CreateLicenseEndpointRequest, options?: RequestOptions): ApiPromise&lt;CreateLicenseEndpointResponse, LicenseEndpoints.CreateLicenseEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a license endpoint to integrate your various licensed software used for rendering on Deadline Cloud.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.licenseEndpoints.createLicenseEndpoint();
  // TODO: Handle 'response' of type CreateLicenseEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type LicenseEndpoints.CreateLicenseEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseEndpoints.createLicenseEndpoint().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateLicenseEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[LicenseEndpoints20231012Request](src/models/license-endpoints20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseEndpoints.createLicenseEndpoint(request)`

- **OnSuccess**: <code>[CreateLicenseEndpointResponse](src/models/create-license-endpoint-response.ts)</code>
- **OnError**: throws <code>[LicenseEndpoints.CreateLicenseEndpointError](src/resources/license-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseEndpoints.createLicenseEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateLicenseEndpointResponse, LicenseEndpoints.CreateLicenseEndpointError&gt;</code>, with `result.value` of type <code>[CreateLicenseEndpointResponse](src/models/create-license-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLicenseEndpoint(request: LicenseEndpoints.DeleteLicenseEndpointRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, LicenseEndpoints.DeleteLicenseEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a license endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.licenseEndpoints.deleteLicenseEndpoint({
    licenseEndpointId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type LicenseEndpoints.DeleteLicenseEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseEndpoints
  .deleteLicenseEndpoint({ licenseEndpointId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>licenseEndpointId</code> | <code>string</code> | The license endpoint ID of the license endpoint to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseEndpoints.deleteLicenseEndpoint(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[LicenseEndpoints.DeleteLicenseEndpointError](src/resources/license-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseEndpoints.deleteLicenseEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, LicenseEndpoints.DeleteLicenseEndpointError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLicenseEndpoint(request: LicenseEndpoints.GetLicenseEndpointRequest, options?: RequestOptions): ApiPromise&lt;GetLicenseEndpointResponse, LicenseEndpoints.GetLicenseEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a licence endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.licenseEndpoints.getLicenseEndpoint({
    licenseEndpointId: "some example string",
  });
  // TODO: Handle 'response' of type GetLicenseEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type LicenseEndpoints.GetLicenseEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseEndpoints
  .getLicenseEndpoint({ licenseEndpointId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetLicenseEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>licenseEndpointId</code> | <code>string</code> | The license endpoint ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseEndpoints.getLicenseEndpoint(request)`

- **OnSuccess**: <code>[GetLicenseEndpointResponse](src/models/get-license-endpoint-response.ts)</code>
- **OnError**: throws <code>[LicenseEndpoints.GetLicenseEndpointError](src/resources/license-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseEndpoints.getLicenseEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetLicenseEndpointResponse, LicenseEndpoints.GetLicenseEndpointError&gt;</code>, with `result.value` of type <code>[GetLicenseEndpointResponse](src/models/get-license-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLicenseEndpoints(request?: LicenseEndpoints.ListLicenseEndpointsRequest, options?: RequestOptions): ApiPromise&lt;ListLicenseEndpointsResponse, LicenseEndpoints.ListLicenseEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists license endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.licenseEndpoints.listLicenseEndpoints();
  // TODO: Handle 'response' of type ListLicenseEndpointsResponse
} catch (err) {
  // TODO: Handle 'err' of type LicenseEndpoints.ListLicenseEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.licenseEndpoints.listLicenseEndpoints().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListLicenseEndpointsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.licenseEndpoints.listLicenseEndpoints(request)`

- **OnSuccess**: <code>[ListLicenseEndpointsResponse](src/models/list-license-endpoints-response.ts)</code>
- **OnError**: throws <code>[LicenseEndpoints.ListLicenseEndpointsError](src/resources/license-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.licenseEndpoints.listLicenseEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListLicenseEndpointsResponse, LicenseEndpoints.ListLicenseEndpointsError&gt;</code>, with `result.value` of type <code>[ListLicenseEndpointsResponse](src/models/list-license-endpoints-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Limits

> Source: [Limits](src/resources/limits.ts)

<details>
<summary><code>createLimit(request: Limits.CreateLimitRequest, options?: RequestOptions): ApiPromise&lt;CreateLimitResponse, Limits.CreateLimitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a limit that manages the distribution of shared resources, such as floating licenses. A limit can throttle work assignments, help manage workloads, and track current usage. Before you use a limit, you must associate the limit with one or more queues. You must add the amountRequirementName to a step in a job template to declare the limit requirement.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.limits.createLimit({ farmId: "some example string" });
  // TODO: Handle 'response' of type CreateLimitResponse
} catch (err) {
  // TODO: Handle 'err' of type Limits.CreateLimitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.limits.createLimit({ farmId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateLimitResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm that contains the limit. |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[FarmsLimits20231012Request](src/models/farms-limits20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.limits.createLimit(request)`

- **OnSuccess**: <code>[CreateLimitResponse](src/models/create-limit-response.ts)</code>
- **OnError**: throws <code>[Limits.CreateLimitError](src/resources/limits.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.limits.createLimit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateLimitResponse, Limits.CreateLimitError&gt;</code>, with `result.value` of type <code>[CreateLimitResponse](src/models/create-limit-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLimit(request: Limits.DeleteLimitRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Limits.DeleteLimitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a limit from the specified farm. Before you delete a limit you must use the DeleteQueueLimitAssociation operation to remove the association with any queues.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.limits.deleteLimit({
    farmId: "some example string",
    limitId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Limits.DeleteLimitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.limits
  .deleteLimit({ farmId: "some example string", limitId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The unique identifier of the farm that contains the limit to delete. |
| <code>limitId</code> | <code>string</code> | The unique identifier of the limit to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.limits.deleteLimit(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Limits.DeleteLimitError](src/resources/limits.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.limits.deleteLimit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Limits.DeleteLimitError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLimit(request: Limits.GetLimitRequest, options?: RequestOptions): ApiPromise&lt;GetLimitResponse, Limits.GetLimitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a specific limit.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.limits.getLimit({
    farmId: "some example string",
    limitId: "some example string",
  });
  // TODO: Handle 'response' of type GetLimitResponse
} catch (err) {
  // TODO: Handle 'err' of type Limits.GetLimitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.limits
  .getLimit({ farmId: "some example string", limitId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetLimitResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The unique identifier of the farm that contains the limit. |
| <code>limitId</code> | <code>string</code> | The unique identifier of the limit to return. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.limits.getLimit(request)`

- **OnSuccess**: <code>[GetLimitResponse](src/models/get-limit-response.ts)</code>
- **OnError**: throws <code>[Limits.GetLimitError](src/resources/limits.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.limits.getLimit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetLimitResponse, Limits.GetLimitError&gt;</code>, with `result.value` of type <code>[GetLimitResponse](src/models/get-limit-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLimits(request: Limits.ListLimitsRequest, options?: RequestOptions): ApiPromise&lt;ListLimitsResponse, Limits.ListLimitsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of limits defined in the specified farm.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.limits.listLimits({ farmId: "some example string" });
  // TODO: Handle 'response' of type ListLimitsResponse
} catch (err) {
  // TODO: Handle 'err' of type Limits.ListLimitsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.limits.listLimits({ farmId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListLimitsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The unique identifier of the farm that contains the limits. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of limits to return in each page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.limits.listLimits(request)`

- **OnSuccess**: <code>[ListLimitsResponse](src/models/list-limits-response.ts)</code>
- **OnError**: throws <code>[Limits.ListLimitsError](src/resources/limits.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.limits.listLimits(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListLimitsResponse, Limits.ListLimitsError&gt;</code>, with `result.value` of type <code>[ListLimitsResponse](src/models/list-limits-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLimit(request: Limits.UpdateLimitRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Limits.UpdateLimitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the properties of the specified limit.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.limits.updateLimit({
    farmId: "some example string",
    limitId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Limits.UpdateLimitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.limits
  .updateLimit({ farmId: "some example string", limitId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The unique identifier of the farm that contains the limit. |
| <code>limitId</code> | <code>string</code> | The unique identifier of the limit to update. |
| <code>body?</code> | <code>[FarmsLimits20231012RequestUpdateLimit](src/models/farms-limits20231012-request-update-limit.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.limits.updateLimit(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Limits.UpdateLimitError](src/resources/limits.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.limits.updateLimit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Limits.UpdateLimitError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Members

> Source: [Members](src/resources/members.ts)

<details>
<summary><code>associateMemberToFarm(request: Members.AssociateMemberToFarmRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Members.AssociateMemberToFarmError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns a farm membership level to a member.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.associateMemberToFarm({
    farmId: "some example string",
    principalId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Members.AssociateMemberToFarmError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members
  .associateMemberToFarm({ farmId: "some example string", principalId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The ID of the farm to associate with the member. |
| <code>principalId</code> | <code>string</code> | The member's principal ID to associate with the farm. |
| <code>body?</code> | <code>[FarmsMembers20231012Request](src/models/farms-members20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.associateMemberToFarm(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Members.AssociateMemberToFarmError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.associateMemberToFarm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Members.AssociateMemberToFarmError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>associateMemberToFleet(request: Members.AssociateMemberToFleetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Members.AssociateMemberToFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns a fleet membership level to a member.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.associateMemberToFleet({
    farmId: "some example string",
    fleetId: "some example string",
    principalId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Members.AssociateMemberToFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members
  .associateMemberToFleet({
    farmId: "some example string",
    fleetId: "some example string",
    principalId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the fleet to associate with the member. |
| <code>fleetId</code> | <code>string</code> | The ID of the fleet to associate with a member. |
| <code>principalId</code> | <code>string</code> | The member's principal ID to associate with a fleet. |
| <code>body?</code> | <code>[FarmsFleetsMembersPrincipalId20231012Request](src/models/farms-fleets-members-principal-id20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.associateMemberToFleet(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Members.AssociateMemberToFleetError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.associateMemberToFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Members.AssociateMemberToFleetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>associateMemberToJob(request: Members.AssociateMemberToJobRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Members.AssociateMemberToJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns a job membership level to a member

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.associateMemberToJob({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    principalId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Members.AssociateMemberToJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members
  .associateMemberToJob({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    principalId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the job to associate with the member. |
| <code>queueId</code> | <code>string</code> | The queue ID to associate to the member. |
| <code>jobId</code> | <code>string</code> | The job ID to associate with the member. |
| <code>principalId</code> | <code>string</code> | The member's principal ID to associate with the job. |
| <code>body?</code> | <code>[FarmsQueuesJobsJobIdMembersPrincipalId20231012Request](src/models/farms-queues-jobs-job-id-members-principal-id20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.associateMemberToJob(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Members.AssociateMemberToJobError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.associateMemberToJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Members.AssociateMemberToJobError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>associateMemberToQueue(request: Members.AssociateMemberToQueueRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Members.AssociateMemberToQueueError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns a queue membership level to a member

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.associateMemberToQueue({
    farmId: "some example string",
    queueId: "some example string",
    principalId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Members.AssociateMemberToQueueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members
  .associateMemberToQueue({
    farmId: "some example string",
    queueId: "some example string",
    principalId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the queue to associate with the member. |
| <code>queueId</code> | <code>string</code> | The ID of the queue to associate to the member. |
| <code>principalId</code> | <code>string</code> | The member's principal ID to associate with the queue. |
| <code>body?</code> | <code>[FarmsQueuesMembersPrincipalId20231012Request](src/models/farms-queues-members-principal-id20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.associateMemberToQueue(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Members.AssociateMemberToQueueError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.associateMemberToQueue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Members.AssociateMemberToQueueError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateMemberFromFarm(request: Members.DisassociateMemberFromFarmRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Members.DisassociateMemberFromFarmError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a member from a farm.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.disassociateMemberFromFarm({
    farmId: "some example string",
    principalId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Members.DisassociateMemberFromFarmError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members
  .disassociateMemberFromFarm({ farmId: "some example string", principalId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm to disassociate from the member. |
| <code>principalId</code> | <code>string</code> | A member's principal ID to disassociate from a farm. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.disassociateMemberFromFarm(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Members.DisassociateMemberFromFarmError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.disassociateMemberFromFarm(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Members.DisassociateMemberFromFarmError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateMemberFromFleet(request: Members.DisassociateMemberFromFleetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Members.DisassociateMemberFromFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a member from a fleet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.disassociateMemberFromFleet({
    farmId: "some example string",
    fleetId: "some example string",
    principalId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Members.DisassociateMemberFromFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members
  .disassociateMemberFromFleet({
    farmId: "some example string",
    fleetId: "some example string",
    principalId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the fleet to disassociate a member from. |
| <code>fleetId</code> | <code>string</code> | The fleet ID of the fleet to from which to disassociate a member. |
| <code>principalId</code> | <code>string</code> | A member's principal ID to disassociate from a fleet. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.disassociateMemberFromFleet(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Members.DisassociateMemberFromFleetError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.disassociateMemberFromFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Members.DisassociateMemberFromFleetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateMemberFromJob(request: Members.DisassociateMemberFromJobRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Members.DisassociateMemberFromJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a member from a job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.disassociateMemberFromJob({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    principalId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Members.DisassociateMemberFromJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members
  .disassociateMemberFromJob({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    principalId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the job to disassociate from the member. |
| <code>queueId</code> | <code>string</code> | The queue ID connected to a job for which you're disassociating a member. |
| <code>jobId</code> | <code>string</code> | The job ID to disassociate from a member in a job. |
| <code>principalId</code> | <code>string</code> | A member's principal ID to disassociate from a job. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.disassociateMemberFromJob(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Members.DisassociateMemberFromJobError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.disassociateMemberFromJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Members.DisassociateMemberFromJobError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateMemberFromQueue(request: Members.DisassociateMemberFromQueueRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Members.DisassociateMemberFromQueueError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a member from a queue.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.disassociateMemberFromQueue({
    farmId: "some example string",
    queueId: "some example string",
    principalId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Members.DisassociateMemberFromQueueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members
  .disassociateMemberFromQueue({
    farmId: "some example string",
    queueId: "some example string",
    principalId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the queue to disassociate from a member. |
| <code>queueId</code> | <code>string</code> | The queue ID of the queue in which you're disassociating from a member. |
| <code>principalId</code> | <code>string</code> | A member's principal ID to disassociate from a queue. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.disassociateMemberFromQueue(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Members.DisassociateMemberFromQueueError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.disassociateMemberFromQueue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Members.DisassociateMemberFromQueueError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFarmMembers(request: Members.ListFarmMembersRequest, options?: RequestOptions): ApiPromise&lt;ListFarmMembersResponse, Members.ListFarmMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the members of a farm.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.listFarmMembers({ farmId: "some example string" });
  // TODO: Handle 'response' of type ListFarmMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Members.ListFarmMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members.listFarmMembers({ farmId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFarmMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.listFarmMembers(request)`

- **OnSuccess**: <code>[ListFarmMembersResponse](src/models/list-farm-members-response.ts)</code>
- **OnError**: throws <code>[Members.ListFarmMembersError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.listFarmMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFarmMembersResponse, Members.ListFarmMembersError&gt;</code>, with `result.value` of type <code>[ListFarmMembersResponse](src/models/list-farm-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFleetMembers(request: Members.ListFleetMembersRequest, options?: RequestOptions): ApiPromise&lt;ListFleetMembersResponse, Members.ListFleetMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists fleet members.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.listFleetMembers({
    farmId: "some example string",
    fleetId: "some example string",
  });
  // TODO: Handle 'response' of type ListFleetMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Members.ListFleetMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members
  .listFleetMembers({ farmId: "some example string", fleetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFleetMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the fleet. |
| <code>fleetId</code> | <code>string</code> | The fleet ID to include on the list. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.listFleetMembers(request)`

- **OnSuccess**: <code>[ListFleetMembersResponse](src/models/list-fleet-members-response.ts)</code>
- **OnError**: throws <code>[Members.ListFleetMembersError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.listFleetMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFleetMembersResponse, Members.ListFleetMembersError&gt;</code>, with `result.value` of type <code>[ListFleetMembersResponse](src/models/list-fleet-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listJobMembers(request: Members.ListJobMembersRequest, options?: RequestOptions): ApiPromise&lt;ListJobMembersResponse, Members.ListJobMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists members on a job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.listJobMembers({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type ListJobMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Members.ListJobMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members
  .listJobMembers({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListJobMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the job to list. |
| <code>queueId</code> | <code>string</code> | The queue ID to include on the list. |
| <code>jobId</code> | <code>string</code> | The job ID to include on the list. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.listJobMembers(request)`

- **OnSuccess**: <code>[ListJobMembersResponse](src/models/list-job-members-response.ts)</code>
- **OnError**: throws <code>[Members.ListJobMembersError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.listJobMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListJobMembersResponse, Members.ListJobMembersError&gt;</code>, with `result.value` of type <code>[ListJobMembersResponse](src/models/list-job-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listQueueMembers(request: Members.ListQueueMembersRequest, options?: RequestOptions): ApiPromise&lt;ListQueueMembersResponse, Members.ListQueueMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the members in a queue.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.listQueueMembers({
    farmId: "some example string",
    queueId: "some example string",
  });
  // TODO: Handle 'response' of type ListQueueMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Members.ListQueueMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members
  .listQueueMembers({ farmId: "some example string", queueId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListQueueMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the queue. |
| <code>queueId</code> | <code>string</code> | The queue ID to include on the list. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.listQueueMembers(request)`

- **OnSuccess**: <code>[ListQueueMembersResponse](src/models/list-queue-members-response.ts)</code>
- **OnError**: throws <code>[Members.ListQueueMembersError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.listQueueMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListQueueMembersResponse, Members.ListQueueMembersError&gt;</code>, with `result.value` of type <code>[ListQueueMembersResponse](src/models/list-queue-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MeteredProducts

> Source: [MeteredProducts](src/resources/metered-products.ts)

<details>
<summary><code>deleteMeteredProduct(request: MeteredProducts.DeleteMeteredProductRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, MeteredProducts.DeleteMeteredProductError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a metered product.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.meteredProducts.deleteMeteredProduct({
    licenseEndpointId: "some example string",
    productId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type MeteredProducts.DeleteMeteredProductError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.meteredProducts
  .deleteMeteredProduct({ licenseEndpointId: "some example string", productId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>licenseEndpointId</code> | <code>string</code> | The ID of the license endpoint from which to remove the metered product. |
| <code>productId</code> | <code>string</code> | The product ID to remove from the license endpoint. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.meteredProducts.deleteMeteredProduct(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[MeteredProducts.DeleteMeteredProductError](src/resources/metered-products.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.meteredProducts.deleteMeteredProduct(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, MeteredProducts.DeleteMeteredProductError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAvailableMeteredProducts(request?: MeteredProducts.ListAvailableMeteredProductsRequest, options?: RequestOptions): ApiPromise&lt;ListAvailableMeteredProductsResponse, MeteredProducts.ListAvailableMeteredProductsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A list of the available metered products.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.meteredProducts.listAvailableMeteredProducts();
  // TODO: Handle 'response' of type ListAvailableMeteredProductsResponse
} catch (err) {
  // TODO: Handle 'err' of type MeteredProducts.ListAvailableMeteredProductsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.meteredProducts.listAvailableMeteredProducts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAvailableMeteredProductsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.meteredProducts.listAvailableMeteredProducts(request)`

- **OnSuccess**: <code>[ListAvailableMeteredProductsResponse](src/models/list-available-metered-products-response.ts)</code>
- **OnError**: throws <code>[MeteredProducts.ListAvailableMeteredProductsError](src/resources/metered-products.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.meteredProducts.listAvailableMeteredProducts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAvailableMeteredProductsResponse, MeteredProducts.ListAvailableMeteredProductsError&gt;</code>, with `result.value` of type <code>[ListAvailableMeteredProductsResponse](src/models/list-available-metered-products-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMeteredProducts(request: MeteredProducts.ListMeteredProductsRequest, options?: RequestOptions): ApiPromise&lt;ListMeteredProductsResponse, MeteredProducts.ListMeteredProductsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists metered products.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.meteredProducts.listMeteredProducts({
    licenseEndpointId: "some example string",
  });
  // TODO: Handle 'response' of type ListMeteredProductsResponse
} catch (err) {
  // TODO: Handle 'err' of type MeteredProducts.ListMeteredProductsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.meteredProducts
  .listMeteredProducts({ licenseEndpointId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMeteredProductsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>licenseEndpointId</code> | <code>string</code> | The license endpoint ID to include on the list of metered products. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.meteredProducts.listMeteredProducts(request)`

- **OnSuccess**: <code>[ListMeteredProductsResponse](src/models/list-metered-products-response.ts)</code>
- **OnError**: throws <code>[MeteredProducts.ListMeteredProductsError](src/resources/metered-products.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.meteredProducts.listMeteredProducts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMeteredProductsResponse, MeteredProducts.ListMeteredProductsError&gt;</code>, with `result.value` of type <code>[ListMeteredProductsResponse](src/models/list-metered-products-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putMeteredProduct(request: MeteredProducts.PutMeteredProductRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, MeteredProducts.PutMeteredProductError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a metered product.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.meteredProducts.putMeteredProduct({
    licenseEndpointId: "some example string",
    productId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type MeteredProducts.PutMeteredProductError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.meteredProducts
  .putMeteredProduct({ licenseEndpointId: "some example string", productId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>licenseEndpointId</code> | <code>string</code> | The license endpoint ID to add to the metered product. |
| <code>productId</code> | <code>string</code> | The product ID to add to the metered product. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.meteredProducts.putMeteredProduct(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[MeteredProducts.PutMeteredProductError](src/resources/metered-products.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.meteredProducts.putMeteredProduct(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, MeteredProducts.PutMeteredProductError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Monitors

> Source: [Monitors](src/resources/monitors.ts)

<details>
<summary><code>createMonitor(request?: Monitors.CreateMonitorRequest, options?: RequestOptions): ApiPromise&lt;CreateMonitorResponse, Monitors.CreateMonitorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Amazon Web Services Deadline Cloud monitor that you can use to view your farms, queues, and fleets. After you submit a job, you can track the progress of the tasks and steps that make up the job, and then download the job's results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.monitors.createMonitor();
  // TODO: Handle 'response' of type CreateMonitorResponse
} catch (err) {
  // TODO: Handle 'err' of type Monitors.CreateMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.monitors.createMonitor().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMonitorResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[Monitors20231012Request](src/models/monitors20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.monitors.createMonitor(request)`

- **OnSuccess**: <code>[CreateMonitorResponse](src/models/create-monitor-response.ts)</code>
- **OnError**: throws <code>[Monitors.CreateMonitorError](src/resources/monitors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.monitors.createMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMonitorResponse, Monitors.CreateMonitorError&gt;</code>, with `result.value` of type <code>[CreateMonitorResponse](src/models/create-monitor-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMonitor(request: Monitors.DeleteMonitorRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Monitors.DeleteMonitorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a Deadline Cloud monitor. After you delete a monitor, you can create a new one and attach farms to the monitor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.monitors.deleteMonitor({ monitorId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Monitors.DeleteMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.monitors.deleteMonitor({ monitorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorId</code> | <code>string</code> | The unique identifier of the monitor to delete. This ID is returned by the CreateMonitor operation, and is included in the response to the GetMonitor operation. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.monitors.deleteMonitor(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Monitors.DeleteMonitorError](src/resources/monitors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.monitors.deleteMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Monitors.DeleteMonitorError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMonitor(request: Monitors.GetMonitorRequest, options?: RequestOptions): ApiPromise&lt;GetMonitorResponse, Monitors.GetMonitorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified monitor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.monitors.getMonitor({ monitorId: "some example string" });
  // TODO: Handle 'response' of type GetMonitorResponse
} catch (err) {
  // TODO: Handle 'err' of type Monitors.GetMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.monitors.getMonitor({ monitorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMonitorResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorId</code> | <code>string</code> | The unique identifier for the monitor. This ID is returned by the CreateMonitor operation. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.monitors.getMonitor(request)`

- **OnSuccess**: <code>[GetMonitorResponse](src/models/get-monitor-response.ts)</code>
- **OnError**: throws <code>[Monitors.GetMonitorError](src/resources/monitors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.monitors.getMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMonitorResponse, Monitors.GetMonitorError&gt;</code>, with `result.value` of type <code>[GetMonitorResponse](src/models/get-monitor-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMonitors(request?: Monitors.ListMonitorsRequest, options?: RequestOptions): ApiPromise&lt;ListMonitorsResponse, Monitors.ListMonitorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of your monitors in Deadline Cloud.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.monitors.listMonitors();
  // TODO: Handle 'response' of type ListMonitorsResponse
} catch (err) {
  // TODO: Handle 'err' of type Monitors.ListMonitorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.monitors.listMonitors().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMonitorsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.monitors.listMonitors(request)`

- **OnSuccess**: <code>[ListMonitorsResponse](src/models/list-monitors-response.ts)</code>
- **OnError**: throws <code>[Monitors.ListMonitorsError](src/resources/monitors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.monitors.listMonitors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMonitorsResponse, Monitors.ListMonitorsError&gt;</code>, with `result.value` of type <code>[ListMonitorsResponse](src/models/list-monitors-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMonitor(request: Monitors.UpdateMonitorRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Monitors.UpdateMonitorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the settings for a Deadline Cloud monitor. You can modify one or all of the settings when you call UpdateMonitor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.monitors.updateMonitor({ monitorId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Monitors.UpdateMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.monitors.updateMonitor({ monitorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorId</code> | <code>string</code> | The unique identifier of the monitor to update. |
| <code>body?</code> | <code>[Monitors20231012RequestUpdateMonitor](src/models/monitors20231012-request-update-monitor.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.monitors.updateMonitor(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Monitors.UpdateMonitorError](src/resources/monitors.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.monitors.updateMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Monitors.UpdateMonitorError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>assumeFleetRoleForRead(request: Operations.AssumeFleetRoleForReadRequest, options?: RequestOptions): ApiPromise&lt;AssumeFleetRoleForReadResponse, Operations.AssumeFleetRoleForReadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get Amazon Web Services credentials from the fleet role. The IAM permissions of the credentials are scoped down to have read-only access.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.assumeFleetRoleForRead({
    farmId: "some example string",
    fleetId: "some example string",
  });
  // TODO: Handle 'response' of type AssumeFleetRoleForReadResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssumeFleetRoleForReadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .assumeFleetRoleForRead({ farmId: "some example string", fleetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssumeFleetRoleForReadResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the fleet's farm. |
| <code>fleetId</code> | <code>string</code> | The fleet ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.assumeFleetRoleForRead(request)`

- **OnSuccess**: <code>[AssumeFleetRoleForReadResponse](src/models/assume-fleet-role-for-read-response.ts)</code>
- **OnError**: throws <code>[Operations.AssumeFleetRoleForReadError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.assumeFleetRoleForRead(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssumeFleetRoleForReadResponse, Operations.AssumeFleetRoleForReadError&gt;</code>, with `result.value` of type <code>[AssumeFleetRoleForReadResponse](src/models/assume-fleet-role-for-read-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>assumeFleetRoleForWorker(request: Operations.AssumeFleetRoleForWorkerRequest, options?: RequestOptions): ApiPromise&lt;AssumeFleetRoleForWorkerResponse, Operations.AssumeFleetRoleForWorkerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get credentials from the fleet role for a worker.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.assumeFleetRoleForWorker({
    farmId: "some example string",
    fleetId: "some example string",
    workerId: "some example string",
  });
  // TODO: Handle 'response' of type AssumeFleetRoleForWorkerResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssumeFleetRoleForWorkerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .assumeFleetRoleForWorker({
    farmId: "some example string",
    fleetId: "some example string",
    workerId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssumeFleetRoleForWorkerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the fleet's farm. |
| <code>fleetId</code> | <code>string</code> | The fleet ID that contains the worker. |
| <code>workerId</code> | <code>string</code> | The ID of the worker assuming the fleet role. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.assumeFleetRoleForWorker(request)`

- **OnSuccess**: <code>[AssumeFleetRoleForWorkerResponse](src/models/assume-fleet-role-for-worker-response.ts)</code>
- **OnError**: throws <code>[Operations.AssumeFleetRoleForWorkerError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.assumeFleetRoleForWorker(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssumeFleetRoleForWorkerResponse, Operations.AssumeFleetRoleForWorkerError&gt;</code>, with `result.value` of type <code>[AssumeFleetRoleForWorkerResponse](src/models/assume-fleet-role-for-worker-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>assumeQueueRoleForRead(request: Operations.AssumeQueueRoleForReadRequest, options?: RequestOptions): ApiPromise&lt;AssumeQueueRoleForReadResponse, Operations.AssumeQueueRoleForReadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets Amazon Web Services credentials from the queue role. The IAM permissions of the credentials are scoped down to have read-only access.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.assumeQueueRoleForRead({
    farmId: "some example string",
    queueId: "some example string",
  });
  // TODO: Handle 'response' of type AssumeQueueRoleForReadResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssumeQueueRoleForReadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .assumeQueueRoleForRead({ farmId: "some example string", queueId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssumeQueueRoleForReadResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm containing the queue. |
| <code>queueId</code> | <code>string</code> | The queue ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.assumeQueueRoleForRead(request)`

- **OnSuccess**: <code>[AssumeQueueRoleForReadResponse](src/models/assume-queue-role-for-read-response.ts)</code>
- **OnError**: throws <code>[Operations.AssumeQueueRoleForReadError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.assumeQueueRoleForRead(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssumeQueueRoleForReadResponse, Operations.AssumeQueueRoleForReadError&gt;</code>, with `result.value` of type <code>[AssumeQueueRoleForReadResponse](src/models/assume-queue-role-for-read-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>assumeQueueRoleForUser(request: Operations.AssumeQueueRoleForUserRequest, options?: RequestOptions): ApiPromise&lt;AssumeQueueRoleForUserResponse, Operations.AssumeQueueRoleForUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows a user to assume a role for a queue.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.assumeQueueRoleForUser({
    farmId: "some example string",
    queueId: "some example string",
  });
  // TODO: Handle 'response' of type AssumeQueueRoleForUserResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssumeQueueRoleForUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .assumeQueueRoleForUser({ farmId: "some example string", queueId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssumeQueueRoleForUserResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the queue that the user assumes the role for. |
| <code>queueId</code> | <code>string</code> | The queue ID of the queue that the user assumes the role for. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.assumeQueueRoleForUser(request)`

- **OnSuccess**: <code>[AssumeQueueRoleForUserResponse](src/models/assume-queue-role-for-user-response.ts)</code>
- **OnError**: throws <code>[Operations.AssumeQueueRoleForUserError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.assumeQueueRoleForUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssumeQueueRoleForUserResponse, Operations.AssumeQueueRoleForUserError&gt;</code>, with `result.value` of type <code>[AssumeQueueRoleForUserResponse](src/models/assume-queue-role-for-user-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>assumeQueueRoleForWorker(request: Operations.AssumeQueueRoleForWorkerRequest, options?: RequestOptions): ApiPromise&lt;AssumeQueueRoleForWorkerResponse, Operations.AssumeQueueRoleForWorkerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows a worker to assume a queue role.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.assumeQueueRoleForWorker({
    farmId: "some example string",
    fleetId: "some example string",
    workerId: "some example string",
    queueId: "some example string",
  });
  // TODO: Handle 'response' of type AssumeQueueRoleForWorkerResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssumeQueueRoleForWorkerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .assumeQueueRoleForWorker({
    farmId: "some example string",
    fleetId: "some example string",
    workerId: "some example string",
    queueId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssumeQueueRoleForWorkerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the worker assuming the queue role. |
| <code>fleetId</code> | <code>string</code> | The fleet ID of the worker assuming the queue role. |
| <code>workerId</code> | <code>string</code> | The worker ID of the worker assuming the queue role. |
| <code>queueId</code> | <code>string</code> | The queue ID of the worker assuming the queue role. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.assumeQueueRoleForWorker(request)`

- **OnSuccess**: <code>[AssumeQueueRoleForWorkerResponse](src/models/assume-queue-role-for-worker-response.ts)</code>
- **OnError**: throws <code>[Operations.AssumeQueueRoleForWorkerError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.assumeQueueRoleForWorker(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssumeQueueRoleForWorkerResponse, Operations.AssumeQueueRoleForWorkerError&gt;</code>, with `result.value` of type <code>[AssumeQueueRoleForWorkerResponse](src/models/assume-queue-role-for-worker-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetJob(request?: Operations.BatchGetJobRequest, options?: RequestOptions): ApiPromise&lt;BatchGetJobResponse, Operations.BatchGetJobApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves multiple jobs in a single request. This is a batch version of the GetJob API. The result of getting each job is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchGetJob({
    body: {
      identifiers: [
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
        },
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-234567890abcdef1234567890abcdef1",
        },
      ],
    },
  });
  // TODO: Handle 'response' of type BatchGetJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetJobApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchGetJob({
    body: {
      identifiers: [
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
        },
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-234567890abcdef1234567890abcdef1",
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[BatchGetJob20231012Request](src/models/batch-get-job20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetJob(request)`

- **OnSuccess**: <code>[BatchGetJobResponse](src/models/batch-get-job-response.ts)</code>
- **OnError**: throws <code>[Operations.BatchGetJobApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetJobResponse, Operations.BatchGetJobApiError&gt;</code>, with `result.value` of type <code>[BatchGetJobResponse](src/models/batch-get-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetJobEntity(request: Operations.BatchGetJobEntityRequest, options?: RequestOptions): ApiPromise&lt;BatchGetJobEntityResponse, Operations.BatchGetJobEntityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get batched job details for a worker.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchGetJobEntity({
    farmId: "some example string",
    fleetId: "some example string",
    workerId: "some example string",
  });
  // TODO: Handle 'response' of type BatchGetJobEntityResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetJobEntityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchGetJobEntity({
    farmId: "some example string",
    fleetId: "some example string",
    workerId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetJobEntityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the worker that's fetching job details. The worker must have an assignment on a job to fetch job details. |
| <code>fleetId</code> | <code>string</code> | The fleet ID of the worker that's fetching job details. The worker must have an assignment on a job to fetch job details. |
| <code>workerId</code> | <code>string</code> | The worker ID of the worker containing the job details to get. |
| <code>body?</code> | <code>[FarmsFleetsWorkersWorkerIdBatchGetJobEntity20231012Request](src/models/farms-fleets-workers-worker-id-batch-get-job-entity20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetJobEntity(request)`

- **OnSuccess**: <code>[BatchGetJobEntityResponse](src/models/batch-get-job-entity-response.ts)</code>
- **OnError**: throws <code>[Operations.BatchGetJobEntityError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetJobEntity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetJobEntityResponse, Operations.BatchGetJobEntityError&gt;</code>, with `result.value` of type <code>[BatchGetJobEntityResponse](src/models/batch-get-job-entity-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetSession(request?: Operations.BatchGetSessionRequest, options?: RequestOptions): ApiPromise&lt;BatchGetSessionResponse, Operations.BatchGetSessionApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves multiple sessions in a single request. This is a batch version of the GetSession API. The result of getting each session is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchGetSession({
    body: {
      identifiers: [
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          sessionId: "session-1234567890abcdef1234567890abcdef",
        },
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          sessionId: "session-234567890abcdef1234567890abcdef1",
        },
      ],
    },
  });
  // TODO: Handle 'response' of type BatchGetSessionResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetSessionApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchGetSession({
    body: {
      identifiers: [
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          sessionId: "session-1234567890abcdef1234567890abcdef",
        },
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          sessionId: "session-234567890abcdef1234567890abcdef1",
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetSessionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[BatchGetSession20231012Request](src/models/batch-get-session20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetSession(request)`

- **OnSuccess**: <code>[BatchGetSessionResponse](src/models/batch-get-session-response.ts)</code>
- **OnError**: throws <code>[Operations.BatchGetSessionApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetSessionResponse, Operations.BatchGetSessionApiError&gt;</code>, with `result.value` of type <code>[BatchGetSessionResponse](src/models/batch-get-session-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetSessionAction(request?: Operations.BatchGetSessionActionRequest, options?: RequestOptions): ApiPromise&lt;BatchGetSessionActionResponse, Operations.BatchGetSessionActionApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves multiple session actions in a single request. This is a batch version of the GetSessionAction API. The result of getting each session action is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchGetSessionAction({
    body: {
      identifiers: [
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          sessionActionId: "sessionaction-1234567890abcdef1234567890abcdef-0",
        },
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          sessionActionId: "sessionaction-1234567890abcdef1234567890abcdef-1",
        },
      ],
    },
  });
  // TODO: Handle 'response' of type BatchGetSessionActionResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetSessionActionApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchGetSessionAction({
    body: {
      identifiers: [
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          sessionActionId: "sessionaction-1234567890abcdef1234567890abcdef-0",
        },
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          sessionActionId: "sessionaction-1234567890abcdef1234567890abcdef-1",
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetSessionActionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[BatchGetSessionAction20231012Request](src/models/batch-get-session-action20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetSessionAction(request)`

- **OnSuccess**: <code>[BatchGetSessionActionResponse](src/models/batch-get-session-action-response.ts)</code>
- **OnError**: throws <code>[Operations.BatchGetSessionActionApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetSessionAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetSessionActionResponse, Operations.BatchGetSessionActionApiError&gt;</code>, with `result.value` of type <code>[BatchGetSessionActionResponse](src/models/batch-get-session-action-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetStep(request?: Operations.BatchGetStepRequest, options?: RequestOptions): ApiPromise&lt;BatchGetStepResponse, Operations.BatchGetStepApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves multiple steps in a single request. This is a batch version of the GetStep API. The result of getting each step is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchGetStep({
    body: {
      identifiers: [
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          stepId: "step-1234567890abcdef1234567890abcdef",
        },
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          stepId: "step-234567890abcdef1234567890abcdef1",
        },
      ],
    },
  });
  // TODO: Handle 'response' of type BatchGetStepResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetStepApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchGetStep({
    body: {
      identifiers: [
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          stepId: "step-1234567890abcdef1234567890abcdef",
        },
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          stepId: "step-234567890abcdef1234567890abcdef1",
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetStepResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[BatchGetStep20231012Request](src/models/batch-get-step20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetStep(request)`

- **OnSuccess**: <code>[BatchGetStepResponse](src/models/batch-get-step-response.ts)</code>
- **OnError**: throws <code>[Operations.BatchGetStepApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetStep(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetStepResponse, Operations.BatchGetStepApiError&gt;</code>, with `result.value` of type <code>[BatchGetStepResponse](src/models/batch-get-step-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetTask(request?: Operations.BatchGetTaskRequest, options?: RequestOptions): ApiPromise&lt;BatchGetTaskResponse, Operations.BatchGetTaskApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves multiple tasks in a single request. This is a batch version of the GetTask API. The result of getting each task is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchGetTask({
    body: {
      identifiers: [
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          stepId: "step-1234567890abcdef1234567890abcdef",
          taskId: "task-1234567890abcdef1234567890abcdef-0",
        },
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          stepId: "step-1234567890abcdef1234567890abcdef",
          taskId: "task-1234567890abcdef1234567890abcdef-1",
        },
      ],
    },
  });
  // TODO: Handle 'response' of type BatchGetTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetTaskApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchGetTask({
    body: {
      identifiers: [
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          stepId: "step-1234567890abcdef1234567890abcdef",
          taskId: "task-1234567890abcdef1234567890abcdef-0",
        },
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          stepId: "step-1234567890abcdef1234567890abcdef",
          taskId: "task-1234567890abcdef1234567890abcdef-1",
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[BatchGetTask20231012Request](src/models/batch-get-task20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetTask(request)`

- **OnSuccess**: <code>[BatchGetTaskResponse](src/models/batch-get-task-response.ts)</code>
- **OnError**: throws <code>[Operations.BatchGetTaskApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetTaskResponse, Operations.BatchGetTaskApiError&gt;</code>, with `result.value` of type <code>[BatchGetTaskResponse](src/models/batch-get-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetWorker(request?: Operations.BatchGetWorkerRequest, options?: RequestOptions): ApiPromise&lt;BatchGetWorkerResponse, Operations.BatchGetWorkerApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves multiple workers in a single request. This is a batch version of the GetWorker API. The result of getting each worker is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchGetWorker({
    body: {
      identifiers: [
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          fleetId: "fleet-1234567890abcdef1234567890abcdef",
          workerId: "worker-1234567890abcdef1234567890abcdef",
        },
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          fleetId: "fleet-1234567890abcdef1234567890abcdef",
          workerId: "worker-234567890abcdef1234567890abcdef1",
        },
      ],
    },
  });
  // TODO: Handle 'response' of type BatchGetWorkerResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetWorkerApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchGetWorker({
    body: {
      identifiers: [
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          fleetId: "fleet-1234567890abcdef1234567890abcdef",
          workerId: "worker-1234567890abcdef1234567890abcdef",
        },
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          fleetId: "fleet-1234567890abcdef1234567890abcdef",
          workerId: "worker-234567890abcdef1234567890abcdef1",
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetWorkerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[BatchGetWorker20231012Request](src/models/batch-get-worker20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetWorker(request)`

- **OnSuccess**: <code>[BatchGetWorkerResponse](src/models/batch-get-worker-response.ts)</code>
- **OnError**: throws <code>[Operations.BatchGetWorkerApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetWorker(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetWorkerResponse, Operations.BatchGetWorkerApiError&gt;</code>, with `result.value` of type <code>[BatchGetWorkerResponse](src/models/batch-get-worker-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchUpdateJob(request?: Operations.BatchUpdateJobRequest, options?: RequestOptions): ApiPromise&lt;BatchUpdateJobResponse, Operations.BatchUpdateJobApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates multiple jobs in a single request. This is a batch version of the UpdateJob API. The result of updating each job is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200. When you change the status of a job to ARCHIVED, the job can't be scheduled or archived. An archived job and its steps and tasks are deleted after 120 days. The job can't be recovered.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchUpdateJob({
    body: {
      jobs: [
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          targetTaskRunStatus: TargetTaskRunStatusBatchUpdateJobItem.Failed,
        },
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-234567890abcdef1234567890abcdef1",
          targetTaskRunStatus: TargetTaskRunStatusBatchUpdateJobItem.Failed,
        },
      ],
    },
  });
  // TODO: Handle 'response' of type BatchUpdateJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchUpdateJobApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchUpdateJob({
    body: {
      jobs: [
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          targetTaskRunStatus: TargetTaskRunStatusBatchUpdateJobItem.Failed,
        },
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-234567890abcdef1234567890abcdef1",
          targetTaskRunStatus: TargetTaskRunStatusBatchUpdateJobItem.Failed,
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchUpdateJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[BatchUpdateJob20231012Request](src/models/batch-update-job20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchUpdateJob(request)`

- **OnSuccess**: <code>[BatchUpdateJobResponse](src/models/batch-update-job-response.ts)</code>
- **OnError**: throws <code>[Operations.BatchUpdateJobApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchUpdateJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchUpdateJobResponse, Operations.BatchUpdateJobApiError&gt;</code>, with `result.value` of type <code>[BatchUpdateJobResponse](src/models/batch-update-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchUpdateTask(request?: Operations.BatchUpdateTaskRequest, options?: RequestOptions): ApiPromise&lt;BatchUpdateTaskResponse, Operations.BatchUpdateTaskApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates multiple tasks in a single request. This is a batch version of the UpdateTask API. The result of updating each task is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchUpdateTask({
    body: {
      tasks: [
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          stepId: "step-1234567890abcdef1234567890abcdef",
          taskId: "task-1234567890abcdef1234567890abcdef-0",
          targetRunStatus: TargetRunStatus.Failed,
        },
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          stepId: "step-1234567890abcdef1234567890abcdef",
          taskId: "task-1234567890abcdef1234567890abcdef-1",
          targetRunStatus: TargetRunStatus.Failed,
        },
      ],
    },
  });
  // TODO: Handle 'response' of type BatchUpdateTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchUpdateTaskApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchUpdateTask({
    body: {
      tasks: [
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          stepId: "step-1234567890abcdef1234567890abcdef",
          taskId: "task-1234567890abcdef1234567890abcdef-0",
          targetRunStatus: TargetRunStatus.Failed,
        },
        {
          farmId: "farm-1234567890abcdef1234567890abcdef",
          queueId: "queue-1234567890abcdef1234567890abcdef",
          jobId: "job-1234567890abcdef1234567890abcdef",
          stepId: "step-1234567890abcdef1234567890abcdef",
          taskId: "task-1234567890abcdef1234567890abcdef-1",
          targetRunStatus: TargetRunStatus.Failed,
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchUpdateTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[BatchUpdateTask20231012Request](src/models/batch-update-task20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchUpdateTask(request)`

- **OnSuccess**: <code>[BatchUpdateTaskResponse](src/models/batch-update-task-response.ts)</code>
- **OnError**: throws <code>[Operations.BatchUpdateTaskApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchUpdateTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchUpdateTaskResponse, Operations.BatchUpdateTaskApiError&gt;</code>, with `result.value` of type <code>[BatchUpdateTaskResponse](src/models/batch-update-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>copyJobTemplate(request: Operations.CopyJobTemplateRequest, options?: RequestOptions): ApiPromise&lt;CopyJobTemplateResponse, Operations.CopyJobTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Copies a job template to an Amazon S3 bucket.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.copyJobTemplate({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type CopyJobTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CopyJobTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .copyJobTemplate({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CopyJobTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID to copy. |
| <code>queueId</code> | <code>string</code> | The queue ID to copy. |
| <code>jobId</code> | <code>string</code> | The job ID to copy. |
| <code>body?</code> | <code>[FarmsQueuesJobsJobIdTemplate20231012Request](src/models/farms-queues-jobs-job-id-template20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.copyJobTemplate(request)`

- **OnSuccess**: <code>[CopyJobTemplateResponse](src/models/copy-job-template-response.ts)</code>
- **OnError**: throws <code>[Operations.CopyJobTemplateError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.copyJobTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CopyJobTemplateResponse, Operations.CopyJobTemplateError&gt;</code>, with `result.value` of type <code>[CopyJobTemplateResponse](src/models/copy-job-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMonitorSettings(request: Operations.GetMonitorSettingsRequest, options?: RequestOptions): ApiPromise&lt;GetMonitorSettingsResponse, Operations.GetMonitorSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the settings for a Deadline Cloud monitor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getMonitorSettings({ monitorId: "some example string" });
  // TODO: Handle 'response' of type GetMonitorSettingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetMonitorSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getMonitorSettings({ monitorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMonitorSettingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorId</code> | <code>string</code> | The unique identifier of the monitor. This ID is returned by the CreateMonitor operation, and is included in the response to the ListMonitors operation. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getMonitorSettings(request)`

- **OnSuccess**: <code>[GetMonitorSettingsResponse](src/models/get-monitor-settings-response.ts)</code>
- **OnError**: throws <code>[Operations.GetMonitorSettingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getMonitorSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMonitorSettingsResponse, Operations.GetMonitorSettingsError&gt;</code>, with `result.value` of type <code>[GetMonitorSettingsResponse](src/models/get-monitor-settings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSessionAction(request: Operations.GetSessionActionRequest, options?: RequestOptions): ApiPromise&lt;GetSessionActionResponse, Operations.GetSessionActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a session action for the job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getSessionAction({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    sessionActionId: "some example string",
  });
  // TODO: Handle 'response' of type GetSessionActionResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSessionActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getSessionAction({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    sessionActionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSessionActionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the session action. |
| <code>queueId</code> | <code>string</code> | The queue ID for the session action. |
| <code>jobId</code> | <code>string</code> | The job ID for the session. |
| <code>sessionActionId</code> | <code>string</code> | The session action ID for the session. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSessionAction(request)`

- **OnSuccess**: <code>[GetSessionActionResponse](src/models/get-session-action-response.ts)</code>
- **OnError**: throws <code>[Operations.GetSessionActionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSessionAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSessionActionResponse, Operations.GetSessionActionError&gt;</code>, with `result.value` of type <code>[GetSessionActionResponse](src/models/get-session-action-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSessionsStatisticsAggregation(request: Operations.GetSessionsStatisticsAggregationRequest, options?: RequestOptions): ApiPromise&lt;GetSessionsStatisticsAggregationResponse, Operations.GetSessionsStatisticsAggregationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a set of statistics for queues or farms. Before you can call the GetSessionStatisticsAggregation operation, you must first call the StartSessionsStatisticsAggregation operation. Statistics are available for 1 hour after you call the StartSessionsStatisticsAggregation operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getSessionsStatisticsAggregation({
    farmId: "some example string",
    aggregationId: "some example string",
  });
  // TODO: Handle 'response' of type GetSessionsStatisticsAggregationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSessionsStatisticsAggregationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getSessionsStatisticsAggregation({ farmId: "some example string", aggregationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSessionsStatisticsAggregationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The identifier of the farm to include in the statistics. This should be the same as the farm ID used in the call to the StartSessionsStatisticsAggregation operation. |
| <code>aggregationId</code> | <code>string</code> | The identifier returned by the StartSessionsStatisticsAggregation operation that identifies the aggregated statistics. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSessionsStatisticsAggregation(request)`

- **OnSuccess**: <code>[GetSessionsStatisticsAggregationResponse](src/models/get-sessions-statistics-aggregation-response.ts)</code>
- **OnError**: throws <code>[Operations.GetSessionsStatisticsAggregationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSessionsStatisticsAggregation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSessionsStatisticsAggregationResponse, Operations.GetSessionsStatisticsAggregationError&gt;</code>, with `result.value` of type <code>[GetSessionsStatisticsAggregationResponse](src/models/get-sessions-statistics-aggregation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listJobParameterDefinitions(request: Operations.ListJobParameterDefinitionsRequest, options?: RequestOptions): ApiPromise&lt;ListJobParameterDefinitionsResponse, Operations.ListJobParameterDefinitionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists parameter definitions of a job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listJobParameterDefinitions({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type ListJobParameterDefinitionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListJobParameterDefinitionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listJobParameterDefinitions({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListJobParameterDefinitionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the job to list. |
| <code>queueId</code> | <code>string</code> | The queue ID to include on the list. |
| <code>jobId</code> | <code>string</code> | The job ID to include on the list. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listJobParameterDefinitions(request)`

- **OnSuccess**: <code>[ListJobParameterDefinitionsResponse](src/models/list-job-parameter-definitions-response.ts)</code>
- **OnError**: throws <code>[Operations.ListJobParameterDefinitionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listJobParameterDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListJobParameterDefinitionsResponse, Operations.ListJobParameterDefinitionsError&gt;</code>, with `result.value` of type <code>[ListJobParameterDefinitionsResponse](src/models/list-job-parameter-definitions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMemberships(request: Operations.ListMembershipsRequest, options?: RequestOptions): ApiPromise&lt;ListMembershipsResponse, Operations.ListMembershipsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the Deadline Cloud resource memberships associated with a specified IAM Identity Center principal, optionally filtered by the requested resource types.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listMemberships({ principalId: "some example string" });
  // TODO: Handle 'response' of type ListMembershipsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListMembershipsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listMemberships({ principalId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMembershipsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>principalId</code> | <code>string</code> | The ID of the IAM Identity Center principal whose Deadline Cloud resource memberships you want to list. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |
| <code>identityStoreId?</code> | <code>string</code> | The identity store ID that contains the principal. This parameter is required for callers that do not use a monitor session. |
| <code>identityCenterRegion?</code> | <code>string</code> | The Region of the IAM Identity Center instance. If not provided, the service defaults to the Amazon Web Services Region in which you make the request. |
| <code>resourceTypes?</code> | <code>[ResourceType](src/models/resource-type.ts)[]</code> | The resource types to include when listing the principal's memberships. If not specified, memberships for all supported resource types are returned. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listMemberships(request)`

- **OnSuccess**: <code>[ListMembershipsResponse](src/models/list-memberships-response.ts)</code>
- **OnError**: throws <code>[Operations.ListMembershipsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listMemberships(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMembershipsResponse, Operations.ListMembershipsError&gt;</code>, with `result.value` of type <code>[ListMembershipsResponse](src/models/list-memberships-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSessionActions(request: Operations.ListSessionActionsRequest, options?: RequestOptions): ApiPromise&lt;ListSessionActionsResponse, Operations.ListSessionActionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists session actions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listSessionActions({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type ListSessionActionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListSessionActionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listSessionActions({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSessionActionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the session actions list. |
| <code>queueId</code> | <code>string</code> | The queue ID for the session actions list. |
| <code>jobId</code> | <code>string</code> | The job ID for the session actions list. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |
| <code>sessionId?</code> | <code>string</code> | The session ID to include on the sessions action list. |
| <code>taskId?</code> | <code>string</code> | The task ID for the session actions list. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listSessionActions(request)`

- **OnSuccess**: <code>[ListSessionActionsResponse](src/models/list-session-actions-response.ts)</code>
- **OnError**: throws <code>[Operations.ListSessionActionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listSessionActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSessionActionsResponse, Operations.ListSessionActionsError&gt;</code>, with `result.value` of type <code>[ListSessionActionsResponse](src/models/list-session-actions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStepConsumers(request: Operations.ListStepConsumersRequest, options?: RequestOptions): ApiPromise&lt;ListStepConsumersResponse, Operations.ListStepConsumersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists step consumers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listStepConsumers({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    stepId: "some example string",
  });
  // TODO: Handle 'response' of type ListStepConsumersResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListStepConsumersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listStepConsumers({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    stepId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListStepConsumersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the list of step consumers. |
| <code>queueId</code> | <code>string</code> | The queue ID for the step consumer. |
| <code>jobId</code> | <code>string</code> | The job ID for the step consumer. |
| <code>stepId</code> | <code>string</code> | The step ID to include on the list. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listStepConsumers(request)`

- **OnSuccess**: <code>[ListStepConsumersResponse](src/models/list-step-consumers-response.ts)</code>
- **OnError**: throws <code>[Operations.ListStepConsumersError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listStepConsumers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListStepConsumersResponse, Operations.ListStepConsumersError&gt;</code>, with `result.value` of type <code>[ListStepConsumersResponse](src/models/list-step-consumers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStepDependencies(request: Operations.ListStepDependenciesRequest, options?: RequestOptions): ApiPromise&lt;ListStepDependenciesResponse, Operations.ListStepDependenciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the dependencies for a step.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listStepDependencies({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    stepId: "some example string",
  });
  // TODO: Handle 'response' of type ListStepDependenciesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListStepDependenciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listStepDependencies({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    stepId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListStepDependenciesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the step dependencies list. |
| <code>queueId</code> | <code>string</code> | The queue ID for the step dependencies list. |
| <code>jobId</code> | <code>string</code> | The job ID for the step dependencies list. |
| <code>stepId</code> | <code>string</code> | The step ID to include on the list. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listStepDependencies(request)`

- **OnSuccess**: <code>[ListStepDependenciesResponse](src/models/list-step-dependencies-response.ts)</code>
- **OnError**: throws <code>[Operations.ListStepDependenciesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listStepDependencies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListStepDependenciesResponse, Operations.ListStepDependenciesError&gt;</code>, with `result.value` of type <code>[ListStepDependenciesResponse](src/models/list-step-dependencies-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startSessionsStatisticsAggregation(request: Operations.StartSessionsStatisticsAggregationRequest, options?: RequestOptions): ApiPromise&lt;StartSessionsStatisticsAggregationResponse, Operations.StartSessionsStatisticsAggregationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts an asynchronous request for getting aggregated statistics about queues and farms. Get the statistics using the GetSessionsStatisticsAggregation operation. You can only have one running aggregation for your Deadline Cloud farm. Call the GetSessionsStatisticsAggregation operation and check the status field to see if an aggregation is running. Statistics are available for 1 hour after you call the StartSessionsStatisticsAggregation operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startSessionsStatisticsAggregation({
    farmId: "some example string",
  });
  // TODO: Handle 'response' of type StartSessionsStatisticsAggregationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartSessionsStatisticsAggregationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startSessionsStatisticsAggregation({ farmId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartSessionsStatisticsAggregationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The identifier of the farm that contains queues or fleets to return statistics for. |
| <code>body?</code> | <code>[FarmsSessionsStatisticsAggregation20231012Request](src/models/farms-sessions-statistics-aggregation20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startSessionsStatisticsAggregation(request)`

- **OnSuccess**: <code>[StartSessionsStatisticsAggregationResponse](src/models/start-sessions-statistics-aggregation-response.ts)</code>
- **OnError**: throws <code>[Operations.StartSessionsStatisticsAggregationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startSessionsStatisticsAggregation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartSessionsStatisticsAggregationResponse, Operations.StartSessionsStatisticsAggregationError&gt;</code>, with `result.value` of type <code>[StartSessionsStatisticsAggregationResponse](src/models/start-sessions-statistics-aggregation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMonitorSettings(request: Operations.UpdateMonitorSettingsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.UpdateMonitorSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the settings for a Deadline Cloud monitor. Keys present in the request are upserted; keys absent are left unchanged. Send an empty string value to delete a key.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateMonitorSettings({
    monitorId: "some example string",
    body: {
      settings: {
        idcApplicationArn: "arn:aws:sso::123456789012:application/ins-1234567890abcdef/apl-1234567890abcdef",
      },
    },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateMonitorSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateMonitorSettings({
    monitorId: "some example string",
    body: {
      settings: {
        idcApplicationArn: "arn:aws:sso::123456789012:application/ins-1234567890abcdef/apl-1234567890abcdef",
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>monitorId</code> | <code>string</code> | The unique identifier of the monitor to update settings for. |
| <code>body?</code> | <code>[MonitorsSettings20231012Request](src/models/monitors-settings20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateMonitorSettings(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.UpdateMonitorSettingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateMonitorSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.UpdateMonitorSettingsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWorkerSchedule(request: Operations.UpdateWorkerScheduleRequest, options?: RequestOptions): ApiPromise&lt;UpdateWorkerScheduleResponse, Operations.UpdateWorkerScheduleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the schedule for a worker.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateWorkerSchedule({
    farmId: "some example string",
    fleetId: "some example string",
    workerId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateWorkerScheduleResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateWorkerScheduleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateWorkerSchedule({
    farmId: "some example string",
    fleetId: "some example string",
    workerId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateWorkerScheduleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID to update. |
| <code>fleetId</code> | <code>string</code> | The fleet ID to update. |
| <code>workerId</code> | <code>string</code> | The worker ID to update. |
| <code>body?</code> | <code>[FarmsFleetsWorkersWorkerIdSchedule20231012Request](src/models/farms-fleets-workers-worker-id-schedule20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateWorkerSchedule(request)`

- **OnSuccess**: <code>[UpdateWorkerScheduleResponse](src/models/update-worker-schedule-response.ts)</code>
- **OnError**: throws <code>[Operations.UpdateWorkerScheduleError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateWorkerSchedule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateWorkerScheduleResponse, Operations.UpdateWorkerScheduleError&gt;</code>, with `result.value` of type <code>[UpdateWorkerScheduleResponse](src/models/update-worker-schedule-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## QueueFleetAssociations

> Source: [QueueFleetAssociations](src/resources/queue-fleet-associations.ts)

<details>
<summary><code>createQueueFleetAssociation(request: QueueFleetAssociations.CreateQueueFleetAssociationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, QueueFleetAssociations.CreateQueueFleetAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an association between a queue and a fleet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queueFleetAssociations.createQueueFleetAssociation({
    farmId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type QueueFleetAssociations.CreateQueueFleetAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queueFleetAssociations
  .createQueueFleetAssociation({ farmId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The ID of the farm that the queue and fleet belong to. |
| <code>body?</code> | <code>[FarmsQueueFleetAssociations20231012Request](src/models/farms-queue-fleet-associations20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queueFleetAssociations.createQueueFleetAssociation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[QueueFleetAssociations.CreateQueueFleetAssociationError](src/resources/queue-fleet-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queueFleetAssociations.createQueueFleetAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, QueueFleetAssociations.CreateQueueFleetAssociationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteQueueFleetAssociation(request: QueueFleetAssociations.DeleteQueueFleetAssociationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, QueueFleetAssociations.DeleteQueueFleetAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a queue-fleet association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queueFleetAssociations.deleteQueueFleetAssociation({
    farmId: "some example string",
    queueId: "some example string",
    fleetId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type QueueFleetAssociations.DeleteQueueFleetAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queueFleetAssociations
  .deleteQueueFleetAssociation({
    farmId: "some example string",
    queueId: "some example string",
    fleetId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm that holds the queue-fleet association. |
| <code>queueId</code> | <code>string</code> | The queue ID of the queue-fleet association. |
| <code>fleetId</code> | <code>string</code> | The fleet ID of the queue-fleet association. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queueFleetAssociations.deleteQueueFleetAssociation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[QueueFleetAssociations.DeleteQueueFleetAssociationError](src/resources/queue-fleet-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queueFleetAssociations.deleteQueueFleetAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, QueueFleetAssociations.DeleteQueueFleetAssociationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getQueueFleetAssociation(request: QueueFleetAssociations.GetQueueFleetAssociationRequest, options?: RequestOptions): ApiPromise&lt;GetQueueFleetAssociationResponse, QueueFleetAssociations.GetQueueFleetAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a queue-fleet association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queueFleetAssociations.getQueueFleetAssociation({
    farmId: "some example string",
    queueId: "some example string",
    fleetId: "some example string",
  });
  // TODO: Handle 'response' of type GetQueueFleetAssociationResponse
} catch (err) {
  // TODO: Handle 'err' of type QueueFleetAssociations.GetQueueFleetAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queueFleetAssociations
  .getQueueFleetAssociation({
    farmId: "some example string",
    queueId: "some example string",
    fleetId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetQueueFleetAssociationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm that contains the queue-fleet association. |
| <code>queueId</code> | <code>string</code> | The queue ID for the queue-fleet association. |
| <code>fleetId</code> | <code>string</code> | The fleet ID for the queue-fleet association. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queueFleetAssociations.getQueueFleetAssociation(request)`

- **OnSuccess**: <code>[GetQueueFleetAssociationResponse](src/models/get-queue-fleet-association-response.ts)</code>
- **OnError**: throws <code>[QueueFleetAssociations.GetQueueFleetAssociationError](src/resources/queue-fleet-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queueFleetAssociations.getQueueFleetAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetQueueFleetAssociationResponse, QueueFleetAssociations.GetQueueFleetAssociationError&gt;</code>, with `result.value` of type <code>[GetQueueFleetAssociationResponse](src/models/get-queue-fleet-association-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listQueueFleetAssociations(request: QueueFleetAssociations.ListQueueFleetAssociationsRequest, options?: RequestOptions): ApiPromise&lt;ListQueueFleetAssociationsResponse, QueueFleetAssociations.ListQueueFleetAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists queue-fleet associations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queueFleetAssociations.listQueueFleetAssociations({
    farmId: "some example string",
  });
  // TODO: Handle 'response' of type ListQueueFleetAssociationsResponse
} catch (err) {
  // TODO: Handle 'err' of type QueueFleetAssociations.ListQueueFleetAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queueFleetAssociations
  .listQueueFleetAssociations({ farmId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListQueueFleetAssociationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the queue-fleet association list. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |
| <code>queueId?</code> | <code>string</code> | The queue ID for the queue-fleet association list. |
| <code>fleetId?</code> | <code>string</code> | The fleet ID for the queue-fleet association list. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queueFleetAssociations.listQueueFleetAssociations(request)`

- **OnSuccess**: <code>[ListQueueFleetAssociationsResponse](src/models/list-queue-fleet-associations-response.ts)</code>
- **OnError**: throws <code>[QueueFleetAssociations.ListQueueFleetAssociationsError](src/resources/queue-fleet-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queueFleetAssociations.listQueueFleetAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListQueueFleetAssociationsResponse, QueueFleetAssociations.ListQueueFleetAssociationsError&gt;</code>, with `result.value` of type <code>[ListQueueFleetAssociationsResponse](src/models/list-queue-fleet-associations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateQueueFleetAssociation(request: QueueFleetAssociations.UpdateQueueFleetAssociationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, QueueFleetAssociations.UpdateQueueFleetAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a queue-fleet association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queueFleetAssociations.updateQueueFleetAssociation({
    farmId: "some example string",
    queueId: "some example string",
    fleetId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type QueueFleetAssociations.UpdateQueueFleetAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queueFleetAssociations
  .updateQueueFleetAssociation({
    farmId: "some example string",
    queueId: "some example string",
    fleetId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID to update. |
| <code>queueId</code> | <code>string</code> | The queue ID to update. |
| <code>fleetId</code> | <code>string</code> | The fleet ID to update. |
| <code>body?</code> | <code>[FarmsQueueFleetAssociationsFleetId20231012Request](src/models/farms-queue-fleet-associations-fleet-id20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queueFleetAssociations.updateQueueFleetAssociation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[QueueFleetAssociations.UpdateQueueFleetAssociationError](src/resources/queue-fleet-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queueFleetAssociations.updateQueueFleetAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, QueueFleetAssociations.UpdateQueueFleetAssociationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## QueueLimitAssociations

> Source: [QueueLimitAssociations](src/resources/queue-limit-associations.ts)

<details>
<summary><code>createQueueLimitAssociation(request: QueueLimitAssociations.CreateQueueLimitAssociationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, QueueLimitAssociations.CreateQueueLimitAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a limit with a particular queue. After the limit is associated, all workers for jobs that specify the limit associated with the queue are subject to the limit. You can't associate two limits with the same amountRequirementName to the same queue.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queueLimitAssociations.createQueueLimitAssociation({
    farmId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type QueueLimitAssociations.CreateQueueLimitAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queueLimitAssociations
  .createQueueLimitAssociation({ farmId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The unique identifier of the farm that contains the queue and limit to associate. |
| <code>body?</code> | <code>[FarmsQueueLimitAssociations20231012Request](src/models/farms-queue-limit-associations20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queueLimitAssociations.createQueueLimitAssociation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[QueueLimitAssociations.CreateQueueLimitAssociationError](src/resources/queue-limit-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queueLimitAssociations.createQueueLimitAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, QueueLimitAssociations.CreateQueueLimitAssociationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteQueueLimitAssociation(request: QueueLimitAssociations.DeleteQueueLimitAssociationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, QueueLimitAssociations.DeleteQueueLimitAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the association between a queue and a limit. You must use the UpdateQueueLimitAssociation operation to set the status to STOP_LIMIT_USAGE_AND_COMPLETE_TASKS or STOP_LIMIT_USAGE_AND_CANCEL_TASKS. The status does not change immediately. Use the GetQueueLimitAssociation operation to see if the status changed to STOPPED before deleting the association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queueLimitAssociations.deleteQueueLimitAssociation({
    farmId: "some example string",
    queueId: "some example string",
    limitId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type QueueLimitAssociations.DeleteQueueLimitAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queueLimitAssociations
  .deleteQueueLimitAssociation({
    farmId: "some example string",
    queueId: "some example string",
    limitId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The unique identifier of the farm that contains the queue and limit to disassociate. |
| <code>queueId</code> | <code>string</code> | The unique identifier of the queue to disassociate. |
| <code>limitId</code> | <code>string</code> | The unique identifier of the limit to disassociate. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queueLimitAssociations.deleteQueueLimitAssociation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[QueueLimitAssociations.DeleteQueueLimitAssociationError](src/resources/queue-limit-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queueLimitAssociations.deleteQueueLimitAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, QueueLimitAssociations.DeleteQueueLimitAssociationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getQueueLimitAssociation(request: QueueLimitAssociations.GetQueueLimitAssociationRequest, options?: RequestOptions): ApiPromise&lt;GetQueueLimitAssociationResponse, QueueLimitAssociations.GetQueueLimitAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a specific association between a queue and a limit.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queueLimitAssociations.getQueueLimitAssociation({
    farmId: "some example string",
    queueId: "some example string",
    limitId: "some example string",
  });
  // TODO: Handle 'response' of type GetQueueLimitAssociationResponse
} catch (err) {
  // TODO: Handle 'err' of type QueueLimitAssociations.GetQueueLimitAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queueLimitAssociations
  .getQueueLimitAssociation({
    farmId: "some example string",
    queueId: "some example string",
    limitId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetQueueLimitAssociationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The unique identifier of the farm that contains the associated queue and limit. |
| <code>queueId</code> | <code>string</code> | The unique identifier of the queue associated with the limit. |
| <code>limitId</code> | <code>string</code> | The unique identifier of the limit associated with the queue. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queueLimitAssociations.getQueueLimitAssociation(request)`

- **OnSuccess**: <code>[GetQueueLimitAssociationResponse](src/models/get-queue-limit-association-response.ts)</code>
- **OnError**: throws <code>[QueueLimitAssociations.GetQueueLimitAssociationError](src/resources/queue-limit-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queueLimitAssociations.getQueueLimitAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetQueueLimitAssociationResponse, QueueLimitAssociations.GetQueueLimitAssociationError&gt;</code>, with `result.value` of type <code>[GetQueueLimitAssociationResponse](src/models/get-queue-limit-association-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listQueueLimitAssociations(request: QueueLimitAssociations.ListQueueLimitAssociationsRequest, options?: RequestOptions): ApiPromise&lt;ListQueueLimitAssociationsResponse, QueueLimitAssociations.ListQueueLimitAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of the associations between queues and limits defined in a farm.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queueLimitAssociations.listQueueLimitAssociations({
    farmId: "some example string",
  });
  // TODO: Handle 'response' of type ListQueueLimitAssociationsResponse
} catch (err) {
  // TODO: Handle 'err' of type QueueLimitAssociations.ListQueueLimitAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queueLimitAssociations
  .listQueueLimitAssociations({ farmId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListQueueLimitAssociationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The unique identifier of the farm that contains the limits and associations. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of associations to return in each page of results. |
| <code>queueId?</code> | <code>string</code> | Specifies that the operation should return only the queue limit associations for the specified queue. If you specify both the queueId and the limitId, only the specified limit is returned if it exists. |
| <code>limitId?</code> | <code>string</code> | Specifies that the operation should return only the queue limit associations for the specified limit. If you specify both the queueId and the limitId, only the specified limit is returned if it exists. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queueLimitAssociations.listQueueLimitAssociations(request)`

- **OnSuccess**: <code>[ListQueueLimitAssociationsResponse](src/models/list-queue-limit-associations-response.ts)</code>
- **OnError**: throws <code>[QueueLimitAssociations.ListQueueLimitAssociationsError](src/resources/queue-limit-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queueLimitAssociations.listQueueLimitAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListQueueLimitAssociationsResponse, QueueLimitAssociations.ListQueueLimitAssociationsError&gt;</code>, with `result.value` of type <code>[ListQueueLimitAssociationsResponse](src/models/list-queue-limit-associations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateQueueLimitAssociation(request: QueueLimitAssociations.UpdateQueueLimitAssociationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, QueueLimitAssociations.UpdateQueueLimitAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the status of the queue. If you set the status to one of the STOP_LIMIT_USAGE* values, there will be a delay before the status transitions to the STOPPED state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queueLimitAssociations.updateQueueLimitAssociation({
    farmId: "some example string",
    queueId: "some example string",
    limitId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type QueueLimitAssociations.UpdateQueueLimitAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queueLimitAssociations
  .updateQueueLimitAssociation({
    farmId: "some example string",
    queueId: "some example string",
    limitId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The unique identifier of the farm that contains the associated queues and limits. |
| <code>queueId</code> | <code>string</code> | The unique identifier of the queue associated to the limit. |
| <code>limitId</code> | <code>string</code> | The unique identifier of the limit associated to the queue. |
| <code>body?</code> | <code>[FarmsQueueLimitAssociationsLimitId20231012Request](src/models/farms-queue-limit-associations-limit-id20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queueLimitAssociations.updateQueueLimitAssociation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[QueueLimitAssociations.UpdateQueueLimitAssociationError](src/resources/queue-limit-associations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queueLimitAssociations.updateQueueLimitAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, QueueLimitAssociations.UpdateQueueLimitAssociationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Queues

> Source: [Queues](src/resources/queues.ts)

<details>
<summary><code>createQueue(request: Queues.CreateQueueRequest, options?: RequestOptions): ApiPromise&lt;CreateQueueResponse, Queues.CreateQueueError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a queue to coordinate the order in which jobs run on a farm. A queue can also specify where to pull resources and indicate where to output completed jobs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queues.createQueue({ farmId: "some example string" });
  // TODO: Handle 'response' of type CreateQueueResponse
} catch (err) {
  // TODO: Handle 'err' of type Queues.CreateQueueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queues.createQueue({ farmId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateQueueResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm to connect to the queue. |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[FarmsQueues20231012Request](src/models/farms-queues20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queues.createQueue(request)`

- **OnSuccess**: <code>[CreateQueueResponse](src/models/create-queue-response.ts)</code>
- **OnError**: throws <code>[Queues.CreateQueueError](src/resources/queues.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queues.createQueue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateQueueResponse, Queues.CreateQueueError&gt;</code>, with `result.value` of type <code>[CreateQueueResponse](src/models/create-queue-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteQueue(request: Queues.DeleteQueueRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Queues.DeleteQueueError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a queue. You can't recover the jobs in a queue if you delete the queue. Deleting the queue also deletes the jobs in that queue.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queues.deleteQueue({
    farmId: "some example string",
    queueId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Queues.DeleteQueueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queues
  .deleteQueue({ farmId: "some example string", queueId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The ID of the farm from which to remove the queue. |
| <code>queueId</code> | <code>string</code> | The queue ID of the queue to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queues.deleteQueue(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Queues.DeleteQueueError](src/resources/queues.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queues.deleteQueue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Queues.DeleteQueueError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getQueue(request: Queues.GetQueueRequest, options?: RequestOptions): ApiPromise&lt;GetQueueResponse, Queues.GetQueueError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a queue.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queues.getQueue({
    farmId: "some example string",
    queueId: "some example string",
  });
  // TODO: Handle 'response' of type GetQueueResponse
} catch (err) {
  // TODO: Handle 'err' of type Queues.GetQueueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queues
  .getQueue({ farmId: "some example string", queueId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetQueueResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm in the queue. |
| <code>queueId</code> | <code>string</code> | The queue ID for the queue to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queues.getQueue(request)`

- **OnSuccess**: <code>[GetQueueResponse](src/models/get-queue-response.ts)</code>
- **OnError**: throws <code>[Queues.GetQueueError](src/resources/queues.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queues.getQueue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetQueueResponse, Queues.GetQueueError&gt;</code>, with `result.value` of type <code>[GetQueueResponse](src/models/get-queue-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listQueues(request: Queues.ListQueuesRequest, options?: RequestOptions): ApiPromise&lt;ListQueuesResponse, Queues.ListQueuesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists queues.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queues.listQueues({ farmId: "some example string" });
  // TODO: Handle 'response' of type ListQueuesResponse
} catch (err) {
  // TODO: Handle 'err' of type Queues.ListQueuesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queues.listQueues({ farmId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListQueuesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the queue. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |
| <code>principalId?</code> | <code>string</code> | The principal IDs to include in the list of queues. |
| <code>status?</code> | <code>[StatusListQueues](src/models/status-list-queues.ts)</code> | The status of the queues listed. ACTIVE–The queues are active. SCHEDULING–The queues are scheduling. SCHEDULING_BLOCKED–The queue scheduling is blocked for these queues. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queues.listQueues(request)`

- **OnSuccess**: <code>[ListQueuesResponse](src/models/list-queues-response.ts)</code>
- **OnError**: throws <code>[Queues.ListQueuesError](src/resources/queues.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queues.listQueues(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListQueuesResponse, Queues.ListQueuesError&gt;</code>, with `result.value` of type <code>[ListQueuesResponse](src/models/list-queues-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateQueue(request: Queues.UpdateQueueRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Queues.UpdateQueueError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a queue.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queues.updateQueue({
    farmId: "some example string",
    queueId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Queues.UpdateQueueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queues
  .updateQueue({ farmId: "some example string", queueId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID to update in the queue. |
| <code>queueId</code> | <code>string</code> | The queue ID to update. |
| <code>xAmzClientToken?</code> | <code>string</code> | The idempotency token to update in the queue. |
| <code>body?</code> | <code>[FarmsQueues20231012RequestUpdateQueue](src/models/farms-queues20231012-request-update-queue.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queues.updateQueue(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Queues.UpdateQueueError](src/resources/queues.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queues.updateQueue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Queues.UpdateQueueError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Search

> Source: [Search](src/resources/search.ts)

<details>
<summary><code>searchJobs(request: Search.SearchJobsRequest, options?: RequestOptions): ApiPromise&lt;SearchJobsResponse, Search.SearchJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Searches for jobs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.search.searchJobs({ farmId: "some example string" });
  // TODO: Handle 'response' of type SearchJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type Search.SearchJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.search.searchJobs({ farmId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the job. |
| <code>body?</code> | <code>[FarmsSearchJobs20231012Request](src/models/farms-search-jobs20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.search.searchJobs(request)`

- **OnSuccess**: <code>[SearchJobsResponse](src/models/search-jobs-response.ts)</code>
- **OnError**: throws <code>[Search.SearchJobsError](src/resources/search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.search.searchJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchJobsResponse, Search.SearchJobsError&gt;</code>, with `result.value` of type <code>[SearchJobsResponse](src/models/search-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchSteps(request: Search.SearchStepsRequest, options?: RequestOptions): ApiPromise&lt;SearchStepsResponse, Search.SearchStepsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Searches for steps.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.search.searchSteps({ farmId: "some example string" });
  // TODO: Handle 'response' of type SearchStepsResponse
} catch (err) {
  // TODO: Handle 'err' of type Search.SearchStepsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.search.searchSteps({ farmId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchStepsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID to use for the step search. |
| <code>body?</code> | <code>[FarmsSearchSteps20231012Request](src/models/farms-search-steps20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.search.searchSteps(request)`

- **OnSuccess**: <code>[SearchStepsResponse](src/models/search-steps-response.ts)</code>
- **OnError**: throws <code>[Search.SearchStepsError](src/resources/search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.search.searchSteps(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchStepsResponse, Search.SearchStepsError&gt;</code>, with `result.value` of type <code>[SearchStepsResponse](src/models/search-steps-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchTasks(request: Search.SearchTasksRequest, options?: RequestOptions): ApiPromise&lt;SearchTasksResponse, Search.SearchTasksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Searches for tasks.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.search.searchTasks({ farmId: "some example string" });
  // TODO: Handle 'response' of type SearchTasksResponse
} catch (err) {
  // TODO: Handle 'err' of type Search.SearchTasksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.search.searchTasks({ farmId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchTasksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the task. |
| <code>body?</code> | <code>[FarmsSearchTasks20231012Request](src/models/farms-search-tasks20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.search.searchTasks(request)`

- **OnSuccess**: <code>[SearchTasksResponse](src/models/search-tasks-response.ts)</code>
- **OnError**: throws <code>[Search.SearchTasksError](src/resources/search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.search.searchTasks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchTasksResponse, Search.SearchTasksError&gt;</code>, with `result.value` of type <code>[SearchTasksResponse](src/models/search-tasks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchWorkers(request: Search.SearchWorkersRequest, options?: RequestOptions): ApiPromise&lt;SearchWorkersResponse, Search.SearchWorkersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Searches for workers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.search.searchWorkers({ farmId: "some example string" });
  // TODO: Handle 'response' of type SearchWorkersResponse
} catch (err) {
  // TODO: Handle 'err' of type Search.SearchWorkersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.search.searchWorkers({ farmId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchWorkersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID in the workers search. |
| <code>body?</code> | <code>[FarmsSearchWorkers20231012Request](src/models/farms-search-workers20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.search.searchWorkers(request)`

- **OnSuccess**: <code>[SearchWorkersResponse](src/models/search-workers-response.ts)</code>
- **OnError**: throws <code>[Search.SearchWorkersError](src/resources/search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.search.searchWorkers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchWorkersResponse, Search.SearchWorkersError&gt;</code>, with `result.value` of type <code>[SearchWorkersResponse](src/models/search-workers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Sessions

> Source: [Sessions](src/resources/sessions.ts)

<details>
<summary><code>getSession(request: Sessions.GetSessionRequest, options?: RequestOptions): ApiPromise&lt;GetSessionResponse, Sessions.GetSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a session.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sessions.getSession({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    sessionId: "some example string",
  });
  // TODO: Handle 'response' of type GetSessionResponse
} catch (err) {
  // TODO: Handle 'err' of type Sessions.GetSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sessions
  .getSession({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    sessionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSessionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the session. |
| <code>queueId</code> | <code>string</code> | The queue ID for the session. |
| <code>jobId</code> | <code>string</code> | The job ID for the session. |
| <code>sessionId</code> | <code>string</code> | The session ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sessions.getSession(request)`

- **OnSuccess**: <code>[GetSessionResponse](src/models/get-session-response.ts)</code>
- **OnError**: throws <code>[Sessions.GetSessionError](src/resources/sessions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sessions.getSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSessionResponse, Sessions.GetSessionError&gt;</code>, with `result.value` of type <code>[GetSessionResponse](src/models/get-session-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSessions(request: Sessions.ListSessionsRequest, options?: RequestOptions): ApiPromise&lt;ListSessionsResponse, Sessions.ListSessionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists sessions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sessions.listSessions({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type ListSessionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Sessions.ListSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sessions
  .listSessions({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSessionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the list of sessions. |
| <code>queueId</code> | <code>string</code> | The queue ID for the list of sessions |
| <code>jobId</code> | <code>string</code> | The job ID for the list of sessions. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sessions.listSessions(request)`

- **OnSuccess**: <code>[ListSessionsResponse](src/models/list-sessions-response.ts)</code>
- **OnError**: throws <code>[Sessions.ListSessionsError](src/resources/sessions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sessions.listSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSessionsResponse, Sessions.ListSessionsError&gt;</code>, with `result.value` of type <code>[ListSessionsResponse](src/models/list-sessions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSessionsForWorker(request: Sessions.ListSessionsForWorkerRequest, options?: RequestOptions): ApiPromise&lt;ListSessionsForWorkerResponse, Sessions.ListSessionsForWorkerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists sessions for a worker.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sessions.listSessionsForWorker({
    farmId: "some example string",
    fleetId: "some example string",
    workerId: "some example string",
  });
  // TODO: Handle 'response' of type ListSessionsForWorkerResponse
} catch (err) {
  // TODO: Handle 'err' of type Sessions.ListSessionsForWorkerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sessions
  .listSessionsForWorker({
    farmId: "some example string",
    fleetId: "some example string",
    workerId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSessionsForWorkerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the session. |
| <code>fleetId</code> | <code>string</code> | The fleet ID for the session. |
| <code>workerId</code> | <code>string</code> | The worker ID for the session. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sessions.listSessionsForWorker(request)`

- **OnSuccess**: <code>[ListSessionsForWorkerResponse](src/models/list-sessions-for-worker-response.ts)</code>
- **OnError**: throws <code>[Sessions.ListSessionsForWorkerError](src/resources/sessions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sessions.listSessionsForWorker(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSessionsForWorkerResponse, Sessions.ListSessionsForWorkerError&gt;</code>, with `result.value` of type <code>[ListSessionsForWorkerResponse](src/models/list-sessions-for-worker-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSession(request: Sessions.UpdateSessionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Sessions.UpdateSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a session.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sessions.updateSession({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    sessionId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Sessions.UpdateSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sessions
  .updateSession({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    sessionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID to update in the session. |
| <code>queueId</code> | <code>string</code> | The queue ID to update in the session. |
| <code>jobId</code> | <code>string</code> | The job ID to update in the session. |
| <code>sessionId</code> | <code>string</code> | The session ID to update. |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[FarmsQueuesJobsJobIdSessionsSessionId20231012Request](src/models/farms-queues-jobs-job-id-sessions-session-id20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sessions.updateSession(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Sessions.UpdateSessionError](src/resources/sessions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sessions.updateSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Sessions.UpdateSessionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Steps

> Source: [Steps](src/resources/steps.ts)

<details>
<summary><code>getStep(request: Steps.GetStepRequest, options?: RequestOptions): ApiPromise&lt;GetStepResponse, Steps.GetStepError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a step.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.steps.getStep({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    stepId: "some example string",
  });
  // TODO: Handle 'response' of type GetStepResponse
} catch (err) {
  // TODO: Handle 'err' of type Steps.GetStepError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.steps
  .getStep({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    stepId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetStepResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the step. |
| <code>queueId</code> | <code>string</code> | The queue ID for the step. |
| <code>jobId</code> | <code>string</code> | The job ID for the step. |
| <code>stepId</code> | <code>string</code> | The step ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.steps.getStep(request)`

- **OnSuccess**: <code>[GetStepResponse](src/models/get-step-response.ts)</code>
- **OnError**: throws <code>[Steps.GetStepError](src/resources/steps.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.steps.getStep(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetStepResponse, Steps.GetStepError&gt;</code>, with `result.value` of type <code>[GetStepResponse](src/models/get-step-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSteps(request: Steps.ListStepsRequest, options?: RequestOptions): ApiPromise&lt;ListStepsResponse, Steps.ListStepsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists steps for a job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.steps.listSteps({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type ListStepsResponse
} catch (err) {
  // TODO: Handle 'err' of type Steps.ListStepsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.steps
  .listSteps({ farmId: "some example string", queueId: "some example string", jobId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListStepsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID to include on the list of steps. |
| <code>queueId</code> | <code>string</code> | The queue ID to include on the list of steps. |
| <code>jobId</code> | <code>string</code> | The job ID to include on the list of steps. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.steps.listSteps(request)`

- **OnSuccess**: <code>[ListStepsResponse](src/models/list-steps-response.ts)</code>
- **OnError**: throws <code>[Steps.ListStepsError](src/resources/steps.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.steps.listSteps(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListStepsResponse, Steps.ListStepsError&gt;</code>, with `result.value` of type <code>[ListStepsResponse](src/models/list-steps-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateStep(request: Steps.UpdateStepRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Steps.UpdateStepError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a step.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.steps.updateStep({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    stepId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Steps.UpdateStepError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.steps
  .updateStep({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    stepId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID to update. |
| <code>queueId</code> | <code>string</code> | The queue ID to update. |
| <code>jobId</code> | <code>string</code> | The job ID to update. |
| <code>stepId</code> | <code>string</code> | The step ID to update. |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[FarmsQueuesJobsJobIdStepsStepId20231012Request](src/models/farms-queues-jobs-job-id-steps-step-id20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.steps.updateStep(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Steps.UpdateStepError](src/resources/steps.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.steps.updateStep(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Steps.UpdateStepError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## StorageProfiles

> Source: [StorageProfiles](src/resources/storage-profiles.ts)

<details>
<summary><code>createStorageProfile(request: StorageProfiles.CreateStorageProfileRequest, options?: RequestOptions): ApiPromise&lt;CreateStorageProfileResponse, StorageProfiles.CreateStorageProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a storage profile that specifies the operating system, file type, and file location of resources used on a farm.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.storageProfiles.createStorageProfile({ farmId: "some example string" });
  // TODO: Handle 'response' of type CreateStorageProfileResponse
} catch (err) {
  // TODO: Handle 'err' of type StorageProfiles.CreateStorageProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.storageProfiles
  .createStorageProfile({ farmId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateStorageProfileResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm to connect to the storage profile. |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[FarmsStorageProfiles20231012Request](src/models/farms-storage-profiles20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.storageProfiles.createStorageProfile(request)`

- **OnSuccess**: <code>[CreateStorageProfileResponse](src/models/create-storage-profile-response.ts)</code>
- **OnError**: throws <code>[StorageProfiles.CreateStorageProfileError](src/resources/storage-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.storageProfiles.createStorageProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateStorageProfileResponse, StorageProfiles.CreateStorageProfileError&gt;</code>, with `result.value` of type <code>[CreateStorageProfileResponse](src/models/create-storage-profile-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteStorageProfile(request: StorageProfiles.DeleteStorageProfileRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, StorageProfiles.DeleteStorageProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a storage profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.storageProfiles.deleteStorageProfile({
    farmId: "some example string",
    storageProfileId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type StorageProfiles.DeleteStorageProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.storageProfiles
  .deleteStorageProfile({ farmId: "some example string", storageProfileId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm from which to remove the storage profile. |
| <code>storageProfileId</code> | <code>string</code> | The storage profile ID of the storage profile to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.storageProfiles.deleteStorageProfile(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[StorageProfiles.DeleteStorageProfileError](src/resources/storage-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.storageProfiles.deleteStorageProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, StorageProfiles.DeleteStorageProfileError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStorageProfile(request: StorageProfiles.GetStorageProfileRequest, options?: RequestOptions): ApiPromise&lt;GetStorageProfileResponse, StorageProfiles.GetStorageProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a storage profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.storageProfiles.getStorageProfile({
    farmId: "some example string",
    storageProfileId: "some example string",
  });
  // TODO: Handle 'response' of type GetStorageProfileResponse
} catch (err) {
  // TODO: Handle 'err' of type StorageProfiles.GetStorageProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.storageProfiles
  .getStorageProfile({ farmId: "some example string", storageProfileId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetStorageProfileResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the storage profile. |
| <code>storageProfileId</code> | <code>string</code> | The storage profile ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.storageProfiles.getStorageProfile(request)`

- **OnSuccess**: <code>[GetStorageProfileResponse](src/models/get-storage-profile-response.ts)</code>
- **OnError**: throws <code>[StorageProfiles.GetStorageProfileError](src/resources/storage-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.storageProfiles.getStorageProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetStorageProfileResponse, StorageProfiles.GetStorageProfileError&gt;</code>, with `result.value` of type <code>[GetStorageProfileResponse](src/models/get-storage-profile-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStorageProfileForQueue(request: StorageProfiles.GetStorageProfileForQueueRequest, options?: RequestOptions): ApiPromise&lt;GetStorageProfileForQueueResponse, StorageProfiles.GetStorageProfileForQueueError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a storage profile for a queue.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.storageProfiles.getStorageProfileForQueue({
    farmId: "some example string",
    queueId: "some example string",
    storageProfileId: "some example string",
  });
  // TODO: Handle 'response' of type GetStorageProfileForQueueResponse
} catch (err) {
  // TODO: Handle 'err' of type StorageProfiles.GetStorageProfileForQueueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.storageProfiles
  .getStorageProfileForQueue({
    farmId: "some example string",
    queueId: "some example string",
    storageProfileId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetStorageProfileForQueueResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the queue in storage profile. |
| <code>queueId</code> | <code>string</code> | The queue ID the queue in the storage profile. |
| <code>storageProfileId</code> | <code>string</code> | The storage profile ID for the storage profile in the queue. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.storageProfiles.getStorageProfileForQueue(request)`

- **OnSuccess**: <code>[GetStorageProfileForQueueResponse](src/models/get-storage-profile-for-queue-response.ts)</code>
- **OnError**: throws <code>[StorageProfiles.GetStorageProfileForQueueError](src/resources/storage-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.storageProfiles.getStorageProfileForQueue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetStorageProfileForQueueResponse, StorageProfiles.GetStorageProfileForQueueError&gt;</code>, with `result.value` of type <code>[GetStorageProfileForQueueResponse](src/models/get-storage-profile-for-queue-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStorageProfiles(request: StorageProfiles.ListStorageProfilesRequest, options?: RequestOptions): ApiPromise&lt;ListStorageProfilesResponse, StorageProfiles.ListStorageProfilesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists storage profiles.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.storageProfiles.listStorageProfiles({ farmId: "some example string" });
  // TODO: Handle 'response' of type ListStorageProfilesResponse
} catch (err) {
  // TODO: Handle 'err' of type StorageProfiles.ListStorageProfilesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.storageProfiles
  .listStorageProfiles({ farmId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListStorageProfilesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the storage profile. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.storageProfiles.listStorageProfiles(request)`

- **OnSuccess**: <code>[ListStorageProfilesResponse](src/models/list-storage-profiles-response.ts)</code>
- **OnError**: throws <code>[StorageProfiles.ListStorageProfilesError](src/resources/storage-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.storageProfiles.listStorageProfiles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListStorageProfilesResponse, StorageProfiles.ListStorageProfilesError&gt;</code>, with `result.value` of type <code>[ListStorageProfilesResponse](src/models/list-storage-profiles-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStorageProfilesForQueue(request: StorageProfiles.ListStorageProfilesForQueueRequest, options?: RequestOptions): ApiPromise&lt;ListStorageProfilesForQueueResponse, StorageProfiles.ListStorageProfilesForQueueError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists storage profiles for a queue.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.storageProfiles.listStorageProfilesForQueue({
    farmId: "some example string",
    queueId: "some example string",
  });
  // TODO: Handle 'response' of type ListStorageProfilesForQueueResponse
} catch (err) {
  // TODO: Handle 'err' of type StorageProfiles.ListStorageProfilesForQueueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.storageProfiles
  .listStorageProfilesForQueue({ farmId: "some example string", queueId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListStorageProfilesForQueueResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the queue's storage profile. |
| <code>queueId</code> | <code>string</code> | The queue ID for the storage profile. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.storageProfiles.listStorageProfilesForQueue(request)`

- **OnSuccess**: <code>[ListStorageProfilesForQueueResponse](src/models/list-storage-profiles-for-queue-response.ts)</code>
- **OnError**: throws <code>[StorageProfiles.ListStorageProfilesForQueueError](src/resources/storage-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.storageProfiles.listStorageProfilesForQueue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListStorageProfilesForQueueResponse, StorageProfiles.ListStorageProfilesForQueueError&gt;</code>, with `result.value` of type <code>[ListStorageProfilesForQueueResponse](src/models/list-storage-profiles-for-queue-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateStorageProfile(request: StorageProfiles.UpdateStorageProfileRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, StorageProfiles.UpdateStorageProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a storage profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.storageProfiles.updateStorageProfile({
    farmId: "some example string",
    storageProfileId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type StorageProfiles.UpdateStorageProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.storageProfiles
  .updateStorageProfile({ farmId: "some example string", storageProfileId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID to update. |
| <code>storageProfileId</code> | <code>string</code> | The storage profile ID to update. |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[FarmsStorageProfiles20231012RequestUpdateStorageProfile](src/models/farms-storage-profiles20231012-request-update-storage-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.storageProfiles.updateStorageProfile(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[StorageProfiles.UpdateStorageProfileError](src/resources/storage-profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.storageProfiles.updateStorageProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, StorageProfiles.UpdateStorageProfileError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists tags for a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The resource ARN to list tags for. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tags a resource using the resource's ARN and desired tags.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource to apply tags to. |
| <code>body?</code> | <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a tag from a resource using the resource's ARN and tag to remove.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource to remove the tag from. |
| <code>tagKeys</code> | <code>string[]</code> | They keys of the tag. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tasks

> Source: [Tasks](src/resources/tasks.ts)

<details>
<summary><code>getTask(request: Tasks.GetTaskRequest, options?: RequestOptions): ApiPromise&lt;GetTaskResponse, Tasks.GetTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a task.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tasks.getTask({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    stepId: "some example string",
    taskId: "some example string",
  });
  // TODO: Handle 'response' of type GetTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type Tasks.GetTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks
  .getTask({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    stepId: "some example string",
    taskId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm connected to the task. |
| <code>queueId</code> | <code>string</code> | The queue ID for the queue connected to the task. |
| <code>jobId</code> | <code>string</code> | The job ID of the job connected to the task. |
| <code>stepId</code> | <code>string</code> | The step ID for the step connected to the task. |
| <code>taskId</code> | <code>string</code> | The task ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.getTask(request)`

- **OnSuccess**: <code>[GetTaskResponse](src/models/get-task-response.ts)</code>
- **OnError**: throws <code>[Tasks.GetTaskError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.getTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetTaskResponse, Tasks.GetTaskError&gt;</code>, with `result.value` of type <code>[GetTaskResponse](src/models/get-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTasks(request: Tasks.ListTasksRequest, options?: RequestOptions): ApiPromise&lt;ListTasksResponse, Tasks.ListTasksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists tasks for a job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tasks.listTasks({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    stepId: "some example string",
  });
  // TODO: Handle 'response' of type ListTasksResponse
} catch (err) {
  // TODO: Handle 'err' of type Tasks.ListTasksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks
  .listTasks({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    stepId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTasksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID connected to the tasks. |
| <code>queueId</code> | <code>string</code> | The queue ID connected to the tasks. |
| <code>jobId</code> | <code>string</code> | The job ID for the tasks. |
| <code>stepId</code> | <code>string</code> | The step ID for the tasks. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.listTasks(request)`

- **OnSuccess**: <code>[ListTasksResponse](src/models/list-tasks-response.ts)</code>
- **OnError**: throws <code>[Tasks.ListTasksError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.listTasks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTasksResponse, Tasks.ListTasksError&gt;</code>, with `result.value` of type <code>[ListTasksResponse](src/models/list-tasks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTask(request: Tasks.UpdateTaskRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tasks.UpdateTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a task.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tasks.updateTask({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    stepId: "some example string",
    taskId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tasks.UpdateTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks
  .updateTask({
    farmId: "some example string",
    queueId: "some example string",
    jobId: "some example string",
    stepId: "some example string",
    taskId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID to update. |
| <code>queueId</code> | <code>string</code> | The queue ID to update. |
| <code>jobId</code> | <code>string</code> | The job ID to update. |
| <code>stepId</code> | <code>string</code> | The step ID to update. |
| <code>taskId</code> | <code>string</code> | The task ID to update. |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[FarmsQueuesJobsJobIdStepsStepIdTasksTaskId20231012Request](src/models/farms-queues-jobs-job-id-steps-step-id-tasks-task-id20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.updateTask(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tasks.UpdateTaskError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.updateTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tasks.UpdateTaskError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Volumes

> Source: [Volumes](src/resources/volumes.ts)

<details>
<summary><code>deleteVolume(request: Volumes.DeleteVolumeRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Volumes.DeleteVolumeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a persistent volume.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.volumes.deleteVolume({
    farmId: "some example string",
    fleetId: "some example string",
    volumeId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Volumes.DeleteVolumeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.volumes
  .deleteVolume({
    farmId: "some example string",
    fleetId: "some example string",
    volumeId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm that contains the fleet. |
| <code>fleetId</code> | <code>string</code> | The fleet ID of the fleet that contains the volume. |
| <code>volumeId</code> | <code>string</code> | The volume ID of the volume to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.volumes.deleteVolume(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Volumes.DeleteVolumeError](src/resources/volumes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.volumes.deleteVolume(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Volumes.DeleteVolumeError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getVolume(request: Volumes.GetVolumeRequest, options?: RequestOptions): ApiPromise&lt;GetVolumeResponse, Volumes.GetVolumeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a persistent volume.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.volumes.getVolume({
    farmId: "some example string",
    fleetId: "some example string",
    volumeId: "some example string",
  });
  // TODO: Handle 'response' of type GetVolumeResponse
} catch (err) {
  // TODO: Handle 'err' of type Volumes.GetVolumeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.volumes
  .getVolume({
    farmId: "some example string",
    fleetId: "some example string",
    volumeId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetVolumeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm that contains the fleet. |
| <code>fleetId</code> | <code>string</code> | The fleet ID of the fleet that contains the volume. |
| <code>volumeId</code> | <code>string</code> | The volume ID of the volume to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.volumes.getVolume(request)`

- **OnSuccess**: <code>[GetVolumeResponse](src/models/get-volume-response.ts)</code>
- **OnError**: throws <code>[Volumes.GetVolumeError](src/resources/volumes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.volumes.getVolume(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetVolumeResponse, Volumes.GetVolumeError&gt;</code>, with `result.value` of type <code>[GetVolumeResponse](src/models/get-volume-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVolumes(request: Volumes.ListVolumesRequest, options?: RequestOptions): ApiPromise&lt;ListVolumesResponse, Volumes.ListVolumesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the persistent volumes in a fleet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.volumes.listVolumes({
    farmId: "some example string",
    fleetId: "some example string",
  });
  // TODO: Handle 'response' of type ListVolumesResponse
} catch (err) {
  // TODO: Handle 'err' of type Volumes.ListVolumesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.volumes
  .listVolumes({ farmId: "some example string", fleetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListVolumesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm that contains the fleet. |
| <code>fleetId</code> | <code>string</code> | The fleet ID of the fleet that contains the volumes. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.volumes.listVolumes(request)`

- **OnSuccess**: <code>[ListVolumesResponse](src/models/list-volumes-response.ts)</code>
- **OnError**: throws <code>[Volumes.ListVolumesError](src/resources/volumes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.volumes.listVolumes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListVolumesResponse, Volumes.ListVolumesError&gt;</code>, with `result.value` of type <code>[ListVolumesResponse](src/models/list-volumes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Workers

> Source: [Workers](src/resources/workers.ts)

<details>
<summary><code>createWorker(request: Workers.CreateWorkerRequest, options?: RequestOptions): ApiPromise&lt;CreateWorkerResponse, Workers.CreateWorkerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a worker. A worker tells your instance how much processing power (vCPU), and memory (GiB) you’ll need to assemble the digital assets held within a particular instance. You can specify certain instance types to use, or let the worker know which instances types to exclude. Deadline Cloud limits the number of workers to less than or equal to the fleet's maximum worker count. The service maintains eventual consistency for the worker count. If you make multiple rapid calls to CreateWorker before the field updates, you might exceed your fleet's maximum worker count. For example, if your maxWorkerCount is 10 and you currently have 9 workers, making two quick CreateWorker calls might successfully create 2 workers instead of 1, resulting in 11 total workers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workers.createWorker({
    farmId: "some example string",
    fleetId: "some example string",
  });
  // TODO: Handle 'response' of type CreateWorkerResponse
} catch (err) {
  // TODO: Handle 'err' of type Workers.CreateWorkerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workers
  .createWorker({ farmId: "some example string", fleetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateWorkerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the farm to connect to the worker. |
| <code>fleetId</code> | <code>string</code> | The fleet ID to connect to the worker. |
| <code>xAmzClientToken?</code> | <code>string</code> | The unique token which the server uses to recognize retries of the same request. |
| <code>body?</code> | <code>[FarmsFleetsWorkers20231012Request](src/models/farms-fleets-workers20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workers.createWorker(request)`

- **OnSuccess**: <code>[CreateWorkerResponse](src/models/create-worker-response.ts)</code>
- **OnError**: throws <code>[Workers.CreateWorkerError](src/resources/workers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workers.createWorker(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateWorkerResponse, Workers.CreateWorkerError&gt;</code>, with `result.value` of type <code>[CreateWorkerResponse](src/models/create-worker-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWorker(request: Workers.DeleteWorkerRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Workers.DeleteWorkerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a worker.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workers.deleteWorker({
    farmId: "some example string",
    fleetId: "some example string",
    workerId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Workers.DeleteWorkerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workers
  .deleteWorker({
    farmId: "some example string",
    fleetId: "some example string",
    workerId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID of the worker to delete. |
| <code>fleetId</code> | <code>string</code> | The fleet ID of the worker to delete. |
| <code>workerId</code> | <code>string</code> | The worker ID of the worker to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workers.deleteWorker(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Workers.DeleteWorkerError](src/resources/workers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workers.deleteWorker(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Workers.DeleteWorkerError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWorker(request: Workers.GetWorkerRequest, options?: RequestOptions): ApiPromise&lt;GetWorkerResponse, Workers.GetWorkerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a worker.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workers.getWorker({
    farmId: "some example string",
    fleetId: "some example string",
    workerId: "some example string",
  });
  // TODO: Handle 'response' of type GetWorkerResponse
} catch (err) {
  // TODO: Handle 'err' of type Workers.GetWorkerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workers
  .getWorker({
    farmId: "some example string",
    fleetId: "some example string",
    workerId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetWorkerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID for the worker. |
| <code>fleetId</code> | <code>string</code> | The fleet ID of the worker. |
| <code>workerId</code> | <code>string</code> | The worker ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workers.getWorker(request)`

- **OnSuccess**: <code>[GetWorkerResponse](src/models/get-worker-response.ts)</code>
- **OnError**: throws <code>[Workers.GetWorkerError](src/resources/workers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workers.getWorker(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetWorkerResponse, Workers.GetWorkerError&gt;</code>, with `result.value` of type <code>[GetWorkerResponse](src/models/get-worker-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWorkers(request: Workers.ListWorkersRequest, options?: RequestOptions): ApiPromise&lt;ListWorkersResponse, Workers.ListWorkersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists workers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workers.listWorkers({
    farmId: "some example string",
    fleetId: "some example string",
  });
  // TODO: Handle 'response' of type ListWorkersResponse
} catch (err) {
  // TODO: Handle 'err' of type Workers.ListWorkersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workers
  .listWorkers({ farmId: "some example string", fleetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListWorkersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID connected to the workers. |
| <code>fleetId</code> | <code>string</code> | The fleet ID of the workers. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null to start from the beginning. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return. Use this parameter with NextToken to get results as a set of sequential pages. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workers.listWorkers(request)`

- **OnSuccess**: <code>[ListWorkersResponse](src/models/list-workers-response.ts)</code>
- **OnError**: throws <code>[Workers.ListWorkersError](src/resources/workers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workers.listWorkers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListWorkersResponse, Workers.ListWorkersError&gt;</code>, with `result.value` of type <code>[ListWorkersResponse](src/models/list-workers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWorker(request: Workers.UpdateWorkerRequest, options?: RequestOptions): ApiPromise&lt;UpdateWorkerResponse, Workers.UpdateWorkerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a worker.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workers.updateWorker({
    farmId: "some example string",
    fleetId: "some example string",
    workerId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateWorkerResponse
} catch (err) {
  // TODO: Handle 'err' of type Workers.UpdateWorkerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workers
  .updateWorker({
    farmId: "some example string",
    fleetId: "some example string",
    workerId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateWorkerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>farmId</code> | <code>string</code> | The farm ID to update. |
| <code>fleetId</code> | <code>string</code> | The fleet ID to update. |
| <code>workerId</code> | <code>string</code> | The worker ID to update. |
| <code>body?</code> | <code>[FarmsFleetsWorkersWorkerId20231012Request](src/models/farms-fleets-workers-worker-id20231012-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workers.updateWorker(request)`

- **OnSuccess**: <code>[UpdateWorkerResponse](src/models/update-worker-response.ts)</code>
- **OnError**: throws <code>[Workers.UpdateWorkerError](src/resources/workers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workers.updateWorker(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateWorkerResponse, Workers.UpdateWorkerError&gt;</code>, with `result.value` of type <code>[UpdateWorkerResponse](src/models/update-worker-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDeadlineCloudError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

