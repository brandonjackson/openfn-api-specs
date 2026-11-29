# Salesforce REST API (salesforce) v67.0

<!-- derived from openapi.json by `pnpm specs index salesforce` — do not edit by hand -->

base: https://{myDomain}.my.salesforce.com | auth: http/bearer, oauth2 (authorizationCode) | 337 operations in 44 resources

Each line is `METHOD /path — operationId: summary`. For a request body, parameters or response shape, look the operationId up in `openapi.json`; for the objects an operation returns, see `data-schemas/index.json`.

## Actions
- GET /services/data/v{version}/actions — listInvocableActions: List the invocable action groups
- HEAD /services/data/v{version}/actions — headInvocableActions: Return headers for the actions resource
- GET /services/data/v{version}/actions/custom — listCustomInvocableActions: List custom invocable actions
- HEAD /services/data/v{version}/actions/custom — headCustomInvocableActions: Return headers for the custom actions resource
- GET /services/data/v{version}/actions/custom/{actionType} — listCustomInvocableActionsOfType: List the custom invocable actions of one type
- HEAD /services/data/v{version}/actions/custom/{actionType} — headCustomInvocableActionsOfType: Return headers for the custom invocable actions of one type
- GET /services/data/v{version}/actions/custom/{actionType}/{actionName} — describeCustomInvocableAction: Describe a custom invocable action
- POST /services/data/v{version}/actions/custom/{actionType}/{actionName} — invokeCustomInvocableAction: Invoke a custom invocable action
- HEAD /services/data/v{version}/actions/custom/{actionType}/{actionName} — headCustomInvocableAction: Return headers for a custom invocable action
- GET /services/data/v{version}/actions/standard — listStandardInvocableActions: List standard invocable actions
- HEAD /services/data/v{version}/actions/standard — headStandardInvocableActions: Return headers for the standard actions resource
- GET /services/data/v{version}/actions/standard/{actionName} — describeStandardInvocableAction: Describe a standard invocable action
- POST /services/data/v{version}/actions/standard/{actionName} — invokeStandardInvocableAction: Invoke a standard invocable action
- HEAD /services/data/v{version}/actions/standard/{actionName} — headStandardInvocableAction: Return headers for a standard invocable action

## Analytics Download
- GET /analytics/download/{assetType}/{assetId}.{downloadType} — analyticsDownloadAsset: Download an analytics asset as an image or PDF

## Analytics Folders
- GET /services/data/v{version}/folders — analyticsListFolders: List report and dashboard folders
- POST /services/data/v{version}/folders — analyticsCreateFolder: Create a report or dashboard folder
- GET /services/data/v{version}/folders/{folderId} — analyticsGetFolder: Get a folder
- PATCH /services/data/v{version}/folders/{folderId} — analyticsUpdateFolder: Update a folder
- DELETE /services/data/v{version}/folders/{folderId} — analyticsDeleteFolder: Delete a folder
- GET /services/data/v{version}/folders/{folderId}/children — analyticsListFolderChildren: List child folders
- GET /services/data/v{version}/folders/{folderId}/share-recipients — analyticsListFolderShareRecipients: List folder share recipients
- GET /services/data/v{version}/folders/{folderId}/shares — analyticsListFolderShares: List folder shares
- POST /services/data/v{version}/folders/{folderId}/shares — analyticsAddFolderShares: Add folder shares
- PUT /services/data/v{version}/folders/{folderId}/shares — analyticsReplaceFolderShares: Replace folder shares
- GET /services/data/v{version}/folders/{folderId}/shares/{shareId} — analyticsGetFolderShare: Get a folder share
- PATCH /services/data/v{version}/folders/{folderId}/shares/{shareId} — analyticsUpdateFolderShare: Update a folder share
- DELETE /services/data/v{version}/folders/{folderId}/shares/{shareId} — analyticsDeleteFolderShare: Delete a folder share

## Analytics Notifications
- GET /services/data/v{version}/analytics/notifications — analyticsListNotifications: List analytics notifications
- POST /services/data/v{version}/analytics/notifications — analyticsCreateNotification: Create an analytics notification
- GET /services/data/v{version}/analytics/notifications/limits — analyticsGetNotificationLimits: Get analytics notification limits
- GET /services/data/v{version}/analytics/notifications/{notificationId} — analyticsGetNotification: Get an analytics notification
- PUT /services/data/v{version}/analytics/notifications/{notificationId} — analyticsUpdateNotification: Save changes to an analytics notification
- DELETE /services/data/v{version}/analytics/notifications/{notificationId} — analyticsDeleteNotification: Delete an analytics notification

## Auth
- GET /id/{orgId}/{userId} — getIdentity: Get the identity of the signed-in user
- POST /services/Soap/u/{version} — soapLogin: Log in with username and password (SOAP partner API)
- GET /services/oauth2/authorize — oauthAuthorize: Start an OAuth authorization (browser redirect)
- POST /services/oauth2/introspect — oauthIntrospect: Introspect a token
- GET /services/oauth2/revoke — oauthRevokeGet: Revoke a token (GET)
- POST /services/oauth2/revoke — oauthRevoke: Revoke a token
- POST /services/oauth2/token — oauthToken: Request an OAuth access token
- GET /services/oauth2/userinfo — oauthUserInfo: Get the signed-in user's OpenID Connect claims
- POST /services/oauth2/userinfo — oauthUserInfoPost: Get the signed-in user's OpenID Connect claims (POST)

