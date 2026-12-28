# OpenBoxes API (openboxes) v0.9.x

<!-- derived from openapi.json by `pnpm specs index openboxes` — do not edit by hand -->

base: https://{host}/{contextPath}, https://demo.openboxes.com/openboxes | auth: apiKey (cookie JSESSIONID) | 377 operations in 62 resources

Each line is `METHOD /path — operationId: summary`. For a request body, parameters or response shape, look the operationId up in `openapi.json`; for the objects an operation returns, see `data-schemas/index.json`.

## Attributes
- GET /api/attributes — listAttributes: List attribute definitions

## Authentication
- POST /api/login — login: Authenticate and start a session
- POST /api/logout — logout: End the current session
- GET /api/status — getStatus: Read application and database health
- POST /api/chooseLocation/{id} — chooseLocation: Switch the session to another location
- POST /api/chooseLocale/{id} — chooseLocale: Switch the session locale
- GET /api/getAppContext — getAppContext: Read the session and configuration context
- GET /api/getMenuConfig — getMenuConfig: Read the navigation menu for the current user
- GET /api/getRequestTypes — getRequestTypes: List stock request types
- GET /api/getSupportLinks — getSupportLinks: List support links
- GET /api/getResettingInstanceCommand — getResettingInstanceCommand: Read the command that resets an instance

## BulkData
- POST /api/bulkData/import — importBulkData: Import bulk data from a file or string
- POST /api/bulkData/export/template — exportBulkDataTemplate: Download a blank bulk data template

## CatalogOptions
- GET /api/catalogOptions — catalogOptions: List product catalogs as options

## CategoryOptions
- GET /api/categoryOptions — categoryOptions: List categories as options

## CombineShipments
- GET /api/combineShipments/{id} — getCombineShipment: Read an order for combined shipments

## CombinedShipmentItems
- POST /api/combinedShipmentItems/findOrderItems — findOrderItemsCombinedShipmentItems: Find purchase order items to ship
- POST /api/combinedShipmentItems/addToShipment/{id} — addItemsToShipmentCombinedShipmentItemsAddToShipment: Add purchase order items to a shipment
- POST /api/combinedShipmentItems/importTemplate/{id} — importTemplateCombinedShipmentItems: Import purchase order items into a shipment
- GET /api/combinedShipmentItems/getProductsInOrders — getProductsInOrdersCombinedShipmentItems: Search products on purchase orders
- GET /api/combinedShipmentItems/exportTemplate — exportTemplateCombinedShipmentItems: Export the order item import template

## Config
- GET /api/config/data/demo — loadConfigDataDemo: Load the demo data

## Core
- POST /api/identifiers — createIdentifier: Generate an identifier
- GET /api/localizations — listLocalizations: List localized messages
- GET /api/localizations/{id} — getLocalization: Resolve one localized message
- GET /api/reasonCodes — listReasonCodes: List reason codes
- GET /api/reasonCodes/{id} — getReasonCode: Read a reason code

