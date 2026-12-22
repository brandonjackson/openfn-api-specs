# Zata - Enterprise Tax and Payments API (zata) v1.0.0

<!-- derived from openapi.json by `pnpm specs index zata` — do not edit by hand -->

base: https://proxy.zata.rw | auth: apiKey (header Authorization), apiKey (header Zata-Pay-Auth) | 211 operations in 22 resources

Each line is `METHOD /path — operationId: summary`. For a request body, parameters or response shape, look the operationId up in `openapi.json`; for the objects an operation returns, see `data-schemas/index.json`.

## access
- GET /api/v1/access — access_93a0a055d37fc1fdd73ba2da7c318d61: Get access snapshot

## appData
- GET /api/v1/data/product-type — appData_603b30ad8b5b94a6b24e55d865ba7e6d: product types
- GET /api/v1/data/payment-mode — appData_a00f0b756620f75fb06ea66b36f188dd: payment modes
- GET /api/v1/data/branch-product-category — appData_32715a1a9ee39b3333570a126013e50e: branch product categories
- GET /api/v1/data/product-category — appData_15845ccea8654f33a7b3d99025bc5432: product categories
- GET /api/v1/data/product-class — appData_4d5843502eae14fdde0cff7565e6e92b: product classes
- GET /api/v1/data/product-quantity-unit — appData_09708a2c1f1c55a4469aecd83d3c2234: product quantity units
- GET /api/v1/data/product-packaging-unit — appData_93555b9a721e07cdad18ad6b90a9f790: product packaging units
- GET /api/v1/data/product-tax — appData_c2fe9d0638baaebd2e6183c03ca19176: product taxes
- GET /api/v1/data/product-country-origin — appData_b705e7167fc0ca78efb7742a5d6915c3: product countries
- GET /api/v1/data/tourism-tax — appData_a10add461da11a7c880cae78da310377: tourism taxes
- GET /api/v1/data/tourism-tax-type — appData_d80c54c055aa432e3a1f752a6c069634: tourism tax types
- GET /api/v1/data/rrp-limit — appData_a94cdc87e6a48fb81fd61e34c7cadec5: rrp max limits
- GET /api/v1/data/fuel-item — appData_899cc5708095a73352c3e47f2c362eab: fuel items

## company
- GET /api/v1/company — company_6fbff07717cee4723237ce23e3d153ff: all company
- POST /api/v1/company — company_e604827483e04dec2616a9f4aa46b1f0: company store
- PUT /api/v1/company — company_caf310e116f0c473b7b6597741551c49: company update
- GET /api/v1/company/{companyId} — company_31f1d9d4c243d2f8435986bbcffcba79: get authenticated company
- GET /api/v1/company/finance — company_eb3559fe98a4a7f20edd46f7256ff2d0: Company finance
- GET /api/v1/company/tax-info — company_727a62e61a206834bba05a6d0b95a4c4: Company tax information
- GET /api/v1/company/documents — company_a4fe32625b13142b3f74c429ee688d0d: List company documents
- POST /api/v1/company/documents — company_4fcf825a03b5d3feff732d009c4d6cb8: Upload company document
- GET /api/v1/company/documents/{docId} — company_16c8637ef3d315f56e9b239af4004494: View company document
- DELETE /api/v1/company/documents/{docId} — company_8f7fdfa8d7fa4e28b5c52b2af5f8fc71: Delete company document

## company.branch
- GET /api/v1/company/branch — companyBranch_626517e87d7e0276d3366e0e761cfffa: company branches
- POST /api/v1/company/branch — companyBranch_b317fc75b3c5c8ef25dc62a6432907ed: company branch store
- PUT /api/v1/company/branch — companyBranch_c2a6de794c6c9f150fb01bf58a66844f: company branch update