## Bulk API
- POST /services/async/{version}/job — createBulkJob: Create a Bulk API (1.0) job
- GET /services/async/{version}/job/{jobId} — getBulkJob: Get a Bulk API (1.0) job
- POST /services/async/{version}/job/{jobId} — updateBulkJob: Close or abort a Bulk API (1.0) job
- GET /services/async/{version}/job/{jobId}/batch — listBulkBatches: List every batch in a job
- POST /services/async/{version}/job/{jobId}/batch — createBulkBatch: Add a batch of records to a job
- GET /services/async/{version}/job/{jobId}/batch/{batchId} — getBulkBatch: Get information about a batch
- GET /services/async/{version}/job/{jobId}/batch/{batchId}/request — getBulkBatchRequest: Download the data a batch was created with
- GET /services/async/{version}/job/{jobId}/batch/{batchId}/result — getBulkBatchResults: Download a batch’s per-record results

## Bulk API 2.0
- GET /services/data/v{version}/jobs/ingest — listIngestJobs: List Bulk API 2.0 ingest jobs
- POST /services/data/v{version}/jobs/ingest — createIngestJob: Create a Bulk API 2.0 ingest job
- GET /services/data/v{version}/jobs/ingest/{jobId} — getIngestJob: Get information about an ingest job
- PATCH /services/data/v{version}/jobs/ingest/{jobId} — updateIngestJobState: Close or abort an ingest job
- DELETE /services/data/v{version}/jobs/ingest/{jobId} — deleteIngestJob: Delete an ingest job
- PUT /services/data/v{version}/jobs/ingest/{jobId}/batches — uploadIngestJobData: Upload the CSV data for an ingest job
- GET /services/data/v{version}/jobs/ingest/{jobId}/failedResults — getIngestJobFailedResults: Download the records an ingest job failed to process
- GET /services/data/v{version}/jobs/ingest/{jobId}/successfulResults — getIngestJobSuccessfulResults: Download the records an ingest job processed successfully
- GET /services/data/v{version}/jobs/ingest/{jobId}/unprocessedrecords — getIngestJobUnprocessedRecords: Download the records an ingest job never processed
- GET /services/data/v{version}/jobs/query — listQueryJobs: List Bulk API 2.0 query jobs
- POST /services/data/v{version}/jobs/query — createQueryJob: Create a Bulk API 2.0 query job
- GET /services/data/v{version}/jobs/query/{queryJobId} — getQueryJob: Get information about a query job
- PATCH /services/data/v{version}/jobs/query/{queryJobId} — updateQueryJobState: Abort a query job
- DELETE /services/data/v{version}/jobs/query/{queryJobId} — deleteQueryJob: Delete a query job
- GET /services/data/v{version}/jobs/query/{queryJobId}/resultPages — getQueryJobResultPages: Get locators for fetching a query job’s results in parallel
- GET /services/data/v{version}/jobs/query/{queryJobId}/results — getQueryJobResults: Download the results of a completed query job

## Composite
- GET /services/data/v{version}/composite — listCompositeResources: List the available composite resources
- POST /services/data/v{version}/composite — composite: Run up to 25 subrequests in a single call
- POST /services/data/v{version}/composite/batch — compositeBatch: Run up to 25 independent subrequests in a single call
- POST /services/data/v{version}/composite/graph — compositeGraph: Run up to 500 subrequests as independently committed graphs
- GET /services/data/v{version}/composite/sobjects — getRecordCollection: Get up to 2000 records of one object by id
- POST /services/data/v{version}/composite/sobjects — createRecordCollection: Create up to 200 records in a single call
- PATCH /services/data/v{version}/composite/sobjects — updateRecordCollection: Update up to 200 records in a single call
- DELETE /services/data/v{version}/composite/sobjects — deleteRecordCollection: Delete up to 200 records in a single call
- POST /services/data/v{version}/composite/sobjects/{sObjectName} — getRecordCollectionByPost: Get records of one object by posting a list of ids
- PATCH /services/data/v{version}/composite/sobjects/{sObjectName}/{externalIdFieldName} — upsertRecordCollection: Upsert up to 200 records by external id
- POST /services/data/v{version}/composite/tree/{sObjectName} — createSObjectTree: Create one or more record trees in a single call

## Consent
- GET /services/data/v{version}/consent/action/portability — getPortabilityRequestStatus: Get the status of a portability request
- POST /services/data/v{version}/consent/action/portability — createPortabilityRequest: Compile data for a portability request
- GET /services/data/v{version}/consent/action/{action} — getConsent: Compile consent settings for an action
- POST /services/data/v{version}/consent/dsr/rtp/execute — executeConsentWrite: Write consent settings across the objects that track them
- GET /services/data/v{version}/consent/multiaction — getMultiActionConsent: Compile consent settings for several actions

## Dashboards
- GET /services/data/v{version}/analytics/dashboards — analyticsListDashboards: List recently used dashboards
- POST /services/data/v{version}/analytics/dashboards — analyticsCloneDashboard: Clone a dashboard
- GET /services/data/v{version}/analytics/dashboards/{dashboardId} — analyticsGetDashboardResults: Get dashboard results
- POST /services/data/v{version}/analytics/dashboards/{dashboardId} — analyticsGetDashboardComponents: Get details about dashboard components
- PUT /services/data/v{version}/analytics/dashboards/{dashboardId} — analyticsRefreshDashboard: Refresh a dashboard
- PATCH /services/data/v{version}/analytics/dashboards/{dashboardId} — analyticsSaveDashboard: Save a dashboard
- DELETE /services/data/v{version}/analytics/dashboards/{dashboardId} — analyticsDeleteDashboard: Delete a dashboard
- GET /services/data/v{version}/analytics/dashboards/{dashboardId}/describe — analyticsDescribeDashboard: Describe a dashboard
- POST /services/data/v{version}/analytics/dashboards/{dashboardId}/filteroptionsanalysis — analyticsAnalyzeDashboardFilterOptions: Verify dashboard filter options
- GET /services/data/v{version}/analytics/dashboards/{dashboardId}/status — analyticsGetDashboardStatus: Get dashboard status

