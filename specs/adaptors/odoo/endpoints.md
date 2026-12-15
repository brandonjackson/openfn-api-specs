# Odoo External API (odoo) v20.0

<!-- derived from openapi.json by `pnpm specs index odoo` — do not edit by hand -->

base: https://{instance} | auth: http/bearer | 15 operations in 5 resources

Each line is `METHOD /path — operationId: summary`. For a request body, parameters or response shape, look the operationId up in `openapi.json`; for the objects an operation returns, see `data-schemas/index.json`.

## Database manager
- POST /web/database/create — createDatabase: Create a database
- POST /web/database/duplicate — duplicateDatabase: Duplicate a database
- POST /web/database/drop — dropDatabase: Drop a database
- POST /web/database/backup — backupDatabase: Back up a database
- POST /web/database/change_password — changeMasterPassword: Change the master password
- POST /web/database/restore — restoreDatabase: Restore a database from a backup
- POST /web/database/list — listDatabases: List databases

## JSON-2
- POST /json/2/{model}/{method} — json2Call: Call a model method (JSON-2)

## JSON-RPC
- POST /web/session/authenticate — authenticate: Authenticate a session (deprecated)
- POST /jsonrpc — callObject: Call a model method (execute_kw) (deprecated)

## Server
- GET /web/version — getVersion: Get the server version

## XML-RPC
- POST /xmlrpc/2/common — xmlrpcCommon: Common service (version, login, authenticate) (deprecated)
- POST /xmlrpc/2/object — xmlrpcObject: Object service (execute_kw) (deprecated)
- POST /xmlrpc/2/db — xmlrpcDb: Database service (removed in Odoo 20) (deprecated)
- POST /xmlrpc/{service} — xmlrpcLegacy: Legacy XML-RPC entry point (deprecated)
