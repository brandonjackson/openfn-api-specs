# Stripe API (stripe) v2026-09-30.endive

<!-- derived from openapi.json by `pnpm specs index stripe` — do not edit by hand -->

base: https://api.stripe.com/ | 2 operations at https://files.stripe.com/ | auth: http/basic, http/bearer (auth-scheme) | 612 operations in 78 resources

Each line is `METHOD /path — operationId: summary`. For a request body, parameters or response shape, look the operationId up in `openapi.json`; for the objects an operation returns, see `data-schemas/index.json`.

## account
- GET /v1/account — GetAccount: Retrieve account

## account_links
- POST /v1/account_links — PostAccountLinks: Create an account link

## account_sessions
- POST /v1/account_sessions — PostAccountSessions: Create an Account Session

## accounts
- GET /v1/accounts — GetAccounts: List all connected accounts
- POST /v1/accounts — PostAccounts: Create an account
- GET /v1/accounts/{account} — GetAccountsAccount: Retrieve account
- POST /v1/accounts/{account} — PostAccountsAccount: Update an account
- DELETE /v1/accounts/{account} — DeleteAccountsAccount: Delete an account
- POST /v1/accounts/{account}/bank_accounts — PostAccountsAccountBankAccounts: Create an external account
- GET /v1/accounts/{account}/bank_accounts/{id} — GetAccountsAccountBankAccountsId: Retrieve an external account
- POST /v1/accounts/{account}/bank_accounts/{id} — PostAccountsAccountBankAccountsId: Update a bank account
- DELETE /v1/accounts/{account}/bank_accounts/{id} — DeleteAccountsAccountBankAccountsId: Delete an external account
- GET /v1/accounts/{account}/capabilities — GetAccountsAccountCapabilities: List all account capabilities
- GET /v1/accounts/{account}/capabilities/{capability} — GetAccountsAccountCapabilitiesCapability: Retrieve an Account Capability
- POST /v1/accounts/{account}/capabilities/{capability} — PostAccountsAccountCapabilitiesCapability: Update an Account Capability
- GET /v1/accounts/{account}/external_accounts — GetAccountsAccountExternalAccounts: List all external accounts
- POST /v1/accounts/{account}/external_accounts — PostAccountsAccountExternalAccounts: Create an external account
- GET /v1/accounts/{account}/external_accounts/{id} — GetAccountsAccountExternalAccountsId: Retrieve an external account
- POST /v1/accounts/{account}/external_accounts/{id} — PostAccountsAccountExternalAccountsId: Update a bank account
- DELETE /v1/accounts/{account}/external_accounts/{id} — DeleteAccountsAccountExternalAccountsId: Delete an external account
- POST /v1/accounts/{account}/login_links — PostAccountsAccountLoginLinks: Create a login link
- GET /v1/accounts/{account}/people — GetAccountsAccountPeople: List all persons
- POST /v1/accounts/{account}/people — PostAccountsAccountPeople: Create a person
- GET /v1/accounts/{account}/people/{person} — GetAccountsAccountPeoplePerson: Retrieve a person
- POST /v1/accounts/{account}/people/{person} — PostAccountsAccountPeoplePerson: Update a person
- DELETE /v1/accounts/{account}/people/{person} — DeleteAccountsAccountPeoplePerson: Delete a person
- GET /v1/accounts/{account}/persons — GetAccountsAccountPersons: List all persons
- POST /v1/accounts/{account}/persons — PostAccountsAccountPersons: Create a person
- GET /v1/accounts/{account}/persons/{person} — GetAccountsAccountPersonsPerson: Retrieve a person
- POST /v1/accounts/{account}/persons/{person} — PostAccountsAccountPersonsPerson: Update a person
- DELETE /v1/accounts/{account}/persons/{person} — DeleteAccountsAccountPersonsPerson: Delete a person
- POST /v1/accounts/{account}/reject — PostAccountsAccountReject: Reject an account
- POST /v1/accounts/{account}/unreject — PostAccountsAccountUnreject: Unreject an account

## apple_pay
- GET /v1/apple_pay/domains — GetApplePayDomains: List apple pay domains.
- POST /v1/apple_pay/domains — PostApplePayDomains: Create an apple pay domain.
- GET /v1/apple_pay/domains/{domain} — GetApplePayDomainsDomain: Retrieve an apple pay domain.
- DELETE /v1/apple_pay/domains/{domain} — DeleteApplePayDomainsDomain: Delete an apple pay domain.

## application_fees
- GET /v1/application_fees — GetApplicationFees: List all application fees
- GET /v1/application_fees/{fee}/refunds/{id} — GetApplicationFeesFeeRefundsId: Retrieve an application fee refund
- POST /v1/application_fees/{fee}/refunds/{id} — PostApplicationFeesFeeRefundsId: Update an application fee refund
- GET /v1/application_fees/{id} — GetApplicationFeesId: Retrieve an application fee
- POST /v1/application_fees/{id}/refund — PostApplicationFeesIdRefund
- GET /v1/application_fees/{id}/refunds — GetApplicationFeesIdRefunds: List all application fee refunds
- POST /v1/application_fees/{id}/refunds — PostApplicationFeesIdRefunds: Create an application fee refund

## apps
- GET /v1/apps/installs — GetAppsInstalls: List all app installs
- POST /v1/apps/installs — PostAppsInstalls: Create an app install
- GET /v1/apps/installs/{id} — GetAppsInstallsId: Retrieve an app install
- POST /v1/apps/installs/{id} — PostAppsInstallsId: Update an app install
- POST /v1/apps/installs/{id}/uninstall — PostAppsInstallsIdUninstall: Uninstall an app install
- GET /v1/apps/secrets — GetAppsSecrets: List secrets
- POST /v1/apps/secrets — PostAppsSecrets: Set a Secret
- POST /v1/apps/secrets/delete — PostAppsSecretsDelete: Delete a Secret
- GET /v1/apps/secrets/find — GetAppsSecretsFind: Find a Secret

## balance
- GET /v1/balance — GetBalance: Retrieve balance
- GET /v1/balance/history — GetBalanceHistory: List all balance transactions
- GET /v1/balance/history/{id} — GetBalanceHistoryId: Retrieve a balance transaction

## balance_settings
- GET /v1/balance_settings — GetBalanceSettings: Retrieve balance settings
- POST /v1/balance_settings — PostBalanceSettings: Update balance settings

## balance_transactions
- GET /v1/balance_transactions — GetBalanceTransactions: List all balance transactions
- GET /v1/balance_transactions/{id} — GetBalanceTransactionsId: Retrieve a balance transaction

## billing
- GET /v1/billing/alerts — GetBillingAlerts: List billing alerts
- POST /v1/billing/alerts — PostBillingAlerts: Create a billing alert
- GET /v1/billing/alerts/{id} — GetBillingAlertsId: Retrieve a billing alert
- POST /v1/billing/alerts/{id}/activate — PostBillingAlertsIdActivate: Activate a billing alert
- POST /v1/billing/alerts/{id}/archive — PostBillingAlertsIdArchive: Archive a billing alert
- POST /v1/billing/alerts/{id}/deactivate — PostBillingAlertsIdDeactivate: Deactivate a billing alert
- GET /v1/billing/credit_balance_summary — GetBillingCreditBalanceSummary: Retrieve the credit balance summary for a customer
- GET /v1/billing/credit_balance_transactions — GetBillingCreditBalanceTransactions: List credit balance transactions
- GET /v1/billing/credit_balance_transactions/{id} — GetBillingCreditBalanceTransactionsId: Retrieve a credit balance transaction
- GET /v1/billing/credit_grants — GetBillingCreditGrants: List credit grants
- POST /v1/billing/credit_grants — PostBillingCreditGrants: Create a credit grant
- GET /v1/billing/credit_grants/{id} — GetBillingCreditGrantsId: Retrieve a credit grant
- POST /v1/billing/credit_grants/{id} — PostBillingCreditGrantsId: Update a credit grant
- POST /v1/billing/credit_grants/{id}/expire — PostBillingCreditGrantsIdExpire: Expire a credit grant
- POST /v1/billing/credit_grants/{id}/void — PostBillingCreditGrantsIdVoid: Void a credit grant
- GET /v1/billing/feedback_options — GetBillingFeedbackOptions: List all feedback options
- POST /v1/billing/feedback_options — PostBillingFeedbackOptions: Create a feedback option
- GET /v1/billing/feedback_options/{id} — GetBillingFeedbackOptionsId: Retrieve a feedback option
- POST /v1/billing/feedback_options/{id} — PostBillingFeedbackOptionsId: Update a feedback option
- POST /v1/billing/feedback_options/{id}/deactivate — PostBillingFeedbackOptionsIdDeactivate: Deactivate a feedback option
- POST /v1/billing/meter_event_adjustments — PostBillingMeterEventAdjustments: Create a billing meter event adjustment
- POST /v1/billing/meter_events — PostBillingMeterEvents: Create a billing meter event
- GET /v1/billing/meters — GetBillingMeters: List billing meters
- POST /v1/billing/meters — PostBillingMeters: Create a billing meter
- GET /v1/billing/meters/{id} — GetBillingMetersId: Retrieve a billing meter
- POST /v1/billing/meters/{id} — PostBillingMetersId: Update a billing meter
- POST /v1/billing/meters/{id}/deactivate — PostBillingMetersIdDeactivate: Deactivate a billing meter
- GET /v1/billing/meters/{id}/event_summaries — GetBillingMetersIdEventSummaries: List billing meter event summaries
- POST /v1/billing/meters/{id}/reactivate — PostBillingMetersIdReactivate: Reactivate a billing meter