## Discovery
- GET /services/data — listVersions: List available API versions
- GET /services/data/v{version} — listResources: List available REST resources for a version
- GET /services/data/v{version}/appMenu — listAppMenuTypes: List app menu types
- GET /services/data/v{version}/appMenu/AppSwitcher — getAppSwitcherMenu: Get App Switcher menu items
- HEAD /services/data/v{version}/appMenu/AppSwitcher — headAppSwitcherMenu: Return headers for the App Switcher menu
- GET /services/data/v{version}/appMenu/Salesforce1 — getMobileAppMenu: Get Salesforce mobile app menu items
- HEAD /services/data/v{version}/appMenu/Salesforce1 — headMobileAppMenu: Return headers for the mobile app menu
- GET /services/data/v{version}/limits — getLimits: List org limits
- GET /services/data/v{version}/limits/recordCount — getRecordCount: Get approximate record counts
- GET /services/data/v{version}/recent — listRecentlyViewedItems: List recently viewed items
- GET /services/data/v{version}/tabs — listTabs: List available tabs
- HEAD /services/data/v{version}/tabs — headTabs: Return headers for the tabs resource
- GET /services/data/v{version}/theme — getTheme: Get icons and colours for org objects

## Embedded Service
- GET /services/data/v{version}/support/embeddedservice/configuration/{embeddedServiceConfigDeveloperName} — getEmbeddedServiceConfig: Get an Embedded Service deployment configuration
- HEAD /services/data/v{version}/support/embeddedservice/configuration/{embeddedServiceConfigDeveloperName} — headEmbeddedServiceConfig: Return headers for an Embedded Service configuration

## Filter Operators
- GET /services/data/v{version}/analytics/filteroperators — analyticsListFilterOperators: List filter operators

## Knowledge
- GET /services/data/v{version}/knowledgeManagement/settings — getKnowledgeSettings: Get knowledge language settings
- GET /services/data/v{version}/sobjects/{sObjectName}/suggestedArticles — getSuggestedArticlesForNewCase: Get articles suggested for a new case
- GET /services/data/v{version}/sobjects/{sObjectName}/{id}/suggestedArticles — getSuggestedArticlesForCase: Get articles suggested for an existing case
- GET /services/data/v{version}/support/dataCategoryGroups — listDataCategoryGroups: List data category groups
- GET /services/data/v{version}/support/dataCategoryGroups/{group}/dataCategories/{category} — getDataCategoryDetail: Get a data category and its children
- GET /services/data/v{version}/support/knowledgeArticles — listKnowledgeArticles: List knowledge articles
- GET /services/data/v{version}/support/knowledgeArticles/{articleIdOrUrlName} — getKnowledgeArticle: Get one knowledge article

## Layouts
- GET /services/data/v{version}/compactLayouts — getCompactLayouts: Get compact layouts for several objects
- GET /services/data/v{version}/sobjects/Global/describe/layouts — getGlobalPublisherLayouts: Get global publisher layouts
- HEAD /services/data/v{version}/sobjects/Global/describe/layouts — headGlobalPublisherLayouts: Return headers for the global publisher layouts
- GET /services/data/v{version}/sobjects/PlatformAction — getPlatformActions: Get the actions displayed in the UI for the current context
- GET /services/data/v{version}/sobjects/{sObjectName}/describe/approvalLayouts — getSObjectApprovalLayouts: Get approval layouts for an object
- HEAD /services/data/v{version}/sobjects/{sObjectName}/describe/approvalLayouts — headSObjectApprovalLayouts: Return headers for an object’s approval layouts
- GET /services/data/v{version}/sobjects/{sObjectName}/describe/approvalLayouts/{approvalProcessName} — getSObjectApprovalLayout: Get the layout for one approval process
- HEAD /services/data/v{version}/sobjects/{sObjectName}/describe/approvalLayouts/{approvalProcessName} — headSObjectApprovalLayout: Return headers for a single approval process layout
- GET /services/data/v{version}/sobjects/{sObjectName}/describe/compactLayouts — getSObjectCompactLayouts: Get compact layouts for an object
- HEAD /services/data/v{version}/sobjects/{sObjectName}/describe/compactLayouts — headSObjectCompactLayouts: Return headers for an object’s compact layouts
- GET /services/data/v{version}/sobjects/{sObjectName}/describe/layouts — getSObjectLayouts: Get page layouts for an object
- HEAD /services/data/v{version}/sobjects/{sObjectName}/describe/layouts — headSObjectLayouts: Return headers for an object’s layouts
- GET /services/data/v{version}/sobjects/{sObjectName}/describe/layouts/{recordTypeId} — getSObjectLayoutForRecordType: Get the layout for one record type
- HEAD /services/data/v{version}/sobjects/{sObjectName}/describe/layouts/{recordTypeId} — headSObjectLayoutForRecordType: Return headers for a record type layout

## Lightning Usage
- GET /services/data/v{version}/sobjects/LightningExitByPageMetrics — getLightningExitByPageMetrics: Get basic metadata for LightningExitByPageMetrics
- GET /services/data/v{version}/sobjects/LightningToggleMetrics — getLightningToggleMetrics: Get basic metadata for LightningToggleMetrics
- GET /services/data/v{version}/sobjects/LightningUsageByAppTypeMetrics — getLightningUsageByAppTypeMetrics: Get basic metadata for LightningUsageByAppTypeMetrics
- GET /services/data/v{version}/sobjects/LightningUsageByBrowserMetrics — getLightningUsageByBrowserMetrics: Get basic metadata for LightningUsageByBrowserMetrics
- GET /services/data/v{version}/sobjects/LightningUsageByFlexiPageMetrics — getLightningUsageByFlexiPageMetrics: Get basic metadata for LightningUsageByFlexiPageMetrics
- GET /services/data/v{version}/sobjects/LightningUsageByPageMetrics — getLightningUsageByPageMetrics: Get basic metadata for LightningUsageByPageMetrics