## companyParty
- GET /api/v1/party — companyParty_31f7a65bbefe4c2b3c2297d2c83c239a: Get all company parties
- POST /api/v1/party — companyParty_c76baa3abb8e2ae90e5d92e08606b807: Create a company party
- POST /api/v1/party/new-customer — companyParty_637c6569fcabd6089ea0d992305cf9df: Create a new customer
- POST /api/v1/party/new-supplier — companyParty_14d13606313262b0cd951fa26591277c: Create a new supplier

## credits
- GET /api/v1/credits/wallet — credits_8ec5ebf0ff1384b39e93e7c526092306: Get credit wallet
- GET /api/v1/credits/history — credits_4396b67e63823215731f764a0f6ff507: List credit transactions
- POST /api/v1/credits/lookup — credits_de1d8be2786c43061b93de1f3f85a7bd: Lookup credit account
- POST /api/v1/credits/topup — credits_44a36a53cb6b781dfc7381d8ba23c0f1: Top up credits
- GET /api/v1/credits/topup/{transactionId}/status — credits_820466d8bb033dfad2e6515709d8d842: Get top-up status
- POST /api/v1/credits/pay-subscription — credits_46ae61269f3fc70d9d7787184655e839: Pay subscription with credits

## dashboard
- GET /api/v1/dashboard/summary — dashboard_f26422d1a19e2fa9303f252c97b51f91: Get dashboard sales summary