## billing_portal
- GET /v1/billing_portal/configurations — GetBillingPortalConfigurations: List portal configurations
- POST /v1/billing_portal/configurations — PostBillingPortalConfigurations: Create a portal configuration
- GET /v1/billing_portal/configurations/{configuration} — GetBillingPortalConfigurationsConfiguration: Retrieve a portal configuration
- POST /v1/billing_portal/configurations/{configuration} — PostBillingPortalConfigurationsConfiguration: Update a portal configuration
- POST /v1/billing_portal/sessions — PostBillingPortalSessions: Create a portal session

## charges
- GET /v1/charges — GetCharges: List all charges
- POST /v1/charges — PostCharges: Create a charge
- GET /v1/charges/search — GetChargesSearch: Search charges
- GET /v1/charges/{charge} — GetChargesCharge: Retrieve a charge
- POST /v1/charges/{charge} — PostChargesCharge: Update a charge
- POST /v1/charges/{charge}/capture — PostChargesChargeCapture: Capture a charge
- GET /v1/charges/{charge}/dispute — GetChargesChargeDispute: Retrieve a dispute for a specified charge.
- POST /v1/charges/{charge}/dispute — PostChargesChargeDispute
- POST /v1/charges/{charge}/dispute/close — PostChargesChargeDisputeClose
- POST /v1/charges/{charge}/refund — PostChargesChargeRefund: Create a refund
- GET /v1/charges/{charge}/refunds — GetChargesChargeRefunds: List all refunds
- POST /v1/charges/{charge}/refunds — PostChargesChargeRefunds: Create a refund
- GET /v1/charges/{charge}/refunds/{refund} — GetChargesChargeRefundsRefund: Retrieves the details of an existing refund.
- POST /v1/charges/{charge}/refunds/{refund} — PostChargesChargeRefundsRefund: Update a specified refund.

## checkout
- GET /v1/checkout/sessions — GetCheckoutSessions: List all Checkout Sessions
- POST /v1/checkout/sessions — PostCheckoutSessions: Create a Checkout Session
- GET /v1/checkout/sessions/{session} — GetCheckoutSessionsSession: Retrieve a Checkout Session
- POST /v1/checkout/sessions/{session} — PostCheckoutSessionsSession: Update a Checkout Session
- POST /v1/checkout/sessions/{session}/expire — PostCheckoutSessionsSessionExpire: Expire a Checkout Session
- GET /v1/checkout/sessions/{session}/line_items — GetCheckoutSessionsSessionLineItems: Retrieve a Checkout Session's line items

## climate
- GET /v1/climate/orders — GetClimateOrders: List orders
- POST /v1/climate/orders — PostClimateOrders: Create an order
- GET /v1/climate/orders/{order} — GetClimateOrdersOrder: Retrieve an order
- POST /v1/climate/orders/{order} — PostClimateOrdersOrder: Update an order
- POST /v1/climate/orders/{order}/cancel — PostClimateOrdersOrderCancel: Cancel an order
- GET /v1/climate/products — GetClimateProducts: List products
- GET /v1/climate/products/{product} — GetClimateProductsProduct: Retrieve a product
- GET /v1/climate/suppliers — GetClimateSuppliers: List suppliers
- GET /v1/climate/suppliers/{supplier} — GetClimateSuppliersSupplier: Retrieve a supplier

## confirmation_tokens
- GET /v1/confirmation_tokens/{confirmation_token} — GetConfirmationTokensConfirmationToken: Retrieve a ConfirmationToken

## country_specs
- GET /v1/country_specs — GetCountrySpecs: List Country Specs
- GET /v1/country_specs/{country} — GetCountrySpecsCountry: Retrieve a Country Spec

## coupons
- GET /v1/coupons — GetCoupons: List all coupons
- POST /v1/coupons — PostCoupons: Create a coupon
- GET /v1/coupons/{coupon} — GetCouponsCoupon: Retrieve a coupon
- POST /v1/coupons/{coupon} — PostCouponsCoupon: Update a coupon
- DELETE /v1/coupons/{coupon} — DeleteCouponsCoupon: Delete a coupon

## credit_notes
- GET /v1/credit_notes — GetCreditNotes: List all credit notes
- POST /v1/credit_notes — PostCreditNotes: Create a credit note
- GET /v1/credit_notes/preview — GetCreditNotesPreview: Preview a credit note
- GET /v1/credit_notes/preview/lines — GetCreditNotesPreviewLines: Retrieve a credit note preview's line items
- GET /v1/credit_notes/{credit_note}/lines — GetCreditNotesCreditNoteLines: Retrieve a credit note's line items
- GET /v1/credit_notes/{id} — GetCreditNotesId: Retrieve a credit note
- POST /v1/credit_notes/{id} — PostCreditNotesId: Update a credit note
- POST /v1/credit_notes/{id}/void — PostCreditNotesIdVoid: Void a credit note

## customer_sessions
- POST /v1/customer_sessions — PostCustomerSessions: Create a Customer Session