## List Views
- GET /services/data/v{version}/sobjects/{sObjectName}/listviews — listListViews: List the list views defined for an object
- GET /services/data/v{version}/sobjects/{sObjectName}/listviews/recent — listRecentListViews: List recently used list views for an object
- GET /services/data/v{version}/sobjects/{sObjectName}/listviews/{listViewId} — getListView: Get basic information about a list view
- GET /services/data/v{version}/sobjects/{sObjectName}/listviews/{listViewId}/describe — describeListView: Get the query a list view runs
- GET /services/data/v{version}/sobjects/{sObjectName}/listviews/{listViewId}/results — getListViewResults: Run a list view and return its rows

## Platform Events
- GET /services/data/v{version}/event/eventSchema/{schemaId} — getEventSchemaById: Get a platform event schema by schema id
- GET /services/data/v{version}/sobjects/{eventName}/eventSchema — getEventSchemaByName: Get a platform event schema by event name

## Process
- GET /services/data/v{version}/process/approvals — listApprovals: List approval processes and pending approval requests
- POST /services/data/v{version}/process/approvals — submitApprovalRequests: Submit, approve or reject approval requests
- HEAD /services/data/v{version}/process/approvals — headApprovals: Return headers for the approvals resource
- GET /services/data/v{version}/process/rules — listProcessRules: List the active workflow rules in the org
- POST /services/data/v{version}/process/rules — triggerProcessRules: Trigger workflow rules for a set of records
- HEAD /services/data/v{version}/process/rules — headProcessRules: Return headers for the process rules resource
- GET /services/data/v{version}/process/rules/{sObjectName} — listProcessRulesForSObject: List the active workflow rules for an object
- HEAD /services/data/v{version}/process/rules/{sObjectName} — headProcessRulesForSObject: Return headers for an object’s process rules
- GET /services/data/v{version}/process/rules/{sObjectName}/{workflowRuleId} — getProcessRule: Get one workflow rule
- POST /services/data/v{version}/process/rules/{sObjectName}/{workflowRuleId} — triggerProcessRule: Trigger one workflow rule for a set of records
- HEAD /services/data/v{version}/process/rules/{sObjectName}/{workflowRuleId} — headProcessRule: Return headers for one process rule

## Product Schedules
- GET /services/data/v{version}/sobjects/OpportunityLineItem/{opportunityLineItemId}/OpportunityLineItemSchedules — getProductSchedules: Get an opportunity product’s schedules
- PUT /services/data/v{version}/sobjects/OpportunityLineItem/{opportunityLineItemId}/OpportunityLineItemSchedules — createProductSchedules: Establish an opportunity product’s schedules
- DELETE /services/data/v{version}/sobjects/OpportunityLineItem/{opportunityLineItemId}/OpportunityLineItemSchedules — deleteProductSchedules: Delete an opportunity product’s schedules

## Query
- GET /services/data/v{version}/named/query/{queryApiName} — runNamedQuery: Run a Named Query API
- GET /services/data/v{version}/query — query: Run a SOQL query
- GET /services/data/v{version}/query/{queryLocator} — queryMore: Get the next batch of query results
- GET /services/data/v{version}/queryAll — queryAll: Run a SOQL query including deleted and archived records
- GET /services/data/v{version}/queryAll/{queryLocator} — queryAllMore: Get the next batch of queryAll results

## Quick Actions
- GET /services/data/v{version}/quickActions — listGlobalQuickActions: List global quick actions
- HEAD /services/data/v{version}/quickActions — headGlobalQuickActions: Return headers for the global quick actions
- GET /services/data/v{version}/sobjects/{sObjectName}/quickActions — listSObjectQuickActions: List quick actions for an object
- HEAD /services/data/v{version}/sobjects/{sObjectName}/quickActions — headSObjectQuickActions: Return headers for an object’s quick actions
- GET /services/data/v{version}/sobjects/{sObjectName}/quickActions/{actionName} — getSObjectQuickAction: Get one quick action on an object
- POST /services/data/v{version}/sobjects/{sObjectName}/quickActions/{actionName} — invokeSObjectQuickAction: Create a record using a quick action
- HEAD /services/data/v{version}/sobjects/{sObjectName}/quickActions/{actionName} — headSObjectQuickAction: Return headers for one quick action
- GET /services/data/v{version}/sobjects/{sObjectName}/quickActions/{actionName}/defaultValues — getSObjectQuickActionDefaultValues: Get a quick action’s default field values
- HEAD /services/data/v{version}/sobjects/{sObjectName}/quickActions/{actionName}/defaultValues — headSObjectQuickActionDefaultValues: Return headers for quick action default values
- GET /services/data/v{version}/sobjects/{sObjectName}/quickActions/{actionName}/defaultValues/{contextId} — getSObjectQuickActionDefaultValuesForRecord: Get a quick action’s default field values for one record
- HEAD /services/data/v{version}/sobjects/{sObjectName}/quickActions/{actionName}/defaultValues/{contextId} — headSObjectQuickActionDefaultValuesForRecord: Return headers for record-context quick action default values
- GET /services/data/v{version}/sobjects/{sObjectName}/quickActions/{actionName}/describe — describeSObjectQuickAction: Describe a quick action
- HEAD /services/data/v{version}/sobjects/{sObjectName}/quickActions/{actionName}/describe — headSObjectQuickActionDescribe: Return headers for a quick action description