## dineV3
- GET /api/v3/dine/places/{dineProfileId} — dineV3_7a7321c9d4b2ff0e48787b6916254f08: List dine places of a dine profile
- POST /api/v3/dine/places/{dineProfileId} — dineV3_013090433f35c5b3ddc234fcd42f4013: Create a dine place
- GET /api/v3/dine/places/{dineProfileId}/{placeId} — dineV3_64a36a6fb188450f8891c1e4f615858f: Get a dine place
- PUT /api/v3/dine/places/{dineProfileId}/{placeId} — dineV3_2b8493fcd46a23d65473f722300beebc: Update a dine place
- GET /api/v3/dine/profile — dineV3_27af207f049ec2de04c22d7c919fe8d2: Get the dine profile of the branch
- POST /api/v3/dine/profile — dineV3_ef052752e32a2d8d9b1b80ebfb9743ad: Create the dine profile of the branch
- PUT /api/v3/dine/profile/{dineProfileId} — dineV3_33b3bf2a5ecf9f8e632d6652328875b4: Update a dine profile
- GET /api/v3/dine/tables/{dineProfileId} — dineV3_bc65ca19766ea64a251217fc445e3e04: List dine tables of a dine profile
- POST /api/v3/dine/tables/{dineProfileId} — dineV3_8ec62f812f02a35eec7c243eacb49f42: Create a dine table
- GET /api/v3/dine/tables/{dineProfileId}/{tableId} — dineV3_29d9d29b7431ddc58d68697687328f59: Get a dine table
- PUT /api/v3/dine/tables/{dineProfileId}/{tableId} — dineV3_d2c217037fbdd1424c3dbcca88c74efd: Update a dine table
- DELETE /api/v3/dine/tables/{dineProfileId}/{tableId} — dineV3_71df27e1b95387421df9ad4ec11bfa5a: Delete a dine table
- GET /api/v3/dine/categories/{dineProfileId} — dineV3_67b43e83d529044b13e1891bd8f32e7f: List dish categories of a dine profile
- POST /api/v3/dine/categories/{dineProfileId} — dineV3_2e01ed7af2c7603900646a5a47296500: Create a dish category
- GET /api/v3/dine/categories/{dineProfileId}/{categoryId} — dineV3_6e8d69025b6c00bb8369eac00bcb301a: Get a dish category
- PUT /api/v3/dine/categories/{dineProfileId}/{categoryId} — dineV3_af5645a269ec399613d53d80b1ccd089: Update a dish category
- GET /api/v3/dine/dishes/{dineProfileId} — dineV3_24d0b9e1504f414155492ff08c3a7160: List main dishes of a dine profile
- POST /api/v3/dine/dishes/{dineProfileId} — dineV3_b4d3ef48c447ef16d5220d5104102d01: Create a dish
- GET /api/v3/dine/dishes/{dineProfileId}/{dishId} — dineV3_478b83d4cc19d01864f07832248d413c: Get a dish
- PUT /api/v3/dine/dishes/{dineProfileId}/{dishId} — dineV3_4cf16cc4fd9719b13bf14f21e29a98c1: Update a dish
- DELETE /api/v3/dine/dishes/{dineProfileId}/{dishId} — dineV3_b27ad7e4c958999eb0c43f77cb29118a: Delete a dish
- GET /api/v3/dine/dishes/public/{publicKey} — dineV3_f87d3e28fccb962776133f7f4afe3e58: Get a dish by its public key
- GET /api/v3/dine/addons/{dineProfileId} — dineV3_37250286b7b2919968a0e191e2d81600: List dish add-ons of a dine profile
- POST /api/v3/dine/addons/{dineProfileId} — dineV3_4933e22d1ff7628202cc3f13b51368c3: Create a dish add-on
- PUT /api/v3/dine/addons/{dineProfileId}/{addonId} — dineV3_2ba79b1e5fce30c6dd19944897a40e6b: Update a dish add-on
- GET /api/v3/dine/menus/{dineProfileId} — dineV3_223bc3303b9913d3ba01e2231be7fcbd: List dish menus of a dine profile
- POST /api/v3/dine/menus/{dineProfileId} — dineV3_c54ea73d96947dca311a54f9fe374389: Create a dish menu
- GET /api/v3/dine/menus/{dineProfileId}/{menuId} — dineV3_583c9d628e1ac93d1f8d3a9633708bc2: Get a dish menu
- PUT /api/v3/dine/menus/{dineProfileId}/{menuId} — dineV3_5a2d7348e71b511bad971232991ca4a1: Update a dish menu
- GET /api/v3/dine/menus/public/{publicKey} — dineV3_0028c54cb7d722844be12c1062e05f1c: Get a dish menu by its public key
- GET /api/v3/dine/orders/{dineProfileId} — dineV3_6ec4dc8354586280e660be1ace2ebcc6: List dish orders of a dine profile
- POST /api/v3/dine/orders/{dineProfileId} — dineV3_a385b0e6f53962156c51d970b497ddca: Create a dish order
- GET /api/v3/dine/orders/{dineProfileId}/{orderId} — dineV3_204529ee48176bfb707b6990f79a5223: Get a dish order
- PUT /api/v3/dine/orders/{dineProfileId}/{orderId} — dineV3_b9194e749e961e80e05c16813ac9ee95: Update a dish order
- DELETE /api/v3/dine/orders/{dineProfileId}/{orderId} — dineV3_3c517125366336256f99b20c8658d86c: Cancel a dish order
- POST /api/v3/dine/orders/{dineProfileId}/{orderId}/send-to-kitchen — dineV3_eb3ba85b14c6be5751b268762cd0e409: Send a dish order to the kitchen
- POST /api/v3/dine/orders/{dineProfileId}/{orderId}/kitchen-complete — dineV3_aec5277a480b2add7b6cd2dd4f46a7bd: Mark kitchen preparation complete
- POST /api/v3/dine/orders/{dineProfileId}/{orderId}/record-payment — dineV3_3ec65c4a42624e2afd611754940a9ac2: Record payment for a dish order
- GET /api/v3/dine/orders/{dineProfileId}/{orderId}/view-invoice — dineV3_1fa2b292dde12bb5a44cee19054a3024: View the hospitality order invoice as PDF
- GET /api/v3/dine/orders/{dineProfileId}/{orderId}/print-invoice — dineV3_1be93fdbd64a57cddcb2ac3e802df3cf: Print the hospitality order invoice as PDF
- POST /api/v3/dine/orders/{dineProfileId}/{orderId}/mark-complete — dineV3_6a20c7d236cc23c1dbd31f50872631a6: Mark a dish order complete

