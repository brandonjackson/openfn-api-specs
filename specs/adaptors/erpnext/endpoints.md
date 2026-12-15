# ERPNext / Frappe Framework REST API (erpnext) v1.0.0

<!-- derived from openapi.json by `pnpm specs index erpnext` — do not edit by hand -->

base: https://site.erpnext.com | auth: apiKey (header Authorization), http/basic, http/bearer, apiKey (cookie sid) | 39 operations in 4 resources

Each line is `METHOD /path — operationId: summary`. For a request body, parameters or response shape, look the operationId up in `openapi.json`; for the objects an operation returns, see `data-schemas/index.json`.

## doctype
- GET /api/v2/doctype/{doctype}/meta — getDoctypeMetaV2: Get doctype metadata (API v2)
- GET /api/v2/doctype/{doctype}/count — countDocumentsV2: Get total count of records (API v2)

## document
- GET /api/v2/document/{doctype} — listDocumentsV2: List documents of a doctype (API v2)
- POST /api/v2/document/{doctype} — createDocumentV2: Create a document (API v2)
- GET /api/v2/document/{doctype}/{name} — getDocumentV2: Get a document (API v2)
- PUT /api/v2/document/{doctype}/{name} — replaceDocumentV2: Update a document with PUT (API v2)
- PATCH /api/v2/document/{doctype}/{name} — updateDocumentV2: Update a document with PATCH (API v2)
- DELETE /api/v2/document/{doctype}/{name} — deleteDocumentV2: Delete a document (API v2)
- GET /api/v2/document/{doctype}/{name}/copy — copyDocumentV2: Get a clean copy of a document (API v2)
- GET /api/v2/document/{doctype}/{name}/method/{method} — executeDocumentMethodV2: Execute a method on a document (API v2, read)
- POST /api/v2/document/{doctype}/{name}/method/{method} — executeDocumentMethodV2Post: Execute a method on a document (API v2, write)

## method
- GET /api/method/frappe.client.get_count — getCount: Count documents matching filters
- GET /api/method/{method} — callMethod: Call a whitelisted method (read)
- POST /api/method/{method} — callMethodPost: Call a whitelisted method (write)
- POST /api/method/login — login: Log in with username and password
- GET /api/method/logout — logout: Log out the current session
- POST /api/method/logout — logoutPost: Log out the current session (POST)
- GET /api/method/frappe.auth.get_logged_user — getLoggedUser: Get the ID of the currently authenticated user
- POST /api/method/upload_file — uploadFile: Upload a file
- GET /api/method/frappe.integrations.oauth2.authorize — oauthAuthorize: OAuth 2 authorization request
- POST /api/method/frappe.integrations.oauth2.get_token — oauthGetToken: Exchange an authorization code (or refresh token) for an access token
- POST /api/method/frappe.integrations.oauth2.revoke_token — oauthRevokeToken: Revoke an access token
- GET /api/method/frappe.integrations.oauth2.openid_profile — getOpenIdProfile: OpenID Connect user info
- POST /api/method/frappe.integrations.oauth2.introspect_token — oauthIntrospectToken: Introspect an access or refresh token
- POST /api/v2/method/login — loginV2: Log in (API v2)
- POST /api/v2/method/logout — logoutV2: Log out current user (API v2)
- GET /api/v2/method/ping — pingV2: Check server status (API v2)
- POST /api/v2/method/upload_file — uploadFileV2: Upload a file (API v2)
- GET /api/v2/method/run_doc_method — runDocMethodV2: Run a whitelisted method on a document (read)
- POST /api/v2/method/run_doc_method — runDocMethodV2Post: Run a whitelisted method on a document (write)
- GET /api/v2/method/{method} — callMethodV2: Call any whitelisted method (API v2, read)
- POST /api/v2/method/{method} — callMethodV2Post: Call any whitelisted method (API v2, write)
- GET /api/v2/method/{doctype}/{method} — callDoctypeMethodV2: Call a whitelisted method from a doctype controller (read)
- POST /api/v2/method/{doctype}/{method} — callDoctypeMethodV2Post: Call a whitelisted method from a doctype controller (write)

## resource
- GET /api/resource/{doctype} — getList: List documents of a doctype
- POST /api/resource/{doctype} — create: Create a document
- GET /api/resource/{doctype}/{name} — read: Read a document by name
- PUT /api/resource/{doctype}/{name} — update: Update a document
- DELETE /api/resource/{doctype}/{name} — deleteRecord: Delete a document