## Dashboard
- POST /api/dashboard/config — updateConfigDashboardConfig: Save the user's dashboard layout
- GET /api/dashboard/{id}/config — configDashboard: Get dashboard configuration
- GET /api/dashboard/{id}/subdashboardKeys — getSubdashboardKeysDashboardSubdashboardKeys: List subdashboards of a dashboard
- GET /api/dashboard/inventoryByLotAndBin — getInventoryByLotAndBinDashboardInventoryByLotAndBin: Count lots in stock
- GET /api/dashboard/inProgressShipments — getInProgressShipmentsDashboardInProgressShipments: Count shipments in progress
- GET /api/dashboard/inProgressPutaways — getInProgressPutawaysDashboardInProgressPutaways: Count putaways in progress
- GET /api/dashboard/receivingBin — getReceivingBinDashboardReceivingBin: Count products in receiving bins
- GET /api/dashboard/itemsInventoried — getItemsInventoriedDashboardItemsInventoried: Count products inventoried this month
- GET /api/dashboard/defaultBin — getDefaultBinDashboardDefaultBin: Count products in the default bin
- GET /api/dashboard/expiredProductsInStock — getExpiredProductsInStockDashboardExpiredProductsInStock: Count expired items in stock
- GET /api/dashboard/expirationSummary — getExpirationSummaryDashboardExpirationSummary: Get expiration summary chart
- GET /api/dashboard/fillRate — getFillRateDashboardFillRate: Get fill rate chart
- GET /api/dashboard/fillRateSnapshot — getFillRateSnapshotDashboardFillRateSnapshot: Get fill rate snapshot
- GET /api/dashboard/fillRateDestinations — getFillRateDestinationsDashboardFillRateDestinations: List fill rate destinations
- GET /api/dashboard/inventorySummary — getInventorySummaryDashboardInventorySummary: Get inventory summary chart
- GET /api/dashboard/requisitionsByYear — getRequisitionsByYearDashboardRequisitionsByYear: Get requisitions by year chart
- GET /api/dashboard/sentStockMovements — getSentStockMovementsDashboardSentStockMovements: Get sent stock movements chart
- GET /api/dashboard/receivedStockMovements — getReceivedStockMovementsDashboardReceivedStockMovements: Get received stock movements chart
- GET /api/dashboard/outgoingStock — getOutgoingStockDashboardOutgoingStock: Get outgoing stock figures
- GET /api/dashboard/incomingStock — getIncomingStockDashboardIncomingStock: Get incoming stock figures
- GET /api/dashboard/discrepancy — getDiscrepancyDashboardDiscrepancy: Get receiving discrepancies
- GET /api/dashboard/delayedShipments — getDelayedShipmentsDashboardDelayedShipments: Get delayed shipments
- GET /api/dashboard/productWithNegativeInventory — getProductWithNegativeInventoryDashboardProductWithNegativeInventory: Count items with negative stock
- GET /api/dashboard/lossCausedByExpiry — getLossCausedByExpiryDashboardLossCausedByExpiry: Get loss caused by expiry chart
- GET /api/dashboard/productsInventoried — getProductsInventoriedDashboardProductsInventoried: Get products inventoried figures
- GET /api/dashboard/percentageAdHoc — getPercentageAdHocDashboardPercentageAdHoc: Get requests by type chart
- GET /api/dashboard/stockOutLastMonth — getStockOutLastMonthDashboardStockOutLastMonth: Get stock-outs last month chart
- GET /api/dashboard/openStockRequests — getOpenStockRequestsDashboardOpenStockRequests: Count open stock requests
- GET /api/dashboard/requestsPendingApproval — getRequestsPendingApprovalDashboardRequestsPendingApproval: Count requests pending approval
- GET /api/dashboard/inventoryValue — getInventoryValueDashboardInventoryValue: Get inventory value
- GET /api/dashboard/openPurchaseOrdersCount — getOpenPurchaseOrdersCountDashboardOpenPurchaseOrdersCount: Count open purchase orders
- GET /api/dashboard/backdatedOutboundShipments — getBackdatedOutboundShipmentsDashboardBackdatedOutboundShipments: Get backdated outbound shipments chart
- GET /api/dashboard/backdatedInboundShipments — getBackdatedInboundShipmentsDashboardBackdatedInboundShipments: Get backdated inbound shipments chart
- GET /api/dashboard/itemsWithBackdatedShipments — getItemsWithBackdatedShipmentsDashboardItemsWithBackdatedShipments: Get items with backdated shipments

## Facilities
- GET /api/facilities/{facilityId}/products/classifications — listFacilitiesProductsClassifications: List ABC classifications used in a facility
- GET /api/facilities/{facilityId}/inventory-levels — listFacilitiesInventoryLevels: List inventory levels of a facility
- GET /api/facilities/{facilityId}/inventories/import — indexFacilitiesInventoriesImport: Import inventory from CSV (use POST)
- POST /api/facilities/{facilityId}/inventories/import — importFacilityInventory: Import inventory from CSV
- GET /api/facilities/{facilityId}/inventories/reorderReport — getReorderReportFacilitiesInventoriesReorderReport: Get the reorder report
- GET /api/facilities/{facilityId}/cycle-counts/candidates — getCandidatesFacilitiesCycleCountsCandidates: List products that can be cycle counted
- GET /api/facilities/{facilityId}/cycle-counts/requests/pending — getPendingCycleCountRequestsFacilitiesCycleCountsRequestsPending: List pending cycle count requests
- POST /api/facilities/{facilityId}/cycle-counts/requests/batch — createRequestsFacilitiesCycleCountsRequestsBatch: Request cycle counts for a batch of products
- PATCH /api/facilities/{facilityId}/cycle-counts/requests/batch — updateRequestsFacilitiesCycleCountsRequestsBatch: Assign a batch of cycle count requests
- DELETE /api/facilities/{facilityId}/cycle-counts/requests/batch — deleteRequestsFacilitiesCycleCountsRequestsBatch: Delete a batch of cycle count requests
- POST /api/facilities/{facility}/cycle-counts/start/batch — startCycleCountFacilitiesCycleCountsStartBatch: Start a batch of cycle counts
- POST /api/facilities/{facility}/cycle-counts/recount/start/batch — startRecountFacilitiesCycleCountsRecountStartBatch: Start a batch of recounts
- GET /api/facilities/{facility}/cycle-counts — listFacilitiesCycleCounts: List cycle counts
- DELETE /api/facilities/{facility}/cycle-counts/{cycleCountId} — deleteCycleCountFacilitiesCycleCounts: Delete a cycle count
- POST /api/facilities/{facility}/cycle-counts/{cycleCountId}/count — submitCountFacilitiesCycleCountsCount: Submit a cycle count
- POST /api/facilities/{facility}/cycle-counts/{cycleCountId}/recount — submitRecountFacilitiesCycleCountsRecount: Submit a recount
- PATCH /api/facilities/{facility}/cycle-counts/items/{cycleCountItemId} — updateCycleCountItemFacilitiesCycleCountsItems: Update a cycle count item
- DELETE /api/facilities/{facility}/cycle-counts/items/{cycleCountItemId} — deleteCycleCountItemFacilitiesCycleCountsItems: Delete a cycle count item
- POST /api/facilities/{facility}/cycle-counts/items/upload/count — uploadCycleCountItemsFacilitiesCycleCountsItemsUploadCount: Parse a count sheet
- POST /api/facilities/{facility}/cycle-counts/items/upload/recount — uploadCycleCountRecountItemsFacilitiesCycleCountsItemsUploadRecount: Parse a recount sheet
- POST /api/facilities/{facility}/cycle-counts/{cycleCountId}/items — createCycleCountItemFacilitiesCycleCountsItems: Add an item to a cycle count
- POST /api/facilities/{facility}/cycle-counts/{cycleCountId}/items/batch — createCycleCountItemBatchFacilitiesCycleCountsItemsBatch: Add a batch of items to a cycle count
- PATCH /api/facilities/{facility}/cycle-counts/{cycleCountId}/items/batch — updateCycleCountItemBatchFacilitiesCycleCountsItemsBatch: Update a batch of cycle count items
- POST /api/facilities/{facility}/cycle-counts/items/batch — createCycleCountItemBatchFacilitiesCycleCountsItemsBatch2: Add items to several cycle counts
- PATCH /api/facilities/{facility}/cycle-counts/items/batch — updateCycleCountItemBatchFacilitiesCycleCountsItemsBatch2: Update items of several cycle counts
- POST /api/facilities/{facility}/cycle-counts/{cycleCountId}/refresh — refreshCycleCountFacilitiesCycleCountsRefresh: Refresh a cycle count from current stock
- POST /api/facilities/{facility}/inventory/record-stock/save — saveRecordStockFacilitiesInventoryRecordStockSave: Record the stock of a product
- GET /api/facilities/{facilityId}/inventory-levels/preferred-bin-locations — getPreferredBinLocations: Preferred bin location of each given product at a facility