## estateV3
- GET /api/v3/estate/properties/{propertyId}/lease-contracts — estateV3_65157f8aba5d6058de1324200dcf50d3: List lease contracts of a property
- POST /api/v3/estate/properties/{propertyId}/lease-contracts — estateV3_bc0aed593f9a33929c12ae74d0d83105: Create a lease contract
- GET /api/v3/estate/properties/{propertyId}/lease-contracts/form-data — estateV3_2b7f846b3bb6e77c0d7beff360673b97: Get lease creation form data (tenants and payment methods)
- GET /api/v3/estate/properties/{propertyId}/lease-contracts/projection — estateV3_dc966977680805057c18be02c2b8f4cc: Project lease income for a property
- GET /api/v3/estate/properties/{propertyId}/lease-contracts/{leaseId} — estateV3_94a692b6fbafced9a73a9ebce86b6cd7: Get a lease contract
- PUT /api/v3/estate/properties/{propertyId}/lease-contracts/{leaseId} — estateV3_f0bedc4ead074e0582967476b747f558: Update a lease contract
- DELETE /api/v3/estate/properties/{propertyId}/lease-contracts/{leaseId} — estateV3_85b1ba9e4349f06e264e1b7df3d9afdd: Delete a lease contract
- POST /api/v3/estate/properties/{propertyId}/lease-contracts/{leaseId}/payment — estateV3_6e5ac33447143971e3fd16513086939b: Record a lease payment
- POST /api/v3/estate/properties/{propertyId}/lease-contracts/{leaseId}/terminate — estateV3_ba8390f6454b7640abdf7fce577d52f3: Terminate a lease contract
- GET /api/v3/estate/properties/{propertyId}/maintenance — estateV3_00cef25d470fd9e41a04fed76940144e: List maintenance requests of a property
- POST /api/v3/estate/properties/{propertyId}/maintenance — estateV3_f99c0f853281c8818b917bca29251ae8: Create a maintenance request
- GET /api/v3/estate/properties/{propertyId}/maintenance/by-status — estateV3_a08ed38341006310359c3fb110e557f8: List maintenance requests by status
- GET /api/v3/estate/properties/{propertyId}/maintenance/by-priority — estateV3_7d7bf900941462dea0e53409a0ba86b7: List maintenance requests by priority
- GET /api/v3/estate/properties/{propertyId}/maintenance/{maintenanceId} — estateV3_33dca6fe898d5c5b3698280968bb0d18: Get a maintenance request
- PUT /api/v3/estate/properties/{propertyId}/maintenance/{maintenanceId} — estateV3_86d9e219b8278c9a57c4b5f1f1d13b77: Update a maintenance request
- PATCH /api/v3/estate/properties/{propertyId}/maintenance/{maintenanceId}/status — estateV3_317206fb3e753289c75d73755535227a: Update maintenance status
- GET /api/v3/estate/properties/{propertyId}/maintenance-orders — estateV3_8677e1e9c4ac0de2b4230a435bb1c6c4: List maintenance orders of a property
- POST /api/v3/estate/properties/{propertyId}/maintenance-orders — estateV3_018f87d901dd4871454612c128a40935: Create a maintenance order
- GET /api/v3/estate/properties/{propertyId}/maintenance-orders/by-maintenance/{maintenanceId} — estateV3_03d75b75707f1f2c5c8d484a28f890ce: List maintenance orders of a maintenance request
- GET /api/v3/estate/properties/{propertyId}/maintenance-orders/{orderId} — estateV3_b3339bee7b3cb6964ab5589e58513599: Get a maintenance order
- PUT /api/v3/estate/properties/{propertyId}/maintenance-orders/{orderId} — estateV3_eeb8165a7d47952943b6338fbfc63d2b: Update a maintenance order
- PATCH /api/v3/estate/properties/{propertyId}/maintenance-orders/{orderId}/status — estateV3_1da83c2c3a99713798658914e6e7c75e: Update maintenance order status
- POST /api/v3/estate/properties/{propertyId}/maintenance-orders/{orderId}/approve — estateV3_9273cfcdf1d628dab56dbb768529b058: Approve a maintenance order
- POST /api/v3/estate/properties/{propertyId}/maintenance-orders/{orderId}/payment — estateV3_d4e24a68dbc514adfab73d3e7ae9ec1d: Record a maintenance order payment
- GET /api/v3/estate/properties — estateV3_ab467a64827f539e891b74bd1e35f588: List properties
- POST /api/v3/estate/properties — estateV3_7d5fb02f3dfdc44c003652016d93695a: Create a property
- GET /api/v3/estate/properties/{propertyId} — estateV3_5a20e253f8d345b8b02d3d36ccce2a7e: Get a property
- PUT /api/v3/estate/properties/{propertyId} — estateV3_45b3610dd40d71dee33a9b7cbc5c2948: Update a property
- DELETE /api/v3/estate/properties/{propertyId} — estateV3_9856ca5d6a5173041e8d92071b2bc373: Delete a property
- GET /api/v3/estate/properties/{propertyId}/floors — estateV3_a9e4e28da2947dcaef5f55d3968dea30: List floors of a property
- POST /api/v3/estate/properties/{propertyId}/floors — estateV3_a4bcd1baa76877974a68c1dc5ff12eaa: Create a floor
- GET /api/v3/estate/properties/{propertyId}/floors/{floorId} — estateV3_9425dfa3303ad94235c7fbf6f372a3f6: Get a floor
- PUT /api/v3/estate/properties/{propertyId}/floors/{floorId} — estateV3_4cb5813cd69adc527866babe599ead4d: Update a floor
- DELETE /api/v3/estate/properties/{propertyId}/floors/{floorId} — estateV3_ee3a09761ac5e5c8a2e91b3d24c255b7: Delete a floor
- GET /api/v3/estate/properties/{propertyId}/units — estateV3_2661031f39649a1927765bac6aead2bc: List units of a property
- POST /api/v3/estate/properties/{propertyId}/units — estateV3_e559064d1aa027977469904f5c96c204: Create a unit
- GET /api/v3/estate/properties/{propertyId}/units/{unitId} — estateV3_503db02e2aa905c1a1000660ba0369ad: Get a unit
- PUT /api/v3/estate/properties/{propertyId}/units/{unitId} — estateV3_0162d3c17c9a1d415e085efb2b0c5099: Update a unit
- DELETE /api/v3/estate/properties/{propertyId}/units/{unitId} — estateV3_68e7959f1b3207638f07a54f7d0360a1: Delete a unit
- GET /api/v3/estate/properties/{propertyId}/units/{unitId}/sub-units — estateV3_f76667613948747853fd9747b5413618: List sub-units of a unit
- GET /api/v3/estate/properties/{propertyId}/units/{unitId}/tree — estateV3_8f7e12e64f6f24bcb94e18c08f5a3e9b: Get the nested tree rooted at a unit

