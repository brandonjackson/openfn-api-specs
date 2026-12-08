# Zata - Taxes and Payments API (zata) v1.0.0

<!-- derived from openapi.json by `pnpm specs index zata` — do not edit by hand -->

base: https://proxy.zata.rw | auth: apiKey (header Authorization), apiKey (header Zata-Pay-Auth) | 109 operations in 19 resources

Each line is `METHOD /path — operationId: summary`. For a request body, parameters or response shape, look the operationId up in `openapi.json`; for the objects an operation returns, see `data-schemas/index.json`.

## access
- GET /api/v1/access — access_93A0A055D37Fc1Fdd73Ba2Da7C318D61: Get access snapshot

## appData
- GET /api/v1/data/product-type — appData_appData_603b30ad8b5b94a6b24e55d865ba7e6d: product types
- GET /api/v1/data/payment-mode — appData_appData_a00f0b756620f75fb06ea66b36f188dd: payment modes
- GET /api/v1/data/product-category — appData_appData_15845ccea8654f33a7b3d99025bc5432: product categories
- GET /api/v1/data/product-class — appData_appData_4d5843502eae14fdde0cff7565e6e92b: product classes
- GET /api/v1/data/product-quantity-unit — appData_appData_09708a2c1f1c55a4469aecd83d3c2234: product quantity units
- GET /api/v1/data/product-packaging-unit — appData_appData_93555b9a721e07cdad18ad6b90a9f790: product packaging units
- GET /api/v1/data/product-tax — appData_appData_c2fe9d0638baaebd2e6183c03ca19176: product taxes
- GET /api/v1/data/product-country-origin — appData_appData_b705e7167fc0ca78efb7742a5d6915c3: product countries
- GET /api/v1/data/tourism-tax — appData_appData_a10add461da11a7c880cae78da310377: tourism taxes
- GET /api/v1/data/tourism-tax-type — appData_appData_d80c54c055aa432e3a1f752a6c069634: tourism tax types
- GET /api/v1/data/rrp-limit — appData_appData_a94cdc87e6a48fb81fd61e34c7cadec5: rrp max limits
- GET /api/v1/data/fuel-item — appData_appData_899cc5708095a73352c3e47f2c362eab: fuel items

## company
- GET /api/v1/company — company_6Fbff07717Cee4723237Ce23E3D153Ff: all company
- POST /api/v1/company — company_e604827483E04Dec2616A9F4Aa46B1F0: company store
- PUT /api/v1/company — company_caf310E116F0C473B7B6597741551C49: company update
- GET /api/v1/company/{companyId} — company_31F1D9D4C243D2F8435986Bbcffcba79: get authenticated company
- GET /api/v1/company/finance — company_eb3559Fe98A4A7F20Edd46F7256Ff2D0: Company finance
- GET /api/v1/company/tax-info — company_727A62E61A206834Bba05A6D0B95A4C4: Company tax information

## company.branch
- GET /api/v1/company/branch — companyBranch_companyBranch_626517e87d7e0276d3366e0e761cfffa: company branches
- POST /api/v1/company/branch — companyBranch_companyBranch_b317fc75b3c5c8ef25dc62a6432907ed: company branch store
- PUT /api/v1/company/branch — companyBranch_companyBranch_c2a6de794c6c9f150fb01bf58a66844f: company branch update

## companyParty
- GET /api/v1/party — companyParty_companyParty_31f7a65bbefe4c2b3c2297d2c83c239a: Get all company parties
- POST /api/v1/party/new-customer — companyParty_companyParty_637c6569fcabd6089ea0d992305cf9df: Create a new customer
- POST /api/v1/party/new-supplier — companyParty_companyParty_14d13606313262b0cd951fa26591277c: Create a new supplier