## customers
- GET /v1/customers — GetCustomers: List all customers
- POST /v1/customers — PostCustomers: Create a customer
- GET /v1/customers/search — GetCustomersSearch: Search customers
- GET /v1/customers/{customer} — GetCustomersCustomer: Retrieve a customer
- POST /v1/customers/{customer} — PostCustomersCustomer: Update a customer
- DELETE /v1/customers/{customer} — DeleteCustomersCustomer: Delete a customer
- GET /v1/customers/{customer}/balance_transactions — GetCustomersCustomerBalanceTransactions: List customer balance transactions
- POST /v1/customers/{customer}/balance_transactions — PostCustomersCustomerBalanceTransactions: Create a customer balance transaction
- GET /v1/customers/{customer}/balance_transactions/{transaction} — GetCustomersCustomerBalanceTransactionsTransaction: Retrieve a customer balance transaction
- POST /v1/customers/{customer}/balance_transactions/{transaction} — PostCustomersCustomerBalanceTransactionsTransaction: Update a customer credit balance transaction
- GET /v1/customers/{customer}/bank_accounts — GetCustomersCustomerBankAccounts: List all bank accounts (deprecated)
- POST /v1/customers/{customer}/bank_accounts — PostCustomersCustomerBankAccounts: Create a card
- GET /v1/customers/{customer}/bank_accounts/{id} — GetCustomersCustomerBankAccountsId: Retrieve a bank account (deprecated)
- POST /v1/customers/{customer}/bank_accounts/{id} — PostCustomersCustomerBankAccountsId: Update a card
- DELETE /v1/customers/{customer}/bank_accounts/{id} — DeleteCustomersCustomerBankAccountsId: Delete a customer source
- POST /v1/customers/{customer}/bank_accounts/{id}/verify — PostCustomersCustomerBankAccountsIdVerify: Verify a bank account
- GET /v1/customers/{customer}/cards — GetCustomersCustomerCards: List all cards (deprecated)
- POST /v1/customers/{customer}/cards — PostCustomersCustomerCards: Create a card
- GET /v1/customers/{customer}/cards/{id} — GetCustomersCustomerCardsId: Retrieve a card (deprecated)
- POST /v1/customers/{customer}/cards/{id} — PostCustomersCustomerCardsId: Update a card
- DELETE /v1/customers/{customer}/cards/{id} — DeleteCustomersCustomerCardsId: Delete a customer source
- GET /v1/customers/{customer}/cash_balance — GetCustomersCustomerCashBalance: Retrieve a cash balance
- POST /v1/customers/{customer}/cash_balance — PostCustomersCustomerCashBalance: Update a cash balance's settings
- GET /v1/customers/{customer}/cash_balance_transactions — GetCustomersCustomerCashBalanceTransactions: List cash balance transactions
- GET /v1/customers/{customer}/cash_balance_transactions/{transaction} — GetCustomersCustomerCashBalanceTransactionsTransaction: Retrieve a cash balance transaction
- GET /v1/customers/{customer}/discount — GetCustomersCustomerDiscount
- DELETE /v1/customers/{customer}/discount — DeleteCustomersCustomerDiscount: Delete a customer discount
- POST /v1/customers/{customer}/funding_instructions — PostCustomersCustomerFundingInstructions: Create or retrieve funding instructions for a customer cash balance
- GET /v1/customers/{customer}/payment_methods — GetCustomersCustomerPaymentMethods: List a Customer's PaymentMethods
- GET /v1/customers/{customer}/payment_methods/{payment_method} — GetCustomersCustomerPaymentMethodsPaymentMethod: Retrieve a Customer's PaymentMethod
- GET /v1/customers/{customer}/sources — GetCustomersCustomerSources: List sources for a specified customer.
- POST /v1/customers/{customer}/sources — PostCustomersCustomerSources: Create a card
- GET /v1/customers/{customer}/sources/{id} — GetCustomersCustomerSourcesId: Retrieve a specified source for a given customer.
- POST /v1/customers/{customer}/sources/{id} — PostCustomersCustomerSourcesId: Update a card
- DELETE /v1/customers/{customer}/sources/{id} — DeleteCustomersCustomerSourcesId: Delete a customer source
- POST /v1/customers/{customer}/sources/{id}/verify — PostCustomersCustomerSourcesIdVerify: Verify a bank account
- GET /v1/customers/{customer}/subscriptions — GetCustomersCustomerSubscriptions: List active subscriptions
- POST /v1/customers/{customer}/subscriptions — PostCustomersCustomerSubscriptions: Create a subscription
- GET /v1/customers/{customer}/subscriptions/{subscription_exposed_id} — GetCustomersCustomerSubscriptionsSubscriptionExposedId: Retrieve a subscription
- POST /v1/customers/{customer}/subscriptions/{subscription_exposed_id} — PostCustomersCustomerSubscriptionsSubscriptionExposedId: Update a subscription on a customer
- DELETE /v1/customers/{customer}/subscriptions/{subscription_exposed_id} — DeleteCustomersCustomerSubscriptionsSubscriptionExposedId: Cancel a subscription
- GET /v1/customers/{customer}/subscriptions/{subscription_exposed_id}/discount — GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscount
- DELETE /v1/customers/{customer}/subscriptions/{subscription_exposed_id}/discount — DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscount: Delete a customer discount
- GET /v1/customers/{customer}/tax_ids — GetCustomersCustomerTaxIds: List all Customer tax IDs
- POST /v1/customers/{customer}/tax_ids — PostCustomersCustomerTaxIds: Create a Customer tax ID
- GET /v1/customers/{customer}/tax_ids/{id} — GetCustomersCustomerTaxIdsId: Retrieve a Customer tax ID
- DELETE /v1/customers/{customer}/tax_ids/{id} — DeleteCustomersCustomerTaxIdsId: Delete a Customer tax ID

## disputes
- GET /v1/disputes — GetDisputes: List all disputes
- GET /v1/disputes/{dispute} — GetDisputesDispute: Retrieve a dispute
- POST /v1/disputes/{dispute} — PostDisputesDispute: Update a dispute
- POST /v1/disputes/{dispute}/close — PostDisputesDisputeClose: Close a dispute

## entitlements
- GET /v1/entitlements/active_entitlements — GetEntitlementsActiveEntitlements: List all active entitlements
- GET /v1/entitlements/active_entitlements/{id} — GetEntitlementsActiveEntitlementsId: Retrieve an active entitlement
- GET /v1/entitlements/features — GetEntitlementsFeatures: List all features
- POST /v1/entitlements/features — PostEntitlementsFeatures: Create a feature
- GET /v1/entitlements/features/{id} — GetEntitlementsFeaturesId: Retrieve a feature
- POST /v1/entitlements/features/{id} — PostEntitlementsFeaturesId: Updates a feature

## ephemeral_keys
- POST /v1/ephemeral_keys — PostEphemeralKeys: Create an ephemeral key
- DELETE /v1/ephemeral_keys/{key} — DeleteEphemeralKeysKey: Immediately invalidate an ephemeral key

## events
- GET /v1/events — GetEvents: List all events
- GET /v1/events/{id} — GetEventsId: Retrieve an event

## exchange_rates
- GET /v1/exchange_rates — GetExchangeRates: List all exchange rates
- GET /v1/exchange_rates/{rate_id} — GetExchangeRatesRateId: Retrieve an exchange rate

## external_accounts
- POST /v1/external_accounts/{id} — PostExternalAccountsId: Update a bank account

## file_links
- GET /v1/file_links — GetFileLinks: List all file links
- POST /v1/file_links — PostFileLinks: Create a file link
- GET /v1/file_links/{link} — GetFileLinksLink: Retrieve a file link
- POST /v1/file_links/{link} — PostFileLinksLink: Update a file link

## files
- GET /v1/files — GetFiles: List all files
- POST /v1/files — PostFiles: Create a file
- GET /v1/files/{file} — GetFilesFile: Retrieve a file

## financial_connections
- GET /v1/financial_connections/accounts — GetFinancialConnectionsAccounts: List Accounts
- GET /v1/financial_connections/accounts/{account} — GetFinancialConnectionsAccountsAccount: Retrieve an Account
- POST /v1/financial_connections/accounts/{account}/disconnect — PostFinancialConnectionsAccountsAccountDisconnect: Disconnect an Account
- GET /v1/financial_connections/accounts/{account}/owners — GetFinancialConnectionsAccountsAccountOwners: List Account Owners
- POST /v1/financial_connections/accounts/{account}/refresh — PostFinancialConnectionsAccountsAccountRefresh: Refresh Account data
- POST /v1/financial_connections/accounts/{account}/subscribe — PostFinancialConnectionsAccountsAccountSubscribe: Subscribe to data refreshes for an Account
- POST /v1/financial_connections/accounts/{account}/unsubscribe — PostFinancialConnectionsAccountsAccountUnsubscribe: Unsubscribe from data refreshes for an Account
- POST /v1/financial_connections/sessions — PostFinancialConnectionsSessions: Create a Session
- GET /v1/financial_connections/sessions/{session} — GetFinancialConnectionsSessionsSession: Retrieve a Session
- GET /v1/financial_connections/transactions — GetFinancialConnectionsTransactions: List Transactions
- GET /v1/financial_connections/transactions/{transaction} — GetFinancialConnectionsTransactionsTransaction: Retrieve a Transaction

## forwarding
- GET /v1/forwarding/requests — GetForwardingRequests: List all ForwardingRequests
- POST /v1/forwarding/requests — PostForwardingRequests: Create a ForwardingRequest
- GET /v1/forwarding/requests/{id} — GetForwardingRequestsId: Retrieve a ForwardingRequest

## identity
- GET /v1/identity/verification_reports — GetIdentityVerificationReports: List VerificationReports
- GET /v1/identity/verification_reports/{report} — GetIdentityVerificationReportsReport: Retrieve a VerificationReport
- GET /v1/identity/verification_sessions — GetIdentityVerificationSessions: List VerificationSessions
- POST /v1/identity/verification_sessions — PostIdentityVerificationSessions: Create a VerificationSession
- GET /v1/identity/verification_sessions/{session} — GetIdentityVerificationSessionsSession: Retrieve a VerificationSession
- POST /v1/identity/verification_sessions/{session} — PostIdentityVerificationSessionsSession: Update a VerificationSession
- POST /v1/identity/verification_sessions/{session}/cancel — PostIdentityVerificationSessionsSessionCancel: Cancel a VerificationSession
- POST /v1/identity/verification_sessions/{session}/redact — PostIdentityVerificationSessionsSessionRedact: Redact a VerificationSession

## invoice_payments
- GET /v1/invoice_payments — GetInvoicePayments: List all payments for an invoice
- GET /v1/invoice_payments/{invoice_payment} — GetInvoicePaymentsInvoicePayment: Retrieve an InvoicePayment

## invoice_rendering_templates
- GET /v1/invoice_rendering_templates — GetInvoiceRenderingTemplates: List all invoice rendering templates
- GET /v1/invoice_rendering_templates/{template} — GetInvoiceRenderingTemplatesTemplate: Retrieve an invoice rendering template
- POST /v1/invoice_rendering_templates/{template}/archive — PostInvoiceRenderingTemplatesTemplateArchive: Archive an invoice rendering template
- POST /v1/invoice_rendering_templates/{template}/unarchive — PostInvoiceRenderingTemplatesTemplateUnarchive: Unarchive an invoice rendering template