## expense
- GET /api/v1/expense/categories/manage — expense_75bd67c9ecc26b9513cb98e9cf2068f3: List expense categories
- GET /api/v1/expense/categories/options — expense_68ec064af6ffa187d2d2a0ce906eb3a2: Expense category options
- GET /api/v1/expense/categories — expense_ea5f8c12cdd3df657624841f9e4cf3ae: Get expense categories
- POST /api/v1/expense/categories — expense_dbe5ff6944f0b26235f6af6a67f09f09: Create expense category
- PUT /api/v1/expense/categories/{categoryId} — expense_a44715776ab4765367ab84181d7a3ecc: Update expense category
- PATCH /api/v1/expense/categories/{categoryId}/archive — expense_2c66fd6fa7457b793d976d8fcd0adcc9: Archive expense category
- PATCH /api/v1/expense/categories/{categoryId}/restore — expense_905c82b1c5dea6b022b5bd37e5d5f15d: Restore expense category
- GET /api/v1/expense — expense_bf2b43a6b63b173394c90233a6eb080f: Get all expenses
- POST /api/v1/expense — expense_2cea62320dea8c91dd6f91ace3a7af4a: Create a new expense
- GET /api/v1/expense/{expenseId} — expense_f9c26a5c832fd4b5e756630d15e95d59: Get expense by id
- POST /api/v1/expense/{expenseId}/refund — expense_0d0e931878b61735e1a1a36292bc9f1b: Refund an expense