## Report Types
- GET /services/data/v{version}/analytics/report-types — analyticsListReportTypes: List report types
- GET /services/data/v{version}/analytics/report-types/recent/by-user — analyticsListRecentlyUsedReportTypes: List recently used report types
- GET /services/data/v{version}/analytics/report-types/{reportType}/recent-reports — analyticsListRecentReportsByReportType: List recently created reports for a report type
- GET /services/data/v{version}/analytics/reportTypes/{reportType} — analyticsGetReportType: Get report type metadata
- PATCH /services/data/v{version}/analytics/reports/show-hide-report_type — analyticsSetReportTypeVisibility: Hide or unhide a report type

## Reports
- GET /services/data/v{version}/analytics/reports — analyticsListReports: List recently viewed reports
- POST /services/data/v{version}/analytics/reports — analyticsCreateReport: Create or clone a report
- POST /services/data/v{version}/analytics/reports/query — analyticsQueryReport: Run a report without saving it
- GET /services/data/v{version}/analytics/reports/{reportId} — analyticsRunReport: Run a report synchronously
- POST /services/data/v{version}/analytics/reports/{reportId} — analyticsRunReportWithMetadata: Run a report synchronously with custom metadata
- PATCH /services/data/v{version}/analytics/reports/{reportId} — analyticsSaveReport: Save changes to a report
- DELETE /services/data/v{version}/analytics/reports/{reportId} — analyticsDeleteReport: Delete a report
- GET /services/data/v{version}/analytics/reports/{reportId}/describe — analyticsDescribeReport: Describe a report
- POST /services/data/v{version}/analytics/reports/{reportId}/fields — analyticsGetReportFields: Get report fields
- GET /services/data/v{version}/analytics/reports/{reportId}/instances — analyticsListReportInstances: List asynchronous runs of a report
- POST /services/data/v{version}/analytics/reports/{reportId}/instances — analyticsRunReportAsync: Run a report asynchronously
- GET /services/data/v{version}/analytics/reports/{reportId}/instances/{instanceId} — analyticsGetReportInstanceResults: Get results of an asynchronous report run
- DELETE /services/data/v{version}/analytics/reports/{reportId}/instances/{instanceId} — analyticsDeleteReportInstance: Delete a report instance

## Scheduler
- POST /services/data/v{version}/scheduling/getAppointmentCandidates — getAppointmentCandidates: Get service resources available for an appointment
- POST /services/data/v{version}/scheduling/getAppointmentSlots — getAppointmentSlots: Get available Salesforce Scheduler appointment slots

## Search
- GET /services/data/v{version}/parameterizedSearch — parameterizedSearchGet: Search with parameters in the URI
- POST /services/data/v{version}/parameterizedSearch — parameterizedSearchPost: Search with parameters in the request body
- GET /services/data/v{version}/search — search: Run a SOSL search
- GET /services/data/v{version}/search/layout — getSearchResultLayouts: Get search result layouts for objects
- GET /services/data/v{version}/search/scopeOrder — getSearchScopeOrder: Get the default search scope and order
- GET /services/data/v{version}/search/suggestSearchQueries — getSuggestedSearchQueries: Get suggested search queries
- GET /services/data/v{version}/search/suggestTitleMatches — getSuggestedTitleMatches: Get knowledge article titles matching a search string
- GET /services/data/v{version}/search/suggestions — getSearchSuggestions: Get records suggested by autocomplete and instant results

## Surveys
- GET /services/data/v{version}/localizedvalue/record/{developerName}/{language} — getSurveyTranslation: Get the translated value of a survey field
- POST /services/data/v{version}/localizedvalue/records/delete — deleteSurveyTranslations: Delete translated values of survey fields
- POST /services/data/v{version}/localizedvalue/records/get — getSurveyTranslations: Get translated values of several survey fields
- POST /services/data/v{version}/localizedvalue/records/upsert — upsertSurveyTranslations: Add or update translated values of survey fields

## Tooling API
- POST /services/data/v{version}/tooling/apexCompileResults — toolingGetApexCompileResults: Retrieve compilation results for invalid Apex
- GET /services/data/v{version}/tooling/apexManifest — toolingGetApexManifest: Retrieve Apex classes and triggers
- GET /services/data/v{version}/tooling/completions — toolingGetCompletions: Retrieve code completions
- GET /services/data/v{version}/tooling/composite — toolingListCompositeResources: List Tooling composite resources
- POST /services/data/v{version}/tooling/composite — toolingComposite: Execute a series of Tooling API requests
- GET /services/data/v{version}/tooling/executeAnonymous — toolingExecuteAnonymous: Execute anonymous Apex
- GET /services/data/v{version}/tooling/query — toolingQuery: Execute a SOQL query against Tooling API objects
- POST /services/data/v{version}/tooling/runTestsAsynchronous — toolingRunTestsAsynchronous: Run Apex and flow tests asynchronously
- POST /services/data/v{version}/tooling/runTestsSynchronous — toolingRunTestsSynchronous: Run Apex or flow tests synchronously
- GET /services/data/v{version}/tooling/search — toolingSearch: Execute a SOSL search against Tooling API objects
- GET /services/data/v{version}/tooling/sobjects — toolingListSObjects: List Tooling API objects
- GET /services/data/v{version}/tooling/sobjects/ApexLog/{id}/Body — toolingGetApexLogBody: Retrieve a raw debug log
- GET /services/data/v{version}/tooling/sobjects/{sObjectName} — toolingGetSObject: Describe a Tooling API object
- POST /services/data/v{version}/tooling/sobjects/{sObjectName} — toolingCreateSObject: Create a Tooling API record
- GET /services/data/v{version}/tooling/sobjects/{sObjectName}/describe — toolingDescribeSObject: Fully describe a Tooling API object
- GET /services/data/v{version}/tooling/sobjects/{sObjectName}/{id} — toolingGetSObjectRecord: Retrieve a Tooling API record
- PATCH /services/data/v{version}/tooling/sobjects/{sObjectName}/{id} — toolingUpdateSObjectRecord: Update a Tooling API record
- DELETE /services/data/v{version}/tooling/sobjects/{sObjectName}/{id} — toolingDeleteSObjectRecord: Delete a Tooling API record
- GET /services/data/v{version}/tooling/symbols — toolingGetSymbols: Retrieve Apex type information (Beta)
- GET /services/data/v{version}/tooling/tests — toolingListTests: Retrieve Apex and flow tests