## invoiceitems
- GET /v1/invoiceitems — GetInvoiceitems: List all invoice items
- POST /v1/invoiceitems — PostInvoiceitems: Create an invoice item
- GET /v1/invoiceitems/{invoiceitem} — GetInvoiceitemsInvoiceitem: Retrieve an invoice item
- POST /v1/invoiceitems/{invoiceitem} — PostInvoiceitemsInvoiceitem: Update an invoice item
- DELETE /v1/invoiceitems/{invoiceitem} — DeleteInvoiceitemsInvoiceitem: Delete an invoice item

## invoices
- GET /v1/invoices — GetInvoices: List all invoices
- POST /v1/invoices — PostInvoices: Create an invoice
- POST /v1/invoices/create_preview — PostInvoicesCreatePreview: Create a preview invoice
- GET /v1/invoices/search — GetInvoicesSearch: Search invoices
- GET /v1/invoices/{invoice} — GetInvoicesInvoice: Retrieve an invoice
- POST /v1/invoices/{invoice} — PostInvoicesInvoice: Update an invoice
- DELETE /v1/invoices/{invoice} — DeleteInvoicesInvoice: Delete a draft invoice
- POST /v1/invoices/{invoice}/add_lines — PostInvoicesInvoiceAddLines: Bulk add invoice line items
- POST /v1/invoices/{invoice}/attach_payment — PostInvoicesInvoiceAttachPayment: Attach a payment to an Invoice
- POST /v1/invoices/{invoice}/finalize — PostInvoicesInvoiceFinalize: Finalize an invoice
- GET /v1/invoices/{invoice}/lines — GetInvoicesInvoiceLines: Retrieve an invoice's line items
- POST /v1/invoices/{invoice}/lines/{line_item_id} — PostInvoicesInvoiceLinesLineItemId: Update an invoice's line item
- POST /v1/invoices/{invoice}/mark_uncollectible — PostInvoicesInvoiceMarkUncollectible: Mark an invoice as uncollectible
- POST /v1/invoices/{invoice}/pay — PostInvoicesInvoicePay: Pay an invoice
- POST /v1/invoices/{invoice}/remove_lines — PostInvoicesInvoiceRemoveLines: Bulk remove invoice line items
- POST /v1/invoices/{invoice}/send — PostInvoicesInvoiceSend: Send an invoice for manual payment
- POST /v1/invoices/{invoice}/update_lines — PostInvoicesInvoiceUpdateLines: Bulk update invoice line items
- POST /v1/invoices/{invoice}/void — PostInvoicesInvoiceVoid: Void an invoice

## issuing
- GET /v1/issuing/authorizations — GetIssuingAuthorizations: List all authorizations
- GET /v1/issuing/authorizations/{authorization} — GetIssuingAuthorizationsAuthorization: Retrieve an authorization
- POST /v1/issuing/authorizations/{authorization} — PostIssuingAuthorizationsAuthorization: Update an authorization
- POST /v1/issuing/authorizations/{authorization}/approve — PostIssuingAuthorizationsAuthorizationApprove: Approve an authorization (deprecated)
- POST /v1/issuing/authorizations/{authorization}/decline — PostIssuingAuthorizationsAuthorizationDecline: Decline an authorization (deprecated)
- GET /v1/issuing/cardholders — GetIssuingCardholders: List all cardholders
- POST /v1/issuing/cardholders — PostIssuingCardholders: Create a cardholder
- GET /v1/issuing/cardholders/{cardholder} — GetIssuingCardholdersCardholder: Retrieve a cardholder
- POST /v1/issuing/cardholders/{cardholder} — PostIssuingCardholdersCardholder: Update a cardholder
- GET /v1/issuing/cards — GetIssuingCards: List all cards
- POST /v1/issuing/cards — PostIssuingCards: Create a card
- GET /v1/issuing/cards/{card} — GetIssuingCardsCard: Retrieve a card
- POST /v1/issuing/cards/{card} — PostIssuingCardsCard: Update a card
- GET /v1/issuing/disputes — GetIssuingDisputes: List all disputes
- POST /v1/issuing/disputes — PostIssuingDisputes: Create a dispute
- GET /v1/issuing/disputes/{dispute} — GetIssuingDisputesDispute: Retrieve a dispute
- POST /v1/issuing/disputes/{dispute} — PostIssuingDisputesDispute: Update a dispute
- POST /v1/issuing/disputes/{dispute}/submit — PostIssuingDisputesDisputeSubmit: Submit a dispute
- GET /v1/issuing/personalization_designs — GetIssuingPersonalizationDesigns: List all personalization designs
- POST /v1/issuing/personalization_designs — PostIssuingPersonalizationDesigns: Create a personalization design
- GET /v1/issuing/personalization_designs/{personalization_design} — GetIssuingPersonalizationDesignsPersonalizationDesign: Retrieve a personalization design
- POST /v1/issuing/personalization_designs/{personalization_design} — PostIssuingPersonalizationDesignsPersonalizationDesign: Update a personalization design
- GET /v1/issuing/physical_bundles — GetIssuingPhysicalBundles: List all physical bundles
- GET /v1/issuing/physical_bundles/{physical_bundle} — GetIssuingPhysicalBundlesPhysicalBundle: Retrieve a physical bundle
- GET /v1/issuing/settlements/{settlement} — GetIssuingSettlementsSettlement: Retrieve a settlement
- POST /v1/issuing/settlements/{settlement} — PostIssuingSettlementsSettlement: Update a settlement
- GET /v1/issuing/tokens — GetIssuingTokens: List all issuing tokens for card
- GET /v1/issuing/tokens/{token} — GetIssuingTokensToken: Retrieve an issuing token
- POST /v1/issuing/tokens/{token} — PostIssuingTokensToken: Update a token status
- GET /v1/issuing/transactions — GetIssuingTransactions: List all transactions
- GET /v1/issuing/transactions/{transaction} — GetIssuingTransactionsTransaction: Retrieve a transaction
- POST /v1/issuing/transactions/{transaction} — PostIssuingTransactionsTransaction: Update a transaction

## link_account_sessions
- POST /v1/link_account_sessions — PostLinkAccountSessions: Create a Session
- GET /v1/link_account_sessions/{session} — GetLinkAccountSessionsSession: Retrieve a Session

## linked_accounts
- GET /v1/linked_accounts — GetLinkedAccounts: List Accounts
- GET /v1/linked_accounts/{account} — GetLinkedAccountsAccount: Retrieve an Account
- POST /v1/linked_accounts/{account}/disconnect — PostLinkedAccountsAccountDisconnect: Disconnect an Account
- GET /v1/linked_accounts/{account}/owners — GetLinkedAccountsAccountOwners: List Account Owners
- POST /v1/linked_accounts/{account}/refresh — PostLinkedAccountsAccountRefresh: Refresh Account data

## mandates
- GET /v1/mandates/{mandate} — GetMandatesMandate: Retrieve a Mandate

## payment_attempt_records
- GET /v1/payment_attempt_records — GetPaymentAttemptRecords: List Payment Attempt Records
- GET /v1/payment_attempt_records/{id} — GetPaymentAttemptRecordsId: Retrieve a Payment Attempt Record

## payment_intents
- GET /v1/payment_intents — GetPaymentIntents: List all PaymentIntents
- POST /v1/payment_intents — PostPaymentIntents: Create a PaymentIntent
- GET /v1/payment_intents/search — GetPaymentIntentsSearch: Search PaymentIntents
- GET /v1/payment_intents/{intent} — GetPaymentIntentsIntent: Retrieve a PaymentIntent
- POST /v1/payment_intents/{intent} — PostPaymentIntentsIntent: Update a PaymentIntent
- GET /v1/payment_intents/{intent}/amount_details_line_items — GetPaymentIntentsIntentAmountDetailsLineItems: List all PaymentIntent LineItems
- POST /v1/payment_intents/{intent}/apply_customer_balance — PostPaymentIntentsIntentApplyCustomerBalance: Reconcile a customer_balance PaymentIntent
- POST /v1/payment_intents/{intent}/cancel — PostPaymentIntentsIntentCancel: Cancel a PaymentIntent
- POST /v1/payment_intents/{intent}/capture — PostPaymentIntentsIntentCapture: Capture a PaymentIntent
- POST /v1/payment_intents/{intent}/confirm — PostPaymentIntentsIntentConfirm: Confirm a PaymentIntent
- POST /v1/payment_intents/{intent}/increment_authorization — PostPaymentIntentsIntentIncrementAuthorization: Increment an authorization
- POST /v1/payment_intents/{intent}/verify_microdeposits — PostPaymentIntentsIntentVerifyMicrodeposits: Verify microdeposits on a PaymentIntent