## credits
- GET /api/v1/credits/wallet — credits_8Ec5Ebf0Ff1384B39E93E7C526092306: Get credit wallet
- GET /api/v1/credits/history — credits_4396B67E63823215731F764A0F6Ff507: List credit transactions
- POST /api/v1/credits/lookup — credits_de1D8Be2786C43061B93De1F3F85A7Bd: Lookup credit account
- POST /api/v1/credits/topup — credits_44A36A53Cb6B781Dfc7381D8Ba23C0F1: Top up credits
- GET /api/v1/credits/topup/{transactionId}/status — credits_820466D8Bb033Dfad2E6515709D8D842: Get top-up status
- POST /api/v1/credits/pay-subscription — credits_46Ae61269F3Fc70D9D7787184655E839: Pay subscription with credits

## dashboard
- GET /api/v1/dashboard/summary — dashboard_f26422D1A19E2Fa9303F252C97B51F91: Get dashboard sales summary

## expense
- GET /api/v1/expense — expense_bf2B43A6B63B173394C90233A6Eb080F: Get all expenses
- POST /api/v1/expense — expense_2Cea62320Dea8C91Dd6F91Ace3A7Af4A: Create a new expense
- GET /api/v1/expense/{expenseId} — expense_f9C26A5C832Fd4B5E756630D15E95D59: Get expense by id
- GET /api/v1/expense/categories — expense_ea5F8C12Cdd3Df657624841F9E4Cf3Ae: Get expense categories
- POST /api/v1/expense/{expenseId}/refund — expense_0D0E931878B61735E1A1A36292Bc9F1B: Refund an expense

## insurance
- GET /api/v1/insurance — insurance_ed9530176780785Ad7Df8006Df1Dd836: List insurances
- POST /api/v1/insurance/preset — insurance_28992F02B57Daa83C802Ffe2Bb20C6Ac: Link preset insurance
- POST /api/v1/insurance/custom — insurance_bb3665E404C5F558Dc65921E457Adeb8: Create custom insurance
- PUT /api/v1/insurance/custom/{insuranceId} — insurance_e7319548Adb1Cb5D8720Fe5661E98A6A: Update custom insurance
- PUT /api/v1/insurance/branch/{companyInsuranceId} — insurance_061305C6Fb2D478E82F2845Db8A3Dd14: Update branch insurance
- GET /api/v1/insurance/invoice/{transactionId}/download-signature — insurance_03152B6F382De4Adebbd35Fc16860Dad: Get signed URL for insurance invoice download

## patient
- GET /api/v1/patient — patient_25166Fa0E2Dbe0F7Dadc306B2F7D7D8C: List patients
- POST /api/v1/patient — patient_d0A244287611D5C6346280308F353214: Create patient
- GET /api/v1/patient/{patientId} — patient_e19Fb9F8940Ab8E2D4Fe5C7E8956F7Ef: Show patient
- PUT /api/v1/patient/{patientId} — patient_192Dacc7Be193035Ae064Eadab02117A: Update patient
- GET /api/v1/patient/party/{partyId} — patient_a444341D5350808Bda14E1C8Edd8E3Be: Show patient by party

## product
- POST /api/v1/product — product_52Fb1B0144B1E3A9805998Cd57778F7B: create product
- GET /api/v1/product/pos — product_e7138194F5E5F3Afcfbff81C74C65F60: Get POS products
- GET /api/v1/product/branch — product_a4C2D99626707C98D4A905Fc7B3Abb5A: get product
- GET /api/v1/product/{productId} — product_2A181A1Aab8706B62E9757Da325F5951: get product by id
- PUT /api/v1/product/{productId} — product_d7F846F52D12Edf0267C764Ee63079D4: update product
- PUT /api/v1/product/increase-quantity/{productId} — product_ff2055A34174512524D7Ddbe859Ff51B: increase product quantity
- PUT /api/v1/product/reduce-quantity/{productId} — product_8Dbecfd70E3F34B4137C0C719Cce8C26: reduce product
- GET /api/v1/product/{productId}/image — product_getProductImage: Get product image
- POST /api/v1/product/{productId}/image — product_uploadProductImage: Upload product image
- DELETE /api/v1/product/{productId}/image — product_deleteProductImage: Delete product image