## UI API: Actions
- GET /services/data/v{version}/ui-api/actions/flexipage/{flexipageNames} — uiApiGetLightningPageActions: Get Lightning page actions
- GET /services/data/v{version}/ui-api/actions/global — uiApiGetGlobalActions: Get global actions
- GET /services/data/v{version}/ui-api/actions/layout/{actionApiName} — uiApiGetQuickActionLayout: Get a quick action layout
- GET /services/data/v{version}/ui-api/actions/list-view-chart/{objectApiName} — uiApiGetListViewChartActions: Get list view chart actions
- GET /services/data/v{version}/ui-api/actions/list-view-record/{recordIds} — uiApiGetListViewRecordActions: Get list view record actions
- GET /services/data/v{version}/ui-api/actions/list-view/{listViewIds} — uiApiGetListViewHeaderActions: Get list view header actions
- GET /services/data/v{version}/ui-api/actions/lookup/{objectApiNames} — uiApiGetLookupFieldActions: Get lookup field actions
- GET /services/data/v{version}/ui-api/actions/mru-list/{objectApiNames} — uiApiGetMruListActions: Get MRU list view actions
- POST /services/data/v{version}/ui-api/actions/perform-quick-action/{actionApiName} — uiApiPerformQuickAction: Perform a quick action
- PATCH /services/data/v{version}/ui-api/actions/perform-quick-action/{actionApiName} — uiApiUpdateRecordWithQuickAction: Update a record with a quick action
- GET /services/data/v{version}/ui-api/actions/photo/{recordIds} — uiApiGetPhotoActions: Get photo actions
- GET /services/data/v{version}/ui-api/actions/record/{recordIds} — uiApiGetRecordActions: Get record detail actions
- GET /services/data/v{version}/ui-api/actions/record/{recordIds}/related-list — uiApiGetRelatedListActions: Get all related list actions for a record
- POST /services/data/v{version}/ui-api/actions/record/{recordIds}/related-list — uiApiQueryRelatedListActions: Get all related list actions for a record with a request body
- GET /services/data/v{version}/ui-api/actions/record/{recordIds}/related-list/batch — uiApiGetAllRelatedListActionsBatch: Get a batch of all related list actions for a record
- POST /services/data/v{version}/ui-api/actions/record/{recordIds}/related-list/batch — uiApiQueryRelatedListActionsBatch: Get a batch of related list actions with a request body
- GET /services/data/v{version}/ui-api/actions/record/{recordIds}/related-list/batch/{relatedListIds} — uiApiGetRelatedListActionsBatch: Get a batch of related list actions with URL parameters
- GET /services/data/v{version}/ui-api/actions/record/{recordIds}/related-list/{relatedListId} — uiApiGetRelatedListActionsById: Get related list actions with URL parameters
- POST /services/data/v{version}/ui-api/actions/record/{recordIds}/related-list/{relatedListId} — uiApiQueryRelatedListActionsById: Get related list actions with a request body
- GET /services/data/v{version}/ui-api/actions/record/{recordId}/record-edit — uiApiGetRecordEditActions: Get record edit actions
- GET /services/data/v{version}/ui-api/actions/record/{recordId}/related-list-record/{relatedListRecordIds} — uiApiGetRelatedListRecordActions: Get related list record actions

## UI API: Apps
- GET /services/data/v{version}/ui-api/apps — uiApiListApps: Get apps
- GET /services/data/v{version}/ui-api/apps/selected — uiApiGetSelectedApp: Get last selected app
- GET /services/data/v{version}/ui-api/apps/{appId} — uiApiGetApp: Get an app
- PATCH /services/data/v{version}/ui-api/apps/{appId} — uiApiUpdateLastSelectedApp: Update last selected app
- GET /services/data/v{version}/ui-api/apps/{appId}/user-nav-items — uiApiGetUserNavItems: Get personalized navigation items
- PUT /services/data/v{version}/ui-api/apps/{appId}/user-nav-items — uiApiUpdateUserNavItems: Update personalized navigation items
- GET /services/data/v{version}/ui-api/nav-items — uiApiListNavItems: Get all navigation items

## UI API: Duplicates
- GET /services/data/v{version}/ui-api/duplicates/{objectApiName} — uiApiGetDuplicatesConfiguration: Get duplicate management configuration for an object
- POST /services/data/v{version}/ui-api/predupe — uiApiCheckDuplicates: Check for duplicate records