## Fulfillments
- POST /api/fulfillments — saveFulfillments: Create a shipped outbound stock movement from a packing list
- POST /api/fulfillments/validate — validateFulfillments: Validate a packing list

## Generic
- GET /api/generic/{resource} — listGenericResources: List instances of a domain resource
- POST /api/generic/{resource} — createGenericResources: Create one or many instances of a domain resource
- GET /api/generic/{resource}/search — searchGenericResources: Search instances of a domain resource
- POST /api/generic/{resource}/search — searchGenericResourcesPost: Search instances of a domain resource
- GET /api/generic/{resource}/{id} — getGenericResource: Read one instance of a domain resource
- POST /api/generic/{resource}/{id} — updateGenericResource: Update one instance of a domain resource
- PUT /api/generic/{resource}/{id} — replaceGenericResource: Update one instance of a domain resource
- DELETE /api/generic/{resource}/{id} — deleteGenericResource: Delete one instance of a domain resource
- GET /api/{resourcePlural} — listResources: List instances of any REST resource
- POST /api/{resourcePlural} — createResource: Create an instance of any REST resource
- GET /api/{resourcePlural}/{id} — getResource: Read an instance of any REST resource
- POST /api/{resourcePlural}/{id} — updateResource: Update an instance of any REST resource
- PUT /api/{resourcePlural}/{id} — replaceResource: Update an instance of any REST resource
- DELETE /api/{resourcePlural}/{id} — deleteResource: Delete an instance of any REST resource
- GET /api/{resourcePlural}/{id}/status — getResourceStatus: Read the status of any REST resource
- POST /api/{resourcePlural}/{id}/status — updateResourceStatus: Transition the status of any REST resource
- DELETE /api/{resourcePlural}/{id}/status — deleteResourceStatus: Roll back the status of any REST resource

## GlAccountOptions
- GET /api/glAccountOptions — glAccountOptions: List GL accounts as options

## HandlingRequirementsOptions
- GET /api/handlingRequirementsOptions — handlingRequirementsOptions: List handling requirements as options

## Helpscout
- GET /api/helpscout/configuration — configurationHelpscout: Read the Help Scout widget configuration

## Inbound
- GET /api/putaways — listPutawayCandidates: List putaway candidates
- POST /api/putaways — createPutaway: Create, update or complete a putaway
- GET /api/putaways/{id} — getPutaway: Read a putaway
- GET /api/partialReceiving/{id} — getPartialReceipt: Read what is left to receive of a shipment
- POST /api/partialReceiving/{id} — savePartialReceipt: Save, complete or roll back a partial receipt

## InternalLocations
- GET /api/internalLocations/receiving — listReceivingInternalLocationsReceiving: List receiving locations for a shipment
- GET /api/internalLocations/search — searchInternalLocations: Search internal locations

## Inventories
- GET /api/inventories/expirationHistoryReport — getExpirationHistoryReportInventoriesExpirationHistoryReport: Get the expiration history report

## InvoiceItems
- POST /api/invoiceItems/{id}/validation — validateInvoiceItemInvoiceItemsValidation: Validate an invoice item

## InvoiceStatuses
- GET /api/invoiceStatuses — statusOptionsInvoiceStatuses: List invoice statuses

## InvoiceTypeCodes
- GET /api/invoiceTypeCodes — invoiceTypeCodes: List invoice types