## storageS3
- GET /api/v1/s3/ — storageS3_38708F0A0E7Bce680B8292B3E6Cc915C: List buckets
- GET /api/v1/s3/{bucket}/{key} — storageS3_03F8021Aae1353B74B05Ebcb94B8C95C: Get object / list bucket
- POST /api/v1/s3/{bucket}/{key} — storageS3_4D442750D6B8F800Ea936C9A3073B042: Multipart operations
- PUT /api/v1/s3/{bucket}/{key} — storageS3_c5Cccf8B582D69E3290D15599F31C45B: Put object / upload part
- DELETE /api/v1/s3/{bucket}/{key} — storageS3_d9D62E304B9D22F8A509229Ef39E05Ae: Delete object / abort upload
- HEAD /api/v1/s3/{bucket}/{key} — storageS3_c49Df85831E9363E566Fbae42Fb81Fcc: Head object / bucket

## subscription
- GET /api/v1/subscription/payment-history — subscription_6C9D2E26C91A93B6C12276F7Acdd4B91: List subscription payments
- GET /api/v1/subscription/payment/{paymentId}/status — subscription_78B681E9279767603186E68096A1229E: Get subscription payment status
- POST /api/v1/subscription/preview — subscription_f7B28B9691B91D2Eea713923C735D4Cd: Preview subscription payment
- POST /api/v1/subscription/pay — subscription_c9Dccd6221Ae230401A041C5D9673074: Pay subscription

## tax-reporting
- GET /api/v1/company/tax-report — taxReporting_taxReporting_a3314ab519d9353f3b9c63f8a39de5dc: Company tax report by period

## test
- GET /api/v1/test — test_cd52341D8F9C422Cd7Cdd22A2D32B561: Test API

## transaction
- GET /api/v1/transaction — transaction_e07Ab63D043E17A0Ee954Ced66Bc00E7: Get all transactions
- POST /api/v1/transaction/sale — transaction_ed2C9101D36B97Aee0161D4D2Dd3A458: Sale transaction creation
- POST /api/v1/transaction/refund/{transactionId} — transaction_c8062Bb78D92Fd5B20Dba519Fa7393Dd: Refund transaction creation
- POST /api/v1/transaction/proforma — transaction_3E6905Aa445753754602B8E69F722Dcf: Proforma transaction creation
- POST /api/v1/transaction/purchase — transaction_7072D56Dc0Cf2Aaf6261D7Bc40D7B47E: Internal purchase transaction creation
- POST /api/v1/transaction/calculate — transaction_4C796F41Bcaaa30Fccae1A540Bcf316C: calculate transaction creation
- GET /api/v1/transaction/{transactionId} — transaction_1B4B7C9Bf512Ec7Af4925C49F9Aee958: get transaction by id
- GET /api/v1/transaction/download-signature/{transactionId} — transaction_898515Cb4Aa2E1580Ea8094A8Cb7Fd6B: transaction download signature
- GET /api/v1/transaction/download — transaction_ceb115E8B1Ecd913F5C15F82914A967A: download signed transaction

## user
- GET /api/v1/auth/config — user_fdc33F4A5E180Af87Bb5E959Ef91Da04: Public auth config for native clients
- POST /api/v1/create-account — user_9E4D6038445Dcd7B8Dba1A7989615D73: Create a new user account
- POST /api/v1/login — user_9Cb2Efee96B203086A6D6E3A2Dcff2B0: Login request
- POST /api/v1/login/google/desktop — user_0De5Cbfcb2Bd3C95A0A44Bcd9E58B1B7: Desktop Google code login
- POST /api/v1/login/apple — user_c4F2D3Bc61B35Fdf96C1Df818C6F88F3: Apple identity-token login (mobile)
- POST /api/v1/login/apple/desktop — user_0Aa328Baa947B9947F4Cdb7260C82Bed: Desktop Apple code login
- POST /api/v1/logout — user_b1Ce2Afcdc7Bf63047937Cb7Ea1141E3: Logout current session