## payment_links
- GET /v1/payment_links — GetPaymentLinks: List all payment links
- POST /v1/payment_links — PostPaymentLinks: Create a payment link
- GET /v1/payment_links/{payment_link} — GetPaymentLinksPaymentLink: Retrieve payment link
- POST /v1/payment_links/{payment_link} — PostPaymentLinksPaymentLink: Update a payment link
- GET /v1/payment_links/{payment_link}/line_items — GetPaymentLinksPaymentLinkLineItems: Retrieve a payment link's line items

## payment_method_configurations
- GET /v1/payment_method_configurations — GetPaymentMethodConfigurations: List payment method configurations
- POST /v1/payment_method_configurations — PostPaymentMethodConfigurations: Create a payment method configuration
- GET /v1/payment_method_configurations/{configuration} — GetPaymentMethodConfigurationsConfiguration: Retrieve payment method configuration
- POST /v1/payment_method_configurations/{configuration} — PostPaymentMethodConfigurationsConfiguration: Update payment method configuration

## payment_method_domains
- GET /v1/payment_method_domains — GetPaymentMethodDomains: List payment method domains
- POST /v1/payment_method_domains — PostPaymentMethodDomains: Create a payment method domain
- GET /v1/payment_method_domains/{payment_method_domain} — GetPaymentMethodDomainsPaymentMethodDomain: Retrieve a payment method domain
- POST /v1/payment_method_domains/{payment_method_domain} — PostPaymentMethodDomainsPaymentMethodDomain: Update a payment method domain
- POST /v1/payment_method_domains/{payment_method_domain}/validate — PostPaymentMethodDomainsPaymentMethodDomainValidate: Validate an existing payment method domain

## payment_methods
- GET /v1/payment_methods — GetPaymentMethods: List PaymentMethods
- POST /v1/payment_methods — PostPaymentMethods: Create a PaymentMethod
- GET /v1/payment_methods/{payment_method} — GetPaymentMethodsPaymentMethod: Retrieve a PaymentMethod
- POST /v1/payment_methods/{payment_method} — PostPaymentMethodsPaymentMethod: Update a PaymentMethod
- POST /v1/payment_methods/{payment_method}/attach — PostPaymentMethodsPaymentMethodAttach: Attach a PaymentMethod to a Customer
- POST /v1/payment_methods/{payment_method}/detach — PostPaymentMethodsPaymentMethodDetach: Detach a PaymentMethod from a Customer

## payment_records
- GET /v1/payment_records — GetPaymentRecords: List Payment Records
- POST /v1/payment_records/report_payment — PostPaymentRecordsReportPayment: Report a payment
- GET /v1/payment_records/{id} — GetPaymentRecordsId: Retrieve a Payment Record
- POST /v1/payment_records/{id}/report_payment_attempt — PostPaymentRecordsIdReportPaymentAttempt: Report a payment attempt
- POST /v1/payment_records/{id}/report_payment_attempt_canceled — PostPaymentRecordsIdReportPaymentAttemptCanceled: Report payment attempt canceled
- POST /v1/payment_records/{id}/report_payment_attempt_failed — PostPaymentRecordsIdReportPaymentAttemptFailed: Report payment attempt failed
- POST /v1/payment_records/{id}/report_payment_attempt_guaranteed — PostPaymentRecordsIdReportPaymentAttemptGuaranteed: Report payment attempt guaranteed
- POST /v1/payment_records/{id}/report_payment_attempt_informational — PostPaymentRecordsIdReportPaymentAttemptInformational: Report payment attempt informational
- POST /v1/payment_records/{id}/report_refund — PostPaymentRecordsIdReportRefund: Report a refund

## payouts
- GET /v1/payouts — GetPayouts: List all payouts
- POST /v1/payouts — PostPayouts: Create a payout
- GET /v1/payouts/{payout} — GetPayoutsPayout: Retrieve a payout
- POST /v1/payouts/{payout} — PostPayoutsPayout: Update a payout
- POST /v1/payouts/{payout}/cancel — PostPayoutsPayoutCancel: Cancel a payout
- POST /v1/payouts/{payout}/reverse — PostPayoutsPayoutReverse: Reverse a payout

## plans
- GET /v1/plans — GetPlans: List all plans
- POST /v1/plans — PostPlans: Create a plan
- GET /v1/plans/{plan} — GetPlansPlan: Retrieve a plan
- POST /v1/plans/{plan} — PostPlansPlan: Update a plan
- DELETE /v1/plans/{plan} — DeletePlansPlan: Delete a plan

## prices
- GET /v1/prices — GetPrices: List all prices
- POST /v1/prices — PostPrices: Create a price
- GET /v1/prices/search — GetPricesSearch: Search prices
- GET /v1/prices/{price} — GetPricesPrice: Retrieve a price
- POST /v1/prices/{price} — PostPricesPrice: Update a price

## product_catalog
- GET /v1/product_catalog/trial_offers — GetProductCatalogTrialOffers: List trial offers
- POST /v1/product_catalog/trial_offers — PostProductCatalogTrialOffers: Create a trial offer
- GET /v1/product_catalog/trial_offers/{id} — GetProductCatalogTrialOffersId: Retrieve a trial offer
- POST /v1/product_catalog/trial_offers/{id} — PostProductCatalogTrialOffersId: Update a trial offer

## products
- GET /v1/products — GetProducts: List all products
- POST /v1/products — PostProducts: Create a product
- GET /v1/products/search — GetProductsSearch: Search products
- GET /v1/products/{id} — GetProductsId: Retrieve a product
- POST /v1/products/{id} — PostProductsId: Update a product
- DELETE /v1/products/{id} — DeleteProductsId: Delete a product
- GET /v1/products/{product}/features — GetProductsProductFeatures: List all features attached to a product
- POST /v1/products/{product}/features — PostProductsProductFeatures: Attach a feature to a product
- GET /v1/products/{product}/features/{id} — GetProductsProductFeaturesId: Retrieve a product_feature
- DELETE /v1/products/{product}/features/{id} — DeleteProductsProductFeaturesId: Remove a feature from a product

## promotion_codes
- GET /v1/promotion_codes — GetPromotionCodes: List all promotion codes
- POST /v1/promotion_codes — PostPromotionCodes: Create a promotion code
- GET /v1/promotion_codes/{promotion_code} — GetPromotionCodesPromotionCode: Retrieve a promotion code
- POST /v1/promotion_codes/{promotion_code} — PostPromotionCodesPromotionCode: Update a promotion code

## quotes
- GET /v1/quotes — GetQuotes: List all quotes
- POST /v1/quotes — PostQuotes: Create a quote
- GET /v1/quotes/{quote} — GetQuotesQuote: Retrieve a quote
- POST /v1/quotes/{quote} — PostQuotesQuote: Update a quote
- POST /v1/quotes/{quote}/accept — PostQuotesQuoteAccept: Accept a quote
- POST /v1/quotes/{quote}/cancel — PostQuotesQuoteCancel: Cancel a quote
- GET /v1/quotes/{quote}/computed_upfront_line_items — GetQuotesQuoteComputedUpfrontLineItems: Retrieve a quote's upfront line items
- POST /v1/quotes/{quote}/finalize — PostQuotesQuoteFinalize: Finalize a quote
- GET /v1/quotes/{quote}/line_items — GetQuotesQuoteLineItems: Retrieve a quote's line items
- GET /v1/quotes/{quote}/pdf — GetQuotesQuotePdf: Download quote PDF

## radar
- GET /v1/radar/early_fraud_warnings — GetRadarEarlyFraudWarnings: List all early fraud warnings
- GET /v1/radar/early_fraud_warnings/{early_fraud_warning} — GetRadarEarlyFraudWarningsEarlyFraudWarning: Retrieve an early fraud warning
- POST /v1/radar/payment_evaluations — PostRadarPaymentEvaluations: Create a Payment Evaluation
- GET /v1/radar/value_list_items — GetRadarValueListItems: List all value list items
- POST /v1/radar/value_list_items — PostRadarValueListItems: Create a value list item
- GET /v1/radar/value_list_items/{item} — GetRadarValueListItemsItem: Retrieve a value list item
- DELETE /v1/radar/value_list_items/{item} — DeleteRadarValueListItemsItem: Delete a value list item
- GET /v1/radar/value_lists — GetRadarValueLists: List all value lists
- POST /v1/radar/value_lists — PostRadarValueLists: Create a value list
- GET /v1/radar/value_lists/{value_list} — GetRadarValueListsValueList: Retrieve a value list
- POST /v1/radar/value_lists/{value_list} — PostRadarValueListsValueList: Update a value list
- DELETE /v1/radar/value_lists/{value_list} — DeleteRadarValueListsValueList: Delete a value list

