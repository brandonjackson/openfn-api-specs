# CHT API (cht) v5.3.0

<!-- derived from openapi.json by `pnpm specs index cht` — do not edit by hand -->

base: / | auth: not declared | 127 operations in 21 resources

Each line is `METHOD /path — operationId: summary`. For a request body, parameters or response shape, look the operationId up in `openapi.json`; for the objects an operation returns, see `data-schemas/index.json`.

## Attachments
- GET /medic/{docid}/{attname} — couchGetAttachment: Returns the file attachment associated with the document.
- PUT /medic/{docid}/{attname} — couchPutAttachment: Uploads the supplied content as an attachment to the specified document.
- DELETE /medic/{docid}/{attname} — couchDeleteAttachment: Deletes the attachment with filename {attname} of the specified doc.

## Bulk
- GET /api/v1/hydrate — v1HydrateGet: Hydrate documents by id (GET)
- POST /api/v1/hydrate — v1HydratePost: Hydrate documents by id (POST)
- POST /api/v1/bulk-delete — v1BulkDeletePost: Bulk delete documents
- POST /api/v1/archive — v1ArchivePost: Enqueue documents for archiving

## Changes
- GET /medic/_changes — couchGetChanges: Returns a sorted list of changes made to documents in the database, in time order of application.
- POST /medic/_changes — couchPostChanges: Requests the database changes feed in the same way as GET /medic/_changes does, but is widely used with ?filter=_doc_ids or ?filter=_selector query parameters...

## Config
- GET /api/v1/settings — v1SettingsGet: Get app settings
- PUT /api/v1/settings — v1SettingsPut: Update app settings
- GET /api/v1/settings/deprecated-transitions — v1SettingsDeprecatedTransitionsGet: Get deprecated transitions
- GET /api/v1/forms — v1FormsGet: List installed forms
- GET /api/v1/forms/{form} — v1FormsFormGet: Get a form definition
- POST /api/v1/forms/validate — v1FormsValidatePost: Validate an XForm
- PUT /api/v1/credentials/{key} — v1CredentialsKeyPut: Set a credential
- GET /api/couch-config-attachments — couchConfigAttachmentsGet: Get the CouchDB attachments configuration

## Contact
- GET /api/v1/contacts-by-phone — v1ContactsByPhoneGet: Find contacts by phone number
- POST /api/v1/contacts-by-phone — v1ContactsByPhonePost: Find contacts by phone number (POST)
- GET /api/v1/contact/{id} — v1ContactIdGet: Get a contact by id
- GET /api/v1/contact/uuid — v1ContactUuidGet: Get contact UUIDs
- GET /api/v1/contact — v1ContactGet: Get contacts
- POST /api/v1/contact/summary — v1ContactSummaryPost: Get contact summaries by id

## Database
- GET /medic — couchGetDatabase: Gets information about the specified database.
- POST /medic/_revs_diff — couchGetRevsDiff: Given a set of document/revision IDs, returns the subset of those that do not correspond to revisions stored in the database.
- POST /medic/_missing_revs — couchGetMissingRevs: With given a list of document revisions, returns the document revisions that do not exist in the database.
- GET /medic/_security — couchGetSecurity: Returns the current security object from the specified database.
- PUT /medic/_security — couchSetSecurity: Sets the security object for the given database.
- POST /medic/_purge — couchPurgeDocuments: A database purge permanently removes the references to documents in the database.

## Documents
- POST /medic — couchCreateDocumentInDatabase: Creates a new document in the specified database, using the supplied JSON document structure.
- GET /medic/{docid} — couchGetDocument: Returns document by the specified docid from the specified db.
- PUT /medic/{docid} — couchPutDocument: The PUT method creates a new named document, or creates a new revision of the existing document.
- DELETE /medic/{docid} — couchDeleteDocument: Marks the specified document as deleted by adding a field _deleted with the value true.
- HEAD /medic/{docid} — couchCheckDocumentExists: Returns the HTTP Headers containing a minimal amount of information about the specified document.
- GET /medic/_all_docs — couchListAllDocs: Executes the built-in _all_docs view, returning all of the documents in the database.
- POST /medic/_all_docs — couchQueryAllDocs: POST _all_docs functionality supports identical parameters and behavior as specified in the GET /medic/_all_docs API but allows for the query string parameter...
- POST /medic/_all_docs/queries — couchQueryAllDocsMulti: Executes multiple specified built-in view queries of all documents in this database.
- POST /medic/_bulk_docs — couchBulkDocs: The bulk document API allows you to create and update multiple documents at the same time within a single request.
- POST /medic/_bulk_get — couchBulkGetDocs: This method can be called to query several documents in bulk.