## Invoices
- GET /api/invoices/{id}/items — getInvoiceItemsInvoicesItems: List the items of an invoice
- POST /api/invoices/{id}/items — updateItemsInvoicesItems: Add or change invoice items
- POST /api/invoices/{id}/invoiceItemCandidates — getInvoiceItemCandidatesInvoicesInvoiceItemCandidates: Search items to add to an invoice
- GET /api/invoices/{id}/orders — getOrderNumbersInvoicesOrders: List order numbers that can be invoiced
- GET /api/invoices/{id}/shipments — getShipmentNumbersInvoicesShipments: List shipment numbers that can be invoiced
- DELETE /api/invoices/{id}/removeItem — removeItemInvoices: Remove an item from an invoice
- POST /api/invoices/{id}/submit — submitInvoiceInvoicesSubmit: Submit an invoice
- POST /api/invoices/{id}/post — postInvoiceInvoicesPost: Post an invoice
- GET /api/invoices/{id}/prepaymentItems — getPrepaymentItemsInvoicesPrepaymentItems: List the prepayment items behind an invoice
- GET /api/invoices — listInvoices: List invoices
- POST /api/invoices — createInvoice: Create an invoice
- GET /api/invoices/{id} — getInvoice: Read an invoice
- POST /api/invoices/{id} — updateInvoice: Update an invoice
- PUT /api/invoices/{id} — updateInvoice2: Update an invoice

## LoadData
- GET /api/loadData/listOfDemoData — listOfDemoDataLoadData: Describe the demo data

## LocationGroups
- GET /api/locationGroups — listLocationGroups: List location groups
- POST /api/locationGroups — createLocationGroups: Create a location group
- GET /api/locationGroups/{id} — getLocationGroups: Read a location group
- PUT /api/locationGroups/{id} — updateLocationGroups: Update a location group
- DELETE /api/locationGroups/{id} — deleteLocationGroups: Delete a location group

## Locations
- GET /api/locations — listLocations: List locations
- POST /api/locations — createLocation: Create a location
- GET /api/locations/{id} — getLocation: Read a location
- POST /api/locations/{id} — updateLocation: Update a location
- PUT /api/locations/{id} — replaceLocation: Update a location
- DELETE /api/locations/{id} — deleteLocation: Delete a location
- GET /api/internalLocations — listInternalLocations: List internal locations of a facility
- GET /api/internalLocations/{id} — getInternalLocation: Read an internal location
- GET /api/binLocations — listBinLocations: List the locations inside a facility
- GET /api/binLocations/{id} — getBinLocation: Read a bin location
- GET /api/locations/locationTypes — locationTypesLocations: List location types
- GET /api/locations/supportedActivities — supportedActivitiesLocations: List activity codes
- GET /api/locations/binLocations/template — downloadBinLocationTemplateLocationsBinLocationsTemplate: Download the bin location import template
- POST /api/locations/{id}/binLocations/import — importBinLocationsLocationsBinLocationsImport: Import bin locations from an Excel file
- GET /api/locations/template — downloadTemplateLocationsTemplate: Download the location import template
- POST /api/locations/importCsv — importCsvLocations: Import locations from a CSV file
- GET /api/locations/{id}/{action} — indexLocations: Call a location action by name
- GET /api/locations/{id}/productSummary — getLocationProductSummary: Summarize stock by product at the current location

## OrderNumberOptions
- GET /api/orderNumberOptions — getOrderOptionsOrderNumberOptions: List purchase orders that can be shipped

## OrderSummaryStatus
- GET /api/orderSummaryStatus — statusOptionsOrderSummaryStatus: List purchase order statuses

## Organizations
- GET /api/organizations — listOrganizations: List organizations
- POST /api/organizations — createOrganization: Create an organization
- GET /api/organizations/{id} — getOrganization: Read an organization
- POST /api/organizations/{id} — updateOrganization: Update an organization
- PUT /api/organizations/{id} — replaceOrganization: Update an organization
- DELETE /api/organizations/{id} — deleteOrganization: Delete an organization

## PartialReceiving
- GET /api/partialReceiving — listPartialReceiving: List partial receipts
- POST /api/partialReceiving — createPartialReceiving: Not implemented: use POST /api/partialReceiving/{id} (deprecated)
- POST /api/partialReceiving/importCsv/{id} — importCsvPartialReceiving: Import received quantities from CSV
- POST /api/partialReceiving/exportCsv/{id} — exportCsvPartialReceiving: Export a partial receipt to CSV

## PaymentTermOptions
- GET /api/paymentTermOptions — paymentTermOptions: List payment terms as options

## Persons
- GET /api/persons — listPersons: List people
- POST /api/persons — createPerson: Create a person
- GET /api/persons/{id} — getPerson: Read a person
- POST /api/persons/{id} — updatePerson: Update a person
- PUT /api/persons/{id} — replacePerson: Update a person
- DELETE /api/persons/{id} — deletePerson: Delete a person

## Picklists
- DELETE /api/picklists/{id}/items — clearPicklistPicklistsItems: Clear a picklist
- GET /api/picklists — listPicklists: List picklists
- POST /api/picklists — createPicklists: Create picklists
- GET /api/picklists/{id} — getPicklist: Read a picklist
- POST /api/picklists/{id} — updatePicklist: Update a picklist
- PUT /api/picklists/{id} — replacePicklist: Update a picklist
- DELETE /api/picklists/{id} — deletePicklist: Delete a picklist