## zataPay
- GET /api/v1/zatapay/banks — zataPay_zataPay_2aaca9764931ec273f9d789733169ac3: List ZataPay banks
- POST /api/v1/zatapay/debit-initiate — zataPay_zataPay_4fb3d2c483d6dea3617e87748e133e2c: Initiate ZataPay POS debit
- GET /api/v1/zatapay/payment-status — zataPay_zataPay_dfe58fedc60df58040f1c4047130e853: Get ZataPay payment status
- GET /api/v1/zatapay/payment-history — zataPay_zataPay_550f15341d421ef7201d7c3b18407b9c: List ZataPay payment history
- GET /api/v1/zatapay/dashboard — zataPay_zataPay_e0a8d6a874f682f417384f60841b56d8: Get ZataPay dashboard
- GET /api/v1/zatapay/wallet — zataPay_zataPay_d6ddf6369f13fb70d553d5d8732dd666: Get ZataPay wallet
- GET /api/v1/zatapay/wallet/balance — zataPay_zataPay_2b72a938b0c326313f6411d5b81b6718: Get ZataPay wallet balance
- GET /api/v1/zatapay/ledger/balance — zataPay_zataPay_9522fc1fff056205a4365132763a956e: Get ZataPay ledger balance
- POST /api/v1/zatapay/settings/auto-settle — zataPay_zataPay_3656af5f3cd8be6332e15e44bdc1c9a9: Toggle ZataPay auto-settle
- GET /api/v1/zatapay/bank-accounts — zataPay_zataPay_6d8fa02398b25d96db495ef8ca0f4105: List merchant bank accounts
- POST /api/v1/zatapay/bank-accounts — zataPay_zataPay_82c34e2940a9f1761b4066a7e4466058: Create merchant bank account
- PATCH /api/v1/zatapay/bank-accounts/{bankAccountId}/set-default — zataPay_zataPay_a515d03c24d70f37cae18995a137551c: Set default settlement account
- DELETE /api/v1/zatapay/bank-accounts/{bankAccountId} — zataPay_zataPay_be70764000151d6045cc2a70c0265753: Delete merchant bank account
- POST /api/v1/zatapay/bank-accounts/{bankAccountId}/revoke-approval — zataPay_zataPay_87a739cd40591ccaf9c9fc56ab40212f: Revoke merchant bank account approval
- GET /api/v1/zatapay/onboarding — zataPay_zataPay_fc958c28ede4641829728824f100ca3f: Get ZataPay onboarding status
- POST /api/v1/zatapay/onboarding/activate — zataPay_zataPay_6c198461fb063781c0e111428e2274f5: Request ZataPay activation

## zataPayExternal
- GET /api/v1/zatapay/external/account-lookup — zataPayExternal_zataPayExternal_93be3a074869eae5f02c2362f4dfb4b9: External: look up account name
- POST /api/v1/zatapay/external/credit — zataPayExternal_zataPayExternal_376e6ed1794ee45e478dea93e1ca3bb5: External: send money (credit payment)
- POST /api/v1/zatapay/external/debit — zataPayExternal_zataPayExternal_d80320b09f9c58a9cae48f591190ffdf: External: initiate debit (collect payment)
- GET /api/v1/zatapay/external/payments/by-reference — zataPayExternal_zataPayExternal_d84829960daa2561232b15ded660f85c: External: find payment by external reference
- GET /api/v1/zatapay/external/payments/{paymentId} — zataPayExternal_zataPayExternal_9a384a70ee9663c0816bd397006b9869: External: retrieve payment by ID
- GET /api/v1/zatapay/external/merchant-bank-accounts — zataPayExternal_zataPayExternal_8cb97c4d9ed980cea75b86099d8bd52a: External: list merchant bank accounts
- POST /api/v1/zatapay/external/merchant-bank-accounts — zataPayExternal_zataPayExternal_8c552d4a529ab22de8f927afdcb470b0: External: create merchant bank account