## UI API: Favorites
- GET /services/data/v{version}/ui-api/favorites — uiApiListFavorites: Get favorites
- POST /services/data/v{version}/ui-api/favorites — uiApiCreateFavorite: Create a favorite
- PUT /services/data/v{version}/ui-api/favorites/batch — uiApiUpdateFavoritesBatch: Update a batch of favorites
- GET /services/data/v{version}/ui-api/favorites/{favoriteId} — uiApiGetFavorite: Get a favorite
- PATCH /services/data/v{version}/ui-api/favorites/{favoriteId} — uiApiUpdateFavorite: Update a favorite
- DELETE /services/data/v{version}/ui-api/favorites/{favoriteId} — uiApiDeleteFavorite: Delete a favorite
- PATCH /services/data/v{version}/ui-api/favorites/{favoriteId}/usage — uiApiUpdateFavoriteUsage: Update usage of a favorite

## UI API: Files
- POST /services/data/v{version}/ui-api/records/content-documents/content-versions — uiApiUploadFile: Upload a file
- POST /services/data/v{version}/ui-api/records/content-documents/{contentDocumentId}/content-versions — uiApiUploadFileVersion: Upload a new file version

## UI API: Layouts
- GET /services/data/v{version}/ui-api/layout/{objectApiName} — uiApiGetRecordLayout: Get record layout metadata
- GET /services/data/v{version}/ui-api/record-ui/{recordIds} — uiApiGetRecordUi: Get record data, layouts, and object metadata

## UI API: List Views
- GET /services/data/v{version}/ui-api/list-info/batch — uiApiGetListInfoBatch: Get a batch of list view metadata
- GET /services/data/v{version}/ui-api/list-info/{objectApiName} — uiApiGetListInfoByIdOrObject: Get list views for an object or list view metadata by ID
- POST /services/data/v{version}/ui-api/list-info/{objectApiName} — uiApiCreateListView: Create a list view for an object
- GET /services/data/v{version}/ui-api/list-info/{objectApiName}/{listViewApiName} — uiApiGetListInfo: Get list view metadata
- PATCH /services/data/v{version}/ui-api/list-info/{objectApiName}/{listViewApiName} — uiApiUpdateListInfo: Update list view metadata
- DELETE /services/data/v{version}/ui-api/list-info/{objectApiName}/{listViewApiName} — uiApiDeleteListInfo: Delete list view metadata
- GET /services/data/v{version}/ui-api/list-object-info/{objectApiName} — uiApiGetListObjectInfo: Get metadata for a list view object
- GET /services/data/v{version}/ui-api/list-preferences/{objectApiName}/{listViewApiName} — uiApiGetListPreferences: Get list view preferences
- PATCH /services/data/v{version}/ui-api/list-preferences/{objectApiName}/{listViewApiName} — uiApiUpdateListPreferences: Update list view preferences
- GET /services/data/v{version}/ui-api/list-records/{listViewId} — uiApiGetListRecordsById: Get list view records by list view ID
- GET /services/data/v{version}/ui-api/list-records/{objectApiName}/{listViewApiName} — uiApiGetListRecords: Get list view records with URL parameters
- POST /services/data/v{version}/ui-api/list-records/{objectApiName}/{listViewApiName} — uiApiQueryListRecords: Get list view records with a request body

## UI API: Lookups
- POST /services/data/v{version}/ui-api/lookups/{objectApiName}/{fieldApiName} — uiApiGetLookupSuggestions: Get lookup field suggestions

## UI API: Object Info
- GET /services/data/v{version}/ui-api/object-info — uiApiGetObjectInfoDirectory: Get a directory of supported objects
- GET /services/data/v{version}/ui-api/object-info/batch/{objectApiNames} — uiApiGetObjectInfoBatch: Get a batch of object metadata
- GET /services/data/v{version}/ui-api/object-info/{objectApiName} — uiApiGetObjectInfo: Get object metadata
- GET /services/data/v{version}/ui-api/object-info/{objectApiName}/picklist-values/{recordTypeId} — uiApiGetPicklistValuesByRecordType: Get values for all picklist fields of a record type
- GET /services/data/v{version}/ui-api/object-info/{objectApiName}/picklist-values/{recordTypeId}/{fieldApiName} — uiApiGetPicklistValues: Get values for a picklist field

## UI API: Record Defaults
- GET /services/data/v{version}/ui-api/record-defaults/clone/{recordId} — uiApiGetCloneRecordDefaults: Get default values to clone a record
- GET /services/data/v{version}/ui-api/record-defaults/create/{objectApiName} — uiApiGetCreateRecordDefaults: Get default values to create a record
- GET /services/data/v{version}/ui-api/record-defaults/template/clone/{recordId} — uiApiGetCloneRecordTemplate: Get default values to clone a record (lightweight)
- GET /services/data/v{version}/ui-api/record-defaults/template/create/{objectApiName} — uiApiGetCreateRecordTemplate: Get default values to create a record (lightweight)

## UI API: Records
- POST /services/data/v{version}/ui-api/records — uiApiCreateRecord: Create or clone a record
- POST /services/data/v{version}/ui-api/records/batch — uiApiBatchRecords: Create, update, or delete a batch of records
- GET /services/data/v{version}/ui-api/records/batch/{recordIds} — uiApiGetRecordsBatch: Get a batch of records
- GET /services/data/v{version}/ui-api/records/{recordId} — uiApiGetRecord: Get a record
- PATCH /services/data/v{version}/ui-api/records/{recordId} — uiApiUpdateRecord: Update a record
- DELETE /services/data/v{version}/ui-api/records/{recordId} — uiApiDeleteRecord: Delete a record
- GET /services/data/v{version}/ui-api/records/{recordId}/child-relationships/{relationshipName} — uiApiGetChildRecords: Get child records