## Export
- GET /api/v2/export/dhis — v2ExportDhisGet: Export DHIS2 target data
- POST /api/v2/export/dhis — v2ExportDhisPost: Export DHIS2 target data (deprecated)
- GET /api/v2/export/reports — v2ExportReportsGet: Export reports
- POST /api/v2/export/reports — v2ExportReportsPost: Export reports (deprecated)
- GET /api/v2/export/messages — v2ExportMessagesGet: Export messages
- POST /api/v2/export/messages — v2ExportMessagesPost: Export messages (deprecated)
- GET /api/v2/export/contacts — v2ExportContactsGet: Export contacts
- POST /api/v2/export/contacts — v2ExportContactsPost: Export contacts (deprecated)
- GET /api/v2/export/feedback — v2ExportFeedbackGet: Export feedback
- POST /api/v2/export/feedback — v2ExportFeedbackPost: Export feedback (deprecated)
- GET /api/v2/export/user-devices — v2ExportUserDevicesGet: Export user device information (deprecated)
- POST /api/v2/export/user-devices — v2ExportUserDevicesPost: Export user device information (deprecated)

## Local Documents
- GET /medic/_local/{docid} — couchGetLocalDoc: Gets the specified local document.
- PUT /medic/_local/{docid} — couchPutLocalDoc: Stores the specified local document.
- DELETE /medic/_local/{docid} — couchDeleteLocalDoc: Deletes the specified local document.

## Mango Queries
- POST /medic/_find — couchFindDocuments: Find documents using a declarative JSON querying syntax.
- POST /medic/_explain — couchExplainQuery: Shows which index is being used by the query.
- GET /medic/_index — couchListIndexes: When you make a GET request to /medic/_index, you get a list of all indexes in the database.
- POST /medic/_index — couchCreateIndex: Create a new index on a database
- DELETE /medic/_index/{design_doc}/json/{name} — couchDeleteIndex: Delete a Mango index.

## Monitoring
- GET /api/v1/express-metrics — v1ExpressMetricsGet: Get metrics for Express API endpoints
- GET /api/info — apiInfoGet: Get the version of the CHT server
- GET /api/deploy-info — apiDeployInfoGet: Get deploy information
- GET /api/v1/monitoring — v1MonitoringGet: Get monitoring metrics (deprecated)
- GET /api/v2/monitoring — v2MonitoringGet: Get monitoring metrics
- GET /api/v1/impact — v1ImpactGet: Get impact metrics
- GET /dbinfo — dbinfoGet: Get CouchDB server information
- GET /setup/poll — setupPollGet: Check that the server is ready
- GET /api/v1/startup-progress — v1StartupProgressGet: Get startup progress

## Person
- POST /api/v1/people — v1PeoplePost: Create a person (deprecated)
- GET /api/v1/person/{id} — v1PersonIdGet: Get a person by id
- PUT /api/v1/person/{id} — v1PersonIdPut: Update a person
- GET /api/v1/person — v1PersonGet: Get persons
- POST /api/v1/person — v1PersonPost: Create a new person

## Place
- POST /api/v1/places — v1PlacesPost: Create a place (deprecated)
- POST /api/v1/places/{id} — v1PlacesIdPost: Update a place (deprecated)
- GET /api/v1/place/{id} — v1PlaceIdGet: Get a place by id
- PUT /api/v1/place/{id} — v1PlaceIdPut: Update a place
- GET /api/v1/place — v1PlaceGet: Get places
- POST /api/v1/place — v1PlacePost: Create a new place

## Replication
- GET /api/v1/replication/get-ids — v1ReplicationGetIdsGet: List the documents the user should replicate
- POST /api/v1/replication/get-deletes — v1ReplicationGetDeletesPost: List the documents the user should delete locally

