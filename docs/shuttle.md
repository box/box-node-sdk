# ShuttleManager

- [List Shuttle systems](#list-shuttle-systems)
- [Create Shuttle system](#create-shuttle-system)
- [Get Shuttle system by ID](#get-shuttle-system-by-id)
- [Update Shuttle system](#update-shuttle-system)
- [Delete Shuttle system](#delete-shuttle-system)
- [Issue registration token for Windows system](#issue-registration-token-for-windows-system)
- [List Shuttle jobs](#list-shuttle-jobs)
- [Create Shuttle job](#create-shuttle-job)
- [Get Shuttle job by ID](#get-shuttle-job-by-id)
- [Update Shuttle job](#update-shuttle-job)
- [Delete Shuttle job](#delete-shuttle-job)
- [Start Shuttle job](#start-shuttle-job)
- [Stop Shuttle job](#stop-shuttle-job)
- [Prepare migration](#prepare-migration)
- [List Shuttle runs](#list-shuttle-runs)
- [Get Shuttle run by ID](#get-shuttle-run-by-id)
- [List Shuttle job schedules](#list-shuttle-job-schedules)
- [Create Shuttle job schedule](#create-shuttle-job-schedule)
- [Get Shuttle job schedule](#get-shuttle-job-schedule)
- [Update Shuttle job schedule](#update-shuttle-job-schedule)
- [Delete Shuttle job schedule](#delete-shuttle-job-schedule)
- [List Shuttle path mappings](#list-shuttle-path-mappings)
- [Create Shuttle path mapping](#create-shuttle-path-mapping)
- [Get Shuttle path mapping by ID](#get-shuttle-path-mapping-by-id)
- [Update Shuttle path mapping](#update-shuttle-path-mapping)
- [Delete Shuttle path mapping](#delete-shuttle-path-mapping)
- [Create Shuttle path mapping import](#create-shuttle-path-mapping-import)
- [Create Shuttle subject mapping import](#create-shuttle-subject-mapping-import)
- [List Shuttle subject mappings](#list-shuttle-subject-mappings)
- [Create Shuttle subject mapping](#create-shuttle-subject-mapping)
- [Get Shuttle subject mapping by ID](#get-shuttle-subject-mapping-by-id)
- [Update Shuttle subject mapping](#update-shuttle-subject-mapping)
- [Delete Shuttle subject mapping](#delete-shuttle-subject-mapping)
- [List Shuttle discovered subjects](#list-shuttle-discovered-subjects)
- [List Shuttle path entries](#list-shuttle-path-entries)
- [List Shuttle mapping errors](#list-shuttle-mapping-errors)
- [List Shuttle reports](#list-shuttle-reports)
- [Create Shuttle report](#create-shuttle-report)
- [Get Shuttle report by ID](#get-shuttle-report-by-id)

## List Shuttle systems

Returns a paginated list of Shuttle systems accessible to the
authenticated user.

This operation is performed by calling function `getShuttleSystemsV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/get-shuttle-systems/).

<!-- sample get_shuttle_systems_v2026.0 -->

```ts
await client.shuttle.getShuttleSystemsV2026R0();
```

### Arguments

- queryParams `GetShuttleSystemsV2026R0QueryParams`
  - Query parameters of getShuttleSystemsV2026R0 method
- headersInput `GetShuttleSystemsV2026R0HeadersInput`
  - Headers of getShuttleSystemsV2026R0 method
- cancellationToken `undefined | CancellationToken`
  - Token used for request cancellation.

### Returns

This function returns a value of type `ShuttleSystemsV2026R0`.

Returns a paginated list of Shuttle systems.

## Create Shuttle system

Creates a new Shuttle system. Only Windows agent systems can be created
through the public API; other system types must be configured through the
Shuttle application.

This operation is performed by calling function `createShuttleSystemV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/post-shuttle-systems/).

<!-- sample post_shuttle_systems_v2026.0 -->

```ts
await client.shuttle.createShuttleSystemV2026R0({
  name: systemName,
  systemType: 'windows' as ShuttleSystemCreateRequestV2026R0SystemTypeField,
} satisfies ShuttleSystemCreateRequestV2026R0Input);
```

### Arguments

- requestBodyInput `ShuttleSystemCreateRequestV2026R0Input`
  - Request body of createShuttleSystemV2026R0 method
- optionalsInput `CreateShuttleSystemV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleSystemV2026R0`.

Returns the newly created Shuttle system.

## Get Shuttle system by ID

Returns details for a single Shuttle system identified by its ID,
including its type and connection state.

This operation is performed by calling function `getShuttleSystemByIdV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/get-shuttle-systems-id/).

<!-- sample get_shuttle_systems_id_v2026.0 -->

```ts
await client.shuttle.getShuttleSystemByIdV2026R0(createdSystem.id);
```

### Arguments

- shuttleSystemId `string`
  - The unique identifier for the Shuttle system. Example: "6a315c0754833bfc5df067bf"
- optionalsInput `GetShuttleSystemByIdV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleSystemV2026R0`.

Returns the Shuttle system.

## Update Shuttle system

Updates the mutable properties of an existing Shuttle system identified by
its ID. Only the fields supplied in the request body are changed.

This operation is performed by calling function `updateShuttleSystemByIdV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/put-shuttle-systems-id/).

<!-- sample put_shuttle_systems_id_v2026.0 -->

```ts
await client.shuttle.updateShuttleSystemByIdV2026R0(createdSystem.id, {
  name: updatedSystemName,
} satisfies ShuttleSystemUpdateRequestV2026R0);
```

### Arguments

- shuttleSystemId `string`
  - The unique identifier for the Shuttle system. Example: "6a315c0754833bfc5df067bf"
- requestBody `ShuttleSystemUpdateRequestV2026R0`
  - Request body of updateShuttleSystemByIdV2026R0 method
- optionalsInput `UpdateShuttleSystemByIdV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleSystemV2026R0`.

Returns the updated Shuttle system.

## Delete Shuttle system

Permanently deletes the Shuttle system identified by its ID. This does not
affect content that has already been migrated.

This operation is performed by calling function `deleteShuttleSystemByIdV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/delete-shuttle-systems-id/).

<!-- sample delete_shuttle_systems_id_v2026.0 -->

```ts
await client.shuttle.deleteShuttleSystemByIdV2026R0(createdSystem.id);
```

### Arguments

- shuttleSystemId `string`
  - The unique identifier for the Shuttle system. Example: "6a315c0754833bfc5df067bf"
- optionalsInput `DeleteShuttleSystemByIdV2026R0OptionalsInput`

### Returns

This function returns a value of type `undefined`.

Returns an empty response when the Shuttle system was successfully
deleted.

## Issue registration token for Windows system

Issues a new installation token for the Windows Shuttle system identified
by its ID. Paste the returned token into the Windows agent installer to
register the agent with this system.

This operation is performed by calling function `createShuttleSystemIssueRegistrationTokenV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/post-shuttle-systems-id-issue-registration-token/).

<!-- sample post_shuttle_systems_id_issue_registration_token_v2026.0 -->

```ts
await client.shuttle.createShuttleSystemIssueRegistrationTokenV2026R0(
  createdSystem.id,
);
```

### Arguments

- shuttleSystemId `string`
  - The unique identifier for the Shuttle system. Example: "6a315c0754833bfc5df067bf"
- optionalsInput `CreateShuttleSystemIssueRegistrationTokenV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleAgentCredentialsV2026R0`.

Returns the agent installation credentials for the Windows system.

## List Shuttle jobs

Returns a paginated list of Shuttle jobs accessible to the authenticated
user.

This operation is performed by calling function `getShuttleJobsV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/get-shuttle-jobs/).

<!-- sample get_shuttle_jobs_v2026.0 -->

```ts
await client.shuttle.getShuttleJobsV2026R0();
```

### Arguments

- queryParams `GetShuttleJobsV2026R0QueryParams`
  - Query parameters of getShuttleJobsV2026R0 method
- headersInput `GetShuttleJobsV2026R0HeadersInput`
  - Headers of getShuttleJobsV2026R0 method
- cancellationToken `undefined | CancellationToken`
  - Token used for request cancellation.

### Returns

This function returns a value of type `ShuttleJobsV2026R0`.

Returns a paginated list of Shuttle jobs.

## Create Shuttle job

Creates a new Shuttle job that describes a migration from the given source
system into Box.

This operation is performed by calling function `createShuttleJobV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/post-shuttle-jobs/).

<!-- sample post_shuttle_jobs_v2026.0 -->

```ts
await client.shuttle.createShuttleJobV2026R0({
  name: getUuid(),
  jobType: 'transfer' as ShuttleJobCreateRequestV2026R0JobTypeField,
  sourceSystemId: resourceId,
} satisfies ShuttleJobCreateRequestV2026R0);
```

### Arguments

- requestBody `ShuttleJobCreateRequestV2026R0`
  - Request body of createShuttleJobV2026R0 method
- optionalsInput `CreateShuttleJobV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleJobV2026R0`.

Returns the newly created Shuttle job.

## Get Shuttle job by ID

Returns details for a single Shuttle job identified by its ID, including
its current state, mapping-preparation state, and configured source system.

This operation is performed by calling function `getShuttleJobByIdV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/get-shuttle-jobs-id/).

<!-- sample get_shuttle_jobs_id_v2026.0 -->

```ts
await client.shuttle.getShuttleJobByIdV2026R0(resourceId);
```

### Arguments

- shuttleJobId `string`
  - The unique identifier for the Shuttle job. Example: "6a3ba68e810d9156194530a1"
- optionalsInput `GetShuttleJobByIdV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleJobV2026R0`.

Returns the Shuttle job.

## Update Shuttle job

Updates the mutable properties of an existing Shuttle job identified by its
ID. Only the fields supplied in the request body are changed.

This operation is performed by calling function `updateShuttleJobByIdV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/put-shuttle-jobs-id/).

<!-- sample put_shuttle_jobs_id_v2026.0 -->

```ts
await client.shuttle.updateShuttleJobByIdV2026R0(resourceId, {
  name: getUuid(),
} satisfies ShuttleJobUpdateRequestV2026R0);
```

### Arguments

- shuttleJobId `string`
  - The unique identifier for the Shuttle job. Example: "6a3ba68e810d9156194530a1"
- requestBody `ShuttleJobUpdateRequestV2026R0`
  - Request body of updateShuttleJobByIdV2026R0 method
- optionalsInput `UpdateShuttleJobByIdV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleJobV2026R0`.

Returns the updated Shuttle job.

## Delete Shuttle job

Permanently deletes the Shuttle job identified by its ID. This does not
affect content that has already been migrated.

This operation is performed by calling function `deleteShuttleJobByIdV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/delete-shuttle-jobs-id/).

<!-- sample delete_shuttle_jobs_id_v2026.0 -->

```ts
await client.shuttle.deleteShuttleJobByIdV2026R0(resourceId);
```

### Arguments

- shuttleJobId `string`
  - The unique identifier for the Shuttle job. Example: "6a3ba68e810d9156194530a1"
- optionalsInput `DeleteShuttleJobByIdV2026R0OptionalsInput`

### Returns

This function returns a value of type `undefined`.

Returns an empty response when the Shuttle job was successfully deleted.

## Start Shuttle job

Starts the job in the given mode. When no body is provided the job runs in
simulation mode.

This operation is performed by calling function `createShuttleJobStartV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/post-shuttle-jobs-id-start/).

<!-- sample post_shuttle_jobs_id_start_v2026.0 -->

```ts
await client.shuttle.createShuttleJobStartV2026R0(resourceId);
```

### Arguments

- shuttleJobId `string`
  - The unique identifier for the Shuttle job. Example: "6a3ba68e810d9156194530a1"
- optionalsInput `CreateShuttleJobStartV2026R0OptionalsInput`

### Returns

This function returns a value of type `undefined`.

The Shuttle job was accepted and is being started.

## Stop Shuttle job

Stops a running Shuttle job identified by its ID. Any work already in
progress is allowed to finish before the job transitions to a stopped
state.

This operation is performed by calling function `createShuttleJobStopV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/post-shuttle-jobs-id-stop/).

<!-- sample post_shuttle_jobs_id_stop_v2026.0 -->

```ts
await client.shuttle.createShuttleJobStopV2026R0(resourceId);
```

### Arguments

- shuttleJobId `string`
  - The unique identifier for the Shuttle job. Example: "6a3ba68e810d9156194530a1"
- optionalsInput `CreateShuttleJobStopV2026R0OptionalsInput`

### Returns

This function returns a value of type `undefined`.

The Shuttle job was accepted and is being stopped.

## Prepare migration

Validates the configured account and path mappings before a transfer. Only
relevant when account mapping is enabled.

This operation is performed by calling function `createShuttleJobPrepareMigrationV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/post-shuttle-jobs-id-prepare-migration/).

<!-- sample post_shuttle_jobs_id_prepare_migration_v2026.0 -->

```ts
await client.shuttle.createShuttleJobPrepareMigrationV2026R0(resourceId);
```

### Arguments

- shuttleJobId `string`
  - The unique identifier for the Shuttle job. Example: "6a3ba68e810d9156194530a1"
- optionalsInput `CreateShuttleJobPrepareMigrationV2026R0OptionalsInput`

### Returns

This function returns a value of type `undefined`.

The migration preparation was accepted and is being processed.

## List Shuttle runs

Returns a paginated list of runs for the Shuttle job identified by
`job_id`.

This operation is performed by calling function `getShuttleRunsV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/get-shuttle-runs/).

<!-- sample get_shuttle_runs_v2026.0 -->

```ts
await client.shuttle.getShuttleRunsV2026R0({
  jobId: resourceId,
} satisfies GetShuttleRunsV2026R0QueryParams);
```

### Arguments

- queryParams `GetShuttleRunsV2026R0QueryParams`
  - Query parameters of getShuttleRunsV2026R0 method
- optionalsInput `GetShuttleRunsV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleRunsV2026R0`.

Returns a paginated list of Shuttle runs.

## Get Shuttle run by ID

Returns details for a single Shuttle run identified by its ID, including
its mode, state, timing, and transfer statistics.

This operation is performed by calling function `getShuttleRunByIdV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/get-shuttle-runs-id/).

<!-- sample get_shuttle_runs_id_v2026.0 -->

```ts
await client.shuttle.getShuttleRunByIdV2026R0(resourceId);
```

### Arguments

- shuttleRunId `string`
  - The unique identifier for the Shuttle run, in the form `{job_id}:{run_number}`. Example: "6a3ba68e810d9156194530a1:42"
- optionalsInput `GetShuttleRunByIdV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleRunV2026R0`.

Returns the Shuttle run.

## List Shuttle job schedules

Returns a paginated list of schedules for the Shuttle job identified by
`job_id`.

This operation is performed by calling function `getShuttleJobSchedulesV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/get-shuttle-job-schedules/).

<!-- sample get_shuttle_job_schedules_v2026.0 -->

```ts
await client.shuttle.getShuttleJobSchedulesV2026R0({
  jobId: resourceId,
} satisfies GetShuttleJobSchedulesV2026R0QueryParams);
```

### Arguments

- queryParams `GetShuttleJobSchedulesV2026R0QueryParams`
  - Query parameters of getShuttleJobSchedulesV2026R0 method
- optionalsInput `GetShuttleJobSchedulesV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleJobSchedulesV2026R0`.

Returns a paginated list of Shuttle job schedules.

## Create Shuttle job schedule

Creates a schedule that starts runs of the Shuttle job identified by
`job_id`. The schedule starts a run either at a wall-clock time or after
another job's run meets a condition. Schedules cannot start a run in
`scan` mode.

This operation is performed by calling function `createShuttleJobScheduleV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/post-shuttle-job-schedules/).

<!-- sample post_shuttle_job_schedules_v2026.0 -->

```ts
await client.shuttle.createShuttleJobScheduleV2026R0({
  jobId: resourceId,
  runMode: 'transfer' as ShuttleJobScheduleCreateRequestV2026R0RunModeField,
  state: 'paused' as ShuttleJobScheduleCreateRequestV2026R0StateField,
  trigger: new ShuttleJobScheduleTriggerByTimeV2026R0({
    type: 'by_time' as ShuttleJobScheduleTriggerByTimeV2026R0TypeField,
    startAt: '2030-01-01T09:00:00',
    timeZone: 'America/Los_Angeles',
    repeat: 'daily' as ShuttleJobScheduleTriggerByTimeV2026R0RepeatField,
  }),
} satisfies ShuttleJobScheduleCreateRequestV2026R0);
```

### Arguments

- requestBody `ShuttleJobScheduleCreateRequestV2026R0`
  - Request body of createShuttleJobScheduleV2026R0 method
- optionalsInput `CreateShuttleJobScheduleV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleJobScheduleV2026R0`.

Returns the newly created Shuttle job schedule.

## Get Shuttle job schedule

Retrieves the Shuttle job schedule identified by its ID.

This operation is performed by calling function `getShuttleJobScheduleByIdV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/get-shuttle-job-schedules-id/).

<!-- sample get_shuttle_job_schedules_id_v2026.0 -->

```ts
await client.shuttle.getShuttleJobScheduleByIdV2026R0(resourceId);
```

### Arguments

- shuttleJobScheduleId `string`
  - The unique identifier for the Shuttle job schedule. Example: "7c1ba68e810d9156194530b2"
- optionalsInput `GetShuttleJobScheduleByIdV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleJobScheduleV2026R0`.

Returns the Shuttle job schedule.

## Update Shuttle job schedule

Updates the mutable properties of an existing Shuttle job schedule
identified by its ID. Only the fields supplied in the request body are
changed. The owning job cannot be changed.

This operation is performed by calling function `updateShuttleJobScheduleByIdV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/put-shuttle-job-schedules-id/).

<!-- sample put_shuttle_job_schedules_id_v2026.0 -->

```ts
await client.shuttle.updateShuttleJobScheduleByIdV2026R0(resourceId, {
  runMode: 'simulation' as ShuttleJobScheduleUpdateRequestV2026R0RunModeField,
} satisfies ShuttleJobScheduleUpdateRequestV2026R0);
```

### Arguments

- shuttleJobScheduleId `string`
  - The unique identifier for the Shuttle job schedule. Example: "7c1ba68e810d9156194530b2"
- requestBody `ShuttleJobScheduleUpdateRequestV2026R0`
  - Request body of updateShuttleJobScheduleByIdV2026R0 method
- optionalsInput `UpdateShuttleJobScheduleByIdV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleJobScheduleV2026R0`.

Returns the updated Shuttle job schedule.

## Delete Shuttle job schedule

Permanently deletes the Shuttle job schedule identified by its ID. This
does not affect runs that have already started.

This operation is performed by calling function `deleteShuttleJobScheduleByIdV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/delete-shuttle-job-schedules-id/).

<!-- sample delete_shuttle_job_schedules_id_v2026.0 -->

```ts
await client.shuttle.deleteShuttleJobScheduleByIdV2026R0(resourceId);
```

### Arguments

- shuttleJobScheduleId `string`
  - The unique identifier for the Shuttle job schedule. Example: "7c1ba68e810d9156194530b2"
- optionalsInput `DeleteShuttleJobScheduleByIdV2026R0OptionalsInput`

### Returns

This function returns a value of type `undefined`.

Returns an empty response when the Shuttle job schedule was
successfully deleted.

## List Shuttle path mappings

Returns a paginated list of path mappings for the Shuttle job identified
by `job_id`.

This operation is performed by calling function `getShuttlePathMappingsV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/get-shuttle-path-mappings/).

<!-- sample get_shuttle_path_mappings_v2026.0 -->

```ts
await client.shuttle.getShuttlePathMappingsV2026R0({
  jobId: resourceId,
} satisfies GetShuttlePathMappingsV2026R0QueryParams);
```

### Arguments

- queryParams `GetShuttlePathMappingsV2026R0QueryParams`
  - Query parameters of getShuttlePathMappingsV2026R0 method
- optionalsInput `GetShuttlePathMappingsV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttlePathMappingsV2026R0`.

Returns a paginated list of Shuttle path mappings.

## Create Shuttle path mapping

Creates a path mapping that connects a source location on the migrated
system to a destination in Box for the given Shuttle job.

This operation is performed by calling function `createShuttlePathMappingV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/post-shuttle-path-mappings/).

<!-- sample post_shuttle_path_mappings_v2026.0 -->

```ts
await client.shuttle.createShuttlePathMappingV2026R0({
  jobId: resourceId,
  source: new ShuttlePathMappingAccountLocationInputV2026R0({
    type: 'account' as ShuttlePathMappingAccountLocationInputV2026R0TypeField,
    path: '/finance',
    account: {
      email: 'user@example.com',
    } satisfies ShuttlePathMappingAccountInputV2026R0,
  }),
} satisfies ShuttlePathMappingCreateRequestV2026R0);
```

### Arguments

- requestBody `ShuttlePathMappingCreateRequestV2026R0`
  - Request body of createShuttlePathMappingV2026R0 method
- optionalsInput `CreateShuttlePathMappingV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttlePathMappingV2026R0`.

Returns the newly created Shuttle path mapping.

## Get Shuttle path mapping by ID

Returns details for a single Shuttle path mapping identified by its ID,
including the source location and destination, if any.

This operation is performed by calling function `getShuttlePathMappingByIdV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/get-shuttle-path-mappings-id/).

<!-- sample get_shuttle_path_mappings_id_v2026.0 -->

```ts
await client.shuttle.getShuttlePathMappingByIdV2026R0(resourceId);
```

### Arguments

- shuttlePathMappingId `string`
  - The unique identifier for the Shuttle path mapping. Example: "6a3ba7a24ea17bc9461eeacd"
- optionalsInput `GetShuttlePathMappingByIdV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttlePathMappingV2026R0`.

Returns the Shuttle path mapping.

## Update Shuttle path mapping

Updates the mutable properties of an existing Shuttle path mapping
identified by its ID. Only the fields supplied in the request body are
changed.

This operation is performed by calling function `updateShuttlePathMappingByIdV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/put-shuttle-path-mappings-id/).

<!-- sample put_shuttle_path_mappings_id_v2026.0 -->

```ts
await client.shuttle.updateShuttlePathMappingByIdV2026R0(resourceId, {
  isPathSkipped: true,
} satisfies ShuttlePathMappingUpdateRequestV2026R0);
```

### Arguments

- shuttlePathMappingId `string`
  - The unique identifier for the Shuttle path mapping. Example: "6a3ba7a24ea17bc9461eeacd"
- requestBody `ShuttlePathMappingUpdateRequestV2026R0`
  - Request body of updateShuttlePathMappingByIdV2026R0 method
- optionalsInput `UpdateShuttlePathMappingByIdV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttlePathMappingV2026R0`.

Returns the updated Shuttle path mapping.

## Delete Shuttle path mapping

Permanently deletes the Shuttle path mapping identified by its ID. This
does not affect content that has already been migrated.

This operation is performed by calling function `deleteShuttlePathMappingByIdV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/delete-shuttle-path-mappings-id/).

<!-- sample delete_shuttle_path_mappings_id_v2026.0 -->

```ts
await client.shuttle.deleteShuttlePathMappingByIdV2026R0(resourceId);
```

### Arguments

- shuttlePathMappingId `string`
  - The unique identifier for the Shuttle path mapping. Example: "6a3ba7a24ea17bc9461eeacd"
- optionalsInput `DeleteShuttlePathMappingByIdV2026R0OptionalsInput`

### Returns

This function returns a value of type `undefined`.

Returns an empty response when the Shuttle path mapping was
successfully deleted.

## Create Shuttle path mapping import

Accepts a spreadsheet of path mappings, already stored in Box, and replaces
the job's path mappings.
A file that is not a mapping workbook, or that exceeds the size or row
limits (10 MiB Box download limit; 100,000 mapping rows), returns `400`
synchronously and leaves the job unchanged.
An accepted import always replaces every path mapping on the job. When all
rows are valid the workbook is deployed in full. When any row is invalid
the job ends with no path mappings and `mapping_state` becomes
`paths_import_rejected` until the next import or the next manual
path-mapping change. Row problems are listed by
`GET /shuttle_mapping_errors?job_id=…` with category `path_import`, messages
of the form `Row N: …`, at most 500 entries plus one overflow entry.
Validation and deployment are asynchronous after acceptance. Poll
`GET /shuttle_jobs/{shuttle_job_id}` while `mapping_state` is
`importing_paths`. Only one import may be in flight per job.

This operation is performed by calling function `createShuttlePathMappingImportV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/post-shuttle-path-mapping-imports/).

<!-- sample post_shuttle_path_mapping_imports_v2026.0 -->

```ts
await client.shuttle.createShuttlePathMappingImportV2026R0({
  jobId: resourceId,
  fileId: resourceId,
} satisfies ShuttlePathMappingImportCreateRequestV2026R0);
```

### Arguments

- requestBody `ShuttlePathMappingImportCreateRequestV2026R0`
  - Request body of createShuttlePathMappingImportV2026R0 method
- optionalsInput `CreateShuttlePathMappingImportV2026R0OptionalsInput`

### Returns

This function returns a value of type `undefined`.

The import was accepted. Validation and deployment continue
asynchronously. Poll `GET /shuttle_jobs/{shuttle_job_id}` until
`mapping_state` is no longer `importing_paths`. A rejected import ends
with `mapping_state` `paths_import_rejected` and an empty path-mapping
list; a successful import moves on to a later mapping-preparation state
such as `paths_ready` or `ready`.

## Create Shuttle subject mapping import

Accepts a spreadsheet of subject (user and group) mappings, already stored
in Box, and replaces the job's subject mappings.
A file that is not a subject-mapping workbook, or that exceeds the size or
row limits (10 MiB Box download limit; 50,000 mapping rows), returns `400`
synchronously and leaves the job unchanged.
An accepted import always replaces every subject mapping on the job. When
all rows are valid the workbook is deployed in full. When any row is
invalid the job ends with no subject mappings and `mapping_state` becomes
`subjects_import_rejected` until the next import or the next manual
subject-mapping change. Row problems are listed by
`GET /shuttle_mapping_errors?job_id=…` with category `subject_import`,
messages of the form `Row N: …`, at most 500 entries plus one overflow
entry.
Validation and deployment are asynchronous after acceptance. Poll
`GET /shuttle_jobs/{shuttle_job_id}` while `mapping_state` is
`importing_subjects`. Only one import may be in flight per job. The job
must map subjects (`account_mapping` enabled) and its source scan must be
finished; otherwise the request returns `409`.

Expected workbook format (API clients cannot download the UI template):
sheets `Users` and/or `Groups` (a sheet named `Subjects` is also accepted).
Columns are `Source User <Key>`, `Target User <Key>`, `Skip` on `Users`,
and `Source Group <Key>`, `Target Group <Key>`, `Skip` on `Groups`, where
`<Key>` is the primary identifier for that role and system:

- Users: `Email` for most systems; `ID` for `SharePoint` (2007/2010/2013);
  `Name` for Windows (`windows_union`, stored as the user id).
- Groups: `Name` for most systems; `Email` for Google Drive admin groups.
  Source rows for a template can be taken from
  `GET /shuttle_discovered_subjects`.

This operation is performed by calling function `createShuttleSubjectMappingImportV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/post-shuttle-subject-mapping-imports/).

<!-- sample post_shuttle_subject_mapping_imports_v2026.0 -->

```ts
await client.shuttle.createShuttleSubjectMappingImportV2026R0({
  jobId: resourceId,
  fileId: resourceId,
} satisfies ShuttleSubjectMappingImportCreateRequestV2026R0);
```

### Arguments

- requestBody `ShuttleSubjectMappingImportCreateRequestV2026R0`
  - Request body of createShuttleSubjectMappingImportV2026R0 method
- optionalsInput `CreateShuttleSubjectMappingImportV2026R0OptionalsInput`

### Returns

This function returns a value of type `undefined`.

The import was accepted. Validation and deployment continue
asynchronously. Poll `GET /shuttle_jobs/{shuttle_job_id}` until
`mapping_state` is no longer `importing_subjects`. A rejected import
ends with `mapping_state` `subjects_import_rejected` and an empty
subject-mapping list; a successful import moves on to a later
mapping-preparation state such as `mapping_complete` or `ready`.

## List Shuttle subject mappings

Returns a paginated list of subject mappings for the Shuttle job identified
by `job_id`.

This operation is performed by calling function `getShuttleSubjectMappingsV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/get-shuttle-subject-mappings/).

<!-- sample get_shuttle_subject_mappings_v2026.0 -->

```ts
await client.shuttle.getShuttleSubjectMappingsV2026R0({
  jobId: resourceId,
} satisfies GetShuttleSubjectMappingsV2026R0QueryParams);
```

### Arguments

- queryParams `GetShuttleSubjectMappingsV2026R0QueryParams`
  - Query parameters of getShuttleSubjectMappingsV2026R0 method
- optionalsInput `GetShuttleSubjectMappingsV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleSubjectMappingsV2026R0`.

Returns a paginated list of Shuttle subject mappings.

## Create Shuttle subject mapping

Creates a subject mapping that connects a discovered source subject to a
Box user or group for the given Shuttle job.

This operation is performed by calling function `createShuttleSubjectMappingV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/post-shuttle-subject-mappings/).

<!-- sample post_shuttle_subject_mappings_v2026.0 -->

```ts
await client.shuttle.createShuttleSubjectMappingV2026R0({
  jobId: resourceId,
  discoveredSubjectId: resourceId,
} satisfies ShuttleSubjectMappingCreateRequestV2026R0);
```

### Arguments

- requestBody `ShuttleSubjectMappingCreateRequestV2026R0`
  - Request body of createShuttleSubjectMappingV2026R0 method
- optionalsInput `CreateShuttleSubjectMappingV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleSubjectMappingV2026R0`.

Returns the newly created Shuttle subject mapping.

## Get Shuttle subject mapping by ID

Returns details for a single Shuttle subject mapping identified by its ID,
including the source subject and Box target, if any.

This operation is performed by calling function `getShuttleSubjectMappingByIdV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/get-shuttle-subject-mappings-id/).

<!-- sample get_shuttle_subject_mappings_id_v2026.0 -->

```ts
await client.shuttle.getShuttleSubjectMappingByIdV2026R0(resourceId);
```

### Arguments

- shuttleSubjectMappingId `string`
  - The unique identifier for the Shuttle subject mapping. Example: "6a3ba7b12ea17bc9461eeace"
- optionalsInput `GetShuttleSubjectMappingByIdV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleSubjectMappingV2026R0`.

Returns the Shuttle subject mapping.

## Update Shuttle subject mapping

Updates the mutable properties of an existing Shuttle subject mapping
identified by its ID. Only the fields supplied in the request body are
changed.

This operation is performed by calling function `updateShuttleSubjectMappingByIdV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/put-shuttle-subject-mappings-id/).

<!-- sample put_shuttle_subject_mappings_id_v2026.0 -->

```ts
await client.shuttle.updateShuttleSubjectMappingByIdV2026R0(resourceId, {
  isSubjectSkipped: true,
} satisfies ShuttleSubjectMappingUpdateRequestV2026R0);
```

### Arguments

- shuttleSubjectMappingId `string`
  - The unique identifier for the Shuttle subject mapping. Example: "6a3ba7b12ea17bc9461eeace"
- requestBody `ShuttleSubjectMappingUpdateRequestV2026R0`
  - Request body of updateShuttleSubjectMappingByIdV2026R0 method
- optionalsInput `UpdateShuttleSubjectMappingByIdV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleSubjectMappingV2026R0`.

Returns the updated Shuttle subject mapping.

## Delete Shuttle subject mapping

Permanently deletes the Shuttle subject mapping identified by its ID.

This operation is performed by calling function `deleteShuttleSubjectMappingByIdV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/delete-shuttle-subject-mappings-id/).

<!-- sample delete_shuttle_subject_mappings_id_v2026.0 -->

```ts
await client.shuttle.deleteShuttleSubjectMappingByIdV2026R0(resourceId);
```

### Arguments

- shuttleSubjectMappingId `string`
  - The unique identifier for the Shuttle subject mapping. Example: "6a3ba7b12ea17bc9461eeace"
- optionalsInput `DeleteShuttleSubjectMappingByIdV2026R0OptionalsInput`

### Returns

This function returns a value of type `undefined`.

Returns an empty response when the Shuttle subject mapping was
successfully deleted.

## List Shuttle discovered subjects

Returns a paginated list of subjects discovered on the source system for
the Shuttle job identified by `job_id`.

This operation is performed by calling function `getShuttleDiscoveredSubjectsV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/get-shuttle-discovered-subjects/).

<!-- sample get_shuttle_discovered_subjects_v2026.0 -->

```ts
await client.shuttle.getShuttleDiscoveredSubjectsV2026R0({
  jobId: resourceId,
} satisfies GetShuttleDiscoveredSubjectsV2026R0QueryParams);
```

### Arguments

- queryParams `GetShuttleDiscoveredSubjectsV2026R0QueryParams`
  - Query parameters of getShuttleDiscoveredSubjectsV2026R0 method
- optionalsInput `GetShuttleDiscoveredSubjectsV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleDiscoveredSubjectsV2026R0`.

Returns a paginated list of discovered subjects.

## List Shuttle path entries

Returns a paginated list of source or target path entries for a Shuttle
job. Call with only `job_id` and `side` to list the roots, then browse one
level at a time using `path`, `path_id`, or both. Each entry includes
`path`, `path_id`, `is_directory`, and a `scope` object (`account` or
`shared_space`) so a mapping can be created from that row without extra
browse state. Valid values depend on the selected system.

This operation is performed by calling function `getShuttlePathEntriesV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/get-shuttle-path-entries/).

<!-- sample get_shuttle_path_entries_v2026.0 -->

```ts
await client.shuttle.getShuttlePathEntriesV2026R0({
  jobId: resourceId,
  side: 'source' as GetShuttlePathEntriesV2026R0QueryParamsSideField,
} satisfies GetShuttlePathEntriesV2026R0QueryParams);
```

### Arguments

- queryParams `GetShuttlePathEntriesV2026R0QueryParams`
  - Query parameters of getShuttlePathEntriesV2026R0 method
- optionalsInput `GetShuttlePathEntriesV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttlePathEntriesV2026R0`.

Returns a paginated list of Shuttle path entries.

## List Shuttle mapping errors

Returns a paginated list of mapping errors for a Shuttle job. Only the latest
record for each error is returned. The revision field identifies the mapping
revision in which that error was generated.

This operation is performed by calling function `getShuttleMappingErrorsV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/get-shuttle-mapping-errors/).

<!-- sample get_shuttle_mapping_errors_v2026.0 -->

```ts
await client.shuttle.getShuttleMappingErrorsV2026R0({
  jobId: resourceId,
} satisfies GetShuttleMappingErrorsV2026R0QueryParams);
```

### Arguments

- queryParams `GetShuttleMappingErrorsV2026R0QueryParams`
  - Query parameters of getShuttleMappingErrorsV2026R0 method
- optionalsInput `GetShuttleMappingErrorsV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleMappingErrorsV2026R0`.

Returns a paginated list of Shuttle mapping errors.

## List Shuttle reports

Returns a paginated list of reports generated for the Shuttle run
identified by `run_id`.

This operation is performed by calling function `getShuttleReportsV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/get-shuttle-reports/).

<!-- sample get_shuttle_reports_v2026.0 -->

```ts
await client.shuttle.getShuttleReportsV2026R0({
  runId: resourceId,
} satisfies GetShuttleReportsV2026R0QueryParams);
```

### Arguments

- queryParams `GetShuttleReportsV2026R0QueryParams`
  - Query parameters of getShuttleReportsV2026R0 method
- optionalsInput `GetShuttleReportsV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleReportsV2026R0`.

Returns a paginated list of Shuttle reports.

## Create Shuttle report

Requests asynchronous generation of a report for a Shuttle run. The
report is returned immediately in `pending` or `processing` status.
Poll `GET /shuttle_reports/{shuttle_report_id}` while `status` is
`pending` or `processing`. Stop when `status` is `complete`, `failed`,
`canceled`, or `unknown`. Repeating this request with the same
parameters reuses the existing report instead of creating a duplicate.

This operation is performed by calling function `createShuttleReportV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/post-shuttle-reports/).

<!-- sample post_shuttle_reports_v2026.0 -->

```ts
await client.shuttle.createShuttleReportV2026R0({
  runId: resourceId,
  format: 'csv' as ShuttleReportCreateRequestV2026R0FormatField,
  sections: ['transfer_overview'],
} satisfies ShuttleReportCreateRequestV2026R0);
```

### Arguments

- requestBody `ShuttleReportCreateRequestV2026R0`
  - Request body of createShuttleReportV2026R0 method
- optionalsInput `CreateShuttleReportV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleReportV2026R0`.

The report was accepted for generation. Returns the Shuttle report;
generation continues asynchronously. Repeating this request with the
same parameters reuses the existing report instead of creating a
duplicate.

## Get Shuttle report by ID

Returns details for a single Shuttle report identified by its ID,
including generation status and, once generation finishes, the Box
output reference.

This operation is performed by calling function `getShuttleReportByIdV2026R0`.

See the endpoint docs at
[API Reference](https://developer.box.com/reference/v2026.0/get-shuttle-reports-id/).

<!-- sample get_shuttle_reports_id_v2026.0 -->

```ts
await client.shuttle.getShuttleReportByIdV2026R0(resourceId);
```

### Arguments

- shuttleReportId `string`
  - The unique identifier for the Shuttle report. Example: "6a3ba8d14f2c91e8370b4d12"
- optionalsInput `GetShuttleReportByIdV2026R0OptionalsInput`

### Returns

This function returns a value of type `ShuttleReportV2026R0`.

Returns the Shuttle report.