## refunds
- GET /v1/refunds — GetRefunds: List all refunds
- POST /v1/refunds — PostRefunds: Create a refund
- GET /v1/refunds/{refund} — GetRefundsRefund: Retrieve a refund
- POST /v1/refunds/{refund} — PostRefundsRefund: Update a refund
- POST /v1/refunds/{refund}/cancel — PostRefundsRefundCancel: Cancel a refund

## reporting
- GET /v1/reporting/report_runs — GetReportingReportRuns: List all Report Runs
- POST /v1/reporting/report_runs — PostReportingReportRuns: Create a Report Run
- GET /v1/reporting/report_runs/{report_run} — GetReportingReportRunsReportRun: Retrieve a Report Run
- GET /v1/reporting/report_types — GetReportingReportTypes: List all Report Types
- GET /v1/reporting/report_types/{report_type} — GetReportingReportTypesReportType: Retrieve a Report Type

## reviews
- GET /v1/reviews — GetReviews: List all open reviews
- GET /v1/reviews/{review} — GetReviewsReview: Retrieve a review
- POST /v1/reviews/{review}/approve — PostReviewsReviewApprove: Approve a review

## setup_attempts
- GET /v1/setup_attempts — GetSetupAttempts: List all SetupAttempts

## setup_intents
- GET /v1/setup_intents — GetSetupIntents: List all SetupIntents
- POST /v1/setup_intents — PostSetupIntents: Create a SetupIntent
- GET /v1/setup_intents/{intent} — GetSetupIntentsIntent: Retrieve a SetupIntent
- POST /v1/setup_intents/{intent} — PostSetupIntentsIntent: Update a SetupIntent
- POST /v1/setup_intents/{intent}/cancel — PostSetupIntentsIntentCancel: Cancel a SetupIntent
- POST /v1/setup_intents/{intent}/confirm — PostSetupIntentsIntentConfirm: Confirm a SetupIntent
- POST /v1/setup_intents/{intent}/verify_microdeposits — PostSetupIntentsIntentVerifyMicrodeposits: Verify microdeposits on a SetupIntent

## shipping_rates
- GET /v1/shipping_rates — GetShippingRates: List all shipping rates
- POST /v1/shipping_rates — PostShippingRates: Create a shipping rate
- GET /v1/shipping_rates/{shipping_rate_token} — GetShippingRatesShippingRateToken: Retrieve a shipping rate
- POST /v1/shipping_rates/{shipping_rate_token} — PostShippingRatesShippingRateToken: Update a shipping rate

## sigma
- POST /v1/sigma/saved_queries/{id} — PostSigmaSavedQueriesId: Update an existing Sigma Query
- GET /v1/sigma/scheduled_query_runs — GetSigmaScheduledQueryRuns: List all scheduled query runs
- GET /v1/sigma/scheduled_query_runs/{scheduled_query_run} — GetSigmaScheduledQueryRunsScheduledQueryRun: Retrieve a scheduled query run

## sources
- POST /v1/sources — PostSources: Create a source
- GET /v1/sources/{source} — GetSourcesSource: Retrieve a source
- POST /v1/sources/{source} — PostSourcesSource: Update a source
- GET /v1/sources/{source}/mandate_notifications/{mandate_notification} — GetSourcesSourceMandateNotificationsMandateNotification: Retrieve a Source MandateNotification
- GET /v1/sources/{source}/source_transactions — GetSourcesSourceSourceTransactions: List source transactions for a given source.
- GET /v1/sources/{source}/source_transactions/{source_transaction} — GetSourcesSourceSourceTransactionsSourceTransaction: Retrieve a source transaction
- POST /v1/sources/{source}/verify — PostSourcesSourceVerify: Verify a given source.

## subscription_items
- GET /v1/subscription_items — GetSubscriptionItems: List all subscription items
- POST /v1/subscription_items — PostSubscriptionItems: Create a subscription item
- GET /v1/subscription_items/{item} — GetSubscriptionItemsItem: Retrieve a subscription item
- POST /v1/subscription_items/{item} — PostSubscriptionItemsItem: Update a subscription item
- DELETE /v1/subscription_items/{item} — DeleteSubscriptionItemsItem: Delete a subscription item

## subscription_schedules
- GET /v1/subscription_schedules — GetSubscriptionSchedules: List all schedules
- POST /v1/subscription_schedules — PostSubscriptionSchedules: Create a schedule
- GET /v1/subscription_schedules/{schedule} — GetSubscriptionSchedulesSchedule: Retrieve a schedule
- POST /v1/subscription_schedules/{schedule} — PostSubscriptionSchedulesSchedule: Update a schedule
- POST /v1/subscription_schedules/{schedule}/cancel — PostSubscriptionSchedulesScheduleCancel: Cancel a schedule
- POST /v1/subscription_schedules/{schedule}/release — PostSubscriptionSchedulesScheduleRelease: Release a schedule

## subscriptions
- GET /v1/subscriptions — GetSubscriptions: List subscriptions
- POST /v1/subscriptions — PostSubscriptions: Create a subscription
- GET /v1/subscriptions/search — GetSubscriptionsSearch: Search subscriptions
- GET /v1/subscriptions/{subscription_exposed_id} — GetSubscriptionsSubscriptionExposedId: Retrieve a subscription
- POST /v1/subscriptions/{subscription_exposed_id} — PostSubscriptionsSubscriptionExposedId: Update a subscription
- DELETE /v1/subscriptions/{subscription_exposed_id} — DeleteSubscriptionsSubscriptionExposedId: Cancel a subscription
- DELETE /v1/subscriptions/{subscription_exposed_id}/discount — DeleteSubscriptionsSubscriptionExposedIdDiscount: Delete a subscription discount
- POST /v1/subscriptions/{subscription}/migrate — PostSubscriptionsSubscriptionMigrate: Migrate a subscription
- POST /v1/subscriptions/{subscription}/pause — PostSubscriptionsSubscriptionPause: Pause a subscription
- POST /v1/subscriptions/{subscription}/resume — PostSubscriptionsSubscriptionResume: Resume a subscription

## tax
- GET /v1/tax/associations/find — GetTaxAssociationsFind: Find a Tax Association
- POST /v1/tax/calculations — PostTaxCalculations: Create a Calculation
- GET /v1/tax/calculations/{calculation} — GetTaxCalculationsCalculation: Retrieve a Calculation
- GET /v1/tax/calculations/{calculation}/line_items — GetTaxCalculationsCalculationLineItems: Retrieve a Calculation's line items
- GET /v1/tax/locations — GetTaxLocations: List tax locations
- POST /v1/tax/locations — PostTaxLocations: Create a tax location
- GET /v1/tax/locations/{location} — GetTaxLocationsLocation: Retrieve a tax location
- GET /v1/tax/registrations — GetTaxRegistrations: List registrations
- POST /v1/tax/registrations — PostTaxRegistrations: Create a registration
- GET /v1/tax/registrations/{id} — GetTaxRegistrationsId: Retrieve a registration
- POST /v1/tax/registrations/{id} — PostTaxRegistrationsId: Update a registration
- GET /v1/tax/settings — GetTaxSettings: Retrieve settings
- POST /v1/tax/settings — PostTaxSettings: Update settings
- POST /v1/tax/transactions/create_from_calculation — PostTaxTransactionsCreateFromCalculation: Create a Transaction from a Calculation
- POST /v1/tax/transactions/create_reversal — PostTaxTransactionsCreateReversal: Create a reversal Transaction
- GET /v1/tax/transactions/{transaction} — GetTaxTransactionsTransaction: Retrieve a Transaction
- GET /v1/tax/transactions/{transaction}/line_items — GetTaxTransactionsTransactionLineItems: Retrieve a Transaction's line items

## tax_codes
- GET /v1/tax_codes — GetTaxCodes: List all tax codes
- GET /v1/tax_codes/{id} — GetTaxCodesId: Retrieve a tax code

## tax_ids
- GET /v1/tax_ids — GetTaxIds: List all tax IDs
- POST /v1/tax_ids — PostTaxIds: Create a tax ID
- GET /v1/tax_ids/{id} — GetTaxIdsId: Retrieve a tax ID
- DELETE /v1/tax_ids/{id} — DeleteTaxIdsId: Delete a tax ID

## tax_rates
- GET /v1/tax_rates — GetTaxRates: List all tax rates
- POST /v1/tax_rates — PostTaxRates: Create a tax rate
- GET /v1/tax_rates/{tax_rate} — GetTaxRatesTaxRate: Retrieve a tax rate
- POST /v1/tax_rates/{tax_rate} — PostTaxRatesTaxRate: Update a tax rate