## insurance
- GET /api/v1/insurance — insurance_ed9530176780785ad7df8006df1dd836: List insurances
- POST /api/v1/insurance/preset — insurance_28992f02b57daa83c802ffe2bb20c6ac: Link preset insurance
- POST /api/v1/insurance/custom — insurance_bb3665e404c5f558dc65921e457adeb8: Create custom insurance
- PUT /api/v1/insurance/custom/{insuranceId} — insurance_e7319548adb1cb5d8720fe5661e98a6a: Update custom insurance
- PUT /api/v1/insurance/branch/{companyInsuranceId} — insurance_061305c6fb2d478e82f2845db8a3dd14: Update branch insurance
- GET /api/v1/insurance/invoice/{transactionId}/download-signature — insurance_03152b6f382de4adebbd35fc16860dad: Get signed URL for insurance invoice download

## patient
- GET /api/v1/patient — patient_25166fa0e2dbe0f7dadc306b2f7d7d8c: List patients
- POST /api/v1/patient — patient_d0a244287611d5c6346280308f353214: Create patient
- GET /api/v1/patient/{patientId} — patient_e19fb9f8940ab8e2d4fe5c7e8956f7ef: Show patient
- PUT /api/v1/patient/{patientId} — patient_192dacc7be193035ae064eadab02117a: Update patient
- GET /api/v1/patient/party/{partyId} — patient_a444341d5350808bda14e1c8edd8e3be: Show patient by party

## payment-modes
- GET /api/v1/payment-modes — paymentModes_968bc4fd8c384db10bc96b76b01e829a: List payment labels
- POST /api/v1/payment-modes — paymentModes_abb272d54e8d1b500debde847c9e4680: Create payment label
- PUT /api/v1/payment-modes/{paymentModeId} — paymentModes_f2a52effa74f26e6dc834cb341ab0bd5: Update payment label
- PATCH /api/v1/payment-modes/{paymentModeId}/archive — paymentModes_ca6ffa0a9d03f7ffcc111d425be136d2: Archive payment label
- PATCH /api/v1/payment-modes/{paymentModeId}/restore — paymentModes_3235b107e143a4dca10b7efdf2f35d6e: Restore payment label

## product
- POST /api/v1/product — product_52fb1b0144b1e3a9805998cd57778f7b: create product
- GET /api/v1/product/pos — product_e7138194f5e5f3afcfbff81c74c65f60: Get POS products
- GET /api/v1/product/branch — product_a4c2d99626707c98d4a905fc7b3abb5a: get product
- GET /api/v1/product/{productId} — product_2a181a1aab8706b62e9757da325f5951: get product by id
- PUT /api/v1/product/{productId} — product_d7f846f52d12edf0267c764ee63079d4: update product
- PUT /api/v1/product/increase-quantity/{productId} — product_ff2055a34174512524d7ddbe859ff51b: increase product quantity
- PUT /api/v1/product/reduce-quantity/{productId} — product_8dbecfd70e3f34b4137c0c719cce8c26: reduce product
- GET /api/v1/product/{productId}/image — product_744547480f6c9816dd3cd15f17d96dbe: Get product image
- POST /api/v1/product/{productId}/image — product_26060349ed0fa7c54beca453478207b8: Upload product image
- DELETE /api/v1/product/{productId}/image — product_58c617943aad75707765e526f204f576: Delete product image