## UI API: Related Lists
- GET /services/data/v{version}/ui-api/related-list-count/batch/{parentRecordId}/{relatedListIds} — uiApiGetRelatedListCountBatch: Get a batch of related list record counts
- GET /services/data/v{version}/ui-api/related-list-count/{parentRecordId}/{relatedListId} — uiApiGetRelatedListCount: Get related list record count
- GET /services/data/v{version}/ui-api/related-list-info/batch/{parentObjectApiName}/{relatedListNames} — uiApiGetRelatedListInfoBatch: Get a batch of related list metadata
- GET /services/data/v{version}/ui-api/related-list-info/{parentObjectApiName} — uiApiGetRelatedListsInfo: Get related lists for an object
- GET /services/data/v{version}/ui-api/related-list-info/{parentObjectApiName}/{relatedListId} — uiApiGetRelatedListInfo: Get related list metadata
- PATCH /services/data/v{version}/ui-api/related-list-info/{parentObjectApiName}/{relatedListId} — uiApiUpdateRelatedListInfo: Update related list metadata
- GET /services/data/v{version}/ui-api/related-list-preferences/batch/{preferencesIds} — uiApiGetRelatedListPreferencesBatch: Get a batch of related list user preferences
- GET /services/data/v{version}/ui-api/related-list-preferences/{preferencesId} — uiApiGetRelatedListPreferences: Get related list user preferences
- PATCH /services/data/v{version}/ui-api/related-list-preferences/{preferencesId} — uiApiUpdateRelatedListPreferences: Update related list user preferences
- POST /services/data/v{version}/ui-api/related-list-records/batch/{parentRecordId} — uiApiQueryRelatedListRecordsBatch: Get a batch of related list records with a request body
- GET /services/data/v{version}/ui-api/related-list-records/batch/{parentRecordId}/{relatedListIds} — uiApiGetRelatedListRecordsBatch: Get a batch of related list records with URL parameters
- GET /services/data/v{version}/ui-api/related-list-records/{parentRecordId}/{relatedListId} — uiApiGetRelatedListRecords: Get related list records with URL parameters
- POST /services/data/v{version}/ui-api/related-list-records/{parentRecordId}/{relatedListId} — uiApiQueryRelatedListRecords: Get related list records with a request body

## UI API: Session and Theme
- GET /services/data/v{version}/ui-api/session/csrf — uiApiGetSessionCsrfToken: Get the session CSRF token
- GET /services/data/v{version}/ui-api/themes/active — uiApiGetActiveTheme: Get active theme

## Users
- GET /services/data/v{version}/sobjects/SelfServiceUser/{selfServiceUserId}/password — getSelfServiceUserPasswordStatus: Check whether a self-service user’s password has expired
- POST /services/data/v{version}/sobjects/SelfServiceUser/{selfServiceUserId}/password — setSelfServiceUserPassword: Set a self-service user’s password
- DELETE /services/data/v{version}/sobjects/SelfServiceUser/{selfServiceUserId}/password — resetSelfServiceUserPassword: Reset a self-service user’s password
- HEAD /services/data/v{version}/sobjects/SelfServiceUser/{selfServiceUserId}/password — headSelfServiceUserPassword: Return headers for the self-service user password resource
- GET /services/data/v{version}/sobjects/User/{userId}/password — getUserPasswordStatus: Check whether a user’s password has expired
- POST /services/data/v{version}/sobjects/User/{userId}/password — setUserPassword: Set a user’s password
- DELETE /services/data/v{version}/sobjects/User/{userId}/password — resetUserPassword: Reset a user’s password
- HEAD /services/data/v{version}/sobjects/User/{userId}/password — headUserPassword: Return headers for the user password resource
- GET /services/data/v{version}/sobjects/relevantItems — listRelevantItems: List records relevant to the current user

## sObject Rows
- GET /services/data/v{version}/sobjects/{sObjectName}/{fieldName}/{fieldValue} — getRecordByExternalId: Get a record by external id
- POST /services/data/v{version}/sobjects/{sObjectName}/{fieldName}/{fieldValue} — createRecordByExternalId: Create a record with an external id
- PATCH /services/data/v{version}/sobjects/{sObjectName}/{fieldName}/{fieldValue} — upsertRecordByExternalId: Create or update a record by external id
- DELETE /services/data/v{version}/sobjects/{sObjectName}/{fieldName}/{fieldValue} — deleteRecordByExternalId: Delete a record by external id
- HEAD /services/data/v{version}/sobjects/{sObjectName}/{fieldName}/{fieldValue} — headRecordByExternalId: Return headers for a record addressed by external id
- GET /services/data/v{version}/sobjects/{sObjectName}/{id} — getRecord: Get a record by id
- PATCH /services/data/v{version}/sobjects/{sObjectName}/{id} — updateRecord: Update a record
- DELETE /services/data/v{version}/sobjects/{sObjectName}/{id} — deleteRecord: Delete a record
- GET /services/data/v{version}/sobjects/{sObjectName}/{id}/richTextImageFields/{fieldName}/{contentReferenceId} — getRichTextImage: Download an image embedded in a rich text field

## sObjects
- GET /services/data/v{version}/sobjects — describeGlobal: List the objects available in the org
- GET /services/data/v{version}/sobjects/{sObjectName} — getSObjectBasicInformation: Get basic metadata for an object
- POST /services/data/v{version}/sobjects/{sObjectName} — createRecord: Create a record
- GET /services/data/v{version}/sobjects/{sObjectName}/deleted — getDeletedRecords: List records deleted within a timespan
- GET /services/data/v{version}/sobjects/{sObjectName}/describe — describeSObject: Get field and other metadata for an object
- GET /services/data/v{version}/sobjects/{sObjectName}/describe/namedLayouts/{layoutName} — getNamedLayout: Get a named layout for an object
- GET /services/data/v{version}/sobjects/{sObjectName}/updated — getUpdatedRecords: List records created or updated within a timespan