## PreferenceTypeOptions
- GET /api/preferenceTypeOptions — preferenceTypeOptions: List preference types as options

## PrepaymentInvoiceItems
- POST /api/prepaymentInvoiceItems/{id} — updatePrepaymentInvoiceItems: Change one item of a prepaid invoice
- DELETE /api/prepaymentInvoiceItems/{id} — deletePrepaymentInvoiceItems: Remove an item from a prepaid invoice

## PrepaymentInvoices
- POST /api/prepaymentInvoices/{id}/invoiceItems — updateItemsPrepaymentInvoicesInvoiceItems: Change items of a prepaid invoice

## ProductGroupOptions
- GET /api/productGroupOptions — productGroupOptions: List product groups as options

## ProductPackages
- POST /api/productPackages — createProductPackage: Set the package and pricing of a product source

## ProductSupplierAttributes
- POST /api/productSupplierAttributes/batch — updateAttributesProductSupplierAttributesBatch: Set attribute values of product sources

## ProductSupplierPreferences
- POST /api/productSupplierPreferences/batch — createOrUpdateBatchProductSupplierPreferencesBatch: Create or update product source preferences
- POST /api/productSupplierPreferences — createProductSupplierPreference: Create a product source preference
- POST /api/productSupplierPreferences/{id} — updateProductSupplierPreference: Update a product source preference
- PUT /api/productSupplierPreferences/{id} — replaceProductSupplierPreference: Update a product source preference
- DELETE /api/productSupplierPreferences/{id} — deleteProductSupplierPreference: Delete a product source preference

## ProductSuppliers
- GET /api/productSuppliers/export — exportProductSuppliers: Export product sources
- GET /api/productSuppliers — listProductSuppliers: List product sources
- POST /api/productSuppliers — createProductSupplier: Create a product source
- GET /api/productSuppliers/{id} — getProductSupplier: Read a product source
- POST /api/productSuppliers/{id} — updateProductSupplier: Update a product source
- PUT /api/productSuppliers/{id} — replaceProductSupplier: Update a product source
- DELETE /api/productSuppliers/{id} — deleteProductSupplier: Delete a product source

## Products
- GET /api/products — listProducts: List products
- POST /api/products — createProduct: Create a product
- GET /api/products/search — searchProducts: Search products by term
- GET /api/products/{id} — getProduct: Read a product
- POST /api/products/{id} — updateProduct: Update a product
- PUT /api/products/{id} — replaceProduct: Update a product
- DELETE /api/products/{id} — deleteProduct: Delete a product
- GET /api/products/{id}/availableItems — listProductAvailableItems: List available stock of a product
- GET /api/products/{id}/availableBins — listProductAvailableBins: List bins holding a product
- GET /api/products/{id}/associatedProducts — listAssociatedProducts: List associations of a product
- GET /api/products/{productId}/inventoryItems/{lotNumber} — getProductInventoryItem: Read one lot of a product by lot number
- GET /api/categories — listCategories: List product categories
- POST /api/categories — createCategory: Create a category
- GET /api/categories/{id} — getCategory: Read a category
- POST /api/categories/{id} — updateCategory: Update a category
- PUT /api/categories/{id} — replaceCategory: Update a category
- DELETE /api/categories/{id} — deleteCategory: Delete a category
- GET /api/products/{id}/{action} — indexProducts: Call a product action by name
- GET /api/products/getLatestInventoryCountDate — getLatestInventoryCountDateProducts: Read the latest inventory count date of products
- POST /api/products/import — importCsvProductsImport: Import products from CSV
- GET /api/products/availableItems — availableItemsProducts: List available stock of several products
- GET /api/products/inventoryItems/lotNumbersWithExpirationDate — getLotNumbersWithExpirationDateProductsInventoryItemsLotNumbersWithExpirationDate: List lot numbers of products
- POST /api/products/inventoryItems/getAvailabilityInAllDepots — getAvailabilityInAllDepots: Read the availability of product lots across all depots
- GET /api/products/{id}/substitutions — listProductSubstitutions: List substitutes of a product
- GET /api/products/{id}/demand — getProductDemandDetails: Read the demand of a product at the current location
- GET /api/products/{id}/demandSummary — getProductDemandSummary: Read the monthly demand of a product at the current location
- GET /api/products/{id}/productSummary — getProductSummary: Read the quantity on hand of a product at the current location
- GET /api/products/{id}/productAvailability — listProductAvailability: List availability records of a product at the current location
- GET /api/products/{id}/withCatalogs — getProductWithCatalogs: Read a product with its catalogs
- GET /api/products/{id}/productAvailabilityAndDemand — getProductAvailabilityAndDemand: Read availability and demand of a product at a location
- GET /api/products/{id}/productDemand — getProductDemand: Read the demand of a product between two locations