## Report
- GET /api/v1/report/{id} — v1ReportIdGet: Get a report by id
- PUT /api/v1/report/{id} — v1ReportIdPut: Update a report
- GET /api/v1/report/uuid — v1ReportUuidGet: Get report UUIDs
- POST /api/v1/report/summary — v1ReportSummaryPost: Get report summaries by id
- GET /api/v1/report — v1ReportGet: Get reports
- POST /api/v1/report — v1ReportPost: Create a new report

## SMS
- GET /api/sms — smsGet: Check SMS gateway connectivity
- POST /api/sms — smsPost: Exchange SMS messages with cht-gateway
- POST /api/v1/records — v1RecordsPost: Create a record (deprecated)
- POST /api/v2/records — v2RecordsPost: Create a record
- POST /api/v1/sms/radpidpro/incoming-messages — v1SmsRadpidproIncomingMessagesPost: Receive incoming SMS from RapidPro (deprecated)
- POST /api/v2/sms/rapidpro/incoming-messages — v2SmsRapidProIncomingMessagesPost: Receive incoming SMS from RapidPro
- POST /api/v1/sms/africastalking/incoming-messages — v1SmsAfricasTalkingIncomingMessagesPost: Receive incoming SMS from Africa's Talking
- POST /api/v1/sms/africastalking/delivery-reports — v1SmsAfricasTalkingDeliveryReportsPost: Receive delivery reports from Africa's Talking

## Session
- GET /_session — couchGetSession: Returns information about the authenticated user, including a User Context Object, the authentication method and database that were used, and a list of confi...
- POST /_session — couchCreateSession: Initiates new session for specified user credentials by providing Cookie value.
- DELETE /_session — couchDeleteSession: Closes user’s session by instructing the browser to clear the cookie.

## Target
- GET /api/v1/target/{id} — v1TargetIdGet: Get a target by id
- GET /api/v1/target — v1TargetGet: Get targets

## Upgrade
- GET /api/v2/upgrade/can-upgrade — v2UpgradeCanUpgradeGet: Check if an upgrade can be performed
- POST /api/v1/upgrade — v1UpgradePost: Upgrade to a version (deprecated)
- GET /api/v2/upgrade — v2UpgradeGet: Get upgrade status
- POST /api/v2/upgrade — v2UpgradePost: Upgrade to a version
- DELETE /api/v2/upgrade — v2UpgradeDelete: Abort an upgrade
- POST /api/v1/upgrade/stage — v1UpgradeStagePost: Stage an upgrade (deprecated)
- POST /api/v2/upgrade/stage — v2UpgradeStagePost: Stage an upgrade
- POST /api/v1/upgrade/complete — v1UpgradeCompletePost: Complete a staged upgrade (deprecated)
- POST /api/v2/upgrade/complete — v2UpgradeCompletePost: Complete a staged upgrade
- POST /api/v2/upgrade/service-worker — v2UpgradeServiceWorkerPost: Update the service worker
- POST /api/v2/upgrade/compare — v2UpgradeComparePost: Compare build versions

## User
- GET /api/v1/users — v1UsersGet: List users (deprecated)
- POST /api/v1/users — v1UsersPost: Create users (deprecated)
- POST /api/v1/users/{username} — v1UsersUsernamePost: Update a user (deprecated)
- DELETE /api/v1/users/{username} — v1UsersUsernameDelete: Delete a user
- GET /api/v1/users-info — v1UsersInfoGet: Get user replication info
- GET /api/v2/users/{username} — v2UsersUsernameGet: Get a user by username.
- GET /api/v2/users — v2UsersGet: List users
- POST /api/v2/users — v2UsersPost: Create users - bulk import (JSON or CSV)
- POST /api/v3/users — v3UsersPost: Create a user
- POST /api/v3/users/{username} — v3UsersUsernamePost: Update a user
- GET /api/v1/users-doc-count — v1UsersDocCountGet: Get user document replication counts
- GET /api/v1/replication-health/failed — v1ReplicationHealthFailedGet: Get users that are failing to replicate
- GET /api/v1/replication-failure-logs — v1ReplicationFailureLogsGet: Get replication failure logs

## Views
- GET /medic/_design/{ddoc} — couchGetDesignDoc: Returns the contents of the design document specified with the name of the design document and from the specified database from the URL.
- GET /medic/_design/{ddoc}/_view/{view} — couchQueryView: Executes the specified view function from the specified design document.
- POST /medic/_design/{ddoc}/_view/{view} — couchQueryViewByPost: Executes the specified view function from the specified design document.