## storageS3
- GET /api/v1/s3/ — storageS3_38708f0a0e7bce680b8292b3e6cc915c: List buckets
- GET /api/v1/s3/{bucket}/{key} — storageS3_03f8021aae1353b74b05ebcb94b8c95c: Get object / list bucket
- POST /api/v1/s3/{bucket}/{key} — storageS3_4d442750d6b8f800ea936c9a3073b042: Multipart operations
- PUT /api/v1/s3/{bucket}/{key} — storageS3_c5cccf8b582d69e3290d15599f31c45b: Put object / upload part
- DELETE /api/v1/s3/{bucket}/{key} — storageS3_d9d62e304b9d22f8a509229ef39e05ae: Delete object / abort upload
- HEAD /api/v1/s3/{bucket}/{key} — storageS3_c49df85831e9363e566fbae42fb81fcc: Head object / bucket

## subscription
- GET /api/v1/subscription/payment-history — subscription_6c9d2e26c91a93b6c12276f7acdd4b91: List subscription payments
- GET /api/v1/subscription/payment/{paymentId}/status — subscription_78b681e9279767603186e68096a1229e: Get subscription payment status
- POST /api/v1/subscription/preview — subscription_f7b28b9691b91d2eea713923c735d4cd: Preview subscription payment
- POST /api/v1/subscription/pay — subscription_c9dccd6221ae230401a041c5d9673074: Pay subscription

## tax-reporting
- GET /api/v1/company/tax-report — taxReporting_a3314ab519d9353f3b9c63f8a39de5dc: Company tax report by period

## test
- GET /api/v1/test — test_cd52341d8f9c422cd7cdd22a2d32b561: Test API

## transaction
- GET /api/v1/transaction — transaction_e07ab63d043e17a0ee954ced66bc00e7: Get all transactions
- POST /api/v1/transaction/sale — transaction_ed2c9101d36b97aee0161d4d2dd3a458: Sale transaction creation
- POST /api/v1/transaction/refund/{transactionId} — transaction_c8062bb78d92fd5b20dba519fa7393dd: Refund transaction creation
- POST /api/v1/transaction/proforma — transaction_3e6905aa445753754602b8e69f722dcf: Proforma transaction creation
- POST /api/v1/transaction/purchase — transaction_7072d56dc0cf2aaf6261d7bc40d7b47e: Internal purchase transaction creation
- POST /api/v1/transaction/calculate — transaction_4c796f41bcaaa30fccae1a540bcf316c: calculate transaction creation
- GET /api/v1/transaction/{transactionId} — transaction_1b4b7c9bf512ec7af4925c49f9aee958: get transaction by id
- GET /api/v1/transaction/download-signature/{transactionId} — transaction_898515cb4aa2e1580ea8094a8cb7fd6b: transaction download signature
- GET /api/v1/transaction/download — transaction_ceb115e8b1ecd913f5c15f82914a967a: download signed transaction

## user
- GET /api/v1/auth/config — user_fdc33f4a5e180af87bb5e959ef91da04: Public auth config for native clients
- GET /api/v1/profile-photo/{user} — user_cfb8365cec4fc31c5b8da5c7ff1afdad: Get user profile photo
- POST /api/v1/create-account — user_9e4d6038445dcd7b8dba1a7989615d73: Create a new user account
- POST /api/v1/login — user_9cb2efee96b203086a6d6e3a2dcff2b0: Login request
- POST /api/v1/login/otp/verify — user_1e187b1c050b590b8abe1b6e1e318591: Verify login OTP
- POST /api/v1/login/otp/resend — user_9717dc45b421954879fbdfea065c4e3c: Resend login OTP
- POST /api/v1/login/two-factor — user_8260864e2b6575dfdd0b9ffd7a33642c: Verify login two-factor challenge
- POST /api/v1/logout — user_b1ce2afcdc7bf63047937cb7ea1141e3: Logout current session

