# Hubtel SMS API (hubtel) v1.0.0

<!-- derived from openapi.json by `pnpm specs index hubtel` — do not edit by hand -->

base: https://sms.hubtel.com, https://developers.hubtel.com/sandbox/v1/sms | 3 operations at https://api-otp.hubtel.com | auth: http/basic | 9 operations in 2 resources

Each line is `METHOD /path — operationId: summary`. For a request body, parameters or response shape, look the operationId up in `openapi.json`; for the objects an operation returns, see `data-schemas/index.json`.

## OTP
- POST /otp/send — sendOtp: Send a one-time password (deprecated)
- POST /otp/verify — verifyOtp: Verify a one-time password (deprecated)
- POST /otp/resend — resendOtp: Resend a previously issued one-time password (deprecated)

## SMS
- GET /v1/messages/send — sendSmsQuick: Send an SMS with a GET request
- POST /v1/messages/send — sendSms: Send an SMS
- POST /v1/messages/batch/simple/send — sendSmsBatch: Send the same SMS to many recipients
- POST /v1/messages/batch/personalized/send — sendSmsPersonalized: Send a different SMS to each recipient
- GET /v1/messages/{messageId} — getMessage: Get a message
- GET /v1/messages/batch/{messageId} — getMessageBatch: Get a batch