## ProductsConfiguration
- POST /api/productsConfiguration/importCategories — importCategoriesProductsConfiguration: Import a predefined category list
- POST /api/productsConfiguration/importCategoryCsv — importCategoryCsvProductsConfiguration: Import categories from a CSV file
- GET /api/productsConfiguration/downloadCategoryTemplate — downloadCategoryTemplateProductsConfiguration: Download the category import template
- GET /api/productsConfiguration/categoryOptions — categoryOptionsProductsConfiguration: List category lists that can be imported
- GET /api/productsConfiguration/productOptions — productOptionsProductsConfiguration: List product lists that can be imported
- POST /api/productsConfiguration/importProducts — importProductsProductsConfiguration: Import a predefined product list
- GET /api/productsConfiguration/categoriesCount — getCategoriesCountProductsConfigurationCategoriesCount: Count product categories
- GET /api/productsConfiguration/downloadCategories — downloadCategoriesProductsConfiguration: Download all categories as CSV

## PurchaseOrders
- POST /api/purchaseOrders/{id}/rollback — rollbackPurchaseOrders: Roll back the status of a purchase order
- GET /api/purchaseOrders — listPurchaseOrders: List purchase orders
- GET /api/purchaseOrders/{id} — getPurchaseOrders: Read a purchase order
- DELETE /api/purchaseOrders/{id} — deletePurchaseOrders: Delete a purchase order

## PutawayItems
- DELETE /api/putawayItems/{id} — removingItemPutawayItems: Remove an item from a putaway

## RatingTypeCodeOptions
- GET /api/ratingTypeCodeOptions — ratingTypeCodeOptions: List rating types as options

## Receipts
- POST /api/receipts/v2/shipment/{shipmentId}/start — startReceipt: Start a receipt for a shipment
- POST /api/receipts/v2/shipment/{shipmentId}/sync — syncReceiptLines: Reconcile the lines of a shipment's pending receipt
- GET /api/receipts/v2/shipment/{shipmentId} — listShipmentReceipts: List the receipts of a shipment
- GET /api/receipts/v2/shipment/{shipmentId}/summary — getShipmentReceivingSummary: Overview of a shipment's current state of receiving
- POST /api/receipts/v2/{receiptId}/items/batch — updateReceiptItemsBatch: Create, update and delete receipt items in one batch
- POST /api/receipts/v2/{receiptId}/complete — completeReceipt: Complete a pending receipt
- POST /api/receipts/v2/receiptItems/{receiptItemId}/comments — createReceiptItemComment: Add a comment to a receipt item
- PUT /api/receipts/v2/receiptItems/{receiptItemId}/comments — updateReceiptItemComment: Edit the comment of a receipt item
- DELETE /api/receipts/v2/receiptItems/{receiptItemId}/comments — deleteReceiptItemComment: Delete the comment of a receipt item
- POST /api/receipts/v2/{receiptId}/shipmentItems/{shipmentItemId}/receiptItems — editReceivingInfo: Edit the receiving info of a shipment item's receipt items

## Replenishments
- GET /api/replenishments/statusOptions — statusOptionsReplenishments: List replenishment level options
- GET /api/replenishments/{id} — getReplenishments: Read a replenishment
- POST /api/replenishments/{id} — updateReplenishments: Update or complete a replenishment
- PUT /api/replenishments/{id} — updateReplenishments2: Update or complete a replenishment
- DELETE /api/replenishments/{id}/removeItem — removeItemReplenishments: Remove an item from a replenishment
- GET /api/replenishments/{id}/picklists — getPicklistReplenishmentsPicklists: Read the picks of a replenishment line
- POST /api/replenishments/{id}/picklists — createPicklistReplenishmentsPicklists: Recreate the picks of a replenishment
- PUT /api/replenishments/{id}/picklists — updatePicklistReplenishmentsPicklists: Replace the picks of a replenishment line
- DELETE /api/replenishments/{id}/picklists — deletePicklistReplenishmentsPicklists: Delete the picks of a replenishment line
- POST /api/replenishments/{id}/picklistItem — createPicklistItemReplenishmentsPicklistItem: Recreate the picks of a replenishment line
- GET /api/replenishments — listReplenishments: List transfer orders
- POST /api/replenishments — createReplenishment: Create a replenishment

## Reports
- GET /api/reports/cycle-count-details — getCycleCountDetailsReportsCycleCountDetails2: Report cycle count details
- POST /api/reports/cycle-count-details — getCycleCountDetailsReportsCycleCountDetails: Report cycle count details
- GET /api/reports/cycle-count-summary — getCycleCountSummaryReportsCycleCountSummary2: Report cycle count summary
- POST /api/reports/cycle-count-summary — getCycleCountSummaryReportsCycleCountSummary: Report cycle count summary
- GET /api/reports/inventory-audit-details — getInventoryAuditDetailsReportsInventoryAuditDetails2: Report inventory audit details
- POST /api/reports/inventory-audit-details — getInventoryAuditDetailsReportsInventoryAuditDetails: Report inventory audit details
- GET /api/reports/inventory-audit-summary — getInventoryAuditSummaryReportsInventoryAuditSummary2: Report inventory audit summary
- POST /api/reports/inventory-audit-summary — getInventoryAuditSummaryReportsInventoryAuditSummary: Report inventory audit summary
- GET /api/reports/inventory-transactions-summary — getInventoryTransactionsSummaryReportsInventoryTransactionsSummary: Report inventory adjustments
- GET /api/reports/indicators/productsInventoried — getProductsInventoriedReportsIndicatorsProductsInventoried: Count products inventoried
- GET /api/reports/indicators/inventoryAccuracy — getInventoryAccuracyReportsIndicatorsInventoryAccuracy: Get inventory accuracy
- GET /api/reports/indicators/inventoryShrinkage — getInventoryShrinkageReportsIndicatorsInventoryShrinkage: Get inventory shrinkage