## zataPay
- GET /api/v1/zatapay/account-lookup — zataPay_3e43320350fc39aaf4de69ebede244ec: Look up ZataPay account name
- POST /api/v1/zatapay/credit — zataPay_d9a00aa26242829dd17248c0c41c254d: Send ZataPay money (credit payout)
- GET /api/v1/zatapay/payments/by-reference — zataPay_a52da93077c61ae8bbf282ab0da42925: Find ZataPay payment by external reference
- GET /api/v1/zatapay/payments/{paymentId} — zataPay_cb667ce9fd2a69cfb2277e7bdc1b3a9b: Find ZataPay payment by ID
- GET /api/v1/zatapay/banks — zataPay_2aaca9764931ec273f9d789733169ac3: List ZataPay banks
- POST /api/v1/zatapay/debit-initiate — zataPay_4fb3d2c483d6dea3617e87748e133e2c: Initiate ZataPay POS debit
- GET /api/v1/zatapay/payment-status — zataPay_dfe58fedc60df58040f1c4047130e853: Get ZataPay payment status
- GET /api/v1/zatapay/payment-history — zataPay_550f15341d421ef7201d7c3b18407b9c: List ZataPay payment history
- GET /api/v1/zatapay/dashboard — zataPay_e0a8d6a874f682f417384f60841b56d8: Get ZataPay dashboard
- GET /api/v1/zatapay/wallet — zataPay_d6ddf6369f13fb70d553d5d8732dd666: Get ZataPay wallet
- GET /api/v1/zatapay/wallet/balance — zataPay_2b72a938b0c326313f6411d5b81b6718: Get ZataPay wallet balance
- GET /api/v1/zatapay/ledger/balance — zataPay_9522fc1fff056205a4365132763a956e: Get ZataPay ledger balance
- POST /api/v1/zatapay/settings/auto-settle — zataPay_3656af5f3cd8be6332e15e44bdc1c9a9: Toggle ZataPay auto-settle
- GET /api/v1/zatapay/bank-accounts — zataPay_6d8fa02398b25d96db495ef8ca0f4105: List merchant bank accounts
- POST /api/v1/zatapay/bank-accounts — zataPay_82c34e2940a9f1761b4066a7e4466058: Create merchant bank account
- PATCH /api/v1/zatapay/bank-accounts/{bankAccountId}/set-default — zataPay_a515d03c24d70f37cae18995a137551c: Set default settlement account
- DELETE /api/v1/zatapay/bank-accounts/{bankAccountId} — zataPay_be70764000151d6045cc2a70c0265753: Delete merchant bank account
- POST /api/v1/zatapay/bank-accounts/{bankAccountId}/revoke-approval — zataPay_87a739cd40591ccaf9c9fc56ab40212f: Revoke merchant bank account approval
- GET /api/v1/zatapay/onboarding — zataPay_fc958c28ede4641829728824f100ca3f: Get ZataPay onboarding status
- POST /api/v1/zatapay/onboarding/activate — zataPay_6c198461fb063781c0e111428e2274f5: Request ZataPay activation

## zataPayExternal
- GET /api/v1/zatapay/external/account-lookup — zataPayExternal_93be3a074869eae5f02c2362f4dfb4b9: External: look up account name
- POST /api/v1/zatapay/external/credit — zataPayExternal_376e6ed1794ee45e478dea93e1ca3bb5: External: send money (credit payment)
- GET /api/v1/zatapay/external/payments/{paymentId} — zataPayExternal_9a384a70ee9663c0816bd397006b9869: External: retrieve payment by ID
- GET /api/v1/zatapay/external/merchant-bank-accounts — zataPayExternal_8cb97c4d9ed980cea75b86099d8bd52a: External: list merchant bank accounts
- POST /api/v1/zatapay/external/merchant-bank-accounts — zataPayExternal_8c552d4a529ab22de8f927afdcb470b0: External: create merchant bank account