## terminal
- GET /v1/terminal/configurations — GetTerminalConfigurations: List all Configurations
- POST /v1/terminal/configurations — PostTerminalConfigurations: Create a Configuration
- GET /v1/terminal/configurations/{configuration} — GetTerminalConfigurationsConfiguration: Retrieve a Configuration
- POST /v1/terminal/configurations/{configuration} — PostTerminalConfigurationsConfiguration: Update a Configuration
- DELETE /v1/terminal/configurations/{configuration} — DeleteTerminalConfigurationsConfiguration: Delete a Configuration
- POST /v1/terminal/connection_tokens — PostTerminalConnectionTokens: Create a Connection Token
- GET /v1/terminal/locations — GetTerminalLocations: List all Locations
- POST /v1/terminal/locations — PostTerminalLocations: Create a Location
- GET /v1/terminal/locations/{location} — GetTerminalLocationsLocation: Retrieve a Location
- POST /v1/terminal/locations/{location} — PostTerminalLocationsLocation: Update a Location
- DELETE /v1/terminal/locations/{location} — DeleteTerminalLocationsLocation: Delete a Location
- POST /v1/terminal/onboarding_links — PostTerminalOnboardingLinks: Create an Onboarding Link
- GET /v1/terminal/readers — GetTerminalReaders: List all Readers
- POST /v1/terminal/readers — PostTerminalReaders: Create a Reader
- GET /v1/terminal/readers/{reader} — GetTerminalReadersReader: Retrieve a Reader
- POST /v1/terminal/readers/{reader} — PostTerminalReadersReader: Update a Reader
- DELETE /v1/terminal/readers/{reader} — DeleteTerminalReadersReader: Delete a Reader
- POST /v1/terminal/readers/{reader}/cancel_action — PostTerminalReadersReaderCancelAction: Cancel the current reader action
- POST /v1/terminal/readers/{reader}/collect_inputs — PostTerminalReadersReaderCollectInputs: Collect inputs using a Reader
- POST /v1/terminal/readers/{reader}/collect_payment_method — PostTerminalReadersReaderCollectPaymentMethod: Hand off a PaymentIntent to a Reader and collect card details
- POST /v1/terminal/readers/{reader}/confirm_payment_intent — PostTerminalReadersReaderConfirmPaymentIntent: Confirm a PaymentIntent on the Reader
- POST /v1/terminal/readers/{reader}/process_payment_intent — PostTerminalReadersReaderProcessPaymentIntent: Hand-off a PaymentIntent to a Reader
- POST /v1/terminal/readers/{reader}/process_setup_intent — PostTerminalReadersReaderProcessSetupIntent: Hand-off a SetupIntent to a Reader
- POST /v1/terminal/readers/{reader}/refund_payment — PostTerminalReadersReaderRefundPayment: Refund a Charge or a PaymentIntent in-person
- POST /v1/terminal/readers/{reader}/set_reader_display — PostTerminalReadersReaderSetReaderDisplay: Set reader display
- POST /v1/terminal/refunds — PostTerminalRefunds: Create a refund using a Terminal-supported device.

## test_helpers
- POST /v1/test_helpers/confirmation_tokens — PostTestHelpersConfirmationTokens: Create a test Confirmation Token
- POST /v1/test_helpers/customers/{customer}/fund_cash_balance — PostTestHelpersCustomersCustomerFundCashBalance: Fund a test mode cash balance
- POST /v1/test_helpers/issuing/authorizations — PostTestHelpersIssuingAuthorizations: Create a test-mode authorization
- POST /v1/test_helpers/issuing/authorizations/{authorization}/capture — PostTestHelpersIssuingAuthorizationsAuthorizationCapture: Capture a test-mode authorization
- POST /v1/test_helpers/issuing/authorizations/{authorization}/expire — PostTestHelpersIssuingAuthorizationsAuthorizationExpire: Expire a test-mode authorization
- POST /v1/test_helpers/issuing/authorizations/{authorization}/finalize_amount — PostTestHelpersIssuingAuthorizationsAuthorizationFinalizeAmount: Finalize a test-mode authorization's amount
- POST /v1/test_helpers/issuing/authorizations/{authorization}/fraud_challenges/respond — PostTestHelpersIssuingAuthorizationsAuthorizationFraudChallengesRespond: Respond to fraud challenge
- POST /v1/test_helpers/issuing/authorizations/{authorization}/increment — PostTestHelpersIssuingAuthorizationsAuthorizationIncrement: Increment a test-mode authorization
- POST /v1/test_helpers/issuing/authorizations/{authorization}/reverse — PostTestHelpersIssuingAuthorizationsAuthorizationReverse: Reverse a test-mode authorization
- POST /v1/test_helpers/issuing/cards/{card}/shipping/deliver — PostTestHelpersIssuingCardsCardShippingDeliver: Deliver a testmode card
- POST /v1/test_helpers/issuing/cards/{card}/shipping/fail — PostTestHelpersIssuingCardsCardShippingFail: Fail a testmode card
- POST /v1/test_helpers/issuing/cards/{card}/shipping/return — PostTestHelpersIssuingCardsCardShippingReturn: Return a testmode card
- POST /v1/test_helpers/issuing/cards/{card}/shipping/ship — PostTestHelpersIssuingCardsCardShippingShip: Ship a testmode card
- POST /v1/test_helpers/issuing/cards/{card}/shipping/submit — PostTestHelpersIssuingCardsCardShippingSubmit: Submit a testmode card
- POST /v1/test_helpers/issuing/personalization_designs/{personalization_design}/activate — PostTestHelpersIssuingPersonalizationDesignsPersonalizationDesignActivate: Activate a testmode personalization design
- POST /v1/test_helpers/issuing/personalization_designs/{personalization_design}/deactivate — PostTestHelpersIssuingPersonalizationDesignsPersonalizationDesignDeactivate: Deactivate a testmode personalization design
- POST /v1/test_helpers/issuing/personalization_designs/{personalization_design}/reject — PostTestHelpersIssuingPersonalizationDesignsPersonalizationDesignReject: Reject a testmode personalization design
- POST /v1/test_helpers/issuing/settlements — PostTestHelpersIssuingSettlements: Create a test-mode settlement
- POST /v1/test_helpers/issuing/settlements/{settlement}/complete — PostTestHelpersIssuingSettlementsSettlementComplete: Complete a test-mode settlement
- POST /v1/test_helpers/issuing/transactions/create_force_capture — PostTestHelpersIssuingTransactionsCreateForceCapture: Create a test-mode force capture
- POST /v1/test_helpers/issuing/transactions/create_unlinked_refund — PostTestHelpersIssuingTransactionsCreateUnlinkedRefund: Create a test-mode unlinked refund
- POST /v1/test_helpers/issuing/transactions/{transaction}/refund — PostTestHelpersIssuingTransactionsTransactionRefund: Refund a test-mode transaction
- POST /v1/test_helpers/refunds/{refund}/expire — PostTestHelpersRefundsRefundExpire: Expire a pending refund.
- POST /v1/test_helpers/terminal/readers/{reader}/present_payment_method — PostTestHelpersTerminalReadersReaderPresentPaymentMethod: Simulate presenting a payment method
- POST /v1/test_helpers/terminal/readers/{reader}/succeed_input_collection — PostTestHelpersTerminalReadersReaderSucceedInputCollection: Simulate a successful input collection
- POST /v1/test_helpers/terminal/readers/{reader}/timeout_input_collection — PostTestHelpersTerminalReadersReaderTimeoutInputCollection: Simulate an input collection timeout
- GET /v1/test_helpers/test_clocks — GetTestHelpersTestClocks: List all test clocks
- POST /v1/test_helpers/test_clocks — PostTestHelpersTestClocks: Create a test clock
- GET /v1/test_helpers/test_clocks/{test_clock} — GetTestHelpersTestClocksTestClock: Retrieve a test clock
- DELETE /v1/test_helpers/test_clocks/{test_clock} — DeleteTestHelpersTestClocksTestClock: Delete a test clock
- POST /v1/test_helpers/test_clocks/{test_clock}/advance — PostTestHelpersTestClocksTestClockAdvance: Advance a test clock
- POST /v1/test_helpers/treasury/inbound_transfers/{id}/fail — PostTestHelpersTreasuryInboundTransfersIdFail: Test mode: Fail an InboundTransfer
- POST /v1/test_helpers/treasury/inbound_transfers/{id}/return — PostTestHelpersTreasuryInboundTransfersIdReturn: Test mode: Return an InboundTransfer
- POST /v1/test_helpers/treasury/inbound_transfers/{id}/succeed — PostTestHelpersTreasuryInboundTransfersIdSucceed: Test mode: Succeed an InboundTransfer
- POST /v1/test_helpers/treasury/outbound_payments/{id} — PostTestHelpersTreasuryOutboundPaymentsId: Test mode: Update an OutboundPayment
- POST /v1/test_helpers/treasury/outbound_payments/{id}/fail — PostTestHelpersTreasuryOutboundPaymentsIdFail: Test mode: Fail an OutboundPayment
- POST /v1/test_helpers/treasury/outbound_payments/{id}/post — PostTestHelpersTreasuryOutboundPaymentsIdPost: Test mode: Post an OutboundPayment
- POST /v1/test_helpers/treasury/outbound_payments/{id}/return — PostTestHelpersTreasuryOutboundPaymentsIdReturn: Test mode: Return an OutboundPayment
- POST /v1/test_helpers/treasury/outbound_transfers/{outbound_transfer} — PostTestHelpersTreasuryOutboundTransfersOutboundTransfer: Test mode: Update an OutboundTransfer
- POST /v1/test_helpers/treasury/outbound_transfers/{outbound_transfer}/fail — PostTestHelpersTreasuryOutboundTransfersOutboundTransferFail: Test mode: Fail an OutboundTransfer
- POST /v1/test_helpers/treasury/outbound_transfers/{outbound_transfer}/post — PostTestHelpersTreasuryOutboundTransfersOutboundTransferPost: Test mode: Post an OutboundTransfer
- POST /v1/test_helpers/treasury/outbound_transfers/{outbound_transfer}/return — PostTestHelpersTreasuryOutboundTransfersOutboundTransferReturn: Test mode: Return an OutboundTransfer
- POST /v1/test_helpers/treasury/received_credits — PostTestHelpersTreasuryReceivedCredits: Test mode: Create a ReceivedCredit
- POST /v1/test_helpers/treasury/received_debits — PostTestHelpersTreasuryReceivedDebits: Test mode: Create a ReceivedDebit