## Requirements
- GET /api/requirements — requirements: List bins that need replenishment
- POST /api/requirements — createRequirements: Create a replenishment

## ResettingInstance
- GET /api/resettingInstance/command — getResettingInstanceCommand2: Read the command that resets an instance

## StockMovementItems
- GET /api/stockMovementItems/{id} — getStockMovementItems: Read a line item
- GET /api/stockMovementItems — listStockMovementItems2: List the line items of one stock movement
- GET /api/stockMovementItems/{id}/details — detailsStockMovementItems: Read a line item with availability details
- POST /api/stockMovementItems/{id}/updatePicklist — updatePicklistStockMovementItems: Replace the picks of a line item
- DELETE /api/stockMovementItems/{id}/picklistItems — revertPickStockMovementItemsPicklistItems: Remove the picks of a line item
- POST /api/stockMovementItems/{id}/createPicklist — createPicklistStockMovementItems: Allocate stock to a line item
- POST /api/stockMovementItems/{id}/clearPicklist — clearPicklistStockMovementItems: Clear the picks of a line item
- POST /api/stockMovementItems/{id}/substituteItem — substituteItemStockMovementItems: Substitute other products for a line item
- POST /api/stockMovementItems/{id}/revertItem — revertItemStockMovementItems: Revert changes to a line item
- POST /api/stockMovementItems/{id}/cancelItem — cancelItemStockMovementItems: Cancel a line item
- DELETE /api/stockMovementItems/{id}/removeItem — eraseItemStockMovementItemsRemoveItem: Remove a line item

## StockMovements
- GET /api/stockMovements — listStockMovements: List stock movements
- POST /api/stockMovements — createStockMovement: Create a stock movement
- GET /api/stockMovements/{id} — getStockMovement: Read a stock movement
- POST /api/stockMovements/{id} — updateStockMovement: Not implemented: use updateItems, updateRequisition or updateShipment (deprecated)
- DELETE /api/stockMovements/{id} — deleteStockMovement: Delete a stock movement
- GET /api/stockMovements/{id}/status — getStockMovementStatus: Read the status of a stock movement
- POST /api/stockMovements/{id}/status — updateStockMovementStatus: Move a stock movement to another status
- DELETE /api/stockMovements/{id}/status — rollbackStockMovementStatus: Roll back a shipped stock movement
- GET /api/stockMovements/{id}/stockMovementItems — listStockMovementItems: List the line items of a stock movement
- POST /api/stockMovementItems/{id} — updateStockMovementItem: Not implemented: use the stock movement's updateItems (deprecated)
- GET /api/stockMovements/shipmentStatusCodes — shipmentStatusCodesOptionsStockMovementsShipmentStatusCodes: List shipment statuses as options
- GET /api/stockMovements/{id}/substitutionItems — getSubstitutionItemsStockMovementsSubstitutionItems: List available substitutions for a line item
- DELETE /api/stockMovements/{id}/removeAllItems — removeAllItemsStockMovements: Remove all line items of a stock movement
- POST /api/stockMovements/{id}/reviseItems — reviseItemsStockMovements: Revise line item quantities
- POST /api/stockMovements/{id}/updateItems — updateItemsStockMovements: Add or update line items
- POST /api/stockMovements/{id}/updateInventoryItems — updateInventoryItemsStockMovements: Create or update the lots of line items
- POST /api/stockMovements/{id}/updateShipmentItems — updateShipmentItemsStockMovements: Update packing of shipment items
- POST /api/stockMovements/{id}/updateRequisition — updateRequisitionStockMovements: Update the header of a stock movement
- POST /api/stockMovements/{id}/updateShipment — updateShipmentStockMovements: Update the shipment details of a stock movement
- GET /api/stockMovements/{id}/validatePicklist — validatePicklistStockMovements: Validate the picklist of a stock movement
- POST /api/stockMovements/importPickListItems/{id} — importPickListItemsStockMovements: Import picklist items from CSV
- POST /api/stockMovements/importPackListItems/{id} — importPackListItemsStockMovements: Import packing details from CSV
- GET /api/stockMovements/exportPickListItems/{id} — exportPicklistItemsStockMovements: Export picklist items
- GET /api/stockMovements/picklistTemplate/{id} — exportPicklistTemplateStockMovementsPicklistTemplate: Export the picklist import template
- GET /api/stockMovements/packlistTemplate/{id} — exportPackTemplateStockMovementsPacklistTemplate: Export the pack list import template
- GET /api/stockMovements/createPickList/{id} — createPickListStockMovements: Create the picklist of a stock movement
- GET /api/stockMovements/pendingRequisitionDetails — getPendingRequisitionDetailsStockMovementsPendingRequisitionDetails: List pending demand for a product
- GET /api/stockMovements/shippedItems — shippedItemsStockMovements: Export items shipped but not received
- GET /api/stockMovements/pendingRequisitionItems — pendingRequisitionItemsStockMovements: Export picked items not yet shipped
- POST /api/stockMovements/{id}/updateAdjustedItems — updateAdjustedItemsStockMovements: Reallocate picks after a stock adjustment
- POST /api/stockMovements/createCombinedShipments — createCombinedShipmentsStockMovements: Create a shipment-based stock movement
- GET /api/stockMovements/requisitionsStatusCodes — requisitionStatusCodesStockMovementsRequisitionsStatusCodes: List requisition statuses to filter by
- PUT /api/stockMovements/{id}/rollbackApproval — rollbackApprovalStockMovements: Undo the approval or rejection of a request
- GET /api/stockMovements/packingList/template — downloadPackingListTemplateStockMovementsPackingListTemplate: Download the packing list template
- GET /api/stockMovements/{id}/documents — getDocumentsStockMovementsDocuments: List the documents of a stock movement