## three_d_secure
- GET /v1/three_d_secure/authentications — GetThreeDSecureAuthentications: List all 3D Secure Authentications
- POST /v1/three_d_secure/authentications — PostThreeDSecureAuthentications: Create a 3DS Authentication
- GET /v1/three_d_secure/authentications/{authentication} — GetThreeDSecureAuthenticationsAuthentication: Retrieve a 3DS Authentication
- POST /v1/three_d_secure/authentications/{authentication}/cancel — PostThreeDSecureAuthenticationsAuthenticationCancel: Cancel a 3DS Authentication
- POST /v1/three_d_secure/authentications/{authentication}/submit — PostThreeDSecureAuthenticationsAuthenticationSubmit: Submit a 3DS Authentication

## tokens
- POST /v1/tokens — PostTokens: Create a bank account token
- GET /v1/tokens/{token} — GetTokensToken: Retrieve a token

## topups
- GET /v1/topups — GetTopups: List all top-ups
- POST /v1/topups — PostTopups: Create a top-up
- GET /v1/topups/{topup} — GetTopupsTopup: Retrieve a top-up
- POST /v1/topups/{topup} — PostTopupsTopup: Update a top-up
- POST /v1/topups/{topup}/cancel — PostTopupsTopupCancel: Cancel a top-up

## transfers
- GET /v1/transfers — GetTransfers: List all transfers
- POST /v1/transfers — PostTransfers: Create a transfer
- GET /v1/transfers/{id}/reversals — GetTransfersIdReversals: List all reversals
- POST /v1/transfers/{id}/reversals — PostTransfersIdReversals: Create a transfer reversal
- GET /v1/transfers/{transfer} — GetTransfersTransfer: Retrieve a transfer
- POST /v1/transfers/{transfer} — PostTransfersTransfer: Update a transfer
- GET /v1/transfers/{transfer}/reversals/{id} — GetTransfersTransferReversalsId: Retrieve a reversal
- POST /v1/transfers/{transfer}/reversals/{id} — PostTransfersTransferReversalsId: Update a reversal

## treasury
- GET /v1/treasury/credit_reversals — GetTreasuryCreditReversals: List all CreditReversals
- POST /v1/treasury/credit_reversals — PostTreasuryCreditReversals: Create a CreditReversal
- GET /v1/treasury/credit_reversals/{credit_reversal} — GetTreasuryCreditReversalsCreditReversal: Retrieve a CreditReversal
- GET /v1/treasury/debit_reversals — GetTreasuryDebitReversals: List all DebitReversals
- POST /v1/treasury/debit_reversals — PostTreasuryDebitReversals: Create a DebitReversal
- GET /v1/treasury/debit_reversals/{debit_reversal} — GetTreasuryDebitReversalsDebitReversal: Retrieve a DebitReversal
- GET /v1/treasury/financial_accounts — GetTreasuryFinancialAccounts: List all FinancialAccounts
- POST /v1/treasury/financial_accounts — PostTreasuryFinancialAccounts: Create a FinancialAccount
- GET /v1/treasury/financial_accounts/{financial_account} — GetTreasuryFinancialAccountsFinancialAccount: Retrieve a FinancialAccount
- POST /v1/treasury/financial_accounts/{financial_account} — PostTreasuryFinancialAccountsFinancialAccount: Update a FinancialAccount
- POST /v1/treasury/financial_accounts/{financial_account}/close — PostTreasuryFinancialAccountsFinancialAccountClose: Close a FinancialAccount
- GET /v1/treasury/financial_accounts/{financial_account}/features — GetTreasuryFinancialAccountsFinancialAccountFeatures: Retrieve FinancialAccount Features
- POST /v1/treasury/financial_accounts/{financial_account}/features — PostTreasuryFinancialAccountsFinancialAccountFeatures: Update FinancialAccount Features
- GET /v1/treasury/inbound_transfers — GetTreasuryInboundTransfers: List all InboundTransfers
- POST /v1/treasury/inbound_transfers — PostTreasuryInboundTransfers: Create an InboundTransfer
- GET /v1/treasury/inbound_transfers/{id} — GetTreasuryInboundTransfersId: Retrieve an InboundTransfer
- POST /v1/treasury/inbound_transfers/{inbound_transfer}/cancel — PostTreasuryInboundTransfersInboundTransferCancel: Cancel an InboundTransfer
- GET /v1/treasury/outbound_payments — GetTreasuryOutboundPayments: List all OutboundPayments
- POST /v1/treasury/outbound_payments — PostTreasuryOutboundPayments: Create an OutboundPayment
- GET /v1/treasury/outbound_payments/{id} — GetTreasuryOutboundPaymentsId: Retrieve an OutboundPayment
- POST /v1/treasury/outbound_payments/{id}/cancel — PostTreasuryOutboundPaymentsIdCancel: Cancel an OutboundPayment
- GET /v1/treasury/outbound_transfers — GetTreasuryOutboundTransfers: List all OutboundTransfers
- POST /v1/treasury/outbound_transfers — PostTreasuryOutboundTransfers: Create an OutboundTransfer
- GET /v1/treasury/outbound_transfers/{outbound_transfer} — GetTreasuryOutboundTransfersOutboundTransfer: Retrieve an OutboundTransfer
- POST /v1/treasury/outbound_transfers/{outbound_transfer}/cancel — PostTreasuryOutboundTransfersOutboundTransferCancel: Cancel an OutboundTransfer
- GET /v1/treasury/received_credits — GetTreasuryReceivedCredits: List all ReceivedCredits
- GET /v1/treasury/received_credits/{id} — GetTreasuryReceivedCreditsId: Retrieve a ReceivedCredit
- GET /v1/treasury/received_debits — GetTreasuryReceivedDebits: List all ReceivedDebits
- GET /v1/treasury/received_debits/{id} — GetTreasuryReceivedDebitsId: Retrieve a ReceivedDebit
- GET /v1/treasury/transaction_entries — GetTreasuryTransactionEntries: List all TransactionEntries
- GET /v1/treasury/transaction_entries/{id} — GetTreasuryTransactionEntriesId: Retrieve a TransactionEntry
- GET /v1/treasury/transactions — GetTreasuryTransactions: List all Transactions
- GET /v1/treasury/transactions/{id} — GetTreasuryTransactionsId: Retrieve a Transaction

## webhook_endpoints
- GET /v1/webhook_endpoints — GetWebhookEndpoints: List all webhook endpoints
- POST /v1/webhook_endpoints — PostWebhookEndpoints: Create a webhook endpoint
- GET /v1/webhook_endpoints/{webhook_endpoint} — GetWebhookEndpointsWebhookEndpoint: Retrieve a webhook endpoint
- POST /v1/webhook_endpoints/{webhook_endpoint} — PostWebhookEndpointsWebhookEndpoint: Update a webhook endpoint
- DELETE /v1/webhook_endpoints/{webhook_endpoint} — DeleteWebhookEndpointsWebhookEndpoint: Delete a webhook endpoint