## StockTransferItems
- DELETE /api/stockTransferItems/{id} — removeItemStockTransferItems: Remove an item from a stock transfer

## StockTransfers
- GET /api/stockTransfers/statusOptions — statusOptionsStockTransfers: List stock transfer statuses
- GET /api/stockTransfers/candidates — stockTransferCandidatesStockTransfersCandidates: List stock that can be transferred
- POST /api/stockTransfers/candidates — returnCandidatesStockTransfersCandidates: Search stock that can be returned
- POST /api/stockTransfers/{id}/sendShipment — sendShipmentStockTransfers: Send the shipment of a return order
- POST /api/stockTransfers/{id}/rollback — rollbackStockTransfers: Roll back the shipment of a return order
- DELETE /api/stockTransfers/{id}/removeAllItems — removeAllItemsStockTransfers: Remove all items from a stock transfer
- GET /api/stockTransfers — listStockTransfers: List stock transfers
- POST /api/stockTransfers — createStockTransfer: Create a stock transfer or return order
- GET /api/stockTransfers/{id} — getStockTransfer: Read a stock transfer
- POST /api/stockTransfers/{id} — updateStockTransfer: Update or complete a stock transfer
- PUT /api/stockTransfers/{id} — updateStockTransfer2: Update or complete a stock transfer
- DELETE /api/stockTransfers/{id} — deleteStockTransfer: Delete a stock transfer

## StocklistItems
- GET /api/stocklistItems/availableStocklists — availableStocklistsStocklistItems: List stock lists a product can be added to
- GET /api/stocklistItems/{id} — getStocklistItems: Read a stock list line
- POST /api/stocklistItems/{id} — saveStocklistItems: Change the quantity of a stock list line
- PUT /api/stocklistItems/{id} — updateStocklistItems: Change the quantity of a stock list line
- DELETE /api/stocklistItems/{id} — removeStocklistItems: Remove a line from a stock list
- GET /api/stocklistItems — listStocklistItems: List the stock lists of a product
- POST /api/stocklistItems — createStocklistItem: Add a product to a stock list

## Stocklists
- GET /api/stocklists — listStocklists: List stock lists
- POST /api/stocklists — createStocklist: Create a stock list
- GET /api/stocklists/{id} — getStocklist: Read a stock list
- POST /api/stocklists/{id} — updateStocklist: Update a stock list
- PUT /api/stocklists/{id} — updateStocklist2: Update a stock list
- DELETE /api/stocklists/{id} — deleteStocklist: Delete a stock list
- POST /api/stocklists/sendMail/{id} — sendMailStocklists: Email a stock list
- GET /api/stocklists/{id}/export — exportStocklists: Export a stock list as CSV
- POST /api/stocklists/{id}/clone — cloneStocklists: Clone a stock list
- POST /api/stocklists/{id}/publish — publishStocklists: Publish a stock list
- POST /api/stocklists/{id}/unpublish — unpublishStocklists: Unpublish a stock list
- POST /api/stocklists/{id}/clear — clearStocklists: Remove all lines from a stock list

## SupportLinks
- GET /api/supportLinks — getSupportLinks2: List support links

## TagOptions
- GET /api/tagOptions — tagOptions: List tags as options

## UnitOfMeasure
- GET /api/unitOfMeasure/currencies — currenciesUnitOfMeasure: List currencies

## UnitOfMeasures
- GET /api/unitOfMeasures/options — uomOptionsUnitOfMeasuresOptions: List units of measure of one type as options
- GET /api/unitOfMeasures — listUnitOfMeasures: List units of measure
- POST /api/unitOfMeasures — createUnitOfMeasure: Create a unit of measure
- GET /api/unitOfMeasures/{id} — getUnitOfMeasure: Read a unit of measure
- POST /api/unitOfMeasures/{id} — updateUnitOfMeasure: Update a unit of measure
- PUT /api/unitOfMeasures/{id} — replaceUnitOfMeasure: Update a unit of measure
- DELETE /api/unitOfMeasures/{id} — deleteUnitOfMeasure: Delete a unit of measure

## Users
- GET /api/users — usersOptionsUsers: List users
- GET /api/users/{userId}/roles — getUserRoles: List a user's global and location roles
