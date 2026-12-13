# Microsoft Dataverse Web API (dynamics) v9.2

<!-- derived from openapi.json by `pnpm specs index dynamics` — do not edit by hand -->

base: https://{org}.{region}.dynamics.com/api/data/v9.2 | auth: oauth2 (clientCredentials, authorizationCode) | 7661 operations in 1489 resources

Each line is `METHOD /path — operationId: summary`. For a request body, parameters or response shape, look the operationId up in `openapi.json`; for the objects an operation returns, see `data-schemas/index.json`.

## Actions
- POST /AddAppComponents — addAppComponents: AddAppComponents action
- POST /AddCertificateCredential — addCertificateCredential: AddCertificateCredential action
- POST /AddComponentsToSolutionAsync — addComponentsToSolutionAsync: AddComponentsToSolutionAsync action
- POST /AddComponentToSolutionAsync — addComponentToSolutionAsync: AddComponentToSolutionAsync action
- POST /AddSolutionComponent — addSolutionComponent: AddSolutionComponent action
- POST /AIClassify — aIClassify: AIClassify action
- POST /AIExtract — aIExtract: AIExtract action
- POST /AIModelPublish — aIModelPublish: AIModelPublish action
- POST /AIReply — aIReply: AIReply action
- POST /AISentiment — aISentiment: AISentiment action
- POST /AISummarize — aISummarize: AISummarize action
- POST /AISummarizeRecord — aISummarizeRecord: AISummarizeRecord action
- POST /AITranslate — aITranslate: AITranslate action
- POST /AlmHandler — almHandler: AlmHandler action
- POST /AnalyzeSentiment — analyzeSentiment: AnalyzeSentiment action
- POST /AppendRelatedParty — appendRelatedParty: AppendRelatedParty action
- POST /ApplyRecordCreationAndUpdateRule — applyRecordCreationAndUpdateRule: ApplyRecordCreationAndUpdateRule action
- POST /AutoMapEntity — autoMapEntity: AutoMapEntity action
- POST /BackgroundSendEmail — backgroundSendEmail: BackgroundSendEmail action
- POST /BatchGetFlowMachineStatus — batchGetFlowMachineStatus: BatchGetFlowMachineStatus action
- POST /BeginMachineImageProvisioning — beginMachineImageProvisioning: BeginMachineImageProvisioning action
- POST /Book — book: Book action
- POST /BulkDelete — bulkDelete: BulkDelete action
- POST /BulkDetectDuplicates — bulkDetectDuplicates: BulkDetectDuplicates action
- POST /BulkRemoveActiveCustomizationsAsync — bulkRemoveActiveCustomizationsAsync: BulkRemoveActiveCustomizationsAsync action
- POST /BulkRetain — bulkRetain: BulkRetain action
- POST /CalculatePrice — calculatePrice: CalculatePrice action
- POST /CanBeReferenced — canBeReferenced: CanBeReferenced action
- POST /CanBeReferencing — canBeReferencing: CanBeReferencing action
- POST /CanManyToMany — canManyToMany: CanManyToMany action
- POST /CardCreateClone — cardCreateClone: CardCreateClone action
- POST /CardGetFullJson — cardGetFullJson: CardGetFullJson action
- POST /cascadeAsync_SuccessAPI — cascadeAsync_SuccessAPI: cascadeAsync_SuccessAPI action
- POST /CategorizeText — categorizeText: CategorizeText action
- POST /CloneAsPatch — cloneAsPatch: CloneAsPatch action
- POST /CloneAsSolution — cloneAsSolution: CloneAsSolution action
- POST /CommitAnnotationBlocksUpload — commitAnnotationBlocksUpload: CommitAnnotationBlocksUpload action
- POST /CommitAttachmentBlocksUpload — commitAttachmentBlocksUpload: CommitAttachmentBlocksUpload action
- POST /CommitFileBlocksUpload — commitFileBlocksUpload: CommitFileBlocksUpload action
- POST /CommitToGit — commitToGit: CommitToGit action
- POST /CompoundUpdateDuplicateDetectionRule — compoundUpdateDuplicateDetectionRule: CompoundUpdateDuplicateDetectionRule action
- POST /ConnectToGit — connectToGit: ConnectToGit action
- POST /CreateAndSendNewEmail — createAndSendNewEmail: CreateAndSendNewEmail action
- POST /CreateAsyncJobToRevokeInheritedAccess — createAsyncJobToRevokeInheritedAccess: CreateAsyncJobToRevokeInheritedAccess action
- POST /CreateCustomerRelationships — createCustomerRelationships: CreateCustomerRelationships action
- POST /CreateHostedFlowMachineGroup — createHostedFlowMachineGroup: CreateHostedFlowMachineGroup action
- POST /CreateInstance — createInstance: CreateInstance action
- POST /CreateKnowledgeArticleTranslation — createKnowledgeArticleTranslation: CreateKnowledgeArticleTranslation action
- POST /CreateKnowledgeArticleVersion — createKnowledgeArticleVersion: CreateKnowledgeArticleVersion action
- POST /{entitySetName}/Microsoft.Dynamics.CRM.CreateMultiple — createMultipleBound: CreateMultiple action
- POST /CreateNPSUserRating — createNPSUserRating: CreateNPSUserRating action
- POST /CreatePolymorphicLookupAttribute — createPolymorphicLookupAttribute: CreatePolymorphicLookupAttribute action
- POST /CreateRpaBox — createRpaBox: CreateRpaBox action
- POST /CreateVirtualConnectorTable — createVirtualConnectorTable: CreateVirtualConnectorTable action
- POST /DeactivateEntityKey — deactivateEntityKey: DeactivateEntityKey action
- POST /DeleteAndPromote — deleteAndPromote: DeleteAndPromote action
- POST /DeleteAndPromoteAsync — deleteAndPromoteAsync: DeleteAndPromoteAsync action
- POST /DeleteAuditData — deleteAuditData: DeleteAuditData action
- POST /DeleteFile — deleteFile: DeleteFile action
- POST /{entitySetName}/Microsoft.Dynamics.CRM.DeleteMultiple — deleteMultipleBound: DeleteMultiple action
- POST /DeleteOpenInstances — deleteOpenInstances: DeleteOpenInstances action
- POST /DeleteOptionValue — deleteOptionValue: DeleteOptionValue action
- POST /DeleteRecordChangeHistory — deleteRecordChangeHistory: DeleteRecordChangeHistory action
- POST /DeprovisionLanguage — deprovisionLanguage: DeprovisionLanguage action
- POST /DetectLanguage — detectLanguage: DetectLanguage action
- POST /DisconnectFromGit — disconnectFromGit: DisconnectFromGit action
- POST /DiscoverFabricAISkills — discoverFabricAISkills: DiscoverFabricAISkills action
- POST /DiscoverFabricWorkspaces — discoverFabricWorkspaces: DiscoverFabricWorkspaces action
- POST /DownloadBlock — downloadBlock: DownloadBlock action
- POST /DownloadSolutionExportData — downloadSolutionExportData: DownloadSolutionExportData action
- POST /EmptyRecycleBin — emptyRecycleBin: EmptyRecycleBin action
- POST /ExportRetainedData — exportRetainedData: ExportRetainedData action
- POST /ExportSolution — exportSolution: ExportSolution action
- POST /ExportSolutionAsync — exportSolutionAsync: ExportSolutionAsync action
- POST /ExportSolutionFromGit — exportSolutionFromGit: ExportSolutionFromGit action
- POST /ExportSolutionFromGitAsync — exportSolutionFromGitAsync: ExportSolutionFromGitAsync action
- POST /ExtractKeyPhrases — extractKeyPhrases: ExtractKeyPhrases action
- POST /ExtractTextEntities — extractTextEntities: ExtractTextEntities action
- POST /FormPredict — formPredict: FormPredict action
- POST /FullTextSearchKnowledgeArticle — fullTextSearchKnowledgeArticle: FullTextSearchKnowledgeArticle action
- POST /GenerateSharedLink — generateSharedLink: GenerateSharedLink action
- POST /GetAuditStorageDetails — getAuditStorageDetails: GetAuditStorageDetails action
- POST /GetAutoNumberSeed — getAutoNumberSeed: GetAutoNumberSeed action
- POST /GetCertificateCredential — getCertificateCredential: GetCertificateCredential action
- POST /GetEntityLinkChatConfig — getEntityLinkChatConfig: GetEntityLinkChatConfig action
- POST /GetJobStatus — getJobStatus: GetJobStatus action
- POST /GetLinkedChats — getLinkedChats: GetLinkedChats action
- POST /GetNextAutoNumberValue — getNextAutoNumberValue: GetNextAutoNumberValue action
- POST /GetOrCreateSharedWorkspace — getOrCreateSharedWorkspace: GetOrCreateSharedWorkspace action
- POST /GetTrackingTokenEmail — getTrackingTokenEmail: GetTrackingTokenEmail action
- POST /GrantAccess — grantAccess: GrantAccess action
- POST /GrantDelegatedAccess — grantDelegatedAccess: GrantDelegatedAccess action
- POST /ImmediateBook — immediateBook: ImmediateBook action
- POST /ImportCardTypeSchema — importCardTypeSchema: ImportCardTypeSchema action
- POST /ImportFieldTranslation — importFieldTranslation: ImportFieldTranslation action
- POST /ImportMappingsImportMap — importMappingsImportMap: ImportMappingsImportMap action
- POST /ImportSolution — importSolution: ImportSolution action
- POST /ImportSolutionAsync — importSolutionAsync: ImportSolutionAsync action
- POST /ImportTranslation — importTranslation: ImportTranslation action
- POST /ImportTranslationAsync — importTranslationAsync: ImportTranslationAsync action
- POST /InitializeAnnotationBlocksDownload — initializeAnnotationBlocksDownload: InitializeAnnotationBlocksDownload action
- POST /InitializeAnnotationBlocksUpload — initializeAnnotationBlocksUpload: InitializeAnnotationBlocksUpload action
- POST /InitializeAttachmentBlocksDownload — initializeAttachmentBlocksDownload: InitializeAttachmentBlocksDownload action
- POST /InitializeAttachmentBlocksUpload — initializeAttachmentBlocksUpload: InitializeAttachmentBlocksUpload action
- POST /InitializeFileBlocksDownload — initializeFileBlocksDownload: InitializeFileBlocksDownload action
- POST /InitializeFileBlocksUpload — initializeFileBlocksUpload: InitializeFileBlocksUpload action
- POST /InsertOptionValue — insertOptionValue: InsertOptionValue action
- POST /InsertStatusValue — insertStatusValue: InsertStatusValue action
- POST /InstallSampleData — installSampleData: InstallSampleData action
- POST /InstantiateTemplate — instantiateTemplate: InstantiateTemplate action
- POST /IsPaiEnabled — isPaiEnabled: IsPaiEnabled action
- POST /IsPmEnabled — isPmEnabled: IsPmEnabled action
- POST /JoinLinkedChat — joinLinkedChat: JoinLinkedChat action
- POST /Merge — merge: Merge action
- POST /ModifyAccess — modifyAccess: ModifyAccess action
- POST /msdyn_checkKnowledgeManagementAgent — msdyn_checkKnowledgeManagementAgent: msdyn_checkKnowledgeManagementAgent action
- POST /msdyn_DeleteCalendar — msdyn_DeleteCalendar: msdyn_DeleteCalendar action
- POST /msdyn_FixSLARelationshipsOnTargetEntities — msdyn_FixSLARelationshipsOnTargetEntities: msdyn_FixSLARelationshipsOnTargetEntities action
- POST /msdyn_GetKAObjectFromTemplate — msdyn_GetKAObjectFromTemplate: msdyn_GetKAObjectFromTemplate action
- POST /msdyn_knowledgeHarvestAgentTriggerForMCP — msdyn_knowledgeHarvestAgentTriggerForMCP: msdyn_knowledgeHarvestAgentTriggerForMCP action
- POST /msdyn_LoadCalendars — msdyn_LoadCalendars: msdyn_LoadCalendars action
- POST /msdyn_ManageSLAInstances — msdyn_ManageSLAInstances: msdyn_ManageSLAInstances action
- POST /msdyn_MigrateSlaProactiveRun — msdyn_MigrateSlaProactiveRun: msdyn_MigrateSlaProactiveRun action
- POST /msdyn_SaveCalendar — msdyn_SaveCalendar: msdyn_SaveCalendar action
- POST /msdyn_SendEmailFromTemplate — msdyn_SendEmailFromTemplate: msdyn_SendEmailFromTemplate action
- POST /msdyn_SLACustomTimeCalculationTemplate — msdyn_SLACustomTimeCalculationTemplate: msdyn_SLACustomTimeCalculationTemplate action
- POST /msdyn_SLATimeCalculation — msdyn_SLATimeCalculation: msdyn_SLATimeCalculation action
- POST /msdyn_TriggerIntegratedSearchAnalytics — msdyn_TriggerIntegratedSearchAnalytics: msdyn_TriggerIntegratedSearchAnalytics action
- POST /msdyn_triggerRecurringHarvestRuns — msdyn_triggerRecurringHarvestRuns: msdyn_triggerRecurringHarvestRuns action
- POST /msft_LabelAttributeMapping — msft_LabelAttributeMapping: msft_LabelAttributeMapping action
- POST /NotifyEnvironmentVariableSecretChange — notifyEnvironmentVariableSecretChange: NotifyEnvironmentVariableSecretChange action
- POST /OnBackgroundOperationComplete — onBackgroundOperationComplete: OnBackgroundOperationComplete action
- POST /OnExternalCreated — onExternalCreated: OnExternalCreated action
- POST /OnExternalDeleted — onExternalDeleted: OnExternalDeleted action
- POST /OnExternalUpdated — onExternalUpdated: OnExternalUpdated action
- POST /OrderOption — orderOption: OrderOption action
- POST /pm_CreateProcess — pm_CreateProcess: pm_CreateProcess action
- POST /pm_RefreshProcessMiningLicensingCapacity — pm_RefreshProcessMiningLicensingCapacity: pm_RefreshProcessMiningLicensingCapacity action
- POST /ProvisionDelegation — provisionDelegation: ProvisionDelegation action
- POST /ProvisionLanguage — provisionLanguage: ProvisionLanguage action
- POST /ProvisionLanguageAsync — provisionLanguageAsync: ProvisionLanguageAsync action
- POST /PublishAllXml — publishAllXml: PublishAllXml action
- POST /PublishAllXmlAsync — publishAllXmlAsync: PublishAllXmlAsync action
- POST /PublishXml — publishXml: PublishXml action
- POST /PullChangesFromGit — pullChangesFromGit: PullChangesFromGit action
- POST /PullChangesFromGitAsync — pullChangesFromGitAsync: PullChangesFromGitAsync action
- POST /PurgeRetainedContent — purgeRetainedContent: PurgeRetainedContent action
- POST /PvaGetFeatureControlSet — pvaGetFeatureControlSet: PvaGetFeatureControlSet action
- POST /PvaGetMaxDatabaseVersion — pvaGetMaxDatabaseVersion: PvaGetMaxDatabaseVersion action
- POST /PvaGetUserBots — pvaGetUserBots: PvaGetUserBots action
- POST /PvaStartConversation — pvaStartConversation: PvaStartConversation action
- POST /QueryDvUnstructuredData — queryDvUnstructuredData: QueryDvUnstructuredData action
- POST /QueryExpressionToFetchXml — queryExpressionToFetchXml: QueryExpressionToFetchXml action
- POST /QuerySalesforceUnstructuredData — querySalesforceUnstructuredData: QuerySalesforceUnstructuredData action
- POST /QueryZendeskUnstructuredArticles — queryZendeskUnstructuredArticles: QueryZendeskUnstructuredArticles action
- POST /QuestionAnalytics — questionAnalytics: QuestionAnalytics action
- POST /QueueUpdateRibbonClientMetadata — queueUpdateRibbonClientMetadata: QueueUpdateRibbonClientMetadata action
- POST /ReactivateEntityKey — reactivateEntityKey: ReactivateEntityKey action
- POST /ReassignObjectsOwner — reassignObjectsOwner: ReassignObjectsOwner action
- POST /RecognizeText — recognizeText: RecognizeText action
- POST /RefreshChangesFromGit — refreshChangesFromGit: RefreshChangesFromGit action
- POST /RefreshRpaLicensingCapacity — refreshRpaLicensingCapacity: RefreshRpaLicensingCapacity action
- POST /RegisterFlowMachine — registerFlowMachine: RegisterFlowMachine action
- POST /RemoveActiveCustomization — removeActiveCustomization: RemoveActiveCustomization action
- POST /RemoveAppComponents — removeAppComponents: RemoveAppComponents action
- POST /RemoveCertificateCredential — removeCertificateCredential: RemoveCertificateCredential action
- POST /RemoveParent — removeParent: RemoveParent action
- POST /RemoveSolutionComponent — removeSolutionComponent: RemoveSolutionComponent action
- POST /Reschedule — reschedule: Reschedule action
- POST /ResetUserFilters — resetUserFilters: ResetUserFilters action
- POST /Restore — restore: Restore action
- POST /Retain — retain: Retain action
- POST /RetrieveAppsWithDelegatedAccessPermissions — retrieveAppsWithDelegatedAccessPermissions: RetrieveAppsWithDelegatedAccessPermissions action
- POST /RetrieveEnvironmentVariableSecretValue — retrieveEnvironmentVariableSecretValue: RetrieveEnvironmentVariableSecretValue action
- POST /RevokeAccess — revokeAccess: RevokeAccess action
- POST /RevokeSharedLink — revokeSharedLink: RevokeSharedLink action
- POST /RollbackRetain — rollbackRetain: RollbackRetain action
- POST /RouteTo — routeTo: RouteTo action
- POST /SaveSettingValue — saveSettingValue: SaveSettingValue action
- POST /searchautocomplete — searchautocomplete: searchautocomplete action
- POST /searchquery — searchquery: searchquery action
- POST /searchsuggest — searchsuggest: searchsuggest action
- POST /SendAppNotification — sendAppNotification: SendAppNotification action
- POST /SendBulkMail — sendBulkMail: SendBulkMail action
- POST /SendEmailFromTemplate — sendEmailFromTemplate: SendEmailFromTemplate action
- POST /SendFax — sendFax: SendFax action
- POST /SendTemplate — sendTemplate: SendTemplate action
- POST /SetAutoNumberSeed — setAutoNumberSeed: SetAutoNumberSeed action
- POST /SetDataEncryptionKey — setDataEncryptionKey: SetDataEncryptionKey action
- POST /SetFeatureStatus — setFeatureStatus: SetFeatureStatus action
- POST /SetLocLabels — setLocLabels: SetLocLabels action
- POST /SetPreferredSolution — setPreferredSolution: SetPreferredSolution action
- POST /SetProcess — setProcess: SetProcess action
- POST /SetReportRelated — setReportRelated: SetReportRelated action
- POST /SetupAiConnection — setupAiConnection: SetupAiConnection action
- POST /StageAndUpgrade — stageAndUpgrade: StageAndUpgrade action
- POST /StageAndUpgradeAsync — stageAndUpgradeAsync: StageAndUpgradeAsync action
- POST /StageSolution — stageSolution: StageSolution action
- POST /SubstituteForAttribute — substituteForAttribute: SubstituteForAttribute action
- POST /SubstituteForComponent — substituteForComponent: SubstituteForComponent action
- POST /SummarizeRecord — summarizeRecord: SummarizeRecord action
- POST /SyncBulkOperation — syncBulkOperation: SyncBulkOperation action
- POST /TransformImport — transformImport: TransformImport action
- POST /UninstallSampleData — uninstallSampleData: UninstallSampleData action
- POST /UninstallSolution — uninstallSolution: UninstallSolution action
- POST /UninstallSolutionAsync — uninstallSolutionAsync: UninstallSolutionAsync action
- POST /UnpublishDuplicateRule — unpublishDuplicateRule: UnpublishDuplicateRule action
- POST /UpdateFeatureConfig — updateFeatureConfig: UpdateFeatureConfig action
- POST /{entitySetName}/Microsoft.Dynamics.CRM.UpdateMultiple — updateMultipleBound: UpdateMultiple action
- POST /UpdateOptionValue — updateOptionValue: UpdateOptionValue action
- POST /UpdateSolutionComponent — updateSolutionComponent: UpdateSolutionComponent action
- POST /UpdateStateValue — updateStateValue: UpdateStateValue action
- POST /UploadBlock — uploadBlock: UploadBlock action
- POST /UpsertCompositeDataSource — upsertCompositeDataSource: UpsertCompositeDataSource action
- POST /UpsertEnvironmentVariable — upsertEnvironmentVariable: UpsertEnvironmentVariable action
- POST /{entitySetName}/Microsoft.Dynamics.CRM.UpsertMultiple — upsertMultipleBound: UpsertMultiple action
- POST /Validate — validate: Validate action
- POST /ValidateAIConfiguration — validateAIConfiguration: ValidateAIConfiguration action
- POST /ValidateRetentionConfig — validateRetentionConfig: ValidateRetentionConfig action
- POST /ValidateUnpublished — validateUnpublished: ValidateUnpublished action

## Functions
- GET /CalculateRollupField(Target=@Target,FieldName=@FieldName) — calculateRollupField: CalculateRollupField function
- GET /CheckIncomingEmail(MessageId=@MessageId,Subject=@Subject,From=@From,To=@To,Cc=@Cc,Bcc=@Bcc,ExtraProperties=@ExtraProperties) — checkIncomingEmail: CheckIncomingEmail function
- GET /CheckPromoteEmail(MessageId=@MessageId,Subject=@Subject,DirectionCode=@DirectionCode) — checkPromoteEmail: CheckPromoteEmail function
- GET /ExecuteCosmosSqlQuery(QueryText=@QueryText,EntityLogicalName=@EntityLogicalName,QueryParameters=@QueryParameters,PageSize=@PageSize,PagingCookie=@PagingCookie,PartitionId=@PartitionId) — executeCosmosSqlQuery: ExecuteCosmosSqlQuery function
- GET /ExportFieldTranslation() — exportFieldTranslation: ExportFieldTranslation function
- GET /FetchXmlToQueryExpression(FetchXml=@FetchXml) — fetchXmlToQueryExpression: FetchXmlToQueryExpression function
- GET /FormatAddress(Line1=@Line1,City=@City,StateOrProvince=@StateOrProvince,PostalCode=@PostalCode,Country=@Country) — formatAddress: FormatAddress function
- GET /GetComponentManagedIdentityFIC(ComponentName=@ComponentName,ComponentId=@ComponentId) — getComponentManagedIdentityFIC: GetComponentManagedIdentityFIC function
- GET /GetFileSasUrl(Target=@Target,FileAttributeName=@FileAttributeName,DataSource=@DataSource) — getFileSasUrl: GetFileSasUrl function
- GET /GetHostedRpaCapacity() — getHostedRpaCapacity: GetHostedRpaCapacity function
- GET /GetPreferredSolution() — getPreferredSolution: GetPreferredSolution function
- GET /GetTimeZoneCodeByLocalizedName(LocalizedStandardName=@LocalizedStandardName,LocaleId=@LocaleId) — getTimeZoneCodeByLocalizedName: GetTimeZoneCodeByLocalizedName function
- GET /GetValidManyToMany() — getValidManyToMany: GetValidManyToMany function
- GET /GetValidReferencedEntities(ReferencingEntityName=@ReferencingEntityName) — getValidReferencedEntities: GetValidReferencedEntities function
- GET /GetValidReferencingEntities(ReferencedEntityName=@ReferencedEntityName) — getValidReferencingEntities: GetValidReferencingEntities function
- GET /IncrementKnowledgeArticleViewCount(Source=@Source,ViewDate=@ViewDate,Location=@Location,Count=@Count) — incrementKnowledgeArticleViewCount: IncrementKnowledgeArticleViewCount function
- GET /InitializeFrom(EntityMoniker=@EntityMoniker,SkipParentalRelationshipMapping=@SkipParentalRelationshipMapping,TargetEntityName=@TargetEntityName,TargetFieldType=@TargetFieldType,RetrieveConsumableRecord=@RetrieveConsumableRecord) — initializeFrom: InitializeFrom function
- GET /IsComponentCustomizable(ComponentId=@ComponentId,ComponentType=@ComponentType) — isComponentCustomizable: IsComponentCustomizable function
- GET /IsDataEncryptionActive() — isDataEncryptionActive: IsDataEncryptionActive function
- GET /IsValidStateTransition(Entity=@Entity,NewState=@NewState,NewStatus=@NewStatus) — isValidStateTransition: IsValidStateTransition function
- GET /LocalTimeFromUtcTime(TimeZoneCode=@TimeZoneCode,UtcTime=@UtcTime) — localTimeFromUtcTime: LocalTimeFromUtcTime function
- GET /PreferredSolutionUsedBy(SolutionId=@SolutionId) — preferredSolutionUsedBy: PreferredSolutionUsedBy function
- GET /QuerySchedule(ResourceId=@ResourceId,Start=@Start,End=@End,TimeCodes=@TimeCodes) — querySchedule: QuerySchedule function
- GET /ResetInheritedAccess(FetchXml=@FetchXml) — resetInheritedAccess: ResetInheritedAccess function
- GET /RetrieveAadUserPrivileges(DirectoryObjectId=@DirectoryObjectId) — retrieveAadUserPrivileges: RetrieveAadUserPrivileges function
- GET /RetrieveAadUserRoles(DirectoryObjectId=@DirectoryObjectId) — retrieveAadUserRoles: RetrieveAadUserRoles function
- GET /RetrieveAadUserSetOfPrivilegesByIds(DirectoryObjectId=@DirectoryObjectId,PrivilegeIds=@PrivilegeIds) — retrieveAadUserSetOfPrivilegesByIds: RetrieveAadUserSetOfPrivilegesByIds function
- GET /RetrieveAadUserSetOfPrivilegesByNames(DirectoryObjectId=@DirectoryObjectId,PrivilegeNames=@PrivilegeNames) — retrieveAadUserSetOfPrivilegesByNames: RetrieveAadUserSetOfPrivilegesByNames function
- GET /RetrieveAccessOrigin(ObjectId=@ObjectId,LogicalName=@LogicalName,PrincipalId=@PrincipalId) — retrieveAccessOrigin: RetrieveAccessOrigin function
- GET /RetrieveActivePath(ProcessInstanceId=@ProcessInstanceId) — retrieveActivePath: RetrieveActivePath function
- GET /RetrieveAllCompositeDataSources(ParentSchemaName=@ParentSchemaName) — retrieveAllCompositeDataSources: RetrieveAllCompositeDataSources function
- GET /RetrieveAllEntities(EntityFilters=@EntityFilters,RetrieveAsIfPublished=@RetrieveAsIfPublished) — retrieveAllEntities: RetrieveAllEntities function
- GET /RetrieveAnalyticsStoreDetails() — retrieveAnalyticsStoreDetails: RetrieveAnalyticsStoreDetails function
- GET /RetrieveAppComponents(AppModuleId=@AppModuleId) — retrieveAppComponents: RetrieveAppComponents function
- GET /RetrieveApplicationRibbon() — retrieveApplicationRibbon: RetrieveApplicationRibbon function
- GET /RetrieveAttributeChangeHistory(Target=@Target,AttributeLogicalName=@AttributeLogicalName,PagingInfo=@PagingInfo) — retrieveAttributeChangeHistory: RetrieveAttributeChangeHistory function
- GET /RetrieveAuditPartitionList() — retrieveAuditPartitionList: RetrieveAuditPartitionList function
- GET /RetrieveAvailableLanguages() — retrieveAvailableLanguages: RetrieveAvailableLanguages function
- GET /RetrieveCascadeAssignAsyncJobId(ParentEntityId=@ParentEntityId) — retrieveCascadeAssignAsyncJobId: RetrieveCascadeAssignAsyncJobId function
- GET /RetrieveCascadeDeleteAsyncJobId(ParentEntityIds=@ParentEntityIds) — retrieveCascadeDeleteAsyncJobId: RetrieveCascadeDeleteAsyncJobId function
- GET /RetrieveCompositeDataSource(ParentSchemaName=@ParentSchemaName,ChildSchemaName=@ChildSchemaName) — retrieveCompositeDataSource: RetrieveCompositeDataSource function
- GET /RetrieveCurrentOrganization(AccessType=@AccessType) — retrieveCurrentOrganization: RetrieveCurrentOrganization function
- GET /RetrieveDataEncryptionKey() — retrieveDataEncryptionKey: RetrieveDataEncryptionKey function
- GET /RetrieveDependenciesForDelete(ObjectId=@ObjectId,ComponentType=@ComponentType) — retrieveDependenciesForDelete: RetrieveDependenciesForDelete function
- GET /RetrieveDependenciesForUninstall(SolutionUniqueName=@SolutionUniqueName) — retrieveDependenciesForUninstall: RetrieveDependenciesForUninstall function
- GET /RetrieveDependentComponents(ObjectId=@ObjectId,ComponentType=@ComponentType) — retrieveDependentComponents: RetrieveDependentComponents function
- GET /RetrieveDeploymentLicenseType() — retrieveDeploymentLicenseType: RetrieveDeploymentLicenseType function
- GET /RetrieveDeprovisionedLanguages() — retrieveDeprovisionedLanguages: RetrieveDeprovisionedLanguages function
- GET /RetrieveDuplicates(BusinessEntity=@BusinessEntity,MatchingEntityName=@MatchingEntityName,PagingInfo=@PagingInfo) — retrieveDuplicates: RetrieveDuplicates function
- GET /RetrieveEntity(EntityFilters=@EntityFilters,LogicalName=@LogicalName,MetadataId=@MetadataId,RetrieveAsIfPublished=@RetrieveAsIfPublished) — retrieveEntity: RetrieveEntity function
- GET /RetrieveEntityRibbon(EntityName=@EntityName,RibbonLocationFilter=@RibbonLocationFilter) — retrieveEntityRibbon: RetrieveEntityRibbon function
- GET /RetrieveEnvironmentVariables(SchemaNames=@SchemaNames) — retrieveEnvironmentVariables: RetrieveEnvironmentVariables function
- GET /RetrieveEnvironmentVariableValue(DefinitionSchemaName=@DefinitionSchemaName) — retrieveEnvironmentVariableValue: RetrieveEnvironmentVariableValue function
- GET /RetrieveExchangeAppointments(StartDate=@StartDate,EndDate=@EndDate) — retrieveExchangeAppointments: RetrieveExchangeAppointments function
- GET /RetrieveExchangeRate(TransactionCurrencyId=@TransactionCurrencyId) — retrieveExchangeRate: RetrieveExchangeRate function
- GET /RetrieveFinanceAndOperationsIntegrationDetails() — retrieveFinanceAndOperationsIntegrationDetails: RetrieveFinanceAndOperationsIntegrationDetails function
- GET /RetrieveFormattedImportJobResults(ImportJobId=@ImportJobId) — retrieveFormattedImportJobResults: RetrieveFormattedImportJobResults function
- GET /RetrieveInstalledLanguagePacks() — retrieveInstalledLanguagePacks: RetrieveInstalledLanguagePacks function
- GET /RetrieveInstalledLanguagePackVersion(Language=@Language) — retrieveInstalledLanguagePackVersion: RetrieveInstalledLanguagePackVersion function
- GET /RetrieveLicenseInfo(AccessMode=@AccessMode) — retrieveLicenseInfo: RetrieveLicenseInfo function
- GET /RetrieveLocLabels(EntityMoniker=@EntityMoniker,AttributeName=@AttributeName,IncludeUnpublished=@IncludeUnpublished) — retrieveLocLabels: RetrieveLocLabels function
- GET /RetrieveMailboxTrackingFolders(MailboxId=@MailboxId) — retrieveMailboxTrackingFolders: RetrieveMailboxTrackingFolders function
- GET /RetrieveMaskedAttributesForEntity(EntityLogicalName=@EntityLogicalName) — retrieveMaskedAttributesForEntity: RetrieveMaskedAttributesForEntity function
- GET /RetrieveMetadataChanges(Query=@Query,DeletedMetadataFilters=@DeletedMetadataFilters,ClientVersionStamp=@ClientVersionStamp,AppModuleId=@AppModuleId,RetrieveAllSettings=@RetrieveAllSettings) — retrieveMetadataChanges: RetrieveMetadataChanges function
- GET /RetrieveMissingComponents(CustomizationFile=@CustomizationFile) — retrieveMissingComponents: RetrieveMissingComponents function
- GET /RetrieveMissingDependencies(SolutionUniqueName=@SolutionUniqueName) — retrieveMissingDependencies: RetrieveMissingDependencies function
- GET /RetrieveOrganizationInfo() — retrieveOrganizationInfo: RetrieveOrganizationInfo function
- GET /RetrieveOrganizationResources() — retrieveOrganizationResources: RetrieveOrganizationResources function
- GET /RetrieveParsedDataImportFile(ImportFileId=@ImportFileId,PagingInfo=@PagingInfo) — retrieveParsedDataImportFile: RetrieveParsedDataImportFile function
- GET /RetrieveProcessInstances(EntityId=@EntityId,EntityLogicalName=@EntityLogicalName) — retrieveProcessInstances: RetrieveProcessInstances function
- GET /RetrieveProvisionedLanguagePackVersion(Language=@Language) — retrieveProvisionedLanguagePackVersion: RetrieveProvisionedLanguagePackVersion function
- GET /RetrieveProvisionedLanguages() — retrieveProvisionedLanguages: RetrieveProvisionedLanguages function
- GET /RetrieveRecordChangeHistory(Target=@Target,PagingInfo=@PagingInfo) — retrieveRecordChangeHistory: RetrieveRecordChangeHistory function
- GET /RetrieveRequiredComponents(ObjectId=@ObjectId,ComponentType=@ComponentType) — retrieveRequiredComponents: RetrieveRequiredComponents function
- GET /RetrieveRolePrivilegesRole(RoleId=@RoleId) — retrieveRolePrivilegesRole: RetrieveRolePrivilegesRole function
- GET /RetrieveSetting(AppUniqueName=@AppUniqueName,SettingName=@SettingName) — retrieveSetting: RetrieveSetting function
- GET /RetrieveSharedLinks(Target=@Target) — retrieveSharedLinks: RetrieveSharedLinks function
- GET /RetrieveSharedPrincipalsAndAccess(Target=@Target) — retrieveSharedPrincipalsAndAccess: RetrieveSharedPrincipalsAndAccess function
- GET /RetrieveTimestamp() — retrieveTimestamp: RetrieveTimestamp function
- GET /RetrieveTotalRecordCount(EntityNames=@EntityNames) — retrieveTotalRecordCount: RetrieveTotalRecordCount function
- GET /RetrieveVersion() — retrieveVersion: RetrieveVersion function
- GET /Rollup(Target=@Target,Query=@Query,RollupType=@RollupType) — rollup: Rollup function
- GET /Search(AppointmentRequest=@AppointmentRequest) — search: Search function
- GET /searchstatistics() — searchstatistics: searchstatistics function
- GET /searchstatus() — searchstatus: searchstatus function
- GET /ValidateApp(AppModuleId=@AppModuleId) — validateApp: ValidateApp function
- GET /ValidateFetchXmlExpression(FetchXml=@FetchXml) — validateFetchXmlExpression: ValidateFetchXmlExpression function
- GET /ValidateRecurrenceRule(Target=@Target) — validateRecurrenceRule: ValidateRecurrenceRule function
- GET /WhoAmI() — whoAmI: WhoAmI function

## Metadata
- GET /EntityDefinitions — listEntityDefinitions: List EntityDefinitions
- POST /EntityDefinitions — createEntityDefinition: Create a definition in EntityDefinitions
- GET /EntityDefinitions({MetadataId}) — getEntityDefinition: Retrieve a definition from EntityDefinitions
- PUT /EntityDefinitions({MetadataId}) — updateEntityDefinition: Update a definition in EntityDefinitions
- DELETE /EntityDefinitions({MetadataId}) — deleteEntityDefinition: Delete a definition from EntityDefinitions
- GET /RelationshipDefinitions — listRelationshipDefinitions: List RelationshipDefinitions
- POST /RelationshipDefinitions — createRelationshipDefinition: Create a definition in RelationshipDefinitions
- GET /RelationshipDefinitions({MetadataId}) — getRelationshipDefinition: Retrieve a definition from RelationshipDefinitions
- PUT /RelationshipDefinitions({MetadataId}) — updateRelationshipDefinition: Update a definition in RelationshipDefinitions
- DELETE /RelationshipDefinitions({MetadataId}) — deleteRelationshipDefinition: Delete a definition from RelationshipDefinitions
- GET /GlobalOptionSetDefinitions — listGlobalOptionSetDefinitions: List GlobalOptionSetDefinitions
- POST /GlobalOptionSetDefinitions — createGlobalOptionSetDefinition: Create a definition in GlobalOptionSetDefinitions
- GET /GlobalOptionSetDefinitions({MetadataId}) — getGlobalOptionSetDefinition: Retrieve a definition from GlobalOptionSetDefinitions
- PUT /GlobalOptionSetDefinitions({MetadataId}) — updateGlobalOptionSetDefinition: Update a definition in GlobalOptionSetDefinitions
- DELETE /GlobalOptionSetDefinitions({MetadataId}) — deleteGlobalOptionSetDefinition: Delete a definition from GlobalOptionSetDefinitions
- GET /EntityDefinitions(LogicalName='{logicalName}')/Attributes — listEntityAttributes: List a table's column definitions
- POST /EntityDefinitions(LogicalName='{logicalName}')/Attributes — createEntityAttribute: Create a column definition
- GET /EntityDefinitions({MetadataId})/Attributes — listEntityDefinitionAttributes: List a table's column definitions (table addressed by MetadataId or alternate key)
- POST /EntityDefinitions({MetadataId})/Attributes — createEntityDefinitionAttribute: Create a column definition (table addressed by MetadataId or alternate key)
- GET /EntityDefinitions({MetadataId})/Attributes/{attributeType} — listEntityAttributesOfType: List a table's column definitions of one derived type
- GET /EntityDefinitions({MetadataId})/Attributes({AttributeMetadataId}) — getEntityAttribute: Retrieve a column definition
- PUT /EntityDefinitions({MetadataId})/Attributes({AttributeMetadataId}) — updateEntityAttribute: Update a column definition
- DELETE /EntityDefinitions({MetadataId})/Attributes({AttributeMetadataId}) — deleteEntityAttribute: Delete a column definition
- GET /EntityDefinitions({MetadataId})/Attributes({AttributeMetadataId})/{attributeType} — getEntityAttributeOfType: Retrieve a column definition cast to its derived type
- GET /EntityDefinitions({MetadataId})/Attributes({AttributeMetadataId})/{attributeType}/OptionSet — getEntityAttributeOptionSet: Retrieve the OptionSet of a choice column definition
- GET /EntityDefinitions({MetadataId})/Attributes({AttributeMetadataId})/{attributeType}/GlobalOptionSet — getEntityAttributeGlobalOptionSet: Retrieve the GlobalOptionSet of a choice column definition
- GET /EntityDefinitions({MetadataId})/Keys — listEntityKeys: List a table's Keys
- GET /EntityDefinitions({MetadataId})/ManyToManyRelationships — listEntityManyToManyRelationships: List a table's ManyToManyRelationships
- GET /EntityDefinitions({MetadataId})/ManyToOneRelationships — listEntityManyToOneRelationships: List a table's ManyToOneRelationships
- GET /EntityDefinitions({MetadataId})/OneToManyRelationships — listEntityOneToManyRelationships: List a table's OneToManyRelationships
- GET /RelationshipDefinitions/{relationshipType} — listRelationshipDefinitionsOfType: List relationship definitions of one derived type
- GET /RelationshipDefinitions({MetadataId})/{relationshipType} — getRelationshipDefinitionOfType: Retrieve a relationship definition cast to its derived type
- GET /GlobalOptionSetDefinitions({MetadataId})/{optionSetType} — getGlobalOptionSetDefinitionOfType: Retrieve a global choice definition cast to its derived type

## OData
- GET /$metadata — getMetadata: Get the CSDL $metadata document
- POST /$batch — executeBatch: Execute a batch of requests
- GET / — getServiceDocument: Get the service document (list of entity sets)
- GET /{entitySetName}/$count — countRows: Count the rows of a table
- GET /{entitySetName}({id})/{property} — getRowProperty: Retrieve a single property value or the rows related through a navigation property
- PUT /{entitySetName}({id})/{property} — updateRowProperty: Update a single property value
- PATCH /{entitySetName}({id})/{property} — uploadRowFile: Upload a file to a file column
- DELETE /{entitySetName}({id})/{property} — deleteRowProperty: Delete a single property value
- GET /{entitySetName}({id})/{property}/$value — getRowPropertyRawValue: Retrieve the raw value of a property, or download a file or image column
- GET /{entitySetName}({id})/{navigationProperty}/$count — countRelatedRows: Count the rows related through a collection-valued navigation property
- GET /{entitySetName}({id})/{navigationProperty}/$ref — listRelatedRowReferences: List references to the rows related through a collection-valued navigation property
- POST /{entitySetName}({id})/{navigationProperty}/$ref — associateRow: Associate a row through a collection-valued navigation property
- PUT /{entitySetName}({id})/{navigationProperty}/$ref — setRowReference: Associate a row through a single-valued navigation property
- DELETE /{entitySetName}({id})/{navigationProperty}/$ref — removeRowReference: Disassociate a row through a navigation property
- DELETE /{entitySetName}({id})/{navigationProperty}({relatedId})/$ref — disassociateRow: Disassociate a row from a collection-valued navigation property
- GET /{entitySetName} — listRows: List rows of any table
- POST /{entitySetName} — createRow: Create a row in any table
- GET /{entitySetName}({id}) — getRow: Retrieve a row of any table
- PATCH /{entitySetName}({id}) — updateRow: Update (or upsert) a row of any table
- DELETE /{entitySetName}({id}) — deleteRow: Delete a row of any table

## aaduser
- GET /aadusers — listAadusers: List aadusers
- POST /aadusers — createAaduser: Create an aaduser
- GET /aadusers({aaduserid}) — getAaduser: Retrieve an aaduser
- PATCH /aadusers({aaduserid}) — updateAaduser: Update (or upsert) an aaduser
- DELETE /aadusers({aaduserid}) — deleteAaduser: Delete an aaduser

## account
- GET /accounts — listAccounts: List accounts
- POST /accounts — createAccount: Create an account
- GET /accounts({accountid}) — getAccount: Retrieve an account
- PATCH /accounts({accountid}) — updateAccount: Update (or upsert) an account
- DELETE /accounts({accountid}) — deleteAccount: Delete an account

## accountleads
- GET /accountleadscollection — listAccountleadscollection: List accountleadscollection

## aciviewmapper
- GET /aciviewmappers — listAciviewmappers: List aciviewmappers
- POST /aciviewmappers — createAciviewmapper: Create an aciviewmapper
- GET /aciviewmappers({aciviewmapperid}) — getAciviewmapper: Retrieve an aciviewmapper
- PATCH /aciviewmappers({aciviewmapperid}) — updateAciviewmapper: Update (or upsert) an aciviewmapper
- DELETE /aciviewmappers({aciviewmapperid}) — deleteAciviewmapper: Delete an aciviewmapper

## actioncard
- GET /actioncards — listActioncards: List actioncards
- POST /actioncards — createActioncard: Create an actioncard
- GET /actioncards({actioncardid}) — getActioncard: Retrieve an actioncard
- PATCH /actioncards({actioncardid}) — updateActioncard: Update (or upsert) an actioncard
- DELETE /actioncards({actioncardid}) — deleteActioncard: Delete an actioncard

## actioncarduserstate
- GET /actioncarduserstates — listActioncarduserstates: List actioncarduserstates
- POST /actioncarduserstates — createActioncarduserstate: Create an actioncarduserstate
- GET /actioncarduserstates({actioncarduserstateid}) — getActioncarduserstate: Retrieve an actioncarduserstate
- PATCH /actioncarduserstates({actioncarduserstateid}) — updateActioncarduserstate: Update (or upsert) an actioncarduserstate
- DELETE /actioncarduserstates({actioncarduserstateid}) — deleteActioncarduserstate: Delete an actioncarduserstate

## activityfileattachment
- GET /activityfileattachments — listActivityfileattachments: List activityfileattachments
- POST /activityfileattachments — createActivityfileattachment: Create an activityfileattachment
- GET /activityfileattachments({activityfileattachmentid}) — getActivityfileattachment: Retrieve an activityfileattachment
- PATCH /activityfileattachments({activityfileattachmentid}) — updateActivityfileattachment: Update (or upsert) an activityfileattachment
- DELETE /activityfileattachments({activityfileattachmentid}) — deleteActivityfileattachment: Delete an activityfileattachment

## activitymimeattachment
- GET /activitymimeattachments — listActivitymimeattachments: List activitymimeattachments
- POST /activitymimeattachments — createActivitymimeattachment: Create an activitymimeattachment
- GET /activitymimeattachments({activitymimeattachmentid}) — getActivitymimeattachment: Retrieve an activitymimeattachment
- PATCH /activitymimeattachments({activitymimeattachmentid}) — updateActivitymimeattachment: Update (or upsert) an activitymimeattachment
- DELETE /activitymimeattachments({activitymimeattachmentid}) — deleteActivitymimeattachment: Delete an activitymimeattachment

## activitymonitor
- GET /activitymonitors — listActivitymonitors: List activitymonitors
- POST /activitymonitors — createActivitymonitor: Create an activitymonitor
- GET /activitymonitors({activitymonitorid}) — getActivitymonitor: Retrieve an activitymonitor
- PATCH /activitymonitors({activitymonitorid}) — updateActivitymonitor: Update (or upsert) an activitymonitor
- DELETE /activitymonitors({activitymonitorid}) — deleteActivitymonitor: Delete an activitymonitor

## activityparty
- GET /activityparties — listActivityparties: List activityparties

## activitypointer
- GET /activitypointers — listActivitypointers: List activitypointers
- GET /activitypointers({activityid}) — getActivitypointer: Retrieve an activitypointer
- GET /activitypointers/Microsoft.Dynamics.CRM.RetrieveTimelineWallRecords(FetchXml=@FetchXml,Target=@Target,RollupType=@RollupType) — retrieveTimelineWallRecordsOnActivitypointer: RetrieveTimelineWallRecords function

## adminsettingsentity
- GET /new_admin_settings_entities — listNew_admin_settings_entities: List new_admin_settings_entities
- POST /new_admin_settings_entities — createAdminsettingsentity: Create an adminsettingsentity
- GET /new_admin_settings_entities({adminsettingsentityid}) — getAdminsettingsentity: Retrieve an adminsettingsentity
- PATCH /new_admin_settings_entities({adminsettingsentityid}) — updateAdminsettingsentity: Update (or upsert) an adminsettingsentity
- DELETE /new_admin_settings_entities({adminsettingsentityid}) — deleteAdminsettingsentity: Delete an adminsettingsentity

## adx_externalidentity
- GET /adx_externalidentities — listAdx_externalidentities: List adx_externalidentities
- POST /adx_externalidentities — createAdx_externalidentity: Create an adx_externalidentity
- GET /adx_externalidentities({adx_externalidentityid}) — getAdx_externalidentity: Retrieve an adx_externalidentity
- PATCH /adx_externalidentities({adx_externalidentityid}) — updateAdx_externalidentity: Update (or upsert) an adx_externalidentity
- DELETE /adx_externalidentities({adx_externalidentityid}) — deleteAdx_externalidentity: Delete an adx_externalidentity

## adx_invitation
- GET /adx_invitations — listAdx_invitations: List adx_invitations
- POST /adx_invitations — createAdx_invitation: Create an adx_invitation
- GET /adx_invitations({adx_invitationid}) — getAdx_invitation: Retrieve an adx_invitation
- PATCH /adx_invitations({adx_invitationid}) — updateAdx_invitation: Update (or upsert) an adx_invitation
- DELETE /adx_invitations({adx_invitationid}) — deleteAdx_invitation: Delete an adx_invitation

## adx_inviteredemption
- GET /adx_inviteredemptions — listAdx_inviteredemptions: List adx_inviteredemptions
- POST /adx_inviteredemptions — createAdx_inviteredemption: Create an adx_inviteredemption
- GET /adx_inviteredemptions({activityid}) — getAdx_inviteredemption: Retrieve an adx_inviteredemption
- PATCH /adx_inviteredemptions({activityid}) — updateAdx_inviteredemption: Update (or upsert) an adx_inviteredemption
- DELETE /adx_inviteredemptions({activityid}) — deleteAdx_inviteredemption: Delete an adx_inviteredemption

## adx_portalcomment
- GET /adx_portalcomments — listAdx_portalcomments: List adx_portalcomments
- POST /adx_portalcomments — createAdx_portalcomment: Create an adx_portalcomment
- GET /adx_portalcomments({activityid}) — getAdx_portalcomment: Retrieve an adx_portalcomment
- PATCH /adx_portalcomments({activityid}) — updateAdx_portalcomment: Update (or upsert) an adx_portalcomment
- DELETE /adx_portalcomments({activityid}) — deleteAdx_portalcomment: Delete an adx_portalcomment

## adx_setting
- GET /adx_settings — listAdx_settings: List adx_settings
- POST /adx_settings — createAdx_setting: Create an adx_setting
- GET /adx_settings({adx_settingid}) — getAdx_setting: Retrieve an adx_setting
- PATCH /adx_settings({adx_settingid}) — updateAdx_setting: Update (or upsert) an adx_setting
- DELETE /adx_settings({adx_settingid}) — deleteAdx_setting: Delete an adx_setting

## adx_webformsession
- GET /adx_webformsessions — listAdx_webformsessions: List adx_webformsessions
- POST /adx_webformsessions — createAdx_webformsession: Create an adx_webformsession
- GET /adx_webformsessions({adx_webformsessionid}) — getAdx_webformsession: Retrieve an adx_webformsession
- PATCH /adx_webformsessions({adx_webformsessionid}) — updateAdx_webformsession: Update (or upsert) an adx_webformsession
- DELETE /adx_webformsessions({adx_webformsessionid}) — deleteAdx_webformsession: Delete an adx_webformsession

## agentfeeditem
- GET /agentfeeditems — listAgentfeeditems: List agentfeeditems
- POST /agentfeeditems — createAgentfeeditem: Create an agentfeeditem
- GET /agentfeeditems({agentfeeditemid}) — getAgentfeeditem: Retrieve an agentfeeditem
- PATCH /agentfeeditems({agentfeeditemid}) — updateAgentfeeditem: Update (or upsert) an agentfeeditem
- DELETE /agentfeeditems({agentfeeditemid}) — deleteAgentfeeditem: Delete an agentfeeditem

## agenticscenario
- GET /agenticscenarios — listAgenticscenarios: List agenticscenarios
- POST /agenticscenarios — createAgenticscenario: Create an agenticscenario
- GET /agenticscenarios({agenticscenarioid}) — getAgenticscenario: Retrieve an agenticscenario
- PATCH /agenticscenarios({agenticscenarioid}) — updateAgenticscenario: Update (or upsert) an agenticscenario
- DELETE /agenticscenarios({agenticscenarioid}) — deleteAgenticscenario: Delete an agenticscenario

## agentprompt
- GET /agentprompts — listAgentprompts: List agentprompts
- POST /agentprompts — createAgentprompt: Create an agentprompt
- GET /agentprompts({agentpromptid}) — getAgentprompt: Retrieve an agentprompt
- PATCH /agentprompts({agentpromptid}) — updateAgentprompt: Update (or upsert) an agentprompt
- DELETE /agentprompts({agentpromptid}) — deleteAgentprompt: Delete an agentprompt

## agentrule
- GET /agentrules — listAgentrules: List agentrules
- POST /agentrules — createAgentrule: Create an agentrule
- GET /agentrules({agentruleid}) — getAgentrule: Retrieve an agentrule
- PATCH /agentrules({agentruleid}) — updateAgentrule: Update (or upsert) an agentrule
- DELETE /agentrules({agentruleid}) — deleteAgentrule: Delete an agentrule

## aicopilot
- GET /aicopilots — listAicopilots: List aicopilots
- POST /aicopilots — createAicopilot: Create an aicopilot
- GET /aicopilots({aicopilotid}) — getAicopilot: Retrieve an aicopilot
- PATCH /aicopilots({aicopilotid}) — updateAicopilot: Update (or upsert) an aicopilot
- DELETE /aicopilots({aicopilotid}) — deleteAicopilot: Delete an aicopilot

## aicopilot_aiplugin
- GET /aicopilot_aipluginset — listAicopilot_aipluginset: List aicopilot_aipluginset

## aiplugin
- GET /aiplugins — listAiplugins: List aiplugins
- POST /aiplugins — createAiplugin: Create an aiplugin
- GET /aiplugins({aipluginid}) — getAiplugin: Retrieve an aiplugin
- PATCH /aiplugins({aipluginid}) — updateAiplugin: Update (or upsert) an aiplugin
- DELETE /aiplugins({aipluginid}) — deleteAiplugin: Delete an aiplugin
- GET /aiplugins({aipluginid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnAiplugin: RetrieveUnpublished function
- GET /aiplugins/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnAiplugin: RetrieveUnpublishedMultiple function

## aipluginauth
- GET /aipluginauths — listAipluginauths: List aipluginauths
- POST /aipluginauths — createAipluginauth: Create an aipluginauth
- GET /aipluginauths({aipluginauthid}) — getAipluginauth: Retrieve an aipluginauth
- PATCH /aipluginauths({aipluginauthid}) — updateAipluginauth: Update (or upsert) an aipluginauth
- DELETE /aipluginauths({aipluginauthid}) — deleteAipluginauth: Delete an aipluginauth

## aipluginconversationstarter
- GET /aipluginconversationstarters — listAipluginconversationstarters: List aipluginconversationstarters
- POST /aipluginconversationstarters — createAipluginconversationstarter: Create an aipluginconversationstarter
- GET /aipluginconversationstarters({aipluginconversationstarterid}) — getAipluginconversationstarter: Retrieve an aipluginconversationstarter
- PATCH /aipluginconversationstarters({aipluginconversationstarterid}) — updateAipluginconversationstarter: Update (or upsert) an aipluginconversationstarter
- DELETE /aipluginconversationstarters({aipluginconversationstarterid}) — deleteAipluginconversationstarter: Delete an aipluginconversationstarter
- GET /aipluginconversationstarters({aipluginconversationstarterid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnAipluginconversationstarter: RetrieveUnpublished function
- GET /aipluginconversationstarters/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnAipluginconversationstarter: RetrieveUnpublishedMultiple function

## aipluginconversationstartermapping
- GET /aipluginconversationstartermappings — listAipluginconversationstartermappings: List aipluginconversationstartermappings
- POST /aipluginconversationstartermappings — createAipluginconversationstartermapping: Create an aipluginconversationstartermapping
- GET /aipluginconversationstartermappings({aipluginconversationstartermappingid}) — getAipluginconversationstartermapping: Retrieve an aipluginconversationstartermapping
- PATCH /aipluginconversationstartermappings({aipluginconversationstartermappingid}) — updateAipluginconversationstartermapping: Update (or upsert) an aipluginconversationstartermapping
- DELETE /aipluginconversationstartermappings({aipluginconversationstartermappingid}) — deleteAipluginconversationstartermapping: Delete an aipluginconversationstartermapping
- GET /aipluginconversationstartermappings({aipluginconversationstartermappingid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnAipluginconversationstartermapping: RetrieveUnpublished function
- GET /aipluginconversationstartermappings/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnAipluginconversationstartermapping: RetrieveUnpublishedMultiple function

## aipluginexternalschema
- GET /aipluginexternalschemas — listAipluginexternalschemas: List aipluginexternalschemas
- POST /aipluginexternalschemas — createAipluginexternalschema: Create an aipluginexternalschema
- GET /aipluginexternalschemas({aipluginexternalschemaid}) — getAipluginexternalschema: Retrieve an aipluginexternalschema
- PATCH /aipluginexternalschemas({aipluginexternalschemaid}) — updateAipluginexternalschema: Update (or upsert) an aipluginexternalschema
- DELETE /aipluginexternalschemas({aipluginexternalschemaid}) — deleteAipluginexternalschema: Delete an aipluginexternalschema

## aipluginexternalschemaproperty
- GET /aipluginexternalschemaproperties — listAipluginexternalschemaproperties: List aipluginexternalschemaproperties
- POST /aipluginexternalschemaproperties — createAipluginexternalschemaproperty: Create an aipluginexternalschemaproperty
- GET /aipluginexternalschemaproperties({aipluginexternalschemapropertyid}) — getAipluginexternalschemaproperty: Retrieve an aipluginexternalschemaproperty
- PATCH /aipluginexternalschemaproperties({aipluginexternalschemapropertyid}) — updateAipluginexternalschemaproperty: Update (or upsert) an aipluginexternalschemaproperty
- DELETE /aipluginexternalschemaproperties({aipluginexternalschemapropertyid}) — deleteAipluginexternalschemaproperty: Delete an aipluginexternalschemaproperty

## aiplugingovernance
- GET /aiplugingovernances — listAiplugingovernances: List aiplugingovernances
- POST /aiplugingovernances — createAiplugingovernance: Create an aiplugingovernance
- GET /aiplugingovernances({aiplugingovernanceid}) — getAiplugingovernance: Retrieve an aiplugingovernance
- PATCH /aiplugingovernances({aiplugingovernanceid}) — updateAiplugingovernance: Update (or upsert) an aiplugingovernance
- DELETE /aiplugingovernances({aiplugingovernanceid}) — deleteAiplugingovernance: Delete an aiplugingovernance

## aiplugingovernanceext
- GET /aiplugingovernancesext — listAiplugingovernancesext: List aiplugingovernancesext
- POST /aiplugingovernancesext — createAiplugingovernanceext: Create an aiplugingovernanceext
- GET /aiplugingovernancesext({aiplugingovernanceextid}) — getAiplugingovernanceext: Retrieve an aiplugingovernanceext
- PATCH /aiplugingovernancesext({aiplugingovernanceextid}) — updateAiplugingovernanceext: Update (or upsert) an aiplugingovernanceext
- DELETE /aiplugingovernancesext({aiplugingovernanceextid}) — deleteAiplugingovernanceext: Delete an aiplugingovernanceext

## aiplugininstance
- GET /aiplugininstances — listAiplugininstances: List aiplugininstances
- POST /aiplugininstances — createAiplugininstance: Create an aiplugininstance
- GET /aiplugininstances({aiplugininstanceid}) — getAiplugininstance: Retrieve an aiplugininstance
- PATCH /aiplugininstances({aiplugininstanceid}) — updateAiplugininstance: Update (or upsert) an aiplugininstance
- DELETE /aiplugininstances({aiplugininstanceid}) — deleteAiplugininstance: Delete an aiplugininstance

## aipluginoperation
- GET /aipluginoperations — listAipluginoperations: List aipluginoperations
- POST /aipluginoperations — createAipluginoperation: Create an aipluginoperation
- GET /aipluginoperations({aipluginoperationid}) — getAipluginoperation: Retrieve an aipluginoperation
- PATCH /aipluginoperations({aipluginoperationid}) — updateAipluginoperation: Update (or upsert) an aipluginoperation
- DELETE /aipluginoperations({aipluginoperationid}) — deleteAipluginoperation: Delete an aipluginoperation
- GET /aipluginoperations({aipluginoperationid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnAipluginoperation: RetrieveUnpublished function
- GET /aipluginoperations/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnAipluginoperation: RetrieveUnpublishedMultiple function

## aipluginoperationparameter
- GET /aipluginoperationparameters — listAipluginoperationparameters: List aipluginoperationparameters
- POST /aipluginoperationparameters — createAipluginoperationparameter: Create an aipluginoperationparameter
- GET /aipluginoperationparameters({aipluginoperationparameterid}) — getAipluginoperationparameter: Retrieve an aipluginoperationparameter
- PATCH /aipluginoperationparameters({aipluginoperationparameterid}) — updateAipluginoperationparameter: Update (or upsert) an aipluginoperationparameter
- DELETE /aipluginoperationparameters({aipluginoperationparameterid}) — deleteAipluginoperationparameter: Delete an aipluginoperationparameter
- GET /aipluginoperationparameters({aipluginoperationparameterid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnAipluginoperationparameter: RetrieveUnpublished function
- GET /aipluginoperationparameters/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnAipluginoperationparameter: RetrieveUnpublishedMultiple function

## aipluginoperationresponsetemplate
- GET /aipluginoperationresponsetemplates — listAipluginoperationresponsetemplates: List aipluginoperationresponsetemplates
- POST /aipluginoperationresponsetemplates — createAipluginoperationresponsetemplate: Create an aipluginoperationresponsetemplate
- GET /aipluginoperationresponsetemplates({aipluginoperationresponsetemplateid}) — getAipluginoperationresponsetemplate: Retrieve an aipluginoperationresponsetemplate
- PATCH /aipluginoperationresponsetemplates({aipluginoperationresponsetemplateid}) — updateAipluginoperationresponsetemplate: Update (or upsert) an aipluginoperationresponsetemplate
- DELETE /aipluginoperationresponsetemplates({aipluginoperationresponsetemplateid}) — deleteAipluginoperationresponsetemplate: Delete an aipluginoperationresponsetemplate
- GET /aipluginoperationresponsetemplates({aipluginoperationresponsetemplateid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnAipluginoperationresponsetemplate: RetrieveUnpublished function
- GET /aipluginoperationresponsetemplates/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnAipluginoperationresponsetemplate: RetrieveUnpublishedMultiple function

## aiplugintitle
- GET /aiplugintitles — listAiplugintitles: List aiplugintitles
- POST /aiplugintitles — createAiplugintitle: Create an aiplugintitle
- GET /aiplugintitles({aiplugintitleid}) — getAiplugintitle: Retrieve an aiplugintitle
- PATCH /aiplugintitles({aiplugintitleid}) — updateAiplugintitle: Update (or upsert) an aiplugintitle
- DELETE /aiplugintitles({aiplugintitleid}) — deleteAiplugintitle: Delete an aiplugintitle
- GET /aiplugintitles({aiplugintitleid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnAiplugintitle: RetrieveUnpublished function
- GET /aiplugintitles/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnAiplugintitle: RetrieveUnpublishedMultiple function

## aipluginusersetting
- GET /aipluginusersettings — listAipluginusersettings: List aipluginusersettings
- POST /aipluginusersettings — createAipluginusersetting: Create an aipluginusersetting
- GET /aipluginusersettings({aipluginusersettingid}) — getAipluginusersetting: Retrieve an aipluginusersetting
- PATCH /aipluginusersettings({aipluginusersettingid}) — updateAipluginusersetting: Update (or upsert) an aipluginusersetting
- DELETE /aipluginusersettings({aipluginusersettingid}) — deleteAipluginusersetting: Delete an aipluginusersetting

## allowedmcpclient
- GET /allowedmcpclients — listAllowedmcpclients: List allowedmcpclients
- POST /allowedmcpclients — createAllowedmcpclient: Create an allowedmcpclient
- GET /allowedmcpclients({allowedmcpclientid}) — getAllowedmcpclient: Retrieve an allowedmcpclient
- PATCH /allowedmcpclients({allowedmcpclientid}) — updateAllowedmcpclient: Update (or upsert) an allowedmcpclient
- DELETE /allowedmcpclients({allowedmcpclientid}) — deleteAllowedmcpclient: Delete an allowedmcpclient

## annotation
- GET /annotations — listAnnotations: List annotations
- POST /annotations — createAnnotation: Create an annotation
- GET /annotations({annotationid}) — getAnnotation: Retrieve an annotation
- PATCH /annotations({annotationid}) — updateAnnotation: Update (or upsert) an annotation
- DELETE /annotations({annotationid}) — deleteAnnotation: Delete an annotation

## annualfiscalcalendar
- GET /annualfiscalcalendars — listAnnualfiscalcalendars: List annualfiscalcalendars
- POST /annualfiscalcalendars — createAnnualfiscalcalendar: Create an annualfiscalcalendar
- GET /annualfiscalcalendars({userfiscalcalendarid}) — getAnnualfiscalcalendar: Retrieve an annualfiscalcalendar
- PATCH /annualfiscalcalendars({userfiscalcalendarid}) — updateAnnualfiscalcalendar: Update (or upsert) an annualfiscalcalendar
- DELETE /annualfiscalcalendars({userfiscalcalendarid}) — deleteAnnualfiscalcalendar: Delete an annualfiscalcalendar

## anyprivilegeentity
- GET /anyprivilegeentities — listAnyprivilegeentities: List anyprivilegeentities
- POST /anyprivilegeentities — createAnyprivilegeentity: Create an anyprivilegeentity
- GET /anyprivilegeentities({anyprivilegeentityid}) — getAnyprivilegeentity: Retrieve an anyprivilegeentity
- PATCH /anyprivilegeentities({anyprivilegeentityid}) — updateAnyprivilegeentity: Update (or upsert) an anyprivilegeentity
- DELETE /anyprivilegeentities({anyprivilegeentityid}) — deleteAnyprivilegeentity: Delete an anyprivilegeentity

## appaction
- GET /appactions — listAppactions: List appactions
- POST /appactions — createAppaction: Create an appaction
- GET /appactions({appactionid}) — getAppaction: Retrieve an appaction
- PATCH /appactions({appactionid}) — updateAppaction: Update (or upsert) an appaction
- DELETE /appactions({appactionid}) — deleteAppaction: Delete an appaction

## appaction_appactionrule_classicrules
- GET /appaction_appactionrule_classicrulesset — listAppaction_appactionrule_classicrulesset: List appaction_appactionrule_classicrulesset

## appactionmigration
- GET /appactionmigrations — listAppactionmigrations: List appactionmigrations
- POST /appactionmigrations — createAppactionmigration: Create an appactionmigration
- GET /appactionmigrations({appactionmigrationid}) — getAppactionmigration: Retrieve an appactionmigration
- PATCH /appactionmigrations({appactionmigrationid}) — updateAppactionmigration: Update (or upsert) an appactionmigration
- DELETE /appactionmigrations({appactionmigrationid}) — deleteAppactionmigration: Delete an appactionmigration

## appactionrule
- GET /appactionrules — listAppactionrules: List appactionrules
- POST /appactionrules — createAppactionrule: Create an appactionrule
- GET /appactionrules({appactionruleid}) — getAppactionrule: Retrieve an appactionrule
- PATCH /appactionrules({appactionruleid}) — updateAppactionrule: Update (or upsert) an appactionrule
- DELETE /appactionrules({appactionruleid}) — deleteAppactionrule: Delete an appactionrule

## appactionrule_webresource_scripts
- GET /appactionrule_webresource_scriptsset — listAppactionrule_webresource_scriptsset: List appactionrule_webresource_scriptsset

## appconfig
- GET /appconfigs — listAppconfigs: List appconfigs
- POST /appconfigs — createAppconfig: Create an appconfig
- GET /appconfigs({appconfigid}) — getAppconfig: Retrieve an appconfig
- PATCH /appconfigs({appconfigid}) — updateAppconfig: Update (or upsert) an appconfig
- DELETE /appconfigs({appconfigid}) — deleteAppconfig: Delete an appconfig
- GET /appconfigs({appconfigid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnAppconfig: RetrieveUnpublished function
- GET /appconfigs/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnAppconfig: RetrieveUnpublishedMultiple function

## appconfiginstance
- GET /appconfiginstances — listAppconfiginstances: List appconfiginstances
- POST /appconfiginstances — createAppconfiginstance: Create an appconfiginstance
- GET /appconfiginstances({appconfiginstanceid}) — getAppconfiginstance: Retrieve an appconfiginstance
- PATCH /appconfiginstances({appconfiginstanceid}) — updateAppconfiginstance: Update (or upsert) an appconfiginstance
- DELETE /appconfiginstances({appconfiginstanceid}) — deleteAppconfiginstance: Delete an appconfiginstance
- GET /appconfiginstances({appconfiginstanceid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnAppconfiginstance: RetrieveUnpublished function
- GET /appconfiginstances/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnAppconfiginstance: RetrieveUnpublishedMultiple function

## appconfigmaster
- GET /appconfigmasters — listAppconfigmasters: List appconfigmasters
- GET /appconfigmasters({appconfigmasterid}) — getAppconfigmaster: Retrieve an appconfigmaster

## application
- GET /applications — listApplications: List applications
- POST /applications — createApplication: Create an application
- GET /applications({applicationid}) — getApplication: Retrieve an application
- PATCH /applications({applicationid}) — updateApplication: Update (or upsert) an application
- DELETE /applications({applicationid}) — deleteApplication: Delete an application

## applicationroles
- GET /applicationrolesset — listApplicationrolesset: List applicationrolesset

## applicationuser
- GET /applicationusers — listApplicationusers: List applicationusers
- POST /applicationusers — createApplicationuser: Create an applicationuser
- GET /applicationusers({applicationuserid}) — getApplicationuser: Retrieve an applicationuser
- PATCH /applicationusers({applicationuserid}) — updateApplicationuser: Update (or upsert) an applicationuser
- DELETE /applicationusers({applicationuserid}) — deleteApplicationuser: Delete an applicationuser

## applicationuserprofile
- GET /applicationuserprofileset — listApplicationuserprofileset: List applicationuserprofileset
- DELETE /applicationuserprofileset({applicationuserprofileid}) — deleteApplicationuserprofile: Delete an applicationuserprofile

## applicationuserrole
- GET /applicationuserroleset — listApplicationuserroleset: List applicationuserroleset
- DELETE /applicationuserroleset({applicationuserroleid}) — deleteApplicationuserrole: Delete an applicationuserrole

## appmodule
- GET /appmodules — listAppmodules: List appmodules
- POST /appmodules — createAppmodule: Create an appmodule
- GET /appmodules({appmoduleid}) — getAppmodule: Retrieve an appmodule
- PATCH /appmodules({appmoduleid}) — updateAppmodule: Update (or upsert) an appmodule
- DELETE /appmodules({appmoduleid}) — deleteAppmodule: Delete an appmodule
- GET /appmodules({appmoduleid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnAppmodule: RetrieveUnpublished function
- GET /appmodules/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnAppmodule: RetrieveUnpublishedMultiple function

## appmodulecomponent
- GET /appmodulecomponents — listAppmodulecomponents: List appmodulecomponents
- GET /appmodulecomponents({appmodulecomponentid}) — getAppmodulecomponent: Retrieve an appmodulecomponent

## appmoduleroles
- GET /appmodulerolescollection — listAppmodulerolescollection: List appmodulerolescollection

## appnotification
- GET /appnotifications — listAppnotifications: List appnotifications
- POST /appnotifications — createAppnotification: Create an appnotification
- GET /appnotifications({appnotificationid}) — getAppnotification: Retrieve an appnotification
- PATCH /appnotifications({appnotificationid}) — updateAppnotification: Update (or upsert) an appnotification
- DELETE /appnotifications({appnotificationid}) — deleteAppnotification: Delete an appnotification

## appnotificationsignal
- GET /appnotificationsignals — listAppnotificationsignals: List appnotificationsignals
- POST /appnotificationsignals — createAppnotificationsignal: Create an appnotificationsignal
- GET /appnotificationsignals({appnotificationsignalid}) — getAppnotificationsignal: Retrieve an appnotificationsignal
- PATCH /appnotificationsignals({appnotificationsignalid}) — updateAppnotificationsignal: Update (or upsert) an appnotificationsignal
- DELETE /appnotificationsignals({appnotificationsignalid}) — deleteAppnotificationsignal: Delete an appnotificationsignal

## appointment
- GET /appointments — listAppointments: List appointments
- POST /appointments — createAppointment: Create an appointment
- GET /appointments({activityid}) — getAppointment: Retrieve an appointment
- PATCH /appointments({activityid}) — updateAppointment: Update (or upsert) an appointment
- DELETE /appointments({activityid}) — deleteAppointment: Delete an appointment
- POST /appointments({activityid})/Microsoft.Dynamics.CRM.AddRecurrence — addRecurrenceOnAppointment: AddRecurrence action

## approvalprocess
- GET /approvalprocesses — listApprovalprocesses: List approvalprocesses
- POST /approvalprocesses — createApprovalprocess: Create an approvalprocess
- GET /approvalprocesses({approvalprocessid}) — getApprovalprocess: Retrieve an approvalprocess
- PATCH /approvalprocesses({approvalprocessid}) — updateApprovalprocess: Update (or upsert) an approvalprocess
- DELETE /approvalprocesses({approvalprocessid}) — deleteApprovalprocess: Delete an approvalprocess

## approvalstageapproval
- GET /approvalstageapprovals — listApprovalstageapprovals: List approvalstageapprovals
- POST /approvalstageapprovals — createApprovalstageapproval: Create an approvalstageapproval
- GET /approvalstageapprovals({approvalstageapprovalid}) — getApprovalstageapproval: Retrieve an approvalstageapproval
- PATCH /approvalstageapprovals({approvalstageapprovalid}) — updateApprovalstageapproval: Update (or upsert) an approvalstageapproval
- DELETE /approvalstageapprovals({approvalstageapprovalid}) — deleteApprovalstageapproval: Delete an approvalstageapproval

## approvalstagecondition
- GET /approvalstageconditions — listApprovalstageconditions: List approvalstageconditions
- POST /approvalstageconditions — createApprovalstagecondition: Create an approvalstagecondition
- GET /approvalstageconditions({approvalstageconditionid}) — getApprovalstagecondition: Retrieve an approvalstagecondition
- PATCH /approvalstageconditions({approvalstageconditionid}) — updateApprovalstagecondition: Update (or upsert) an approvalstagecondition
- DELETE /approvalstageconditions({approvalstageconditionid}) — deleteApprovalstagecondition: Delete an approvalstagecondition

## approvalstageintelligent
- GET /approvalstageintelligents — listApprovalstageintelligents: List approvalstageintelligents
- POST /approvalstageintelligents — createApprovalstageintelligent: Create an approvalstageintelligent
- GET /approvalstageintelligents({approvalstageintelligentid}) — getApprovalstageintelligent: Retrieve an approvalstageintelligent
- PATCH /approvalstageintelligents({approvalstageintelligentid}) — updateApprovalstageintelligent: Update (or upsert) an approvalstageintelligent
- DELETE /approvalstageintelligents({approvalstageintelligentid}) — deleteApprovalstageintelligent: Delete an approvalstageintelligent

## approvalstageorder
- GET /approvalstageorders — listApprovalstageorders: List approvalstageorders
- POST /approvalstageorders — createApprovalstageorder: Create an approvalstageorder
- GET /approvalstageorders({approvalstageorderid}) — getApprovalstageorder: Retrieve an approvalstageorder
- PATCH /approvalstageorders({approvalstageorderid}) — updateApprovalstageorder: Update (or upsert) an approvalstageorder
- DELETE /approvalstageorders({approvalstageorderid}) — deleteApprovalstageorder: Delete an approvalstageorder

## asyncoperation
- GET /asyncoperations — listAsyncoperations: List asyncoperations
- POST /asyncoperations — createAsyncoperation: Create an asyncoperation
- GET /asyncoperations({asyncoperationid}) — getAsyncoperation: Retrieve an asyncoperation
- PATCH /asyncoperations({asyncoperationid}) — updateAsyncoperation: Update (or upsert) an asyncoperation
- DELETE /asyncoperations({asyncoperationid}) — deleteAsyncoperation: Delete an asyncoperation

## athenareconciliationinfo
- GET /athenareconciliationinfos — listAthenareconciliationinfos: List athenareconciliationinfos
- POST /athenareconciliationinfos — createAthenareconciliationinfo: Create an athenareconciliationinfo
- GET /athenareconciliationinfos({athenareconciliationinfoid}) — getAthenareconciliationinfo: Retrieve an athenareconciliationinfo
- PATCH /athenareconciliationinfos({athenareconciliationinfoid}) — updateAthenareconciliationinfo: Update (or upsert) an athenareconciliationinfo
- DELETE /athenareconciliationinfos({athenareconciliationinfoid}) — deleteAthenareconciliationinfo: Delete an athenareconciliationinfo

## attribute
- GET /attributes — listAttributes: List attributes

## attributeclusterconfig
- GET /attributeclusterconfigs — listAttributeclusterconfigs: List attributeclusterconfigs
- POST /attributeclusterconfigs — createAttributeclusterconfig: Create an attributeclusterconfig
- GET /attributeclusterconfigs({attributeclusterconfigid}) — getAttributeclusterconfig: Retrieve an attributeclusterconfig
- PATCH /attributeclusterconfigs({attributeclusterconfigid}) — updateAttributeclusterconfig: Update (or upsert) an attributeclusterconfig
- DELETE /attributeclusterconfigs({attributeclusterconfigid}) — deleteAttributeclusterconfig: Delete an attributeclusterconfig

## attributeimageconfig
- GET /attributeimageconfigs — listAttributeimageconfigs: List attributeimageconfigs
- POST /attributeimageconfigs — createAttributeimageconfig: Create an attributeimageconfig
- GET /attributeimageconfigs({attributeimageconfigid}) — getAttributeimageconfig: Retrieve an attributeimageconfig
- PATCH /attributeimageconfigs({attributeimageconfigid}) — updateAttributeimageconfig: Update (or upsert) an attributeimageconfig
- DELETE /attributeimageconfigs({attributeimageconfigid}) — deleteAttributeimageconfig: Delete an attributeimageconfig

## attributemaskingrule
- GET /attributemaskingrules — listAttributemaskingrules: List attributemaskingrules
- POST /attributemaskingrules — createAttributemaskingrule: Create an attributemaskingrule
- GET /attributemaskingrules({attributemaskingruleid}) — getAttributemaskingrule: Retrieve an attributemaskingrule
- PATCH /attributemaskingrules({attributemaskingruleid}) — updateAttributemaskingrule: Update (or upsert) an attributemaskingrule
- DELETE /attributemaskingrules({attributemaskingruleid}) — deleteAttributemaskingrule: Delete an attributemaskingrule

## audit
- GET /audits — listAudits: List audits
- GET /audits({auditid}) — getAudit: Retrieve an audit
- GET /audits({auditid})/Microsoft.Dynamics.CRM.RetrieveAuditDetails() — retrieveAuditDetailsOnAudit: RetrieveAuditDetails function

## availabletimes
- GET /availabletimescollection — listAvailabletimescollection: List availabletimescollection
- POST /availabletimescollection — createAvailabletimes: Create an availabletimes
- GET /availabletimescollection({availabletimesid}) — getAvailabletimes: Retrieve an availabletimes
- PATCH /availabletimescollection({availabletimesid}) — updateAvailabletimes: Update (or upsert) an availabletimes
- DELETE /availabletimescollection({availabletimesid}) — deleteAvailabletimes: Delete an availabletimes

## availabletimesdatasource
- GET /availabletimesdatasources — listAvailabletimesdatasources: List availabletimesdatasources
- POST /availabletimesdatasources — createAvailabletimesdatasource: Create an availabletimesdatasource
- GET /availabletimesdatasources({availabletimesdatasourceid}) — getAvailabletimesdatasource: Retrieve an availabletimesdatasource
- PATCH /availabletimesdatasources({availabletimesdatasourceid}) — updateAvailabletimesdatasource: Update (or upsert) an availabletimesdatasource
- DELETE /availabletimesdatasources({availabletimesdatasourceid}) — deleteAvailabletimesdatasource: Delete an availabletimesdatasource

## backgroundoperation
- GET /backgroundoperations — listBackgroundoperations: List backgroundoperations
- POST /backgroundoperations — createBackgroundoperation: Create a backgroundoperation
- GET /backgroundoperations({backgroundoperationid}) — getBackgroundoperation: Retrieve a backgroundoperation
- PATCH /backgroundoperations({backgroundoperationid}) — updateBackgroundoperation: Update (or upsert) a backgroundoperation
- DELETE /backgroundoperations({backgroundoperationid}) — deleteBackgroundoperation: Delete a backgroundoperation

## bookableresource
- GET /bookableresources — listBookableresources: List bookableresources
- POST /bookableresources — createBookableresource: Create a bookableresource
- GET /bookableresources({bookableresourceid}) — getBookableresource: Retrieve a bookableresource
- PATCH /bookableresources({bookableresourceid}) — updateBookableresource: Update (or upsert) a bookableresource
- DELETE /bookableresources({bookableresourceid}) — deleteBookableresource: Delete a bookableresource

## bookableresourcebooking
- GET /bookableresourcebookings — listBookableresourcebookings: List bookableresourcebookings
- POST /bookableresourcebookings — createBookableresourcebooking: Create a bookableresourcebooking
- GET /bookableresourcebookings({bookableresourcebookingid}) — getBookableresourcebooking: Retrieve a bookableresourcebooking
- PATCH /bookableresourcebookings({bookableresourcebookingid}) — updateBookableresourcebooking: Update (or upsert) a bookableresourcebooking
- DELETE /bookableresourcebookings({bookableresourcebookingid}) — deleteBookableresourcebooking: Delete a bookableresourcebooking

## bookableresourcebookingheader
- GET /bookableresourcebookingheaders — listBookableresourcebookingheaders: List bookableresourcebookingheaders
- POST /bookableresourcebookingheaders — createBookableresourcebookingheader: Create a bookableresourcebookingheader
- GET /bookableresourcebookingheaders({bookableresourcebookingheaderid}) — getBookableresourcebookingheader: Retrieve a bookableresourcebookingheader
- PATCH /bookableresourcebookingheaders({bookableresourcebookingheaderid}) — updateBookableresourcebookingheader: Update (or upsert) a bookableresourcebookingheader
- DELETE /bookableresourcebookingheaders({bookableresourcebookingheaderid}) — deleteBookableresourcebookingheader: Delete a bookableresourcebookingheader

## bookableresourcecategory
- GET /bookableresourcecategories — listBookableresourcecategories: List bookableresourcecategories
- POST /bookableresourcecategories — createBookableresourcecategory: Create a bookableresourcecategory
- GET /bookableresourcecategories({bookableresourcecategoryid}) — getBookableresourcecategory: Retrieve a bookableresourcecategory
- PATCH /bookableresourcecategories({bookableresourcecategoryid}) — updateBookableresourcecategory: Update (or upsert) a bookableresourcecategory
- DELETE /bookableresourcecategories({bookableresourcecategoryid}) — deleteBookableresourcecategory: Delete a bookableresourcecategory

## bookableresourcecategoryassn
- GET /bookableresourcecategoryassns — listBookableresourcecategoryassns: List bookableresourcecategoryassns
- POST /bookableresourcecategoryassns — createBookableresourcecategoryassn: Create a bookableresourcecategoryassn
- GET /bookableresourcecategoryassns({bookableresourcecategoryassnid}) — getBookableresourcecategoryassn: Retrieve a bookableresourcecategoryassn
- PATCH /bookableresourcecategoryassns({bookableresourcecategoryassnid}) — updateBookableresourcecategoryassn: Update (or upsert) a bookableresourcecategoryassn
- DELETE /bookableresourcecategoryassns({bookableresourcecategoryassnid}) — deleteBookableresourcecategoryassn: Delete a bookableresourcecategoryassn

## bookableresourcecharacteristic
- GET /bookableresourcecharacteristics — listBookableresourcecharacteristics: List bookableresourcecharacteristics
- POST /bookableresourcecharacteristics — createBookableresourcecharacteristic: Create a bookableresourcecharacteristic
- GET /bookableresourcecharacteristics({bookableresourcecharacteristicid}) — getBookableresourcecharacteristic: Retrieve a bookableresourcecharacteristic
- PATCH /bookableresourcecharacteristics({bookableresourcecharacteristicid}) — updateBookableresourcecharacteristic: Update (or upsert) a bookableresourcecharacteristic
- DELETE /bookableresourcecharacteristics({bookableresourcecharacteristicid}) — deleteBookableresourcecharacteristic: Delete a bookableresourcecharacteristic

## bookableresourcegroup
- GET /bookableresourcegroups — listBookableresourcegroups: List bookableresourcegroups
- POST /bookableresourcegroups — createBookableresourcegroup: Create a bookableresourcegroup
- GET /bookableresourcegroups({bookableresourcegroupid}) — getBookableresourcegroup: Retrieve a bookableresourcegroup
- PATCH /bookableresourcegroups({bookableresourcegroupid}) — updateBookableresourcegroup: Update (or upsert) a bookableresourcegroup
- DELETE /bookableresourcegroups({bookableresourcegroupid}) — deleteBookableresourcegroup: Delete a bookableresourcegroup

## bookingstatus
- GET /bookingstatuses — listBookingstatuses: List bookingstatuses
- POST /bookingstatuses — createBookingstatus: Create a bookingstatus
- GET /bookingstatuses({bookingstatusid}) — getBookingstatus: Retrieve a bookingstatus
- PATCH /bookingstatuses({bookingstatusid}) — updateBookingstatus: Update (or upsert) a bookingstatus
- DELETE /bookingstatuses({bookingstatusid}) — deleteBookingstatus: Delete a bookingstatus

## bot
- GET /bots — listBots: List bots
- POST /bots — createBot: Create a bot
- GET /bots({botid}) — getBot: Retrieve a bot
- PATCH /bots({botid}) — updateBot: Update (or upsert) a bot
- DELETE /bots({botid}) — deleteBot: Delete a bot
- POST /bots({botid})/Microsoft.Dynamics.CRM.PvaAuthorize — pvaAuthorizeOnBot: PvaAuthorize action
- POST /bots({botid})/Microsoft.Dynamics.CRM.PvaCreateBotComponents — pvaCreateBotComponentsOnBot: PvaCreateBotComponents action
- POST /bots({botid})/Microsoft.Dynamics.CRM.PvaCreateContentSnapshot — pvaCreateContentSnapshotOnBot: PvaCreateContentSnapshot action
- POST /bots({botid})/Microsoft.Dynamics.CRM.PvaDeleteBot — pvaDeleteBotOnBot: PvaDeleteBot action
- POST /bots({botid})/Microsoft.Dynamics.CRM.PvaGetDirectLineEndpoint — pvaGetDirectLineEndpointOnBot: PvaGetDirectLineEndpoint action
- POST /bots({botid})/Microsoft.Dynamics.CRM.PvaProvision — pvaProvisionOnBot: PvaProvision action
- POST /bots({botid})/Microsoft.Dynamics.CRM.PvaPublish — pvaPublishOnBot: PvaPublish action
- POST /bots({botid})/Microsoft.Dynamics.CRM.PvaPublishStatus — pvaPublishStatusOnBot: PvaPublishStatus action

## bot_botcomponent
- GET /bot_botcomponentset — listBot_botcomponentset: List bot_botcomponentset
- POST /bot_botcomponentset — createBot_botcomponent: Create a bot_botcomponent
- PATCH /bot_botcomponentset({bot_botcomponentid}) — updateBot_botcomponent: Update (or upsert) a bot_botcomponent
- DELETE /bot_botcomponentset({bot_botcomponentid}) — deleteBot_botcomponent: Delete a bot_botcomponent

## bot_botcomponentcollection
- GET /bot_botcomponentcollectionset — listBot_botcomponentcollectionset: List bot_botcomponentcollectionset
- POST /bot_botcomponentcollectionset — createBot_botcomponentcollection: Create a bot_botcomponentcollection
- DELETE /bot_botcomponentcollectionset({bot_botcomponentcollectionid}) — deleteBot_botcomponentcollection: Delete a bot_botcomponentcollection

## bot_environmentvariabledefinition
- GET /bot_environmentvariabledefinitionset — listBot_environmentvariabledefinitionset: List bot_environmentvariabledefinitionset

## botcomponent
- GET /botcomponents — listBotcomponents: List botcomponents
- POST /botcomponents — createBotcomponent: Create a botcomponent
- GET /botcomponents({botcomponentid}) — getBotcomponent: Retrieve a botcomponent
- PATCH /botcomponents({botcomponentid}) — updateBotcomponent: Update (or upsert) a botcomponent
- DELETE /botcomponents({botcomponentid}) — deleteBotcomponent: Delete a botcomponent

## botcomponent_aipluginoperation
- GET /botcomponent_aipluginoperationset — listBotcomponent_aipluginoperationset: List botcomponent_aipluginoperationset
- POST /botcomponent_aipluginoperationset — createBotcomponent_aipluginoperation: Create a botcomponent_aipluginoperation
- DELETE /botcomponent_aipluginoperationset({botcomponent_aipluginoperationid}) — deleteBotcomponent_aipluginoperation: Delete a botcomponent_aipluginoperation

## botcomponent_botcomponent
- GET /botcomponent_botcomponentset — listBotcomponent_botcomponentset: List botcomponent_botcomponentset

## botcomponent_connectionreference
- GET /botcomponent_connectionreferenceset — listBotcomponent_connectionreferenceset: List botcomponent_connectionreferenceset
- POST /botcomponent_connectionreferenceset — createBotcomponent_connectionreference: Create a botcomponent_connectionreference
- PATCH /botcomponent_connectionreferenceset({botcomponent_connectionreferenceid}) — updateBotcomponent_connectionreference: Update (or upsert) a botcomponent_connectionreference
- DELETE /botcomponent_connectionreferenceset({botcomponent_connectionreferenceid}) — deleteBotcomponent_connectionreference: Delete a botcomponent_connectionreference

## botcomponent_dvtablesearch
- GET /botcomponent_dvtablesearchset — listBotcomponent_dvtablesearchset: List botcomponent_dvtablesearchset
- POST /botcomponent_dvtablesearchset — createBotcomponent_dvtablesearch: Create a botcomponent_dvtablesearch
- DELETE /botcomponent_dvtablesearchset({botcomponent_dvtablesearchid}) — deleteBotcomponent_dvtablesearch: Delete a botcomponent_dvtablesearch

## botcomponent_environmentvariabledefinition
- GET /botcomponent_environmentvariabledefinitionset — listBotcomponent_environmentvariabledefinitionset: List botcomponent_environmentvariabledefinitionset
- POST /botcomponent_environmentvariabledefinitionset — createBotcomponent_environmentvariabledefinition: Create a botcomponent_environmentvariabledefinition
- PATCH /botcomponent_environmentvariabledefinitionset({botcomponent_environmentvariabledefinitionid}) — updateBotcomponent_environmentvariabledefinition: Update (or upsert) a botcomponent_environmentvariabledefinition
- DELETE /botcomponent_environmentvariabledefinitionset({botcomponent_environmentvariabledefinitionid}) — deleteBotcomponent_environmentvariabledefinition: Delete a botcomponent_environmentvariabledefinition

## botcomponent_msdyn_aimodel
- GET /botcomponent_msdyn_aimodelset — listBotcomponent_msdyn_aimodelset: List botcomponent_msdyn_aimodelset
- POST /botcomponent_msdyn_aimodelset — createBotcomponent_msdyn_aimodel: Create a botcomponent_msdyn_aimodel
- DELETE /botcomponent_msdyn_aimodelset({botcomponent_msdyn_aimodelid}) — deleteBotcomponent_msdyn_aimodel: Delete a botcomponent_msdyn_aimodel

## botcomponent_workflow
- GET /botcomponent_workflowset — listBotcomponent_workflowset: List botcomponent_workflowset
- POST /botcomponent_workflowset — createBotcomponent_workflow: Create a botcomponent_workflow
- PATCH /botcomponent_workflowset({botcomponent_workflowid}) — updateBotcomponent_workflow: Update (or upsert) a botcomponent_workflow
- DELETE /botcomponent_workflowset({botcomponent_workflowid}) — deleteBotcomponent_workflow: Delete a botcomponent_workflow

## botcomponentcollection
- GET /botcomponentcollections — listBotcomponentcollections: List botcomponentcollections
- POST /botcomponentcollections — createBotcomponentcollection: Create a botcomponentcollection
- GET /botcomponentcollections({botcomponentcollectionid}) — getBotcomponentcollection: Retrieve a botcomponentcollection
- PATCH /botcomponentcollections({botcomponentcollectionid}) — updateBotcomponentcollection: Update (or upsert) a botcomponentcollection
- DELETE /botcomponentcollections({botcomponentcollectionid}) — deleteBotcomponentcollection: Delete a botcomponentcollection
- POST /botcomponentcollections({botcomponentcollectionid})/Microsoft.Dynamics.CRM.PvaComponentCollectionAuthorize — pvaComponentCollectionAuthorizeOnBotcomponentcollection: PvaComponentCollectionAuthorize action
- POST /botcomponentcollections({botcomponentcollectionid})/Microsoft.Dynamics.CRM.PvaDeleteBotComponentCollection — pvaDeleteBotComponentCollectionOnBotcomponentcollection: PvaDeleteBotComponentCollection action

## bulkdeletefailure
- GET /bulkdeletefailures — listBulkdeletefailures: List bulkdeletefailures
- GET /bulkdeletefailures({bulkdeletefailureid}) — getBulkdeletefailure: Retrieve a bulkdeletefailure

## bulkdeleteoperation
- GET /bulkdeleteoperations — listBulkdeleteoperations: List bulkdeleteoperations
- GET /bulkdeleteoperations({bulkdeleteoperationid}) — getBulkdeleteoperation: Retrieve a bulkdeleteoperation
- DELETE /bulkdeleteoperations({bulkdeleteoperationid}) — deleteBulkdeleteoperation: Delete a bulkdeleteoperation

## bulkoperation
- GET /bulkoperations — listBulkoperations: List bulkoperations
- POST /bulkoperations — createBulkoperation: Create a bulkoperation
- GET /bulkoperations({activityid}) — getBulkoperation: Retrieve a bulkoperation
- PATCH /bulkoperations({activityid}) — updateBulkoperation: Update (or upsert) a bulkoperation
- DELETE /bulkoperations({activityid}) — deleteBulkoperation: Delete a bulkoperation

## bulkoperationlog
- GET /bulkoperationlogs — listBulkoperationlogs: List bulkoperationlogs
- POST /bulkoperationlogs — createBulkoperationlog: Create a bulkoperationlog
- GET /bulkoperationlogs({bulkoperationlogid}) — getBulkoperationlog: Retrieve a bulkoperationlog

## businessprocess
- GET /businessprocesses — listBusinessprocesses: List businessprocesses
- POST /businessprocesses — createBusinessprocess: Create a businessprocess
- GET /businessprocesses({businessprocessid}) — getBusinessprocess: Retrieve a businessprocess
- PATCH /businessprocesses({businessprocessid}) — updateBusinessprocess: Update (or upsert) a businessprocess
- DELETE /businessprocesses({businessprocessid}) — deleteBusinessprocess: Delete a businessprocess
- POST /businessprocesses({businessprocessid})/Microsoft.Dynamics.CRM.GetRunMap — getRunMapOnBusinessprocess: GetRunMap action

## businessprocesslinkedartifact
- GET /businessprocesslinkedartifacts — listBusinessprocesslinkedartifacts: List businessprocesslinkedartifacts
- POST /businessprocesslinkedartifacts — createBusinessprocesslinkedartifact: Create a businessprocesslinkedartifact
- GET /businessprocesslinkedartifacts({businessprocesslinkedartifactid}) — getBusinessprocesslinkedartifact: Retrieve a businessprocesslinkedartifact
- PATCH /businessprocesslinkedartifacts({businessprocesslinkedartifactid}) — updateBusinessprocesslinkedartifact: Update (or upsert) a businessprocesslinkedartifact
- DELETE /businessprocesslinkedartifacts({businessprocesslinkedartifactid}) — deleteBusinessprocesslinkedartifact: Delete a businessprocesslinkedartifact

## businessunit
- GET /businessunits — listBusinessunits: List businessunits
- POST /businessunits — createBusinessunit: Create a businessunit
- GET /businessunits({businessunitid}) — getBusinessunit: Retrieve a businessunit
- PATCH /businessunits({businessunitid}) — updateBusinessunit: Update (or upsert) a businessunit
- DELETE /businessunits({businessunitid}) — deleteBusinessunit: Delete a businessunit
- GET /businessunits({businessunitid})/Microsoft.Dynamics.CRM.RetrieveBusinessHierarchyBusinessUnit() — retrieveBusinessHierarchyBusinessUnitOnBusinessunit: RetrieveBusinessHierarchyBusinessUnit function

## businessunitnewsarticle
- GET /businessunitnewsarticles — listBusinessunitnewsarticles: List businessunitnewsarticles
- POST /businessunitnewsarticles — createBusinessunitnewsarticle: Create a businessunitnewsarticle
- GET /businessunitnewsarticles({businessunitnewsarticleid}) — getBusinessunitnewsarticle: Retrieve a businessunitnewsarticle
- PATCH /businessunitnewsarticles({businessunitnewsarticleid}) — updateBusinessunitnewsarticle: Update (or upsert) a businessunitnewsarticle
- DELETE /businessunitnewsarticles({businessunitnewsarticleid}) — deleteBusinessunitnewsarticle: Delete a businessunitnewsarticle

## calendar
- GET /calendars — listCalendars: List calendars
- POST /calendars — createCalendar: Create a calendar
- GET /calendars({calendarid}) — getCalendar: Retrieve a calendar
- PATCH /calendars({calendarid}) — updateCalendar: Update (or upsert) a calendar
- DELETE /calendars({calendarid}) — deleteCalendar: Delete a calendar
- GET /calendars({calendarid})/Microsoft.Dynamics.CRM.ExpandCalendar(Start=@Start,End=@End) — expandCalendarOnCalendar: ExpandCalendar function

## callbackregistration
- GET /callbackregistrations — listCallbackregistrations: List callbackregistrations
- POST /callbackregistrations — createCallbackregistration: Create a callbackregistration
- GET /callbackregistrations({callbackregistrationid}) — getCallbackregistration: Retrieve a callbackregistration
- PATCH /callbackregistrations({callbackregistrationid}) — updateCallbackregistration: Update (or upsert) a callbackregistration
- DELETE /callbackregistrations({callbackregistrationid}) — deleteCallbackregistration: Delete a callbackregistration

## campaign
- GET /campaigns — listCampaigns: List campaigns
- POST /campaigns — createCampaign: Create a campaign
- GET /campaigns({campaignid}) — getCampaign: Retrieve a campaign
- PATCH /campaigns({campaignid}) — updateCampaign: Update (or upsert) a campaign
- DELETE /campaigns({campaignid}) — deleteCampaign: Delete a campaign

## campaignactivity
- GET /campaignactivities — listCampaignactivities: List campaignactivities
- POST /campaignactivities — createCampaignactivity: Create a campaignactivity
- GET /campaignactivities({activityid}) — getCampaignactivity: Retrieve a campaignactivity
- PATCH /campaignactivities({activityid}) — updateCampaignactivity: Update (or upsert) a campaignactivity
- DELETE /campaignactivities({activityid}) — deleteCampaignactivity: Delete a campaignactivity

## campaignactivityitem
- GET /campaignactivityitems — listCampaignactivityitems: List campaignactivityitems
- POST /campaignactivityitems — createCampaignactivityitem: Create a campaignactivityitem
- GET /campaignactivityitems({campaignactivityitemid}) — getCampaignactivityitem: Retrieve a campaignactivityitem
- DELETE /campaignactivityitems({campaignactivityitemid}) — deleteCampaignactivityitem: Delete a campaignactivityitem

## campaignitem
- GET /campaignitems — listCampaignitems: List campaignitems
- POST /campaignitems — createCampaignitem: Create a campaignitem
- GET /campaignitems({campaignitemid}) — getCampaignitem: Retrieve a campaignitem
- DELETE /campaignitems({campaignitemid}) — deleteCampaignitem: Delete a campaignitem

## campaignresponse
- GET /campaignresponses — listCampaignresponses: List campaignresponses
- POST /campaignresponses — createCampaignresponse: Create a campaignresponse
- GET /campaignresponses({activityid}) — getCampaignresponse: Retrieve a campaignresponse
- PATCH /campaignresponses({activityid}) — updateCampaignresponse: Update (or upsert) a campaignresponse
- DELETE /campaignresponses({activityid}) — deleteCampaignresponse: Delete a campaignresponse

## canvasapp
- GET /canvasapps — listCanvasapps: List canvasapps
- POST /canvasapps — createCanvasapp: Create a canvasapp
- GET /canvasapps({canvasappid}) — getCanvasapp: Retrieve a canvasapp
- PATCH /canvasapps({canvasappid}) — updateCanvasapp: Update (or upsert) a canvasapp
- DELETE /canvasapps({canvasappid}) — deleteCanvasapp: Delete a canvasapp

## card
- GET /cards — listCards: List cards
- POST /cards — createCard: Create a card
- GET /cards({cardid}) — getCard: Retrieve a card
- PATCH /cards({cardid}) — updateCard: Update (or upsert) a card
- DELETE /cards({cardid}) — deleteCard: Delete a card

## cardentityconnections
- GET /cardentityconnectionsset — listCardentityconnectionsset: List cardentityconnectionsset

## cardstateitem
- GET /cardstateitems — listCardstateitems: List cardstateitems
- POST /cardstateitems — createCardstateitem: Create a cardstateitem
- GET /cardstateitems({cardstateitemid}) — getCardstateitem: Retrieve a cardstateitem
- PATCH /cardstateitems({cardstateitemid}) — updateCardstateitem: Update (or upsert) a cardstateitem
- DELETE /cardstateitems({cardstateitemid}) — deleteCardstateitem: Delete a cardstateitem

## catalog
- GET /catalogs — listCatalogs: List catalogs
- POST /catalogs — createCatalog: Create a catalog
- GET /catalogs({catalogid}) — getCatalog: Retrieve a catalog
- PATCH /catalogs({catalogid}) — updateCatalog: Update (or upsert) a catalog
- DELETE /catalogs({catalogid}) — deleteCatalog: Delete a catalog

## catalogassignment
- GET /catalogassignments — listCatalogassignments: List catalogassignments
- POST /catalogassignments — createCatalogassignment: Create a catalogassignment
- GET /catalogassignments({catalogassignmentid}) — getCatalogassignment: Retrieve a catalogassignment
- PATCH /catalogassignments({catalogassignmentid}) — updateCatalogassignment: Update (or upsert) a catalogassignment
- DELETE /catalogassignments({catalogassignmentid}) — deleteCatalogassignment: Delete a catalogassignment

## category
- GET /categories — listCategories: List categories
- POST /categories — createCategory: Create a category
- GET /categories({categoryid}) — getCategory: Retrieve a category
- PATCH /categories({categoryid}) — updateCategory: Update (or upsert) a category
- DELETE /categories({categoryid}) — deleteCategory: Delete a category

## certificatecredential
- GET /certificatecredentials — listCertificatecredentials: List certificatecredentials
- POST /certificatecredentials — createCertificatecredential: Create a certificatecredential
- GET /certificatecredentials({certificatecredentialid}) — getCertificatecredential: Retrieve a certificatecredential
- PATCH /certificatecredentials({certificatecredentialid}) — updateCertificatecredential: Update (or upsert) a certificatecredential
- DELETE /certificatecredentials({certificatecredentialid}) — deleteCertificatecredential: Delete a certificatecredential

## characteristic
- GET /characteristics — listCharacteristics: List characteristics
- POST /characteristics — createCharacteristic: Create a characteristic
- GET /characteristics({characteristicid}) — getCharacteristic: Retrieve a characteristic
- PATCH /characteristics({characteristicid}) — updateCharacteristic: Update (or upsert) a characteristic
- DELETE /characteristics({characteristicid}) — deleteCharacteristic: Delete a characteristic

## chat
- GET /chats — listChats: List chats
- POST /chats — createChat: Create a chat
- GET /chats({activityid}) — getChat: Retrieve a chat
- PATCH /chats({activityid}) — updateChat: Update (or upsert) a chat
- DELETE /chats({activityid}) — deleteChat: Delete a chat

## columnmapping
- GET /columnmappings — listColumnmappings: List columnmappings
- POST /columnmappings — createColumnmapping: Create a columnmapping
- GET /columnmappings({columnmappingid}) — getColumnmapping: Retrieve a columnmapping
- DELETE /columnmappings({columnmappingid}) — deleteColumnmapping: Delete a columnmapping

## competitor
- GET /competitors — listCompetitors: List competitors
- POST /competitors — createCompetitor: Create a competitor
- GET /competitors({competitorid}) — getCompetitor: Retrieve a competitor
- PATCH /competitors({competitorid}) — updateCompetitor: Update (or upsert) a competitor
- DELETE /competitors({competitorid}) — deleteCompetitor: Delete a competitor

## competitorproduct
- GET /competitorproducts — listCompetitorproducts: List competitorproducts

## competitorsalesliterature
- GET /competitorsalesliteratures — listCompetitorsalesliteratures: List competitorsalesliteratures

## componentchangesetversion
- GET /componentchangesetversions — listComponentchangesetversions: List componentchangesetversions
- POST /componentchangesetversions — createComponentchangesetversion: Create a componentchangesetversion
- GET /componentchangesetversions({componentchangesetversionid}) — getComponentchangesetversion: Retrieve a componentchangesetversion
- PATCH /componentchangesetversions({componentchangesetversionid}) — updateComponentchangesetversion: Update (or upsert) a componentchangesetversion
- DELETE /componentchangesetversions({componentchangesetversionid}) — deleteComponentchangesetversion: Delete a componentchangesetversion

## componentversion
- GET /componentversions — listComponentversions: List componentversions
- POST /componentversions — createComponentversion: Create a componentversion
- GET /componentversions({componentversionid}) — getComponentversion: Retrieve a componentversion
- PATCH /componentversions({componentversionid}) — updateComponentversion: Update (or upsert) a componentversion
- DELETE /componentversions({componentversionid}) — deleteComponentversion: Delete a componentversion

## componentversiondatasource
- GET /componentversiondatasources — listComponentversiondatasources: List componentversiondatasources
- POST /componentversiondatasources — createComponentversiondatasource: Create a componentversiondatasource
- GET /componentversiondatasources({componentversiondatasourceid}) — getComponentversiondatasource: Retrieve a componentversiondatasource
- PATCH /componentversiondatasources({componentversiondatasourceid}) — updateComponentversiondatasource: Update (or upsert) a componentversiondatasource
- DELETE /componentversiondatasources({componentversiondatasourceid}) — deleteComponentversiondatasource: Delete a componentversiondatasource

## componentversionnrddatasource
- GET /componentversionnrddatasourceset — listComponentversionnrddatasourceset: List componentversionnrddatasourceset
- POST /componentversionnrddatasourceset — createComponentversionnrddatasource: Create a componentversionnrddatasource
- GET /componentversionnrddatasourceset({componentversionnrddatasourceid}) — getComponentversionnrddatasource: Retrieve a componentversionnrddatasource
- PATCH /componentversionnrddatasourceset({componentversionnrddatasourceid}) — updateComponentversionnrddatasource: Update (or upsert) a componentversionnrddatasource
- DELETE /componentversionnrddatasourceset({componentversionnrddatasourceid}) — deleteComponentversionnrddatasource: Delete a componentversionnrddatasource

## computeruseagent
- GET /computeruseagents — listComputeruseagents: List computeruseagents
- POST /computeruseagents — createComputeruseagent: Create a computeruseagent
- GET /computeruseagents({computeruseagentid}) — getComputeruseagent: Retrieve a computeruseagent
- PATCH /computeruseagents({computeruseagentid}) — updateComputeruseagent: Update (or upsert) a computeruseagent
- DELETE /computeruseagents({computeruseagentid}) — deleteComputeruseagent: Delete a computeruseagent
- GET /computeruseagents({computeruseagentid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnComputeruseagent: RetrieveUnpublished function
- GET /computeruseagents/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnComputeruseagent: RetrieveUnpublishedMultiple function

## connection
- GET /connections — listConnections: List connections
- POST /connections — createConnection: Create a connection
- GET /connections({connectionid}) — getConnection: Retrieve a connection
- PATCH /connections({connectionid}) — updateConnection: Update (or upsert) a connection
- DELETE /connections({connectionid}) — deleteConnection: Delete a connection

## connectioninstance
- GET /connectioninstances — listConnectioninstances: List connectioninstances
- POST /connectioninstances — createConnectioninstance: Create a connectioninstance
- GET /connectioninstances({connectioninstanceid}) — getConnectioninstance: Retrieve a connectioninstance
- PATCH /connectioninstances({connectioninstanceid}) — updateConnectioninstance: Update (or upsert) a connectioninstance
- DELETE /connectioninstances({connectioninstanceid}) — deleteConnectioninstance: Delete a connectioninstance

## connectionreference
- GET /connectionreferences — listConnectionreferences: List connectionreferences
- POST /connectionreferences — createConnectionreference: Create a connectionreference
- GET /connectionreferences({connectionreferenceid}) — getConnectionreference: Retrieve a connectionreference
- PATCH /connectionreferences({connectionreferenceid}) — updateConnectionreference: Update (or upsert) a connectionreference
- DELETE /connectionreferences({connectionreferenceid}) — deleteConnectionreference: Delete a connectionreference
- POST /connectionreferences({connectionreferenceid})/Microsoft.Dynamics.CRM.PvaShareConnection — pvaShareConnectionOnConnectionreference: PvaShareConnection action

## connectionrole
- GET /connectionroles — listConnectionroles: List connectionroles
- POST /connectionroles — createConnectionrole: Create a connectionrole
- GET /connectionroles({connectionroleid}) — getConnectionrole: Retrieve a connectionrole
- PATCH /connectionroles({connectionroleid}) — updateConnectionrole: Update (or upsert) a connectionrole
- DELETE /connectionroles({connectionroleid}) — deleteConnectionrole: Delete a connectionrole

## connectionroleassociation
- GET /connectionroleassociations — listConnectionroleassociations: List connectionroleassociations

## connector
- GET /connectors — listConnectors: List connectors
- POST /connectors — createConnector: Create a connector
- GET /connectors({connectorid}) — getConnector: Retrieve a connector
- PATCH /connectors({connectorid}) — updateConnector: Update (or upsert) a connector
- DELETE /connectors({connectorid}) — deleteConnector: Delete a connector

## constraintbasedgroup
- GET /constraintbasedgroups — listConstraintbasedgroups: List constraintbasedgroups
- POST /constraintbasedgroups — createConstraintbasedgroup: Create a constraintbasedgroup
- GET /constraintbasedgroups({constraintbasedgroupid}) — getConstraintbasedgroup: Retrieve a constraintbasedgroup
- PATCH /constraintbasedgroups({constraintbasedgroupid}) — updateConstraintbasedgroup: Update (or upsert) a constraintbasedgroup
- DELETE /constraintbasedgroups({constraintbasedgroupid}) — deleteConstraintbasedgroup: Delete a constraintbasedgroup

## contact
- GET /contacts — listContacts: List contacts
- POST /contacts — createContact: Create a contact
- GET /contacts({contactid}) — getContact: Retrieve a contact
- PATCH /contacts({contactid}) — updateContact: Update (or upsert) a contact
- DELETE /contacts({contactid}) — deleteContact: Delete a contact

## contactinvoices
- GET /contactinvoicescollection — listContactinvoicescollection: List contactinvoicescollection

## contactleads
- GET /contactleadscollection — listContactleadscollection: List contactleadscollection

## contactorders
- GET /contactorderscollection — listContactorderscollection: List contactorderscollection

## contactquotes
- GET /contactquotescollection — listContactquotescollection: List contactquotescollection

## contract
- GET /contracts — listContracts: List contracts
- POST /contracts — createContract: Create a contract
- GET /contracts({contractid}) — getContract: Retrieve a contract
- PATCH /contracts({contractid}) — updateContract: Update (or upsert) a contract
- DELETE /contracts({contractid}) — deleteContract: Delete a contract

## contractdetail
- GET /contractdetails — listContractdetails: List contractdetails
- POST /contractdetails — createContractdetail: Create a contractdetail
- GET /contractdetails({contractdetailid}) — getContractdetail: Retrieve a contractdetail
- PATCH /contractdetails({contractdetailid}) — updateContractdetail: Update (or upsert) a contractdetail
- DELETE /contractdetails({contractdetailid}) — deleteContractdetail: Delete a contractdetail

## contracttemplate
- GET /contracttemplates — listContracttemplates: List contracttemplates
- POST /contracttemplates — createContracttemplate: Create a contracttemplate
- GET /contracttemplates({contracttemplateid}) — getContracttemplate: Retrieve a contracttemplate
- PATCH /contracttemplates({contracttemplateid}) — updateContracttemplate: Update (or upsert) a contracttemplate
- DELETE /contracttemplates({contracttemplateid}) — deleteContracttemplate: Delete a contracttemplate

## controlconfiguration
- GET /controlconfigurations — listControlconfigurations: List controlconfigurations
- POST /controlconfigurations — createControlconfiguration: Create a controlconfiguration
- GET /controlconfigurations({controlconfigurationid}) — getControlconfiguration: Retrieve a controlconfiguration
- PATCH /controlconfigurations({controlconfigurationid}) — updateControlconfiguration: Update (or upsert) a controlconfiguration
- DELETE /controlconfigurations({controlconfigurationid}) — deleteControlconfiguration: Delete a controlconfiguration

## conversationtranscript
- GET /conversationtranscripts — listConversationtranscripts: List conversationtranscripts
- POST /conversationtranscripts — createConversationtranscript: Create a conversationtranscript
- GET /conversationtranscripts({conversationtranscriptid}) — getConversationtranscript: Retrieve a conversationtranscript
- PATCH /conversationtranscripts({conversationtranscriptid}) — updateConversationtranscript: Update (or upsert) a conversationtranscript
- DELETE /conversationtranscripts({conversationtranscriptid}) — deleteConversationtranscript: Delete a conversationtranscript

## copilotexamplequestion
- GET /copilotexamplequestions — listCopilotexamplequestions: List copilotexamplequestions
- POST /copilotexamplequestions — createCopilotexamplequestion: Create a copilotexamplequestion
- GET /copilotexamplequestions({copilotexamplequestionid}) — getCopilotexamplequestion: Retrieve a copilotexamplequestion
- PATCH /copilotexamplequestions({copilotexamplequestionid}) — updateCopilotexamplequestion: Update (or upsert) a copilotexamplequestion
- DELETE /copilotexamplequestions({copilotexamplequestionid}) — deleteCopilotexamplequestion: Delete a copilotexamplequestion

## copilotglossaryterm
- GET /copilotglossaryterms — listCopilotglossaryterms: List copilotglossaryterms
- POST /copilotglossaryterms — createCopilotglossaryterm: Create a copilotglossaryterm
- GET /copilotglossaryterms({copilotglossarytermid}) — getCopilotglossaryterm: Retrieve a copilotglossaryterm
- PATCH /copilotglossaryterms({copilotglossarytermid}) — updateCopilotglossaryterm: Update (or upsert) a copilotglossaryterm
- DELETE /copilotglossaryterms({copilotglossarytermid}) — deleteCopilotglossaryterm: Delete a copilotglossaryterm

## copilotsynonyms
- GET /copilotsynonyms — listCopilotsynonyms: List copilotsynonyms
- POST /copilotsynonyms — createCopilotsynonyms: Create a copilotsynonyms
- GET /copilotsynonyms({copilotsynonymsid}) — getCopilotsynonyms: Retrieve a copilotsynonyms
- PATCH /copilotsynonyms({copilotsynonymsid}) — updateCopilotsynonyms: Update (or upsert) a copilotsynonyms
- DELETE /copilotsynonyms({copilotsynonymsid}) — deleteCopilotsynonyms: Delete a copilotsynonyms

## credential
- GET /credentials — listCredentials: List credentials
- POST /credentials — createCredential: Create a credential
- GET /credentials({credentialid}) — getCredential: Retrieve a credential
- PATCH /credentials({credentialid}) — updateCredential: Update (or upsert) a credential
- DELETE /credentials({credentialid}) — deleteCredential: Delete a credential
- GET /credentials({credentialid})/Microsoft.Dynamics.CRM.ListCredentialDependencies() — listCredentialDependenciesOnCredential: ListCredentialDependencies function

## customapi
- GET /customapis — listCustomapis: List customapis
- POST /customapis — createCustomapi: Create a customapi
- GET /customapis({customapiid}) — getCustomapi: Retrieve a customapi
- PATCH /customapis({customapiid}) — updateCustomapi: Update (or upsert) a customapi
- DELETE /customapis({customapiid}) — deleteCustomapi: Delete a customapi

## customapirequestparameter
- GET /customapirequestparameters — listCustomapirequestparameters: List customapirequestparameters
- POST /customapirequestparameters — createCustomapirequestparameter: Create a customapirequestparameter
- GET /customapirequestparameters({customapirequestparameterid}) — getCustomapirequestparameter: Retrieve a customapirequestparameter
- PATCH /customapirequestparameters({customapirequestparameterid}) — updateCustomapirequestparameter: Update (or upsert) a customapirequestparameter
- DELETE /customapirequestparameters({customapirequestparameterid}) — deleteCustomapirequestparameter: Delete a customapirequestparameter

## customapiresponseproperty
- GET /customapiresponseproperties — listCustomapiresponseproperties: List customapiresponseproperties
- POST /customapiresponseproperties — createCustomapiresponseproperty: Create a customapiresponseproperty
- GET /customapiresponseproperties({customapiresponsepropertyid}) — getCustomapiresponseproperty: Retrieve a customapiresponseproperty
- PATCH /customapiresponseproperties({customapiresponsepropertyid}) — updateCustomapiresponseproperty: Update (or upsert) a customapiresponseproperty
- DELETE /customapiresponseproperties({customapiresponsepropertyid}) — deleteCustomapiresponseproperty: Delete a customapiresponseproperty

## customcontrol
- GET /customcontrols — listCustomcontrols: List customcontrols
- POST /customcontrols — createCustomcontrol: Create a customcontrol
- GET /customcontrols({customcontrolid}) — getCustomcontrol: Retrieve a customcontrol
- PATCH /customcontrols({customcontrolid}) — updateCustomcontrol: Update (or upsert) a customcontrol
- DELETE /customcontrols({customcontrolid}) — deleteCustomcontrol: Delete a customcontrol

## customcontroldefaultconfig
- GET /customcontroldefaultconfigs — listCustomcontroldefaultconfigs: List customcontroldefaultconfigs
- POST /customcontroldefaultconfigs — createCustomcontroldefaultconfig: Create a customcontroldefaultconfig
- GET /customcontroldefaultconfigs({customcontroldefaultconfigid}) — getCustomcontroldefaultconfig: Retrieve a customcontroldefaultconfig
- PATCH /customcontroldefaultconfigs({customcontroldefaultconfigid}) — updateCustomcontroldefaultconfig: Update (or upsert) a customcontroldefaultconfig
- DELETE /customcontroldefaultconfigs({customcontroldefaultconfigid}) — deleteCustomcontroldefaultconfig: Delete a customcontroldefaultconfig
- GET /customcontroldefaultconfigs({customcontroldefaultconfigid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnCustomcontroldefaultconfig: RetrieveUnpublished function
- GET /customcontroldefaultconfigs/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnCustomcontroldefaultconfig: RetrieveUnpublishedMultiple function

## customcontrolresource
- GET /customcontrolresources — listCustomcontrolresources: List customcontrolresources
- POST /customcontrolresources — createCustomcontrolresource: Create a customcontrolresource
- GET /customcontrolresources({customcontrolresourceid}) — getCustomcontrolresource: Retrieve a customcontrolresource
- PATCH /customcontrolresources({customcontrolresourceid}) — updateCustomcontrolresource: Update (or upsert) a customcontrolresource
- DELETE /customcontrolresources({customcontrolresourceid}) — deleteCustomcontrolresource: Delete a customcontrolresource

## customeraddress
- GET /customeraddresses — listCustomeraddresses: List customeraddresses
- POST /customeraddresses — createCustomeraddress: Create a customeraddress
- GET /customeraddresses({customeraddressid}) — getCustomeraddress: Retrieve a customeraddress
- PATCH /customeraddresses({customeraddressid}) — updateCustomeraddress: Update (or upsert) a customeraddress
- DELETE /customeraddresses({customeraddressid}) — deleteCustomeraddress: Delete a customeraddress

## datalakefolder
- GET /datalakefolders — listDatalakefolders: List datalakefolders
- POST /datalakefolders — createDatalakefolder: Create a datalakefolder
- GET /datalakefolders({datalakefolderid}) — getDatalakefolder: Retrieve a datalakefolder
- PATCH /datalakefolders({datalakefolderid}) — updateDatalakefolder: Update (or upsert) a datalakefolder
- DELETE /datalakefolders({datalakefolderid}) — deleteDatalakefolder: Delete a datalakefolder

## datalakefolderpermission
- GET /datalakefolderpermissions — listDatalakefolderpermissions: List datalakefolderpermissions
- POST /datalakefolderpermissions — createDatalakefolderpermission: Create a datalakefolderpermission
- GET /datalakefolderpermissions({datalakefolderpermissionid}) — getDatalakefolderpermission: Retrieve a datalakefolderpermission
- PATCH /datalakefolderpermissions({datalakefolderpermissionid}) — updateDatalakefolderpermission: Update (or upsert) a datalakefolderpermission
- DELETE /datalakefolderpermissions({datalakefolderpermissionid}) — deleteDatalakefolderpermission: Delete a datalakefolderpermission

## datalakeworkspace
- GET /datalakeworkspaces — listDatalakeworkspaces: List datalakeworkspaces
- POST /datalakeworkspaces — createDatalakeworkspace: Create a datalakeworkspace
- GET /datalakeworkspaces({datalakeworkspaceid}) — getDatalakeworkspace: Retrieve a datalakeworkspace
- PATCH /datalakeworkspaces({datalakeworkspaceid}) — updateDatalakeworkspace: Update (or upsert) a datalakeworkspace
- DELETE /datalakeworkspaces({datalakeworkspaceid}) — deleteDatalakeworkspace: Delete a datalakeworkspace

## datalakeworkspacepermission
- GET /datalakeworkspacepermissions — listDatalakeworkspacepermissions: List datalakeworkspacepermissions
- POST /datalakeworkspacepermissions — createDatalakeworkspacepermission: Create a datalakeworkspacepermission
- GET /datalakeworkspacepermissions({datalakeworkspacepermissionid}) — getDatalakeworkspacepermission: Retrieve a datalakeworkspacepermission
- PATCH /datalakeworkspacepermissions({datalakeworkspacepermissionid}) — updateDatalakeworkspacepermission: Update (or upsert) a datalakeworkspacepermission
- DELETE /datalakeworkspacepermissions({datalakeworkspacepermissionid}) — deleteDatalakeworkspacepermission: Delete a datalakeworkspacepermission

## dataperformance
- GET /dataperformances — listDataperformances: List dataperformances
- GET /dataperformances({dataperformanceid}) — getDataperformance: Retrieve a dataperformance

## dataprocessingconfiguration
- GET /dataprocessingconfigurations — listDataprocessingconfigurations: List dataprocessingconfigurations
- POST /dataprocessingconfigurations — createDataprocessingconfiguration: Create a dataprocessingconfiguration
- GET /dataprocessingconfigurations({dataprocessingconfigurationid}) — getDataprocessingconfiguration: Retrieve a dataprocessingconfiguration
- PATCH /dataprocessingconfigurations({dataprocessingconfigurationid}) — updateDataprocessingconfiguration: Update (or upsert) a dataprocessingconfiguration
- DELETE /dataprocessingconfigurations({dataprocessingconfigurationid}) — deleteDataprocessingconfiguration: Delete a dataprocessingconfiguration

## delegatedauthorization
- GET /delegatedauthorizations — listDelegatedauthorizations: List delegatedauthorizations
- POST /delegatedauthorizations — createDelegatedauthorization: Create a delegatedauthorization
- GET /delegatedauthorizations({delegatedauthorizationid}) — getDelegatedauthorization: Retrieve a delegatedauthorization
- PATCH /delegatedauthorizations({delegatedauthorizationid}) — updateDelegatedauthorization: Update (or upsert) a delegatedauthorization
- DELETE /delegatedauthorizations({delegatedauthorizationid}) — deleteDelegatedauthorization: Delete a delegatedauthorization

## dependency
- GET /dependencies — listDependencies: List dependencies
- GET /dependencies({dependencyid}) — getDependency: Retrieve a dependency

## desktopflowbinary
- GET /desktopflowbinaries — listDesktopflowbinaries: List desktopflowbinaries
- POST /desktopflowbinaries — createDesktopflowbinary: Create a desktopflowbinary
- GET /desktopflowbinaries({desktopflowbinaryid}) — getDesktopflowbinary: Retrieve a desktopflowbinary
- PATCH /desktopflowbinaries({desktopflowbinaryid}) — updateDesktopflowbinary: Update (or upsert) a desktopflowbinary
- DELETE /desktopflowbinaries({desktopflowbinaryid}) — deleteDesktopflowbinary: Delete a desktopflowbinary
- GET /desktopflowbinaries({desktopflowbinaryid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnDesktopflowbinary: RetrieveUnpublished function
- GET /desktopflowbinaries/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnDesktopflowbinary: RetrieveUnpublishedMultiple function

## desktopflowmodule
- GET /desktopflowmodules — listDesktopflowmodules: List desktopflowmodules
- POST /desktopflowmodules — createDesktopflowmodule: Create a desktopflowmodule
- GET /desktopflowmodules({desktopflowmoduleid}) — getDesktopflowmodule: Retrieve a desktopflowmodule
- PATCH /desktopflowmodules({desktopflowmoduleid}) — updateDesktopflowmodule: Update (or upsert) a desktopflowmodule
- DELETE /desktopflowmodules({desktopflowmoduleid}) — deleteDesktopflowmodule: Delete a desktopflowmodule
- POST /desktopflowmodules({desktopflowmoduleid})/Microsoft.Dynamics.CRM.AddRequiredUIElementCollectionComponentsToSolutions — addRequiredUIElementCollectionComponentsToSolutionsOnDesktopflowmodule: AddRequiredUIElementCollectionComponentsToSolutions action
- POST /desktopflowmodules({desktopflowmoduleid})/Microsoft.Dynamics.CRM.SaveAsDesktopFlowModule — saveAsDesktopFlowModuleOnDesktopflowmodule: SaveAsDesktopFlowModule action

## discount
- GET /discounts — listDiscounts: List discounts
- POST /discounts — createDiscount: Create a discount
- GET /discounts({discountid}) — getDiscount: Retrieve a discount
- PATCH /discounts({discountid}) — updateDiscount: Update (or upsert) a discount
- DELETE /discounts({discountid}) — deleteDiscount: Delete a discount

## discounttype
- GET /discounttypes — listDiscounttypes: List discounttypes
- POST /discounttypes — createDiscounttype: Create a discounttype
- GET /discounttypes({discounttypeid}) — getDiscounttype: Retrieve a discounttype
- PATCH /discounttypes({discounttypeid}) — updateDiscounttype: Update (or upsert) a discounttype
- DELETE /discounttypes({discounttypeid}) — deleteDiscounttype: Delete a discounttype

## displaystring
- GET /displaystrings — listDisplaystrings: List displaystrings
- GET /displaystrings({displaystringid}) — getDisplaystring: Retrieve a displaystring
- PATCH /displaystrings({displaystringid}) — updateDisplaystring: Update (or upsert) a displaystring

## documenttemplate
- GET /documenttemplates — listDocumenttemplates: List documenttemplates
- POST /documenttemplates — createDocumenttemplate: Create a documenttemplate
- GET /documenttemplates({documenttemplateid}) — getDocumenttemplate: Retrieve a documenttemplate
- PATCH /documenttemplates({documenttemplateid}) — updateDocumenttemplate: Update (or upsert) a documenttemplate
- DELETE /documenttemplates({documenttemplateid}) — deleteDocumenttemplate: Delete a documenttemplate

## duplicaterecord
- GET /duplicaterecords — listDuplicaterecords: List duplicaterecords
- GET /duplicaterecords({duplicateid}) — getDuplicaterecord: Retrieve a duplicaterecord

## duplicaterule
- GET /duplicaterules — listDuplicaterules: List duplicaterules
- POST /duplicaterules — createDuplicaterule: Create a duplicaterule
- GET /duplicaterules({duplicateruleid}) — getDuplicaterule: Retrieve a duplicaterule
- PATCH /duplicaterules({duplicateruleid}) — updateDuplicaterule: Update (or upsert) a duplicaterule
- DELETE /duplicaterules({duplicateruleid}) — deleteDuplicaterule: Delete a duplicaterule
- POST /duplicaterules({duplicateruleid})/Microsoft.Dynamics.CRM.PublishDuplicateRule — publishDuplicateRuleOnDuplicaterule: PublishDuplicateRule action

## duplicaterulecondition
- GET /duplicateruleconditions — listDuplicateruleconditions: List duplicateruleconditions
- POST /duplicateruleconditions — createDuplicaterulecondition: Create a duplicaterulecondition
- GET /duplicateruleconditions({duplicateruleconditionid}) — getDuplicaterulecondition: Retrieve a duplicaterulecondition
- PATCH /duplicateruleconditions({duplicateruleconditionid}) — updateDuplicaterulecondition: Update (or upsert) a duplicaterulecondition
- DELETE /duplicateruleconditions({duplicateruleconditionid}) — deleteDuplicaterulecondition: Delete a duplicaterulecondition

## dvfilesearch
- GET /dvfilesearchs — listDvfilesearchs: List dvfilesearchs
- POST /dvfilesearchs — createDvfilesearch: Create a dvfilesearch
- GET /dvfilesearchs({dvfilesearchid}) — getDvfilesearch: Retrieve a dvfilesearch
- PATCH /dvfilesearchs({dvfilesearchid}) — updateDvfilesearch: Update (or upsert) a dvfilesearch
- DELETE /dvfilesearchs({dvfilesearchid}) — deleteDvfilesearch: Delete a dvfilesearch

## dvfilesearchattribute
- GET /dvfilesearchattributes — listDvfilesearchattributes: List dvfilesearchattributes
- POST /dvfilesearchattributes — createDvfilesearchattribute: Create a dvfilesearchattribute
- GET /dvfilesearchattributes({dvfilesearchattributeid}) — getDvfilesearchattribute: Retrieve a dvfilesearchattribute
- PATCH /dvfilesearchattributes({dvfilesearchattributeid}) — updateDvfilesearchattribute: Update (or upsert) a dvfilesearchattribute
- DELETE /dvfilesearchattributes({dvfilesearchattributeid}) — deleteDvfilesearchattribute: Delete a dvfilesearchattribute

## dvfilesearchentity
- GET /dvfilesearchentities — listDvfilesearchentities: List dvfilesearchentities
- POST /dvfilesearchentities — createDvfilesearchentity: Create a dvfilesearchentity
- GET /dvfilesearchentities({dvfilesearchentityid}) — getDvfilesearchentity: Retrieve a dvfilesearchentity
- PATCH /dvfilesearchentities({dvfilesearchentityid}) — updateDvfilesearchentity: Update (or upsert) a dvfilesearchentity
- DELETE /dvfilesearchentities({dvfilesearchentityid}) — deleteDvfilesearchentity: Delete a dvfilesearchentity

## dvtablesearch
- GET /dvtablesearchs — listDvtablesearchs: List dvtablesearchs
- POST /dvtablesearchs — createDvtablesearch: Create a dvtablesearch
- GET /dvtablesearchs({dvtablesearchid}) — getDvtablesearch: Retrieve a dvtablesearch
- PATCH /dvtablesearchs({dvtablesearchid}) — updateDvtablesearch: Update (or upsert) a dvtablesearch
- DELETE /dvtablesearchs({dvtablesearchid}) — deleteDvtablesearch: Delete a dvtablesearch

## dvtablesearchattribute
- GET /dvtablesearchattributes — listDvtablesearchattributes: List dvtablesearchattributes
- POST /dvtablesearchattributes — createDvtablesearchattribute: Create a dvtablesearchattribute
- GET /dvtablesearchattributes({dvtablesearchattributeid}) — getDvtablesearchattribute: Retrieve a dvtablesearchattribute
- PATCH /dvtablesearchattributes({dvtablesearchattributeid}) — updateDvtablesearchattribute: Update (or upsert) a dvtablesearchattribute
- DELETE /dvtablesearchattributes({dvtablesearchattributeid}) — deleteDvtablesearchattribute: Delete a dvtablesearchattribute

## dvtablesearchentity
- GET /dvtablesearchentities — listDvtablesearchentities: List dvtablesearchentities
- POST /dvtablesearchentities — createDvtablesearchentity: Create a dvtablesearchentity
- GET /dvtablesearchentities({dvtablesearchentityid}) — getDvtablesearchentity: Retrieve a dvtablesearchentity
- PATCH /dvtablesearchentities({dvtablesearchentityid}) — updateDvtablesearchentity: Update (or upsert) a dvtablesearchentity
- DELETE /dvtablesearchentities({dvtablesearchentityid}) — deleteDvtablesearchentity: Delete a dvtablesearchentity

## dynamicproperty
- GET /dynamicproperties — listDynamicproperties: List dynamicproperties
- POST /dynamicproperties — createDynamicproperty: Create a dynamicproperty
- GET /dynamicproperties({dynamicpropertyid}) — getDynamicproperty: Retrieve a dynamicproperty
- PATCH /dynamicproperties({dynamicpropertyid}) — updateDynamicproperty: Update (or upsert) a dynamicproperty
- DELETE /dynamicproperties({dynamicpropertyid}) — deleteDynamicproperty: Delete a dynamicproperty

## dynamicpropertyassociation
- GET /dynamicpropertyassociations — listDynamicpropertyassociations: List dynamicpropertyassociations
- POST /dynamicpropertyassociations — createDynamicpropertyassociation: Create a dynamicpropertyassociation
- GET /dynamicpropertyassociations({dynamicpropertyassociationid}) — getDynamicpropertyassociation: Retrieve a dynamicpropertyassociation
- PATCH /dynamicpropertyassociations({dynamicpropertyassociationid}) — updateDynamicpropertyassociation: Update (or upsert) a dynamicpropertyassociation
- DELETE /dynamicpropertyassociations({dynamicpropertyassociationid}) — deleteDynamicpropertyassociation: Delete a dynamicpropertyassociation

## dynamicpropertyinstance
- GET /dynamicpropertyinstances — listDynamicpropertyinstances: List dynamicpropertyinstances
- POST /dynamicpropertyinstances — createDynamicpropertyinstance: Create a dynamicpropertyinstance
- GET /dynamicpropertyinstances({dynamicpropertyinstanceid}) — getDynamicpropertyinstance: Retrieve a dynamicpropertyinstance
- PATCH /dynamicpropertyinstances({dynamicpropertyinstanceid}) — updateDynamicpropertyinstance: Update (or upsert) a dynamicpropertyinstance
- DELETE /dynamicpropertyinstances({dynamicpropertyinstanceid}) — deleteDynamicpropertyinstance: Delete a dynamicpropertyinstance

## dynamicpropertyoptionsetitem
- GET /dynamicpropertyoptionsetitems — listDynamicpropertyoptionsetitems: List dynamicpropertyoptionsetitems
- POST /dynamicpropertyoptionsetitems — createDynamicpropertyoptionsetitem: Create a dynamicpropertyoptionsetitem
- GET /dynamicpropertyoptionsetitems({dynamicpropertyoptionsetvalueid}) — getDynamicpropertyoptionsetitem: Retrieve a dynamicpropertyoptionsetitem
- PATCH /dynamicpropertyoptionsetitems({dynamicpropertyoptionsetvalueid}) — updateDynamicpropertyoptionsetitem: Update (or upsert) a dynamicpropertyoptionsetitem
- DELETE /dynamicpropertyoptionsetitems({dynamicpropertyoptionsetvalueid}) — deleteDynamicpropertyoptionsetitem: Delete a dynamicpropertyoptionsetitem

## elasticfileattachment
- GET /elasticfileattachments — listElasticfileattachments: List elasticfileattachments
- POST /elasticfileattachments — createElasticfileattachment: Create an elasticfileattachment
- GET /elasticfileattachments({elasticfileattachmentid}) — getElasticfileattachment: Retrieve an elasticfileattachment
- PATCH /elasticfileattachments({elasticfileattachmentid}) — updateElasticfileattachment: Update (or upsert) an elasticfileattachment
- DELETE /elasticfileattachments({elasticfileattachmentid}) — deleteElasticfileattachment: Delete an elasticfileattachment

## email
- GET /emails — listEmails: List emails
- POST /emails — createEmail: Create an email
- GET /emails({activityid}) — getEmail: Retrieve an email
- PATCH /emails({activityid}) — updateEmail: Update (or upsert) an email
- DELETE /emails({activityid}) — deleteEmail: Delete an email
- POST /emails({activityid})/Microsoft.Dynamics.CRM.DeliverImmediatePromoteEmail — deliverImmediatePromoteEmailOnEmail: DeliverImmediatePromoteEmail action
- POST /emails/Microsoft.Dynamics.CRM.DeliverIncomingEmail — deliverIncomingEmailOnEmail: DeliverIncomingEmail action
- POST /emails({activityid})/Microsoft.Dynamics.CRM.DeliverPromoteEmail — deliverPromoteEmailOnEmail: DeliverPromoteEmail action
- POST /emails({activityid})/Microsoft.Dynamics.CRM.SendEmail — sendEmailOnEmail: SendEmail action

## emailaddressconfiguration
- GET /emailaddressconfigurations — listEmailaddressconfigurations: List emailaddressconfigurations
- POST /emailaddressconfigurations — createEmailaddressconfiguration: Create an emailaddressconfiguration
- GET /emailaddressconfigurations({emailaddressconfigurationid}) — getEmailaddressconfiguration: Retrieve an emailaddressconfiguration
- PATCH /emailaddressconfigurations({emailaddressconfigurationid}) — updateEmailaddressconfiguration: Update (or upsert) an emailaddressconfiguration
- DELETE /emailaddressconfigurations({emailaddressconfigurationid}) — deleteEmailaddressconfiguration: Delete an emailaddressconfiguration

## emailserverprofile
- GET /emailserverprofiles — listEmailserverprofiles: List emailserverprofiles
- POST /emailserverprofiles — createEmailserverprofile: Create an emailserverprofile
- GET /emailserverprofiles({emailserverprofileid}) — getEmailserverprofile: Retrieve an emailserverprofile
- PATCH /emailserverprofiles({emailserverprofileid}) — updateEmailserverprofile: Update (or upsert) an emailserverprofile
- DELETE /emailserverprofiles({emailserverprofileid}) — deleteEmailserverprofile: Delete an emailserverprofile

## entitlement
- GET /entitlements — listEntitlements: List entitlements
- POST /entitlements — createEntitlement: Create an entitlement
- GET /entitlements({entitlementid}) — getEntitlement: Retrieve an entitlement
- PATCH /entitlements({entitlementid}) — updateEntitlement: Update (or upsert) an entitlement
- DELETE /entitlements({entitlementid}) — deleteEntitlement: Delete an entitlement

## entitlementchannel
- GET /entitlementchannels — listEntitlementchannels: List entitlementchannels
- POST /entitlementchannels — createEntitlementchannel: Create an entitlementchannel
- GET /entitlementchannels({entitlementchannelid}) — getEntitlementchannel: Retrieve an entitlementchannel
- PATCH /entitlementchannels({entitlementchannelid}) — updateEntitlementchannel: Update (or upsert) an entitlementchannel
- DELETE /entitlementchannels({entitlementchannelid}) — deleteEntitlementchannel: Delete an entitlementchannel

## entitlementcontacts
- GET /entitlementcontactscollection — listEntitlementcontactscollection: List entitlementcontactscollection

## entitlemententityallocationtypemapping
- GET /entitlemententityallocationtypemappings — listEntitlemententityallocationtypemappings: List entitlemententityallocationtypemappings
- POST /entitlemententityallocationtypemappings — createEntitlemententityallocationtypemapping: Create an entitlemententityallocationtypemapping
- GET /entitlemententityallocationtypemappings({entitlemententityallocationtypemappingid}) — getEntitlemententityallocationtypemapping: Retrieve an entitlemententityallocationtypemapping
- PATCH /entitlemententityallocationtypemappings({entitlemententityallocationtypemappingid}) — updateEntitlemententityallocationtypemapping: Update (or upsert) an entitlemententityallocationtypemapping
- DELETE /entitlemententityallocationtypemappings({entitlemententityallocationtypemappingid}) — deleteEntitlemententityallocationtypemapping: Delete an entitlemententityallocationtypemapping

## entitlementproducts
- GET /entitlementproductscollection — listEntitlementproductscollection: List entitlementproductscollection

## entitlementtemplate
- GET /entitlementtemplates — listEntitlementtemplates: List entitlementtemplates
- POST /entitlementtemplates — createEntitlementtemplate: Create an entitlementtemplate
- GET /entitlementtemplates({entitlementtemplateid}) — getEntitlementtemplate: Retrieve an entitlementtemplate
- PATCH /entitlementtemplates({entitlementtemplateid}) — updateEntitlementtemplate: Update (or upsert) an entitlementtemplate
- DELETE /entitlementtemplates({entitlementtemplateid}) — deleteEntitlementtemplate: Delete an entitlementtemplate

## entitlementtemplatechannel
- GET /entitlementtemplatechannels — listEntitlementtemplatechannels: List entitlementtemplatechannels
- POST /entitlementtemplatechannels — createEntitlementtemplatechannel: Create an entitlementtemplatechannel
- GET /entitlementtemplatechannels({entitlementtemplatechannelid}) — getEntitlementtemplatechannel: Retrieve an entitlementtemplatechannel
- PATCH /entitlementtemplatechannels({entitlementtemplatechannelid}) — updateEntitlementtemplatechannel: Update (or upsert) an entitlementtemplatechannel
- DELETE /entitlementtemplatechannels({entitlementtemplatechannelid}) — deleteEntitlementtemplatechannel: Delete an entitlementtemplatechannel

## entitlementtemplateproducts
- GET /entitlementtemplateproductscollection — listEntitlementtemplateproductscollection: List entitlementtemplateproductscollection

## entity
- GET /entities — listEntities: List entities

## entityanalyticsconfig
- GET /entityanalyticsconfigs — listEntityanalyticsconfigs: List entityanalyticsconfigs
- POST /entityanalyticsconfigs — createEntityanalyticsconfig: Create an entityanalyticsconfig
- GET /entityanalyticsconfigs({entityanalyticsconfigid}) — getEntityanalyticsconfig: Retrieve an entityanalyticsconfig
- PATCH /entityanalyticsconfigs({entityanalyticsconfigid}) — updateEntityanalyticsconfig: Update (or upsert) an entityanalyticsconfig
- DELETE /entityanalyticsconfigs({entityanalyticsconfigid}) — deleteEntityanalyticsconfig: Delete an entityanalyticsconfig

## entityclusterconfig
- GET /entityclusterconfigs — listEntityclusterconfigs: List entityclusterconfigs
- POST /entityclusterconfigs — createEntityclusterconfig: Create an entityclusterconfig
- GET /entityclusterconfigs({entityclusterconfigid}) — getEntityclusterconfig: Retrieve an entityclusterconfig
- PATCH /entityclusterconfigs({entityclusterconfigid}) — updateEntityclusterconfig: Update (or upsert) an entityclusterconfig
- DELETE /entityclusterconfigs({entityclusterconfigid}) — deleteEntityclusterconfig: Delete an entityclusterconfig

## entitydataprovider
- GET /entitydataproviders — listEntitydataproviders: List entitydataproviders
- POST /entitydataproviders — createEntitydataprovider: Create an entitydataprovider
- GET /entitydataproviders({entitydataproviderid}) — getEntitydataprovider: Retrieve an entitydataprovider
- PATCH /entitydataproviders({entitydataproviderid}) — updateEntitydataprovider: Update (or upsert) an entitydataprovider
- DELETE /entitydataproviders({entitydataproviderid}) — deleteEntitydataprovider: Delete an entitydataprovider

## entityimageconfig
- GET /entityimageconfigs — listEntityimageconfigs: List entityimageconfigs
- POST /entityimageconfigs — createEntityimageconfig: Create an entityimageconfig
- GET /entityimageconfigs({entityimageconfigid}) — getEntityimageconfig: Retrieve an entityimageconfig
- PATCH /entityimageconfigs({entityimageconfigid}) — updateEntityimageconfig: Update (or upsert) an entityimageconfig
- DELETE /entityimageconfigs({entityimageconfigid}) — deleteEntityimageconfig: Delete an entityimageconfig

## entitykey
- GET /entitykeys — listEntitykeys: List entitykeys

## entityrecordfilter
- GET /entityrecordfilters — listEntityrecordfilters: List entityrecordfilters
- POST /entityrecordfilters — createEntityrecordfilter: Create an entityrecordfilter
- GET /entityrecordfilters({entityrecordfilterid}) — getEntityrecordfilter: Retrieve an entityrecordfilter
- PATCH /entityrecordfilters({entityrecordfilterid}) — updateEntityrecordfilter: Update (or upsert) an entityrecordfilter
- DELETE /entityrecordfilters({entityrecordfilterid}) — deleteEntityrecordfilter: Delete an entityrecordfilter

## entityrelationship
- GET /entityrelationships — listEntityrelationships: List entityrelationships

## entitystorageprofile
- GET /entitystorageprofiles — listEntitystorageprofiles: List entitystorageprofiles
- POST /entitystorageprofiles — createEntitystorageprofile: Create an entitystorageprofile
- GET /entitystorageprofiles({entitystorageprofileid}) — getEntitystorageprofile: Retrieve an entitystorageprofile
- PATCH /entitystorageprofiles({entitystorageprofileid}) — updateEntitystorageprofile: Update (or upsert) an entitystorageprofile
- DELETE /entitystorageprofiles({entitystorageprofileid}) — deleteEntitystorageprofile: Delete an entitystorageprofile

## environmentvariabledefinition
- GET /environmentvariabledefinitions — listEnvironmentvariabledefinitions: List environmentvariabledefinitions
- POST /environmentvariabledefinitions — createEnvironmentvariabledefinition: Create an environmentvariabledefinition
- GET /environmentvariabledefinitions({environmentvariabledefinitionid}) — getEnvironmentvariabledefinition: Retrieve an environmentvariabledefinition
- PATCH /environmentvariabledefinitions({environmentvariabledefinitionid}) — updateEnvironmentvariabledefinition: Update (or upsert) an environmentvariabledefinition
- DELETE /environmentvariabledefinitions({environmentvariabledefinitionid}) — deleteEnvironmentvariabledefinition: Delete an environmentvariabledefinition

## environmentvariablevalue
- GET /environmentvariablevalues — listEnvironmentvariablevalues: List environmentvariablevalues
- POST /environmentvariablevalues — createEnvironmentvariablevalue: Create an environmentvariablevalue
- GET /environmentvariablevalues({environmentvariablevalueid}) — getEnvironmentvariablevalue: Retrieve an environmentvariablevalue
- PATCH /environmentvariablevalues({environmentvariablevalueid}) — updateEnvironmentvariablevalue: Update (or upsert) an environmentvariablevalue
- DELETE /environmentvariablevalues({environmentvariablevalueid}) — deleteEnvironmentvariablevalue: Delete an environmentvariablevalue

## equipment
- GET /equipments — listEquipments: List equipments
- POST /equipments — createEquipment: Create an equipment
- GET /equipments({equipmentid}) — getEquipment: Retrieve an equipment
- PATCH /equipments({equipmentid}) — updateEquipment: Update (or upsert) an equipment
- DELETE /equipments({equipmentid}) — deleteEquipment: Delete an equipment

## eventexpanderbreadcrumb
- GET /eventexpanderbreadcrumbs — listEventexpanderbreadcrumbs: List eventexpanderbreadcrumbs
- POST /eventexpanderbreadcrumbs — createEventexpanderbreadcrumb: Create an eventexpanderbreadcrumb
- GET /eventexpanderbreadcrumbs({eventexpanderbreadcrumbid}) — getEventexpanderbreadcrumb: Retrieve an eventexpanderbreadcrumb
- PATCH /eventexpanderbreadcrumbs({eventexpanderbreadcrumbid}) — updateEventexpanderbreadcrumb: Update (or upsert) an eventexpanderbreadcrumb
- DELETE /eventexpanderbreadcrumbs({eventexpanderbreadcrumbid}) — deleteEventexpanderbreadcrumb: Delete an eventexpanderbreadcrumb

## exchangesyncidmapping
- GET /exchangesyncidmappings — listExchangesyncidmappings: List exchangesyncidmappings
- POST /exchangesyncidmappings — createExchangesyncidmapping: Create an exchangesyncidmapping
- GET /exchangesyncidmappings({exchangesyncidmappingid}) — getExchangesyncidmapping: Retrieve an exchangesyncidmapping
- PATCH /exchangesyncidmappings({exchangesyncidmappingid}) — updateExchangesyncidmapping: Update (or upsert) an exchangesyncidmapping
- DELETE /exchangesyncidmappings({exchangesyncidmappingid}) — deleteExchangesyncidmapping: Delete an exchangesyncidmapping

## expiredprocess
- GET /expiredprocesses — listExpiredprocesses: List expiredprocesses
- POST /expiredprocesses — createExpiredprocess: Create an expiredprocess
- GET /expiredprocesses({businessprocessflowinstanceid}) — getExpiredprocess: Retrieve an expiredprocess
- PATCH /expiredprocesses({businessprocessflowinstanceid}) — updateExpiredprocess: Update (or upsert) an expiredprocess
- DELETE /expiredprocesses({businessprocessflowinstanceid}) — deleteExpiredprocess: Delete an expiredprocess

## exportedexcel
- GET /exportedexcels — listExportedexcels: List exportedexcels
- POST /exportedexcels — createExportedexcel: Create an exportedexcel
- GET /exportedexcels({exportedexcelid}) — getExportedexcel: Retrieve an exportedexcel
- PATCH /exportedexcels({exportedexcelid}) — updateExportedexcel: Update (or upsert) an exportedexcel
- DELETE /exportedexcels({exportedexcelid}) — deleteExportedexcel: Delete an exportedexcel

## exportsolutionupload
- GET /exportsolutionuploads — listExportsolutionuploads: List exportsolutionuploads
- POST /exportsolutionuploads — createExportsolutionupload: Create an exportsolutionupload
- GET /exportsolutionuploads({exportsolutionuploadid}) — getExportsolutionupload: Retrieve an exportsolutionupload
- PATCH /exportsolutionuploads({exportsolutionuploadid}) — updateExportsolutionupload: Update (or upsert) an exportsolutionupload
- DELETE /exportsolutionuploads({exportsolutionuploadid}) — deleteExportsolutionupload: Delete an exportsolutionupload

## fabricaiskill
- GET /fabricaiskills — listFabricaiskills: List fabricaiskills
- POST /fabricaiskills — createFabricaiskill: Create a fabricaiskill
- GET /fabricaiskills({fabricaiskillid}) — getFabricaiskill: Retrieve a fabricaiskill
- PATCH /fabricaiskills({fabricaiskillid}) — updateFabricaiskill: Update (or upsert) a fabricaiskill
- DELETE /fabricaiskills({fabricaiskillid}) — deleteFabricaiskill: Delete a fabricaiskill

## fax
- GET /faxes — listFaxes: List faxes
- POST /faxes — createFax: Create a fax
- GET /faxes({activityid}) — getFax: Retrieve a fax
- PATCH /faxes({activityid}) — updateFax: Update (or upsert) a fax
- DELETE /faxes({activityid}) — deleteFax: Delete a fax

## featurecontrolsetting
- GET /featurecontrolsettings — listFeaturecontrolsettings: List featurecontrolsettings
- POST /featurecontrolsettings — createFeaturecontrolsetting: Create a featurecontrolsetting
- GET /featurecontrolsettings({featurecontrolsettingid}) — getFeaturecontrolsetting: Retrieve a featurecontrolsetting
- PATCH /featurecontrolsettings({featurecontrolsettingid}) — updateFeaturecontrolsetting: Update (or upsert) a featurecontrolsetting
- DELETE /featurecontrolsettings({featurecontrolsettingid}) — deleteFeaturecontrolsetting: Delete a featurecontrolsetting

## federatedknowledgeconfiguration
- GET /federatedknowledgeconfigurations — listFederatedknowledgeconfigurations: List federatedknowledgeconfigurations
- POST /federatedknowledgeconfigurations — createFederatedknowledgeconfiguration: Create a federatedknowledgeconfiguration
- GET /federatedknowledgeconfigurations({federatedknowledgeconfigurationid}) — getFederatedknowledgeconfiguration: Retrieve a federatedknowledgeconfiguration
- PATCH /federatedknowledgeconfigurations({federatedknowledgeconfigurationid}) — updateFederatedknowledgeconfiguration: Update (or upsert) a federatedknowledgeconfiguration
- DELETE /federatedknowledgeconfigurations({federatedknowledgeconfigurationid}) — deleteFederatedknowledgeconfiguration: Delete a federatedknowledgeconfiguration

## federatedknowledgeentityconfiguration
- GET /federatedknowledgeentityconfigurations — listFederatedknowledgeentityconfigurations: List federatedknowledgeentityconfigurations
- POST /federatedknowledgeentityconfigurations — createFederatedknowledgeentityconfiguration: Create a federatedknowledgeentityconfiguration
- GET /federatedknowledgeentityconfigurations({federatedknowledgeentityconfigurationid}) — getFederatedknowledgeentityconfiguration: Retrieve a federatedknowledgeentityconfiguration
- PATCH /federatedknowledgeentityconfigurations({federatedknowledgeentityconfigurationid}) — updateFederatedknowledgeentityconfiguration: Update (or upsert) a federatedknowledgeentityconfiguration
- DELETE /federatedknowledgeentityconfigurations({federatedknowledgeentityconfigurationid}) — deleteFederatedknowledgeentityconfiguration: Delete a federatedknowledgeentityconfiguration

## feedback
- GET /feedback — listFeedback: List feedback
- POST /feedback — createFeedback: Create a feedback
- GET /feedback({feedbackid}) — getFeedback: Retrieve a feedback
- PATCH /feedback({feedbackid}) — updateFeedback: Update (or upsert) a feedback
- DELETE /feedback({feedbackid}) — deleteFeedback: Delete a feedback

## fieldpermission
- GET /fieldpermissions — listFieldpermissions: List fieldpermissions
- POST /fieldpermissions — createFieldpermission: Create a fieldpermission
- GET /fieldpermissions({fieldpermissionid}) — getFieldpermission: Retrieve a fieldpermission
- PATCH /fieldpermissions({fieldpermissionid}) — updateFieldpermission: Update (or upsert) a fieldpermission
- DELETE /fieldpermissions({fieldpermissionid}) — deleteFieldpermission: Delete a fieldpermission

## fieldsecurityprofile
- GET /fieldsecurityprofiles — listFieldsecurityprofiles: List fieldsecurityprofiles
- POST /fieldsecurityprofiles — createFieldsecurityprofile: Create a fieldsecurityprofile
- GET /fieldsecurityprofiles({fieldsecurityprofileid}) — getFieldsecurityprofile: Retrieve a fieldsecurityprofile
- PATCH /fieldsecurityprofiles({fieldsecurityprofileid}) — updateFieldsecurityprofile: Update (or upsert) a fieldsecurityprofile
- DELETE /fieldsecurityprofiles({fieldsecurityprofileid}) — deleteFieldsecurityprofile: Delete a fieldsecurityprofile

## fixedmonthlyfiscalcalendar
- GET /fixedmonthlyfiscalcalendars — listFixedmonthlyfiscalcalendars: List fixedmonthlyfiscalcalendars
- POST /fixedmonthlyfiscalcalendars — createFixedmonthlyfiscalcalendar: Create a fixedmonthlyfiscalcalendar
- GET /fixedmonthlyfiscalcalendars({userfiscalcalendarid}) — getFixedmonthlyfiscalcalendar: Retrieve a fixedmonthlyfiscalcalendar
- PATCH /fixedmonthlyfiscalcalendars({userfiscalcalendarid}) — updateFixedmonthlyfiscalcalendar: Update (or upsert) a fixedmonthlyfiscalcalendar
- DELETE /fixedmonthlyfiscalcalendars({userfiscalcalendarid}) — deleteFixedmonthlyfiscalcalendar: Delete a fixedmonthlyfiscalcalendar

## flowaggregation
- GET /flowaggregations — listFlowaggregations: List flowaggregations
- POST /flowaggregations — createFlowaggregation: Create a flowaggregation
- GET /flowaggregations({flowaggregationid}) — getFlowaggregation: Retrieve a flowaggregation
- PATCH /flowaggregations({flowaggregationid}) — updateFlowaggregation: Update (or upsert) a flowaggregation
- DELETE /flowaggregations({flowaggregationid}) — deleteFlowaggregation: Delete a flowaggregation

## flowcapacityassignment
- GET /flowcapacityassignments — listFlowcapacityassignments: List flowcapacityassignments
- POST /flowcapacityassignments — createFlowcapacityassignment: Create a flowcapacityassignment
- GET /flowcapacityassignments({flowcapacityassignmentid}) — getFlowcapacityassignment: Retrieve a flowcapacityassignment
- PATCH /flowcapacityassignments({flowcapacityassignmentid}) — updateFlowcapacityassignment: Update (or upsert) a flowcapacityassignment
- DELETE /flowcapacityassignments({flowcapacityassignmentid}) — deleteFlowcapacityassignment: Delete a flowcapacityassignment

## flowcredentialapplication
- GET /flowcredentialapplications — listFlowcredentialapplications: List flowcredentialapplications
- POST /flowcredentialapplications — createFlowcredentialapplication: Create a flowcredentialapplication
- GET /flowcredentialapplications({flowcredentialapplicationid}) — getFlowcredentialapplication: Retrieve a flowcredentialapplication
- PATCH /flowcredentialapplications({flowcredentialapplicationid}) — updateFlowcredentialapplication: Update (or upsert) a flowcredentialapplication
- DELETE /flowcredentialapplications({flowcredentialapplicationid}) — deleteFlowcredentialapplication: Delete a flowcredentialapplication

## flowevent
- GET /flowevents — listFlowevents: List flowevents
- POST /flowevents — createFlowevent: Create a flowevent
- GET /flowevents({floweventid}) — getFlowevent: Retrieve a flowevent
- PATCH /flowevents({floweventid}) — updateFlowevent: Update (or upsert) a flowevent
- DELETE /flowevents({floweventid}) — deleteFlowevent: Delete a flowevent

## flowgroup
- GET /flowgroups — listFlowgroups: List flowgroups
- POST /flowgroups — createFlowgroup: Create a flowgroup
- GET /flowgroups({flowgroupid}) — getFlowgroup: Retrieve a flowgroup
- PATCH /flowgroups({flowgroupid}) — updateFlowgroup: Update (or upsert) a flowgroup
- DELETE /flowgroups({flowgroupid}) — deleteFlowgroup: Delete a flowgroup
- POST /flowgroups({flowgroupid})/Microsoft.Dynamics.CRM.RemoveFlowFromFlowGroup — removeFlowFromFlowGroupOnFlowgroup: RemoveFlowFromFlowGroup action
- GET /flowgroups({flowgroupid})/Microsoft.Dynamics.CRM.ListFlowsInFlowGroup() — listFlowsInFlowGroupOnFlowgroup: ListFlowsInFlowGroup function

## flowlog
- GET /flowlogs — listFlowlogs: List flowlogs
- POST /flowlogs — createFlowlog: Create a flowlog
- GET /flowlogs({flowlogid}) — getFlowlog: Retrieve a flowlog
- PATCH /flowlogs({flowlogid}) — updateFlowlog: Update (or upsert) a flowlog
- DELETE /flowlogs({flowlogid}) — deleteFlowlog: Delete a flowlog

## flowmachine
- GET /flowmachines — listFlowmachines: List flowmachines
- POST /flowmachines — createFlowmachine: Create a flowmachine
- GET /flowmachines({flowmachineid}) — getFlowmachine: Retrieve a flowmachine
- PATCH /flowmachines({flowmachineid}) — updateFlowmachine: Update (or upsert) a flowmachine
- DELETE /flowmachines({flowmachineid}) — deleteFlowmachine: Delete a flowmachine
- POST /flowmachines({flowmachineid})/Microsoft.Dynamics.CRM.LeaveGroup — leaveGroupOnFlowmachine: LeaveGroup action
- POST /flowmachines({flowmachineid})/Microsoft.Dynamics.CRM.RestartHostedMachine — restartHostedMachineOnFlowmachine: RestartHostedMachine action

## flowmachinegroup
- GET /flowmachinegroups — listFlowmachinegroups: List flowmachinegroups
- POST /flowmachinegroups — createFlowmachinegroup: Create a flowmachinegroup
- GET /flowmachinegroups({flowmachinegroupid}) — getFlowmachinegroup: Retrieve a flowmachinegroup
- PATCH /flowmachinegroups({flowmachinegroupid}) — updateFlowmachinegroup: Update (or upsert) a flowmachinegroup
- DELETE /flowmachinegroups({flowmachinegroupid}) — deleteFlowmachinegroup: Delete a flowmachinegroup
- POST /flowmachinegroups({flowmachinegroupid})/Microsoft.Dynamics.CRM.CreateFlowCredentialApplication — createFlowCredentialApplicationOnFlowmachinegroup: CreateFlowCredentialApplication action
- POST /flowmachinegroups({flowmachinegroupid})/Microsoft.Dynamics.CRM.DeleteFlowMachineGroup — deleteFlowMachineGroupOnFlowmachinegroup: DeleteFlowMachineGroup action
- POST /flowmachinegroups({flowmachinegroupid})/Microsoft.Dynamics.CRM.GetPublicKey — getPublicKeyOnFlowmachinegroup: GetPublicKey action
- POST /flowmachinegroups({flowmachinegroupid})/Microsoft.Dynamics.CRM.RotateGroupKey — rotateGroupKeyOnFlowmachinegroup: RotateGroupKey action
- POST /flowmachinegroups({flowmachinegroupid})/Microsoft.Dynamics.CRM.UpdateAccountCredentials — updateAccountCredentialsOnFlowmachinegroup: UpdateAccountCredentials action

## flowmachineimage
- GET /flowmachineimages — listFlowmachineimages: List flowmachineimages
- POST /flowmachineimages — createFlowmachineimage: Create a flowmachineimage
- GET /flowmachineimages({flowmachineimageid}) — getFlowmachineimage: Retrieve a flowmachineimage
- PATCH /flowmachineimages({flowmachineimageid}) — updateFlowmachineimage: Update (or upsert) a flowmachineimage
- DELETE /flowmachineimages({flowmachineimageid}) — deleteFlowmachineimage: Delete a flowmachineimage

## flowmachineimageversion
- GET /flowmachineimageversions — listFlowmachineimageversions: List flowmachineimageversions
- POST /flowmachineimageversions — createFlowmachineimageversion: Create a flowmachineimageversion
- GET /flowmachineimageversions({flowmachineimageversionid}) — getFlowmachineimageversion: Retrieve a flowmachineimageversion
- PATCH /flowmachineimageversions({flowmachineimageversionid}) — updateFlowmachineimageversion: Update (or upsert) a flowmachineimageversion
- DELETE /flowmachineimageversions({flowmachineimageversionid}) — deleteFlowmachineimageversion: Delete a flowmachineimageversion

## flowmachinenetwork
- GET /flowmachinenetworks — listFlowmachinenetworks: List flowmachinenetworks
- POST /flowmachinenetworks — createFlowmachinenetwork: Create a flowmachinenetwork
- GET /flowmachinenetworks({flowmachinenetworkid}) — getFlowmachinenetwork: Retrieve a flowmachinenetwork
- PATCH /flowmachinenetworks({flowmachinenetworkid}) — updateFlowmachinenetwork: Update (or upsert) a flowmachinenetwork
- DELETE /flowmachinenetworks({flowmachinenetworkid}) — deleteFlowmachinenetwork: Delete a flowmachinenetwork
- POST /flowmachinenetworks/Microsoft.Dynamics.CRM.CreateFlowMachineNetwork — createFlowMachineNetworkOnFlowmachinenetwork: CreateFlowMachineNetwork action
- POST /flowmachinenetworks({flowmachinenetworkid})/Microsoft.Dynamics.CRM.UpdateFlowMachineNetwork — updateFlowMachineNetworkOnFlowmachinenetwork: UpdateFlowMachineNetwork action

## flowrun
- GET /flowruns — listFlowruns: List flowruns
- POST /flowruns — createFlowrun: Create a flowrun
- GET /flowruns({flowrunid}) — getFlowrun: Retrieve a flowrun
- PATCH /flowruns({flowrunid}) — updateFlowrun: Update (or upsert) a flowrun
- DELETE /flowruns({flowrunid}) — deleteFlowrun: Delete a flowrun

## flowsession
- GET /flowsessions — listFlowsessions: List flowsessions
- POST /flowsessions — createFlowsession: Create a flowsession
- GET /flowsessions({flowsessionid}) — getFlowsession: Retrieve a flowsession
- PATCH /flowsessions({flowsessionid}) — updateFlowsession: Update (or upsert) a flowsession
- DELETE /flowsessions({flowsessionid}) — deleteFlowsession: Delete a flowsession
- POST /flowsessions({flowsessionid})/Microsoft.Dynamics.CRM.CancelDesktopFlowRun — cancelDesktopFlowRunOnFlowsession: CancelDesktopFlowRun action
- POST /flowsessions({flowsessionid})/Microsoft.Dynamics.CRM.TriggerDesktopFlowRunCallback — triggerDesktopFlowRunCallbackOnFlowsession: TriggerDesktopFlowRunCallback action

## flowsessionbinary
- GET /flowsessionbinaries — listFlowsessionbinaries: List flowsessionbinaries
- POST /flowsessionbinaries — createFlowsessionbinary: Create a flowsessionbinary
- GET /flowsessionbinaries({flowsessionbinaryid}) — getFlowsessionbinary: Retrieve a flowsessionbinary
- PATCH /flowsessionbinaries({flowsessionbinaryid}) — updateFlowsessionbinary: Update (or upsert) a flowsessionbinary
- DELETE /flowsessionbinaries({flowsessionbinaryid}) — deleteFlowsessionbinary: Delete a flowsessionbinary

## flowtestsession
- GET /flowtestsessions — listFlowtestsessions: List flowtestsessions
- POST /flowtestsessions — createFlowtestsession: Create a flowtestsession
- GET /flowtestsessions({flowtestsessionid}) — getFlowtestsession: Retrieve a flowtestsession
- PATCH /flowtestsessions({flowtestsessionid}) — updateFlowtestsession: Update (or upsert) a flowtestsession
- DELETE /flowtestsessions({flowtestsessionid}) — deleteFlowtestsession: Delete a flowtestsession

## flowtrigger
- GET /flowtriggers — listFlowtriggers: List flowtriggers
- POST /flowtriggers — createFlowtrigger: Create a flowtrigger
- GET /flowtriggers({flowtriggerid}) — getFlowtrigger: Retrieve a flowtrigger
- PATCH /flowtriggers({flowtriggerid}) — updateFlowtrigger: Update (or upsert) a flowtrigger
- DELETE /flowtriggers({flowtriggerid}) — deleteFlowtrigger: Delete a flowtrigger
- GET /flowtriggers/Microsoft.Dynamics.CRM.GetNextRuns(connectionReferenceIds=@connectionReferenceIds,workflowIds=@workflowIds,runCount=@runCount,startTime=@startTime,triggerIds=@triggerIds) — getNextRunsOnFlowtrigger: GetNextRuns function
- GET /flowtriggers({flowtriggerid})/Microsoft.Dynamics.CRM.GetNextRunsForFlowTrigger() — getNextRunsForFlowTriggerOnFlowtrigger: GetNextRunsForFlowTrigger function

## flowtriggerinstance
- GET /flowtriggerinstances — listFlowtriggerinstances: List flowtriggerinstances
- POST /flowtriggerinstances — createFlowtriggerinstance: Create a flowtriggerinstance
- GET /flowtriggerinstances({flowtriggerinstanceid}) — getFlowtriggerinstance: Retrieve a flowtriggerinstance
- PATCH /flowtriggerinstances({flowtriggerinstanceid}) — updateFlowtriggerinstance: Update (or upsert) a flowtriggerinstance
- DELETE /flowtriggerinstances({flowtriggerinstanceid}) — deleteFlowtriggerinstance: Delete a flowtriggerinstance

## fxexpression
- GET /fxexpressions — listFxexpressions: List fxexpressions
- POST /fxexpressions — createFxexpression: Create a fxexpression
- GET /fxexpressions({fxexpressionid}) — getFxexpression: Retrieve a fxexpression
- PATCH /fxexpressions({fxexpressionid}) — updateFxexpression: Update (or upsert) a fxexpression
- DELETE /fxexpressions({fxexpressionid}) — deleteFxexpression: Delete a fxexpression

## gitbranch
- GET /gitbranches — listGitbranches: List gitbranches
- POST /gitbranches — createGitbranch: Create a gitbranch
- GET /gitbranches({gitbranchid}) — getGitbranch: Retrieve a gitbranch
- PATCH /gitbranches({gitbranchid}) — updateGitbranch: Update (or upsert) a gitbranch
- DELETE /gitbranches({gitbranchid}) — deleteGitbranch: Delete a gitbranch

## gitconfigurationretrievaldatasource
- GET /gitconfigurationretrievaldatasources — listGitconfigurationretrievaldatasources: List gitconfigurationretrievaldatasources
- POST /gitconfigurationretrievaldatasources — createGitconfigurationretrievaldatasource: Create a gitconfigurationretrievaldatasource
- GET /gitconfigurationretrievaldatasources({gitconfigurationretrievaldatasourceid}) — getGitconfigurationretrievaldatasource: Retrieve a gitconfigurationretrievaldatasource
- PATCH /gitconfigurationretrievaldatasources({gitconfigurationretrievaldatasourceid}) — updateGitconfigurationretrievaldatasource: Update (or upsert) a gitconfigurationretrievaldatasource
- DELETE /gitconfigurationretrievaldatasources({gitconfigurationretrievaldatasourceid}) — deleteGitconfigurationretrievaldatasource: Delete a gitconfigurationretrievaldatasource

## githubappconfig
- GET /githubappconfigs — listGithubappconfigs: List githubappconfigs
- POST /githubappconfigs — createGithubappconfig: Create a githubappconfig
- GET /githubappconfigs({githubappconfigid}) — getGithubappconfig: Retrieve a githubappconfig
- PATCH /githubappconfigs({githubappconfigid}) — updateGithubappconfig: Update (or upsert) a githubappconfig
- DELETE /githubappconfigs({githubappconfigid}) — deleteGithubappconfig: Delete a githubappconfig

## gitorganization
- GET /gitorganizations — listGitorganizations: List gitorganizations
- POST /gitorganizations — createGitorganization: Create a gitorganization
- GET /gitorganizations({gitorganizationid}) — getGitorganization: Retrieve a gitorganization
- PATCH /gitorganizations({gitorganizationid}) — updateGitorganization: Update (or upsert) a gitorganization
- DELETE /gitorganizations({gitorganizationid}) — deleteGitorganization: Delete a gitorganization

## gitproject
- GET /gitprojects — listGitprojects: List gitprojects
- POST /gitprojects — createGitproject: Create a gitproject
- GET /gitprojects({gitprojectid}) — getGitproject: Retrieve a gitproject
- PATCH /gitprojects({gitprojectid}) — updateGitproject: Update (or upsert) a gitproject
- DELETE /gitprojects({gitprojectid}) — deleteGitproject: Delete a gitproject

## gitrepository
- GET /gitrepositories — listGitrepositories: List gitrepositories
- POST /gitrepositories — createGitrepository: Create a gitrepository
- GET /gitrepositories({gitrepositoryid}) — getGitrepository: Retrieve a gitrepository
- PATCH /gitrepositories({gitrepositoryid}) — updateGitrepository: Update (or upsert) a gitrepository
- DELETE /gitrepositories({gitrepositoryid}) — deleteGitrepository: Delete a gitrepository

## goal
- GET /goals — listGoals: List goals
- POST /goals — createGoal: Create a goal
- GET /goals({goalid}) — getGoal: Retrieve a goal
- PATCH /goals({goalid}) — updateGoal: Update (or upsert) a goal
- DELETE /goals({goalid}) — deleteGoal: Delete a goal
- POST /goals({goalid})/Microsoft.Dynamics.CRM.Recalculate — recalculateOnGoal: Recalculate action

## goalrollupquery
- GET /goalrollupqueries — listGoalrollupqueries: List goalrollupqueries
- POST /goalrollupqueries — createGoalrollupquery: Create a goalrollupquery
- GET /goalrollupqueries({goalrollupqueryid}) — getGoalrollupquery: Retrieve a goalrollupquery
- PATCH /goalrollupqueries({goalrollupqueryid}) — updateGoalrollupquery: Update (or upsert) a goalrollupquery
- DELETE /goalrollupqueries({goalrollupqueryid}) — deleteGoalrollupquery: Delete a goalrollupquery

## governanceconfiguration
- GET /governanceconfigurations — listGovernanceconfigurations: List governanceconfigurations
- POST /governanceconfigurations — createGovernanceconfiguration: Create a governanceconfiguration
- GET /governanceconfigurations({governanceconfigurationid}) — getGovernanceconfiguration: Retrieve a governanceconfiguration
- PATCH /governanceconfigurations({governanceconfigurationid}) — updateGovernanceconfiguration: Update (or upsert) a governanceconfiguration
- DELETE /governanceconfigurations({governanceconfigurationid}) — deleteGovernanceconfiguration: Delete a governanceconfiguration

## import
- GET /imports — listImports: List imports
- POST /imports — createImport: Create an import
- GET /imports({importid}) — getImport: Retrieve an import
- PATCH /imports({importid}) — updateImport: Update (or upsert) an import
- DELETE /imports({importid}) — deleteImport: Delete an import
- POST /imports({importid})/Microsoft.Dynamics.CRM.ImportRecordsImport — importRecordsImportOnImport: ImportRecordsImport action
- POST /imports({importid})/Microsoft.Dynamics.CRM.ParseImport — parseImportOnImport: ParseImport action

## importentitymapping
- GET /importentitymappings — listImportentitymappings: List importentitymappings
- POST /importentitymappings — createImportentitymapping: Create an importentitymapping
- GET /importentitymappings({importentitymappingid}) — getImportentitymapping: Retrieve an importentitymapping
- DELETE /importentitymappings({importentitymappingid}) — deleteImportentitymapping: Delete an importentitymapping

## importfile
- GET /importfiles — listImportfiles: List importfiles
- POST /importfiles — createImportfile: Create an importfile
- GET /importfiles({importfileid}) — getImportfile: Retrieve an importfile
- PATCH /importfiles({importfileid}) — updateImportfile: Update (or upsert) an importfile
- DELETE /importfiles({importfileid}) — deleteImportfile: Delete an importfile
- GET /importfiles({importfileid})/Microsoft.Dynamics.CRM.GetDistinctValuesImportFile(columnNumber=@columnNumber,pageNumber=@pageNumber,recordsPerPage=@recordsPerPage) — getDistinctValuesImportFileOnImportfile: GetDistinctValuesImportFile function
- GET /importfiles({importfileid})/Microsoft.Dynamics.CRM.GetHeaderColumnsImportFile() — getHeaderColumnsImportFileOnImportfile: GetHeaderColumnsImportFile function

## importjob
- GET /importjobs — listImportjobs: List importjobs
- POST /importjobs — createImportjob: Create an importjob
- GET /importjobs({importjobid}) — getImportjob: Retrieve an importjob
- PATCH /importjobs({importjobid}) — updateImportjob: Update (or upsert) an importjob
- DELETE /importjobs({importjobid}) — deleteImportjob: Delete an importjob

## importlog
- GET /importlogs — listImportlogs: List importlogs
- GET /importlogs({importlogid}) — getImportlog: Retrieve an importlog

## importmap
- GET /importmaps — listImportmaps: List importmaps
- POST /importmaps — createImportmap: Create an importmap
- GET /importmaps({importmapid}) — getImportmap: Retrieve an importmap
- PATCH /importmaps({importmapid}) — updateImportmap: Update (or upsert) an importmap
- DELETE /importmaps({importmapid}) — deleteImportmap: Delete an importmap
- POST /importmaps({importmapid})/Microsoft.Dynamics.CRM.ExportMappingsImportMap — exportMappingsImportMapOnImportmap: ExportMappingsImportMap action

## incident
- GET /incidents — listIncidents: List incidents
- POST /incidents — createIncident: Create an incident
- GET /incidents({incidentid}) — getIncident: Retrieve an incident
- PATCH /incidents({incidentid}) — updateIncident: Update (or upsert) an incident
- DELETE /incidents({incidentid}) — deleteIncident: Delete an incident

## incidentknowledgebaserecord
- GET /incidentknowledgebaserecords — listIncidentknowledgebaserecords: List incidentknowledgebaserecords

## incidentresolution
- GET /incidentresolutions — listIncidentresolutions: List incidentresolutions
- POST /incidentresolutions — createIncidentresolution: Create an incidentresolution
- GET /incidentresolutions({activityid}) — getIncidentresolution: Retrieve an incidentresolution
- PATCH /incidentresolutions({activityid}) — updateIncidentresolution: Update (or upsert) an incidentresolution
- DELETE /incidentresolutions({activityid}) — deleteIncidentresolution: Delete an incidentresolution

## indexedtrait
- GET /indexedtraits — listIndexedtraits: List indexedtraits
- POST /indexedtraits — createIndexedtrait: Create an indexedtrait
- GET /indexedtraits({indexedtraitid}) — getIndexedtrait: Retrieve an indexedtrait
- PATCH /indexedtraits({indexedtraitid}) — updateIndexedtrait: Update (or upsert) an indexedtrait
- DELETE /indexedtraits({indexedtraitid}) — deleteIndexedtrait: Delete an indexedtrait

## interactionforemail
- GET /interactionforemails — listInteractionforemails: List interactionforemails
- DELETE /interactionforemails({interactionforemailid}) — deleteInteractionforemail: Delete an interactionforemail

## invaliddependency
- GET /invaliddependencies — listInvaliddependencies: List invaliddependencies
- GET /invaliddependencies({invaliddependencyid}) — getInvaliddependency: Retrieve an invaliddependency

## invoice
- GET /invoices — listInvoices: List invoices
- POST /invoices — createInvoice: Create an invoice
- GET /invoices({invoiceid}) — getInvoice: Retrieve an invoice
- PATCH /invoices({invoiceid}) — updateInvoice: Update (or upsert) an invoice
- DELETE /invoices({invoiceid}) — deleteInvoice: Delete an invoice

## invoicedetail
- GET /invoicedetails — listInvoicedetails: List invoicedetails
- POST /invoicedetails — createInvoicedetail: Create an invoicedetail
- GET /invoicedetails({invoicedetailid}) — getInvoicedetail: Retrieve an invoicedetail
- PATCH /invoicedetails({invoicedetailid}) — updateInvoicedetail: Update (or upsert) an invoicedetail
- DELETE /invoicedetails({invoicedetailid}) — deleteInvoicedetail: Delete an invoicedetail

## kbarticle
- GET /kbarticles — listKbarticles: List kbarticles
- POST /kbarticles — createKbarticle: Create a kbarticle
- GET /kbarticles({kbarticleid}) — getKbarticle: Retrieve a kbarticle
- PATCH /kbarticles({kbarticleid}) — updateKbarticle: Update (or upsert) a kbarticle
- DELETE /kbarticles({kbarticleid}) — deleteKbarticle: Delete a kbarticle
- GET /kbarticles/Microsoft.Dynamics.CRM.SearchByBodyKbArticle(SearchText=@SearchText,Subject=@Subject,UseInflection=@UseInflection) — searchByBodyKbArticleOnKbarticle: SearchByBodyKbArticle function
- GET /kbarticles/Microsoft.Dynamics.CRM.SearchByKeywordsKbArticle(SearchText=@SearchText,Subject=@Subject,UseInflection=@UseInflection) — searchByKeywordsKbArticleOnKbarticle: SearchByKeywordsKbArticle function
- GET /kbarticles/Microsoft.Dynamics.CRM.SearchByTitleKbArticle(SearchText=@SearchText,Subject=@Subject,UseInflection=@UseInflection) — searchByTitleKbArticleOnKbarticle: SearchByTitleKbArticle function

## kbarticlecomment
- GET /kbarticlecomments — listKbarticlecomments: List kbarticlecomments
- POST /kbarticlecomments — createKbarticlecomment: Create a kbarticlecomment
- GET /kbarticlecomments({kbarticlecommentid}) — getKbarticlecomment: Retrieve a kbarticlecomment
- PATCH /kbarticlecomments({kbarticlecommentid}) — updateKbarticlecomment: Update (or upsert) a kbarticlecomment
- DELETE /kbarticlecomments({kbarticlecommentid}) — deleteKbarticlecomment: Delete a kbarticlecomment

## kbarticletemplate
- GET /kbarticletemplates — listKbarticletemplates: List kbarticletemplates
- POST /kbarticletemplates — createKbarticletemplate: Create a kbarticletemplate
- GET /kbarticletemplates({kbarticletemplateid}) — getKbarticletemplate: Retrieve a kbarticletemplate
- PATCH /kbarticletemplates({kbarticletemplateid}) — updateKbarticletemplate: Update (or upsert) a kbarticletemplate
- DELETE /kbarticletemplates({kbarticletemplateid}) — deleteKbarticletemplate: Delete a kbarticletemplate

## keyvaultreference
- GET /keyvaultreferences — listKeyvaultreferences: List keyvaultreferences
- POST /keyvaultreferences — createKeyvaultreference: Create a keyvaultreference
- GET /keyvaultreferences({keyvaultreferenceid}) — getKeyvaultreference: Retrieve a keyvaultreference
- PATCH /keyvaultreferences({keyvaultreferenceid}) — updateKeyvaultreference: Update (or upsert) a keyvaultreference
- DELETE /keyvaultreferences({keyvaultreferenceid}) — deleteKeyvaultreference: Delete a keyvaultreference

## knowledgearticle
- GET /knowledgearticles — listKnowledgearticles: List knowledgearticles
- POST /knowledgearticles — createKnowledgearticle: Create a knowledgearticle
- GET /knowledgearticles({knowledgearticleid}) — getKnowledgearticle: Retrieve a knowledgearticle
- PATCH /knowledgearticles({knowledgearticleid}) — updateKnowledgearticle: Update (or upsert) a knowledgearticle
- DELETE /knowledgearticles({knowledgearticleid}) — deleteKnowledgearticle: Delete a knowledgearticle

## knowledgearticleincident
- GET /knowledgearticleincidents — listKnowledgearticleincidents: List knowledgearticleincidents
- POST /knowledgearticleincidents — createKnowledgearticleincident: Create a knowledgearticleincident
- GET /knowledgearticleincidents({knowledgearticleincidentid}) — getKnowledgearticleincident: Retrieve a knowledgearticleincident
- PATCH /knowledgearticleincidents({knowledgearticleincidentid}) — updateKnowledgearticleincident: Update (or upsert) a knowledgearticleincident
- DELETE /knowledgearticleincidents({knowledgearticleincidentid}) — deleteKnowledgearticleincident: Delete a knowledgearticleincident

## knowledgearticleviews
- GET /knowledgearticleviews — listKnowledgearticleviews: List knowledgearticleviews
- POST /knowledgearticleviews — createKnowledgearticleviews: Create a knowledgearticleviews
- GET /knowledgearticleviews({knowledgearticleviewsid}) — getKnowledgearticleviews: Retrieve a knowledgearticleviews
- PATCH /knowledgearticleviews({knowledgearticleviewsid}) — updateKnowledgearticleviews: Update (or upsert) a knowledgearticleviews
- DELETE /knowledgearticleviews({knowledgearticleviewsid}) — deleteKnowledgearticleviews: Delete a knowledgearticleviews

## knowledgebaserecord
- GET /knowledgebaserecords — listKnowledgebaserecords: List knowledgebaserecords
- POST /knowledgebaserecords — createKnowledgebaserecord: Create a knowledgebaserecord
- GET /knowledgebaserecords({knowledgebaserecordid}) — getKnowledgebaserecord: Retrieve a knowledgebaserecord
- PATCH /knowledgebaserecords({knowledgebaserecordid}) — updateKnowledgebaserecord: Update (or upsert) a knowledgebaserecord
- DELETE /knowledgebaserecords({knowledgebaserecordid}) — deleteKnowledgebaserecord: Delete a knowledgebaserecord

## knowledgefaq
- GET /knowledgefaqs — listKnowledgefaqs: List knowledgefaqs
- POST /knowledgefaqs — createKnowledgefaq: Create a knowledgefaq
- GET /knowledgefaqs({knowledgefaqid}) — getKnowledgefaq: Retrieve a knowledgefaq
- PATCH /knowledgefaqs({knowledgefaqid}) — updateKnowledgefaq: Update (or upsert) a knowledgefaq
- DELETE /knowledgefaqs({knowledgefaqid}) — deleteKnowledgefaq: Delete a knowledgefaq

## languagelocale
- GET /languagelocale — listLanguagelocale: List languagelocale
- GET /languagelocale({languagelocaleid}) — getLanguagelocale: Retrieve a languagelocale
- PATCH /languagelocale({languagelocaleid}) — updateLanguagelocale: Update (or upsert) a languagelocale

## lead
- GET /leads — listLeads: List leads
- POST /leads — createLead: Create a lead
- GET /leads({leadid}) — getLead: Retrieve a lead
- PATCH /leads({leadid}) — updateLead: Update (or upsert) a lead
- DELETE /leads({leadid}) — deleteLead: Delete a lead

## leadaddress
- GET /leadaddresses — listLeadaddresses: List leadaddresses
- GET /leadaddresses({leadaddressid}) — getLeadaddress: Retrieve a leadaddress

## leadcompetitors
- GET /leadcompetitorscollection — listLeadcompetitorscollection: List leadcompetitorscollection

## leadproduct
- GET /leadproducts — listLeadproducts: List leadproducts

## leadtoopportunitysalesprocess
- GET /leadtoopportunitysalesprocesses — listLeadtoopportunitysalesprocesses: List leadtoopportunitysalesprocesses
- POST /leadtoopportunitysalesprocesses — createLeadtoopportunitysalesprocess: Create a leadtoopportunitysalesprocess
- GET /leadtoopportunitysalesprocesses({businessprocessflowinstanceid}) — getLeadtoopportunitysalesprocess: Retrieve a leadtoopportunitysalesprocess
- PATCH /leadtoopportunitysalesprocesses({businessprocessflowinstanceid}) — updateLeadtoopportunitysalesprocess: Update (or upsert) a leadtoopportunitysalesprocess
- DELETE /leadtoopportunitysalesprocesses({businessprocessflowinstanceid}) — deleteLeadtoopportunitysalesprocess: Delete a leadtoopportunitysalesprocess

## letter
- GET /letters — listLetters: List letters
- POST /letters — createLetter: Create a letter
- GET /letters({activityid}) — getLetter: Retrieve a letter
- PATCH /letters({activityid}) — updateLetter: Update (or upsert) a letter
- DELETE /letters({activityid}) — deleteLetter: Delete a letter

## list
- GET /lists — listLists: List lists
- POST /lists — createList: Create a list
- GET /lists({listid}) — getList: Retrieve a list
- PATCH /lists({listid}) — updateList: Update (or upsert) a list
- DELETE /lists({listid}) — deleteList: Delete a list

## listmember
- GET /listmembers — listListmembers: List listmembers
- POST /listmembers — createListmember: Create a listmember
- DELETE /listmembers({listmemberid}) — deleteListmember: Delete a listmember

## listoperation
- GET /listoperations — listListoperations: List listoperations
- POST /listoperations — createListoperation: Create a listoperation
- GET /listoperations({listoperationid}) — getListoperation: Retrieve a listoperation
- PATCH /listoperations({listoperationid}) — updateListoperation: Update (or upsert) a listoperation
- DELETE /listoperations({listoperationid}) — deleteListoperation: Delete a listoperation

## lookupmapping
- GET /lookupmappings — listLookupmappings: List lookupmappings
- POST /lookupmappings — createLookupmapping: Create a lookupmapping
- GET /lookupmappings({lookupmappingid}) — getLookupmapping: Retrieve a lookupmapping
- DELETE /lookupmappings({lookupmappingid}) — deleteLookupmapping: Delete a lookupmapping

## mailbox
- GET /mailboxes — listMailboxes: List mailboxes
- POST /mailboxes — createMailbox: Create a mailbox
- GET /mailboxes({mailboxid}) — getMailbox: Retrieve a mailbox
- PATCH /mailboxes({mailboxid}) — updateMailbox: Update (or upsert) a mailbox
- DELETE /mailboxes({mailboxid}) — deleteMailbox: Delete a mailbox

## mailboxtrackingfolder
- GET /mailboxtrackingfolders — listMailboxtrackingfolders: List mailboxtrackingfolders
- POST /mailboxtrackingfolders — createMailboxtrackingfolder: Create a mailboxtrackingfolder
- GET /mailboxtrackingfolders({mailboxtrackingfolderid}) — getMailboxtrackingfolder: Retrieve a mailboxtrackingfolder
- PATCH /mailboxtrackingfolders({mailboxtrackingfolderid}) — updateMailboxtrackingfolder: Update (or upsert) a mailboxtrackingfolder
- DELETE /mailboxtrackingfolders({mailboxtrackingfolderid}) — deleteMailboxtrackingfolder: Delete a mailboxtrackingfolder

## mailmergetemplate
- GET /mailmergetemplates — listMailmergetemplates: List mailmergetemplates
- POST /mailmergetemplates — createMailmergetemplate: Create a mailmergetemplate
- GET /mailmergetemplates({mailmergetemplateid}) — getMailmergetemplate: Retrieve a mailmergetemplate
- PATCH /mailmergetemplates({mailmergetemplateid}) — updateMailmergetemplate: Update (or upsert) a mailmergetemplate
- DELETE /mailmergetemplates({mailmergetemplateid}) — deleteMailmergetemplate: Delete a mailmergetemplate

## mainfewshot
- GET /mainfewshots — listMainfewshots: List mainfewshots
- POST /mainfewshots — createMainfewshot: Create a mainfewshot
- GET /mainfewshots({mainfewshotid}) — getMainfewshot: Retrieve a mainfewshot
- PATCH /mainfewshots({mainfewshotid}) — updateMainfewshot: Update (or upsert) a mainfewshot
- DELETE /mainfewshots({mainfewshotid}) — deleteMainfewshot: Delete a mainfewshot

## makerfewshot
- GET /makerfewshots — listMakerfewshots: List makerfewshots
- POST /makerfewshots — createMakerfewshot: Create a makerfewshot
- GET /makerfewshots({makerfewshotid}) — getMakerfewshot: Retrieve a makerfewshot
- PATCH /makerfewshots({makerfewshotid}) — updateMakerfewshot: Update (or upsert) a makerfewshot
- DELETE /makerfewshots({makerfewshotid}) — deleteMakerfewshot: Delete a makerfewshot

## managedidentity
- GET /managedidentities — listManagedidentities: List managedidentities
- POST /managedidentities — createManagedidentity: Create a managedidentity
- GET /managedidentities({managedidentityid}) — getManagedidentity: Retrieve a managedidentity
- PATCH /managedidentities({managedidentityid}) — updateManagedidentity: Update (or upsert) a managedidentity
- DELETE /managedidentities({managedidentityid}) — deleteManagedidentity: Delete a managedidentity

## marketingformdisplayattributes
- GET /marketingformdisplayattributesset — listMarketingformdisplayattributesset: List marketingformdisplayattributesset
- POST /marketingformdisplayattributesset — createMarketingformdisplayattributes: Create a marketingformdisplayattributes
- GET /marketingformdisplayattributesset({marketingformdisplayattributesid}) — getMarketingformdisplayattributes: Retrieve a marketingformdisplayattributes
- PATCH /marketingformdisplayattributesset({marketingformdisplayattributesid}) — updateMarketingformdisplayattributes: Update (or upsert) a marketingformdisplayattributes
- DELETE /marketingformdisplayattributesset({marketingformdisplayattributesid}) — deleteMarketingformdisplayattributes: Delete a marketingformdisplayattributes

## maskingrule
- GET /maskingrules — listMaskingrules: List maskingrules
- POST /maskingrules — createMaskingrule: Create a maskingrule
- GET /maskingrules({maskingruleid}) — getMaskingrule: Retrieve a maskingrule
- PATCH /maskingrules({maskingruleid}) — updateMaskingrule: Update (or upsert) a maskingrule
- DELETE /maskingrules({maskingruleid}) — deleteMaskingrule: Delete a maskingrule

## mcpprompt
- GET /mcpprompts — listMcpprompts: List mcpprompts
- POST /mcpprompts — createMcpprompt: Create a mcpprompt
- GET /mcpprompts({mcppromptid}) — getMcpprompt: Retrieve a mcpprompt
- PATCH /mcpprompts({mcppromptid}) — updateMcpprompt: Update (or upsert) a mcpprompt
- DELETE /mcpprompts({mcppromptid}) — deleteMcpprompt: Delete a mcpprompt

## mcpresource
- GET /mcpresources — listMcpresources: List mcpresources
- POST /mcpresources — createMcpresource: Create a mcpresource
- GET /mcpresources({mcpresourceid}) — getMcpresource: Retrieve a mcpresource
- PATCH /mcpresources({mcpresourceid}) — updateMcpresource: Update (or upsert) a mcpresource
- DELETE /mcpresources({mcpresourceid}) — deleteMcpresource: Delete a mcpresource

## mcpresourcecontent
- GET /mcpresourcecontents — listMcpresourcecontents: List mcpresourcecontents
- POST /mcpresourcecontents — createMcpresourcecontent: Create a mcpresourcecontent
- GET /mcpresourcecontents({mcpresourcecontentid}) — getMcpresourcecontent: Retrieve a mcpresourcecontent
- PATCH /mcpresourcecontents({mcpresourcecontentid}) — updateMcpresourcecontent: Update (or upsert) a mcpresourcecontent
- DELETE /mcpresourcecontents({mcpresourcecontentid}) — deleteMcpresourcecontent: Delete a mcpresourcecontent

## mcpserver
- GET /mcpservers — listMcpservers: List mcpservers
- POST /mcpservers — createMcpserver: Create a mcpserver
- GET /mcpservers({mcpserverid}) — getMcpserver: Retrieve a mcpserver
- PATCH /mcpservers({mcpserverid}) — updateMcpserver: Update (or upsert) a mcpserver
- DELETE /mcpservers({mcpserverid}) — deleteMcpserver: Delete a mcpserver

## mcptool
- GET /mcptools — listMcptools: List mcptools
- POST /mcptools — createMcptool: Create a mcptool
- GET /mcptools({mcptoolid}) — getMcptool: Retrieve a mcptool
- PATCH /mcptools({mcptoolid}) — updateMcptool: Update (or upsert) a mcptool
- DELETE /mcptools({mcptoolid}) — deleteMcptool: Delete a mcptool

## metadataforarchival
- GET /metadataforarchivals — listMetadataforarchivals: List metadataforarchivals
- POST /metadataforarchivals — createMetadataforarchival: Create a metadataforarchival
- GET /metadataforarchivals({metadataforarchivalid}) — getMetadataforarchival: Retrieve a metadataforarchival
- PATCH /metadataforarchivals({metadataforarchivalid}) — updateMetadataforarchival: Update (or upsert) a metadataforarchival
- DELETE /metadataforarchivals({metadataforarchivalid}) — deleteMetadataforarchival: Delete a metadataforarchival

## metric
- GET /metrics — listMetrics: List metrics
- POST /metrics — createMetric: Create a metric
- GET /metrics({metricid}) — getMetric: Retrieve a metric
- PATCH /metrics({metricid}) — updateMetric: Update (or upsert) a metric
- DELETE /metrics({metricid}) — deleteMetric: Delete a metric

## mobileofflineprofile
- GET /mobileofflineprofiles — listMobileofflineprofiles: List mobileofflineprofiles
- POST /mobileofflineprofiles — createMobileofflineprofile: Create a mobileofflineprofile
- GET /mobileofflineprofiles({mobileofflineprofileid}) — getMobileofflineprofile: Retrieve a mobileofflineprofile
- PATCH /mobileofflineprofiles({mobileofflineprofileid}) — updateMobileofflineprofile: Update (or upsert) a mobileofflineprofile
- DELETE /mobileofflineprofiles({mobileofflineprofileid}) — deleteMobileofflineprofile: Delete a mobileofflineprofile
- POST /mobileofflineprofiles({mobileofflineprofileid})/Microsoft.Dynamics.CRM.CloneMobileOfflineProfile — cloneMobileOfflineProfileOnMobileofflineprofile: CloneMobileOfflineProfile action
- GET /mobileofflineprofiles({mobileofflineprofileid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnMobileofflineprofile: RetrieveUnpublished function
- GET /mobileofflineprofiles/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnMobileofflineprofile: RetrieveUnpublishedMultiple function

## mobileofflineprofileextension
- GET /mobileofflineprofileextensions — listMobileofflineprofileextensions: List mobileofflineprofileextensions
- POST /mobileofflineprofileextensions — createMobileofflineprofileextension: Create a mobileofflineprofileextension
- GET /mobileofflineprofileextensions({mobileofflineprofileextensionid}) — getMobileofflineprofileextension: Retrieve a mobileofflineprofileextension
- PATCH /mobileofflineprofileextensions({mobileofflineprofileextensionid}) — updateMobileofflineprofileextension: Update (or upsert) a mobileofflineprofileextension
- DELETE /mobileofflineprofileextensions({mobileofflineprofileextensionid}) — deleteMobileofflineprofileextension: Delete a mobileofflineprofileextension

## mobileofflineprofileitem
- GET /mobileofflineprofileitems — listMobileofflineprofileitems: List mobileofflineprofileitems
- POST /mobileofflineprofileitems — createMobileofflineprofileitem: Create a mobileofflineprofileitem
- GET /mobileofflineprofileitems({mobileofflineprofileitemid}) — getMobileofflineprofileitem: Retrieve a mobileofflineprofileitem
- PATCH /mobileofflineprofileitems({mobileofflineprofileitemid}) — updateMobileofflineprofileitem: Update (or upsert) a mobileofflineprofileitem
- DELETE /mobileofflineprofileitems({mobileofflineprofileitemid}) — deleteMobileofflineprofileitem: Delete a mobileofflineprofileitem
- GET /mobileofflineprofileitems({mobileofflineprofileitemid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnMobileofflineprofileitem: RetrieveUnpublished function
- GET /mobileofflineprofileitems/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnMobileofflineprofileitem: RetrieveUnpublishedMultiple function

## mobileofflineprofileitemassociation
- GET /mobileofflineprofileitemassociations — listMobileofflineprofileitemassociations: List mobileofflineprofileitemassociations
- POST /mobileofflineprofileitemassociations — createMobileofflineprofileitemassociation: Create a mobileofflineprofileitemassociation
- GET /mobileofflineprofileitemassociations({mobileofflineprofileitemassociationid}) — getMobileofflineprofileitemassociation: Retrieve a mobileofflineprofileitemassociation
- PATCH /mobileofflineprofileitemassociations({mobileofflineprofileitemassociationid}) — updateMobileofflineprofileitemassociation: Update (or upsert) a mobileofflineprofileitemassociation
- DELETE /mobileofflineprofileitemassociations({mobileofflineprofileitemassociationid}) — deleteMobileofflineprofileitemassociation: Delete a mobileofflineprofileitemassociation

## mobileofflineprofileitemfilter
- GET /mobileofflineprofileitemfilters — listMobileofflineprofileitemfilters: List mobileofflineprofileitemfilters
- POST /mobileofflineprofileitemfilters — createMobileofflineprofileitemfilter: Create a mobileofflineprofileitemfilter
- GET /mobileofflineprofileitemfilters({mobileofflineprofileitemfilterid}) — getMobileofflineprofileitemfilter: Retrieve a mobileofflineprofileitemfilter
- PATCH /mobileofflineprofileitemfilters({mobileofflineprofileitemfilterid}) — updateMobileofflineprofileitemfilter: Update (or upsert) a mobileofflineprofileitemfilter
- DELETE /mobileofflineprofileitemfilters({mobileofflineprofileitemfilterid}) — deleteMobileofflineprofileitemfilter: Delete a mobileofflineprofileitemfilter

## monthlyfiscalcalendar
- GET /monthlyfiscalcalendars — listMonthlyfiscalcalendars: List monthlyfiscalcalendars
- POST /monthlyfiscalcalendars — createMonthlyfiscalcalendar: Create a monthlyfiscalcalendar
- GET /monthlyfiscalcalendars({userfiscalcalendarid}) — getMonthlyfiscalcalendar: Retrieve a monthlyfiscalcalendar
- PATCH /monthlyfiscalcalendars({userfiscalcalendarid}) — updateMonthlyfiscalcalendar: Update (or upsert) a monthlyfiscalcalendar
- DELETE /monthlyfiscalcalendars({userfiscalcalendarid}) — deleteMonthlyfiscalcalendar: Delete a monthlyfiscalcalendar

## mos3management
- GET /mos3managements — listMos3managements: List mos3managements
- POST /mos3managements — createMos3management: Create a mos3management
- GET /mos3managements({mos3managementid}) — getMos3management: Retrieve a mos3management
- PATCH /mos3managements({mos3managementid}) — updateMos3management: Update (or upsert) a mos3management
- DELETE /mos3managements({mos3managementid}) — deleteMos3management: Delete a mos3management

## msdyn_accountkpiitem
- GET /msdyn_accountkpiitems — listMsdyn_accountkpiitems: List msdyn_accountkpiitems
- POST /msdyn_accountkpiitems — createMsdyn_accountkpiitem: Create a msdyn_accountkpiitem
- GET /msdyn_accountkpiitems({msdyn_accountkpiitemid}) — getMsdyn_accountkpiitem: Retrieve a msdyn_accountkpiitem
- PATCH /msdyn_accountkpiitems({msdyn_accountkpiitemid}) — updateMsdyn_accountkpiitem: Update (or upsert) a msdyn_accountkpiitem
- DELETE /msdyn_accountkpiitems({msdyn_accountkpiitemid}) — deleteMsdyn_accountkpiitem: Delete a msdyn_accountkpiitem

## msdyn_accountresearchagenttrigger
- GET /msdyn_accountresearchagenttriggers — listMsdyn_accountresearchagenttriggers: List msdyn_accountresearchagenttriggers
- POST /msdyn_accountresearchagenttriggers — createMsdyn_accountresearchagenttrigger: Create a msdyn_accountresearchagenttrigger
- GET /msdyn_accountresearchagenttriggers({msdyn_accountresearchagenttriggerid}) — getMsdyn_accountresearchagenttrigger: Retrieve a msdyn_accountresearchagenttrigger
- PATCH /msdyn_accountresearchagenttriggers({msdyn_accountresearchagenttriggerid}) — updateMsdyn_accountresearchagenttrigger: Update (or upsert) a msdyn_accountresearchagenttrigger
- DELETE /msdyn_accountresearchagenttriggers({msdyn_accountresearchagenttriggerid}) — deleteMsdyn_accountresearchagenttrigger: Delete a msdyn_accountresearchagenttrigger

## msdyn_accountresearchresult
- GET /msdyn_accountresearchresults — listMsdyn_accountresearchresults: List msdyn_accountresearchresults
- POST /msdyn_accountresearchresults — createMsdyn_accountresearchresult: Create a msdyn_accountresearchresult
- GET /msdyn_accountresearchresults({msdyn_accountresearchresultid}) — getMsdyn_accountresearchresult: Retrieve a msdyn_accountresearchresult
- PATCH /msdyn_accountresearchresults({msdyn_accountresearchresultid}) — updateMsdyn_accountresearchresult: Update (or upsert) a msdyn_accountresearchresult
- DELETE /msdyn_accountresearchresults({msdyn_accountresearchresultid}) — deleteMsdyn_accountresearchresult: Delete a msdyn_accountresearchresult

## msdyn_accountresearchsummarytrigger
- GET /msdyn_accountresearchsummarytriggers — listMsdyn_accountresearchsummarytriggers: List msdyn_accountresearchsummarytriggers
- POST /msdyn_accountresearchsummarytriggers — createMsdyn_accountresearchsummarytrigger: Create a msdyn_accountresearchsummarytrigger
- GET /msdyn_accountresearchsummarytriggers({msdyn_accountresearchsummarytriggerid}) — getMsdyn_accountresearchsummarytrigger: Retrieve a msdyn_accountresearchsummarytrigger
- PATCH /msdyn_accountresearchsummarytriggers({msdyn_accountresearchsummarytriggerid}) — updateMsdyn_accountresearchsummarytrigger: Update (or upsert) a msdyn_accountresearchsummarytrigger
- DELETE /msdyn_accountresearchsummarytriggers({msdyn_accountresearchsummarytriggerid}) — deleteMsdyn_accountresearchsummarytrigger: Delete a msdyn_accountresearchsummarytrigger

## msdyn_action
- GET /msdyn_actions — listMsdyn_actions: List msdyn_actions
- POST /msdyn_actions — createMsdyn_action: Create a msdyn_action
- GET /msdyn_actions({msdyn_actionid}) — getMsdyn_action: Retrieve a msdyn_action
- PATCH /msdyn_actions({msdyn_actionid}) — updateMsdyn_action: Update (or upsert) a msdyn_action
- DELETE /msdyn_actions({msdyn_actionid}) — deleteMsdyn_action: Delete a msdyn_action

## msdyn_actioncardactionstat
- GET /msdyn_actioncardactionstats — listMsdyn_actioncardactionstats: List msdyn_actioncardactionstats
- POST /msdyn_actioncardactionstats — createMsdyn_actioncardactionstat: Create a msdyn_actioncardactionstat
- GET /msdyn_actioncardactionstats({msdyn_actioncardactionstatid}) — getMsdyn_actioncardactionstat: Retrieve a msdyn_actioncardactionstat
- PATCH /msdyn_actioncardactionstats({msdyn_actioncardactionstatid}) — updateMsdyn_actioncardactionstat: Update (or upsert) a msdyn_actioncardactionstat
- DELETE /msdyn_actioncardactionstats({msdyn_actioncardactionstatid}) — deleteMsdyn_actioncardactionstat: Delete a msdyn_actioncardactionstat

## msdyn_actioncardregarding
- GET /msdyn_actioncardregardings — listMsdyn_actioncardregardings: List msdyn_actioncardregardings
- POST /msdyn_actioncardregardings — createMsdyn_actioncardregarding: Create a msdyn_actioncardregarding
- GET /msdyn_actioncardregardings({msdyn_actioncardregardingid}) — getMsdyn_actioncardregarding: Retrieve a msdyn_actioncardregarding
- PATCH /msdyn_actioncardregardings({msdyn_actioncardregardingid}) — updateMsdyn_actioncardregarding: Update (or upsert) a msdyn_actioncardregarding
- DELETE /msdyn_actioncardregardings({msdyn_actioncardregardingid}) — deleteMsdyn_actioncardregarding: Delete a msdyn_actioncardregarding

## msdyn_actioncardrolesetting
- GET /msdyn_actioncardrolesettings — listMsdyn_actioncardrolesettings: List msdyn_actioncardrolesettings
- POST /msdyn_actioncardrolesettings — createMsdyn_actioncardrolesetting: Create a msdyn_actioncardrolesetting
- GET /msdyn_actioncardrolesettings({msdyn_actioncardrolesettingid}) — getMsdyn_actioncardrolesetting: Retrieve a msdyn_actioncardrolesetting
- PATCH /msdyn_actioncardrolesettings({msdyn_actioncardrolesettingid}) — updateMsdyn_actioncardrolesetting: Update (or upsert) a msdyn_actioncardrolesetting
- DELETE /msdyn_actioncardrolesettings({msdyn_actioncardrolesettingid}) — deleteMsdyn_actioncardrolesetting: Delete a msdyn_actioncardrolesetting

## msdyn_actioncardstataggregation
- GET /msdyn_actioncardstataggregations — listMsdyn_actioncardstataggregations: List msdyn_actioncardstataggregations
- POST /msdyn_actioncardstataggregations — createMsdyn_actioncardstataggregation: Create a msdyn_actioncardstataggregation
- GET /msdyn_actioncardstataggregations({msdyn_actioncardstataggregationid}) — getMsdyn_actioncardstataggregation: Retrieve a msdyn_actioncardstataggregation
- PATCH /msdyn_actioncardstataggregations({msdyn_actioncardstataggregationid}) — updateMsdyn_actioncardstataggregation: Update (or upsert) a msdyn_actioncardstataggregation
- DELETE /msdyn_actioncardstataggregations({msdyn_actioncardstataggregationid}) — deleteMsdyn_actioncardstataggregation: Delete a msdyn_actioncardstataggregation

## msdyn_activeicdextension
- GET /msdyn_activeicdextensions — listMsdyn_activeicdextensions: List msdyn_activeicdextensions
- POST /msdyn_activeicdextensions — createMsdyn_activeicdextension: Create a msdyn_activeicdextension
- GET /msdyn_activeicdextensions({msdyn_activeicdextensionid}) — getMsdyn_activeicdextension: Retrieve a msdyn_activeicdextension
- PATCH /msdyn_activeicdextensions({msdyn_activeicdextensionid}) — updateMsdyn_activeicdextension: Update (or upsert) a msdyn_activeicdextension
- DELETE /msdyn_activeicdextensions({msdyn_activeicdextensionid}) — deleteMsdyn_activeicdextension: Delete a msdyn_activeicdextension

## msdyn_activityanalysiscleanupstate
- GET /msdyn_activityanalysiscleanupstates — listMsdyn_activityanalysiscleanupstates: List msdyn_activityanalysiscleanupstates
- POST /msdyn_activityanalysiscleanupstates — createMsdyn_activityanalysiscleanupstate: Create a msdyn_activityanalysiscleanupstate
- GET /msdyn_activityanalysiscleanupstates({msdyn_activityanalysiscleanupstateid}) — getMsdyn_activityanalysiscleanupstate: Retrieve a msdyn_activityanalysiscleanupstate
- PATCH /msdyn_activityanalysiscleanupstates({msdyn_activityanalysiscleanupstateid}) — updateMsdyn_activityanalysiscleanupstate: Update (or upsert) a msdyn_activityanalysiscleanupstate
- DELETE /msdyn_activityanalysiscleanupstates({msdyn_activityanalysiscleanupstateid}) — deleteMsdyn_activityanalysiscleanupstate: Delete a msdyn_activityanalysiscleanupstate

## msdyn_activityanalysisconfig
- GET /msdyn_activityanalysisconfigs — listMsdyn_activityanalysisconfigs: List msdyn_activityanalysisconfigs
- POST /msdyn_activityanalysisconfigs — createMsdyn_activityanalysisconfig: Create a msdyn_activityanalysisconfig
- GET /msdyn_activityanalysisconfigs({msdyn_activityanalysisconfigid}) — getMsdyn_activityanalysisconfig: Retrieve a msdyn_activityanalysisconfig
- PATCH /msdyn_activityanalysisconfigs({msdyn_activityanalysisconfigid}) — updateMsdyn_activityanalysisconfig: Update (or upsert) a msdyn_activityanalysisconfig
- DELETE /msdyn_activityanalysisconfigs({msdyn_activityanalysisconfigid}) — deleteMsdyn_activityanalysisconfig: Delete a msdyn_activityanalysisconfig

## msdyn_activitymapping
- GET /msdyn_activitymappings — listMsdyn_activitymappings: List msdyn_activitymappings
- POST /msdyn_activitymappings — createMsdyn_activitymapping: Create a msdyn_activitymapping
- GET /msdyn_activitymappings({msdyn_activitymappingid}) — getMsdyn_activitymapping: Retrieve a msdyn_activitymapping
- PATCH /msdyn_activitymappings({msdyn_activitymappingid}) — updateMsdyn_activitymapping: Update (or upsert) a msdyn_activitymapping
- DELETE /msdyn_activitymappings({msdyn_activitymappingid}) — deleteMsdyn_activitymapping: Delete a msdyn_activitymapping

## msdyn_adaptivecardconfiguration
- GET /msdyn_adaptivecardconfigurations — listMsdyn_adaptivecardconfigurations: List msdyn_adaptivecardconfigurations
- POST /msdyn_adaptivecardconfigurations — createMsdyn_adaptivecardconfiguration: Create a msdyn_adaptivecardconfiguration
- GET /msdyn_adaptivecardconfigurations({msdyn_adaptivecardconfigurationid}) — getMsdyn_adaptivecardconfiguration: Retrieve a msdyn_adaptivecardconfiguration
- PATCH /msdyn_adaptivecardconfigurations({msdyn_adaptivecardconfigurationid}) — updateMsdyn_adaptivecardconfiguration: Update (or upsert) a msdyn_adaptivecardconfiguration
- DELETE /msdyn_adaptivecardconfigurations({msdyn_adaptivecardconfigurationid}) — deleteMsdyn_adaptivecardconfiguration: Delete a msdyn_adaptivecardconfiguration

## msdyn_adjustmenthistory
- GET /msdyn_adjustmenthistories — listMsdyn_adjustmenthistories: List msdyn_adjustmenthistories
- POST /msdyn_adjustmenthistories — createMsdyn_adjustmenthistory: Create a msdyn_adjustmenthistory
- GET /msdyn_adjustmenthistories({msdyn_adjustmenthistoryid}) — getMsdyn_adjustmenthistory: Retrieve a msdyn_adjustmenthistory
- PATCH /msdyn_adjustmenthistories({msdyn_adjustmenthistoryid}) — updateMsdyn_adjustmenthistory: Update (or upsert) a msdyn_adjustmenthistory
- DELETE /msdyn_adjustmenthistories({msdyn_adjustmenthistoryid}) — deleteMsdyn_adjustmenthistory: Delete a msdyn_adjustmenthistory

## msdyn_admin_pin
- GET /msdyn_admin_pins — listMsdyn_admin_pins: List msdyn_admin_pins
- POST /msdyn_admin_pins — createMsdyn_admin_pin: Create a msdyn_admin_pin
- GET /msdyn_admin_pins({msdyn_admin_pinid}) — getMsdyn_admin_pin: Retrieve a msdyn_admin_pin
- PATCH /msdyn_admin_pins({msdyn_admin_pinid}) — updateMsdyn_admin_pin: Update (or upsert) a msdyn_admin_pin
- DELETE /msdyn_admin_pins({msdyn_admin_pinid}) — deleteMsdyn_admin_pin: Delete a msdyn_admin_pin

## msdyn_adminappstate
- GET /msdyn_adminappstates — listMsdyn_adminappstates: List msdyn_adminappstates
- POST /msdyn_adminappstates — createMsdyn_adminappstate: Create a msdyn_adminappstate
- GET /msdyn_adminappstates({msdyn_adminappstateid}) — getMsdyn_adminappstate: Retrieve a msdyn_adminappstate
- PATCH /msdyn_adminappstates({msdyn_adminappstateid}) — updateMsdyn_adminappstate: Update (or upsert) a msdyn_adminappstate
- DELETE /msdyn_adminappstates({msdyn_adminappstateid}) — deleteMsdyn_adminappstate: Delete a msdyn_adminappstate

## msdyn_agentassistbotconfig
- GET /msdyn_agentassistbotconfigs — listMsdyn_agentassistbotconfigs: List msdyn_agentassistbotconfigs
- POST /msdyn_agentassistbotconfigs — createMsdyn_agentassistbotconfig: Create a msdyn_agentassistbotconfig
- GET /msdyn_agentassistbotconfigs({msdyn_agentassistbotconfigid}) — getMsdyn_agentassistbotconfig: Retrieve a msdyn_agentassistbotconfig
- PATCH /msdyn_agentassistbotconfigs({msdyn_agentassistbotconfigid}) — updateMsdyn_agentassistbotconfig: Update (or upsert) a msdyn_agentassistbotconfig
- DELETE /msdyn_agentassistbotconfigs({msdyn_agentassistbotconfigid}) — deleteMsdyn_agentassistbotconfig: Delete a msdyn_agentassistbotconfig

## msdyn_agentassistconfiguration
- GET /msdyn_agentassistconfigurations — listMsdyn_agentassistconfigurations: List msdyn_agentassistconfigurations
- POST /msdyn_agentassistconfigurations — createMsdyn_agentassistconfiguration: Create a msdyn_agentassistconfiguration
- GET /msdyn_agentassistconfigurations({msdyn_agentassistconfigurationid}) — getMsdyn_agentassistconfiguration: Retrieve a msdyn_agentassistconfiguration
- PATCH /msdyn_agentassistconfigurations({msdyn_agentassistconfigurationid}) — updateMsdyn_agentassistconfiguration: Update (or upsert) a msdyn_agentassistconfiguration
- DELETE /msdyn_agentassistconfigurations({msdyn_agentassistconfigurationid}) — deleteMsdyn_agentassistconfiguration: Delete a msdyn_agentassistconfiguration

## msdyn_agentcapacityprofileunit
- GET /msdyn_agentcapacityprofileunits — listMsdyn_agentcapacityprofileunits: List msdyn_agentcapacityprofileunits
- POST /msdyn_agentcapacityprofileunits — createMsdyn_agentcapacityprofileunit: Create a msdyn_agentcapacityprofileunit
- GET /msdyn_agentcapacityprofileunits({msdyn_agentcapacityprofileunitid}) — getMsdyn_agentcapacityprofileunit: Retrieve a msdyn_agentcapacityprofileunit
- PATCH /msdyn_agentcapacityprofileunits({msdyn_agentcapacityprofileunitid}) — updateMsdyn_agentcapacityprofileunit: Update (or upsert) a msdyn_agentcapacityprofileunit
- DELETE /msdyn_agentcapacityprofileunits({msdyn_agentcapacityprofileunitid}) — deleteMsdyn_agentcapacityprofileunit: Delete a msdyn_agentcapacityprofileunit

## msdyn_agentcapacityupdatehistory
- GET /msdyn_agentcapacityupdatehistories — listMsdyn_agentcapacityupdatehistories: List msdyn_agentcapacityupdatehistories
- POST /msdyn_agentcapacityupdatehistories — createMsdyn_agentcapacityupdatehistory: Create a msdyn_agentcapacityupdatehistory
- GET /msdyn_agentcapacityupdatehistories({msdyn_agentcapacityupdatehistoryid}) — getMsdyn_agentcapacityupdatehistory: Retrieve a msdyn_agentcapacityupdatehistory
- PATCH /msdyn_agentcapacityupdatehistories({msdyn_agentcapacityupdatehistoryid}) — updateMsdyn_agentcapacityupdatehistory: Update (or upsert) a msdyn_agentcapacityupdatehistory
- DELETE /msdyn_agentcapacityupdatehistories({msdyn_agentcapacityupdatehistoryid}) — deleteMsdyn_agentcapacityupdatehistory: Delete a msdyn_agentcapacityupdatehistory

## msdyn_agentchannelstate
- GET /msdyn_agentchannelstates — listMsdyn_agentchannelstates: List msdyn_agentchannelstates
- POST /msdyn_agentchannelstates — createMsdyn_agentchannelstate: Create a msdyn_agentchannelstate
- GET /msdyn_agentchannelstates({msdyn_agentchannelstateid}) — getMsdyn_agentchannelstate: Retrieve a msdyn_agentchannelstate
- PATCH /msdyn_agentchannelstates({msdyn_agentchannelstateid}) — updateMsdyn_agentchannelstate: Update (or upsert) a msdyn_agentchannelstate
- DELETE /msdyn_agentchannelstates({msdyn_agentchannelstateid}) — deleteMsdyn_agentchannelstate: Delete a msdyn_agentchannelstate

## msdyn_agentcoachadminsettings
- GET /msdyn_agentcoachadminsettingses — listMsdyn_agentcoachadminsettingses: List msdyn_agentcoachadminsettingses
- POST /msdyn_agentcoachadminsettingses — createMsdyn_agentcoachadminsettings: Create a msdyn_agentcoachadminsettings
- GET /msdyn_agentcoachadminsettingses({msdyn_agentcoachadminsettingsid}) — getMsdyn_agentcoachadminsettings: Retrieve a msdyn_agentcoachadminsettings
- PATCH /msdyn_agentcoachadminsettingses({msdyn_agentcoachadminsettingsid}) — updateMsdyn_agentcoachadminsettings: Update (or upsert) a msdyn_agentcoachadminsettings
- DELETE /msdyn_agentcoachadminsettingses({msdyn_agentcoachadminsettingsid}) — deleteMsdyn_agentcoachadminsettings: Delete a msdyn_agentcoachadminsettings

## msdyn_agentcoachplaybook
- GET /msdyn_agentcoachplaybooks — listMsdyn_agentcoachplaybooks: List msdyn_agentcoachplaybooks
- POST /msdyn_agentcoachplaybooks — createMsdyn_agentcoachplaybook: Create a msdyn_agentcoachplaybook
- GET /msdyn_agentcoachplaybooks({msdyn_agentcoachplaybookid}) — getMsdyn_agentcoachplaybook: Retrieve a msdyn_agentcoachplaybook
- PATCH /msdyn_agentcoachplaybooks({msdyn_agentcoachplaybookid}) — updateMsdyn_agentcoachplaybook: Update (or upsert) a msdyn_agentcoachplaybook
- DELETE /msdyn_agentcoachplaybooks({msdyn_agentcoachplaybookid}) — deleteMsdyn_agentcoachplaybook: Delete a msdyn_agentcoachplaybook

## msdyn_agentcoachplaybookinstructions
- GET /msdyn_agentcoachplaybookinstructionses — listMsdyn_agentcoachplaybookinstructionses: List msdyn_agentcoachplaybookinstructionses
- POST /msdyn_agentcoachplaybookinstructionses — createMsdyn_agentcoachplaybookinstructions: Create a msdyn_agentcoachplaybookinstructions
- GET /msdyn_agentcoachplaybookinstructionses({msdyn_agentcoachplaybookinstructionsid}) — getMsdyn_agentcoachplaybookinstructions: Retrieve a msdyn_agentcoachplaybookinstructions
- PATCH /msdyn_agentcoachplaybookinstructionses({msdyn_agentcoachplaybookinstructionsid}) — updateMsdyn_agentcoachplaybookinstructions: Update (or upsert) a msdyn_agentcoachplaybookinstructions
- DELETE /msdyn_agentcoachplaybookinstructionses({msdyn_agentcoachplaybookinstructionsid}) — deleteMsdyn_agentcoachplaybookinstructions: Delete a msdyn_agentcoachplaybookinstructions

## msdyn_agentcoachpolicysettings
- GET /msdyn_agentcoachpolicysettingses — listMsdyn_agentcoachpolicysettingses: List msdyn_agentcoachpolicysettingses
- POST /msdyn_agentcoachpolicysettingses — createMsdyn_agentcoachpolicysettings: Create a msdyn_agentcoachpolicysettings
- GET /msdyn_agentcoachpolicysettingses({msdyn_agentcoachpolicysettingsid}) — getMsdyn_agentcoachpolicysettings: Retrieve a msdyn_agentcoachpolicysettings
- PATCH /msdyn_agentcoachpolicysettingses({msdyn_agentcoachpolicysettingsid}) — updateMsdyn_agentcoachpolicysettings: Update (or upsert) a msdyn_agentcoachpolicysettings
- DELETE /msdyn_agentcoachpolicysettingses({msdyn_agentcoachpolicysettingsid}) — deleteMsdyn_agentcoachpolicysettings: Delete a msdyn_agentcoachpolicysettings

## msdyn_agentconfiguration
- GET /msdyn_agentconfigurations — listMsdyn_agentconfigurations: List msdyn_agentconfigurations
- POST /msdyn_agentconfigurations — createMsdyn_agentconfiguration: Create a msdyn_agentconfiguration
- GET /msdyn_agentconfigurations({msdyn_agentconfigurationid}) — getMsdyn_agentconfiguration: Retrieve a msdyn_agentconfiguration
- PATCH /msdyn_agentconfigurations({msdyn_agentconfigurationid}) — updateMsdyn_agentconfiguration: Update (or upsert) a msdyn_agentconfiguration
- DELETE /msdyn_agentconfigurations({msdyn_agentconfigurationid}) — deleteMsdyn_agentconfiguration: Delete a msdyn_agentconfiguration

## msdyn_agentcopilotsetting
- GET /msdyn_agentcopilotsettings — listMsdyn_agentcopilotsettings: List msdyn_agentcopilotsettings
- POST /msdyn_agentcopilotsettings — createMsdyn_agentcopilotsetting: Create a msdyn_agentcopilotsetting
- GET /msdyn_agentcopilotsettings({msdyn_agentcopilotsettingid}) — getMsdyn_agentcopilotsetting: Retrieve a msdyn_agentcopilotsetting
- PATCH /msdyn_agentcopilotsettings({msdyn_agentcopilotsettingid}) — updateMsdyn_agentcopilotsetting: Update (or upsert) a msdyn_agentcopilotsetting
- DELETE /msdyn_agentcopilotsettings({msdyn_agentcopilotsettingid}) — deleteMsdyn_agentcopilotsetting: Delete a msdyn_agentcopilotsetting

## msdyn_agentcopilotterm
- GET /msdyn_agentcopilotterms — listMsdyn_agentcopilotterms: List msdyn_agentcopilotterms
- POST /msdyn_agentcopilotterms — createMsdyn_agentcopilotterm: Create a msdyn_agentcopilotterm
- GET /msdyn_agentcopilotterms({msdyn_agentcopilottermid}) — getMsdyn_agentcopilotterm: Retrieve a msdyn_agentcopilotterm
- PATCH /msdyn_agentcopilotterms({msdyn_agentcopilottermid}) — updateMsdyn_agentcopilotterm: Update (or upsert) a msdyn_agentcopilotterm
- DELETE /msdyn_agentcopilotterms({msdyn_agentcopilottermid}) — deleteMsdyn_agentcopilotterm: Delete a msdyn_agentcopilotterm

## msdyn_agentgroup
- GET /msdyn_agentgroups — listMsdyn_agentgroups: List msdyn_agentgroups
- POST /msdyn_agentgroups — createMsdyn_agentgroup: Create a msdyn_agentgroup
- GET /msdyn_agentgroups({msdyn_agentgroupid}) — getMsdyn_agentgroup: Retrieve a msdyn_agentgroup
- PATCH /msdyn_agentgroups({msdyn_agentgroupid}) — updateMsdyn_agentgroup: Update (or upsert) a msdyn_agentgroup
- DELETE /msdyn_agentgroups({msdyn_agentgroupid}) — deleteMsdyn_agentgroup: Delete a msdyn_agentgroup

## msdyn_agentgrouplanguage
- GET /msdyn_agentgrouplanguages — listMsdyn_agentgrouplanguages: List msdyn_agentgrouplanguages
- POST /msdyn_agentgrouplanguages — createMsdyn_agentgrouplanguage: Create a msdyn_agentgrouplanguage
- GET /msdyn_agentgrouplanguages({msdyn_agentgrouplanguageid}) — getMsdyn_agentgrouplanguage: Retrieve a msdyn_agentgrouplanguage
- PATCH /msdyn_agentgrouplanguages({msdyn_agentgrouplanguageid}) — updateMsdyn_agentgrouplanguage: Update (or upsert) a msdyn_agentgrouplanguage
- DELETE /msdyn_agentgrouplanguages({msdyn_agentgrouplanguageid}) — deleteMsdyn_agentgrouplanguage: Delete a msdyn_agentgrouplanguage

## msdyn_agentgroupmatchingcriteria
- GET /msdyn_agentgroupmatchingcriterias — listMsdyn_agentgroupmatchingcriterias: List msdyn_agentgroupmatchingcriterias
- POST /msdyn_agentgroupmatchingcriterias — createMsdyn_agentgroupmatchingcriteria: Create a msdyn_agentgroupmatchingcriteria
- GET /msdyn_agentgroupmatchingcriterias({msdyn_agentgroupmatchingcriteriaid}) — getMsdyn_agentgroupmatchingcriteria: Retrieve a msdyn_agentgroupmatchingcriteria
- PATCH /msdyn_agentgroupmatchingcriterias({msdyn_agentgroupmatchingcriteriaid}) — updateMsdyn_agentgroupmatchingcriteria: Update (or upsert) a msdyn_agentgroupmatchingcriteria
- DELETE /msdyn_agentgroupmatchingcriterias({msdyn_agentgroupmatchingcriteriaid}) — deleteMsdyn_agentgroupmatchingcriteria: Delete a msdyn_agentgroupmatchingcriteria

## msdyn_agentgroupmembership
- GET /msdyn_agentgroupmemberships — listMsdyn_agentgroupmemberships: List msdyn_agentgroupmemberships
- POST /msdyn_agentgroupmemberships — createMsdyn_agentgroupmembership: Create a msdyn_agentgroupmembership
- GET /msdyn_agentgroupmemberships({msdyn_agentgroupmembershipid}) — getMsdyn_agentgroupmembership: Retrieve a msdyn_agentgroupmembership
- PATCH /msdyn_agentgroupmemberships({msdyn_agentgroupmembershipid}) — updateMsdyn_agentgroupmembership: Update (or upsert) a msdyn_agentgroupmembership
- DELETE /msdyn_agentgroupmemberships({msdyn_agentgroupmembershipid}) — deleteMsdyn_agentgroupmembership: Delete a msdyn_agentgroupmembership

## msdyn_agentgroupregion
- GET /msdyn_agentgroupregions — listMsdyn_agentgroupregions: List msdyn_agentgroupregions
- POST /msdyn_agentgroupregions — createMsdyn_agentgroupregion: Create a msdyn_agentgroupregion
- GET /msdyn_agentgroupregions({msdyn_agentgroupregionid}) — getMsdyn_agentgroupregion: Retrieve a msdyn_agentgroupregion
- PATCH /msdyn_agentgroupregions({msdyn_agentgroupregionid}) — updateMsdyn_agentgroupregion: Update (or upsert) a msdyn_agentgroupregion
- DELETE /msdyn_agentgroupregions({msdyn_agentgroupregionid}) — deleteMsdyn_agentgroupregion: Delete a msdyn_agentgroupregion

## msdyn_agentlanguage
- GET /msdyn_agentlanguages — listMsdyn_agentlanguages: List msdyn_agentlanguages
- POST /msdyn_agentlanguages — createMsdyn_agentlanguage: Create a msdyn_agentlanguage
- GET /msdyn_agentlanguages({msdyn_agentlanguageid}) — getMsdyn_agentlanguage: Retrieve a msdyn_agentlanguage
- PATCH /msdyn_agentlanguages({msdyn_agentlanguageid}) — updateMsdyn_agentlanguage: Update (or upsert) a msdyn_agentlanguage
- DELETE /msdyn_agentlanguages({msdyn_agentlanguageid}) — deleteMsdyn_agentlanguage: Delete a msdyn_agentlanguage

## msdyn_agentmatchingcriteria
- GET /msdyn_agentmatchingcriterias — listMsdyn_agentmatchingcriterias: List msdyn_agentmatchingcriterias
- POST /msdyn_agentmatchingcriterias — createMsdyn_agentmatchingcriteria: Create a msdyn_agentmatchingcriteria
- GET /msdyn_agentmatchingcriterias({msdyn_agentmatchingcriteriaid}) — getMsdyn_agentmatchingcriteria: Retrieve a msdyn_agentmatchingcriteria
- PATCH /msdyn_agentmatchingcriterias({msdyn_agentmatchingcriteriaid}) — updateMsdyn_agentmatchingcriteria: Update (or upsert) a msdyn_agentmatchingcriteria
- DELETE /msdyn_agentmatchingcriterias({msdyn_agentmatchingcriteriaid}) — deleteMsdyn_agentmatchingcriteria: Delete a msdyn_agentmatchingcriteria

## msdyn_agentmetadataoverride
- GET /msdyn_agentmetadataoverrides — listMsdyn_agentmetadataoverrides: List msdyn_agentmetadataoverrides
- POST /msdyn_agentmetadataoverrides — createMsdyn_agentmetadataoverride: Create a msdyn_agentmetadataoverride
- GET /msdyn_agentmetadataoverrides({msdyn_agentmetadataoverrideid}) — getMsdyn_agentmetadataoverride: Retrieve a msdyn_agentmetadataoverride
- PATCH /msdyn_agentmetadataoverrides({msdyn_agentmetadataoverrideid}) — updateMsdyn_agentmetadataoverride: Update (or upsert) a msdyn_agentmetadataoverride
- DELETE /msdyn_agentmetadataoverrides({msdyn_agentmetadataoverrideid}) — deleteMsdyn_agentmetadataoverride: Delete a msdyn_agentmetadataoverride

## msdyn_agentnudge
- GET /msdyn_agentnudges — listMsdyn_agentnudges: List msdyn_agentnudges
- POST /msdyn_agentnudges — createMsdyn_agentnudge: Create a msdyn_agentnudge
- GET /msdyn_agentnudges({msdyn_agentnudgeid}) — getMsdyn_agentnudge: Retrieve a msdyn_agentnudge
- PATCH /msdyn_agentnudges({msdyn_agentnudgeid}) — updateMsdyn_agentnudge: Update (or upsert) a msdyn_agentnudge
- DELETE /msdyn_agentnudges({msdyn_agentnudgeid}) — deleteMsdyn_agentnudge: Delete a msdyn_agentnudge

## msdyn_agentnudgetemplate
- GET /msdyn_agentnudgetemplates — listMsdyn_agentnudgetemplates: List msdyn_agentnudgetemplates
- POST /msdyn_agentnudgetemplates — createMsdyn_agentnudgetemplate: Create a msdyn_agentnudgetemplate
- GET /msdyn_agentnudgetemplates({msdyn_agentnudgetemplateid}) — getMsdyn_agentnudgetemplate: Retrieve a msdyn_agentnudgetemplate
- PATCH /msdyn_agentnudgetemplates({msdyn_agentnudgetemplateid}) — updateMsdyn_agentnudgetemplate: Update (or upsert) a msdyn_agentnudgetemplate
- DELETE /msdyn_agentnudgetemplates({msdyn_agentnudgetemplateid}) — deleteMsdyn_agentnudgetemplate: Delete a msdyn_agentnudgetemplate

## msdyn_agentregion
- GET /msdyn_agentregions — listMsdyn_agentregions: List msdyn_agentregions
- POST /msdyn_agentregions — createMsdyn_agentregion: Create a msdyn_agentregion
- GET /msdyn_agentregions({msdyn_agentregionid}) — getMsdyn_agentregion: Retrieve a msdyn_agentregion
- PATCH /msdyn_agentregions({msdyn_agentregionid}) — updateMsdyn_agentregion: Update (or upsert) a msdyn_agentregion
- DELETE /msdyn_agentregions({msdyn_agentregionid}) — deleteMsdyn_agentregion: Delete a msdyn_agentregion

## msdyn_agentresourceforecasting
- GET /msdyn_agentresourceforecastings — listMsdyn_agentresourceforecastings: List msdyn_agentresourceforecastings
- POST /msdyn_agentresourceforecastings — createMsdyn_agentresourceforecasting: Create a msdyn_agentresourceforecasting
- GET /msdyn_agentresourceforecastings({msdyn_agentresourceforecastingid}) — getMsdyn_agentresourceforecasting: Retrieve a msdyn_agentresourceforecasting
- PATCH /msdyn_agentresourceforecastings({msdyn_agentresourceforecastingid}) — updateMsdyn_agentresourceforecasting: Update (or upsert) a msdyn_agentresourceforecasting
- DELETE /msdyn_agentresourceforecastings({msdyn_agentresourceforecastingid}) — deleteMsdyn_agentresourceforecasting: Delete a msdyn_agentresourceforecasting

## msdyn_agentsetting
- GET /msdyn_agentsettings — listMsdyn_agentsettings: List msdyn_agentsettings
- POST /msdyn_agentsettings — createMsdyn_agentsetting: Create a msdyn_agentsetting
- GET /msdyn_agentsettings({msdyn_agentsettingid}) — getMsdyn_agentsetting: Retrieve a msdyn_agentsetting
- PATCH /msdyn_agentsettings({msdyn_agentsettingid}) — updateMsdyn_agentsetting: Update (or upsert) a msdyn_agentsetting
- DELETE /msdyn_agentsettings({msdyn_agentsettingid}) — deleteMsdyn_agentsetting: Delete a msdyn_agentsetting

## msdyn_agentsourceinfo
- GET /msdyn_agentsourceinfos — listMsdyn_agentsourceinfos: List msdyn_agentsourceinfos
- POST /msdyn_agentsourceinfos — createMsdyn_agentsourceinfo: Create a msdyn_agentsourceinfo
- GET /msdyn_agentsourceinfos({msdyn_agentsourceinfoid}) — getMsdyn_agentsourceinfo: Retrieve a msdyn_agentsourceinfo
- PATCH /msdyn_agentsourceinfos({msdyn_agentsourceinfoid}) — updateMsdyn_agentsourceinfo: Update (or upsert) a msdyn_agentsourceinfo
- DELETE /msdyn_agentsourceinfos({msdyn_agentsourceinfoid}) — deleteMsdyn_agentsourceinfo: Delete a msdyn_agentsourceinfo

## msdyn_agentstatus
- GET /msdyn_agentstatuses — listMsdyn_agentstatuses: List msdyn_agentstatuses
- POST /msdyn_agentstatuses — createMsdyn_agentstatus: Create a msdyn_agentstatus
- GET /msdyn_agentstatuses({msdyn_agentstatusid}) — getMsdyn_agentstatus: Retrieve a msdyn_agentstatus
- PATCH /msdyn_agentstatuses({msdyn_agentstatusid}) — updateMsdyn_agentstatus: Update (or upsert) a msdyn_agentstatus
- DELETE /msdyn_agentstatuses({msdyn_agentstatusid}) — deleteMsdyn_agentstatus: Delete a msdyn_agentstatus

## msdyn_agentstatushistory
- GET /msdyn_agentstatushistories — listMsdyn_agentstatushistories: List msdyn_agentstatushistories
- POST /msdyn_agentstatushistories — createMsdyn_agentstatushistory: Create a msdyn_agentstatushistory
- GET /msdyn_agentstatushistories({msdyn_agentstatushistoryid}) — getMsdyn_agentstatushistory: Retrieve a msdyn_agentstatushistory
- PATCH /msdyn_agentstatushistories({msdyn_agentstatushistoryid}) — updateMsdyn_agentstatushistory: Update (or upsert) a msdyn_agentstatushistory
- DELETE /msdyn_agentstatushistories({msdyn_agentstatushistoryid}) — deleteMsdyn_agentstatushistory: Delete a msdyn_agentstatushistory

## msdyn_agentuserpref
- GET /msdyn_agentuserpref — listMsdyn_agentuserpref: List msdyn_agentuserpref
- POST /msdyn_agentuserpref — createMsdyn_agentuserpref: Create a msdyn_agentuserpref
- GET /msdyn_agentuserpref({msdyn_agentuserprefid}) — getMsdyn_agentuserpref: Retrieve a msdyn_agentuserpref
- PATCH /msdyn_agentuserpref({msdyn_agentuserprefid}) — updateMsdyn_agentuserpref: Update (or upsert) a msdyn_agentuserpref
- DELETE /msdyn_agentuserpref({msdyn_agentuserprefid}) — deleteMsdyn_agentuserpref: Delete a msdyn_agentuserpref

## msdyn_aiagentstatus
- GET /msdyn_aiagentstatuses — listMsdyn_aiagentstatuses: List msdyn_aiagentstatuses
- POST /msdyn_aiagentstatuses — createMsdyn_aiagentstatus: Create a msdyn_aiagentstatus
- GET /msdyn_aiagentstatuses({msdyn_aiagentstatusid}) — getMsdyn_aiagentstatus: Retrieve a msdyn_aiagentstatus
- PATCH /msdyn_aiagentstatuses({msdyn_aiagentstatusid}) — updateMsdyn_aiagentstatus: Update (or upsert) a msdyn_aiagentstatus
- DELETE /msdyn_aiagentstatuses({msdyn_aiagentstatusid}) — deleteMsdyn_aiagentstatus: Delete a msdyn_aiagentstatus

## msdyn_aibdataset
- GET /msdyn_aibdatasets — listMsdyn_aibdatasets: List msdyn_aibdatasets
- POST /msdyn_aibdatasets — createMsdyn_aibdataset: Create a msdyn_aibdataset
- GET /msdyn_aibdatasets({msdyn_aibdatasetid}) — getMsdyn_aibdataset: Retrieve a msdyn_aibdataset
- PATCH /msdyn_aibdatasets({msdyn_aibdatasetid}) — updateMsdyn_aibdataset: Update (or upsert) a msdyn_aibdataset
- DELETE /msdyn_aibdatasets({msdyn_aibdatasetid}) — deleteMsdyn_aibdataset: Delete a msdyn_aibdataset

## msdyn_aibdatasetfile
- GET /msdyn_aibdatasetfiles — listMsdyn_aibdatasetfiles: List msdyn_aibdatasetfiles
- POST /msdyn_aibdatasetfiles — createMsdyn_aibdatasetfile: Create a msdyn_aibdatasetfile
- GET /msdyn_aibdatasetfiles({msdyn_aibdatasetfileid}) — getMsdyn_aibdatasetfile: Retrieve a msdyn_aibdatasetfile
- PATCH /msdyn_aibdatasetfiles({msdyn_aibdatasetfileid}) — updateMsdyn_aibdatasetfile: Update (or upsert) a msdyn_aibdatasetfile
- DELETE /msdyn_aibdatasetfiles({msdyn_aibdatasetfileid}) — deleteMsdyn_aibdatasetfile: Delete a msdyn_aibdatasetfile

## msdyn_aibdatasetrecord
- GET /msdyn_aibdatasetrecords — listMsdyn_aibdatasetrecords: List msdyn_aibdatasetrecords
- POST /msdyn_aibdatasetrecords — createMsdyn_aibdatasetrecord: Create a msdyn_aibdatasetrecord
- GET /msdyn_aibdatasetrecords({msdyn_aibdatasetrecordid}) — getMsdyn_aibdatasetrecord: Retrieve a msdyn_aibdatasetrecord
- PATCH /msdyn_aibdatasetrecords({msdyn_aibdatasetrecordid}) — updateMsdyn_aibdatasetrecord: Update (or upsert) a msdyn_aibdatasetrecord
- DELETE /msdyn_aibdatasetrecords({msdyn_aibdatasetrecordid}) — deleteMsdyn_aibdatasetrecord: Delete a msdyn_aibdatasetrecord

## msdyn_aibdatasetscontainer
- GET /msdyn_aibdatasetscontainers — listMsdyn_aibdatasetscontainers: List msdyn_aibdatasetscontainers
- POST /msdyn_aibdatasetscontainers — createMsdyn_aibdatasetscontainer: Create a msdyn_aibdatasetscontainer
- GET /msdyn_aibdatasetscontainers({msdyn_aibdatasetscontainerid}) — getMsdyn_aibdatasetscontainer: Retrieve a msdyn_aibdatasetscontainer
- PATCH /msdyn_aibdatasetscontainers({msdyn_aibdatasetscontainerid}) — updateMsdyn_aibdatasetscontainer: Update (or upsert) a msdyn_aibdatasetscontainer
- DELETE /msdyn_aibdatasetscontainers({msdyn_aibdatasetscontainerid}) — deleteMsdyn_aibdatasetscontainer: Delete a msdyn_aibdatasetscontainer

## msdyn_aibfeedbackloop
- GET /msdyn_aibfeedbackloops — listMsdyn_aibfeedbackloops: List msdyn_aibfeedbackloops
- POST /msdyn_aibfeedbackloops — createMsdyn_aibfeedbackloop: Create a msdyn_aibfeedbackloop
- GET /msdyn_aibfeedbackloops({msdyn_aibfeedbackloopid}) — getMsdyn_aibfeedbackloop: Retrieve a msdyn_aibfeedbackloop
- PATCH /msdyn_aibfeedbackloops({msdyn_aibfeedbackloopid}) — updateMsdyn_aibfeedbackloop: Update (or upsert) a msdyn_aibfeedbackloop
- DELETE /msdyn_aibfeedbackloops({msdyn_aibfeedbackloopid}) — deleteMsdyn_aibfeedbackloop: Delete a msdyn_aibfeedbackloop

## msdyn_aibfile
- GET /msdyn_aibfiles — listMsdyn_aibfiles: List msdyn_aibfiles
- POST /msdyn_aibfiles — createMsdyn_aibfile: Create a msdyn_aibfile
- GET /msdyn_aibfiles({msdyn_aibfileid}) — getMsdyn_aibfile: Retrieve a msdyn_aibfile
- PATCH /msdyn_aibfiles({msdyn_aibfileid}) — updateMsdyn_aibfile: Update (or upsert) a msdyn_aibfile
- DELETE /msdyn_aibfiles({msdyn_aibfileid}) — deleteMsdyn_aibfile: Delete a msdyn_aibfile

## msdyn_aibfileattacheddata
- GET /msdyn_aibfileattacheddatas — listMsdyn_aibfileattacheddatas: List msdyn_aibfileattacheddatas
- POST /msdyn_aibfileattacheddatas — createMsdyn_aibfileattacheddata: Create a msdyn_aibfileattacheddata
- GET /msdyn_aibfileattacheddatas({msdyn_aibfileattacheddataid}) — getMsdyn_aibfileattacheddata: Retrieve a msdyn_aibfileattacheddata
- PATCH /msdyn_aibfileattacheddatas({msdyn_aibfileattacheddataid}) — updateMsdyn_aibfileattacheddata: Update (or upsert) a msdyn_aibfileattacheddata
- DELETE /msdyn_aibfileattacheddatas({msdyn_aibfileattacheddataid}) — deleteMsdyn_aibfileattacheddata: Delete a msdyn_aibfileattacheddata

## msdyn_aiconfiguration
- GET /msdyn_aiconfigurations — listMsdyn_aiconfigurations: List msdyn_aiconfigurations
- POST /msdyn_aiconfigurations — createMsdyn_aiconfiguration: Create a msdyn_aiconfiguration
- GET /msdyn_aiconfigurations({msdyn_aiconfigurationid}) — getMsdyn_aiconfiguration: Retrieve a msdyn_aiconfiguration
- PATCH /msdyn_aiconfigurations({msdyn_aiconfigurationid}) — updateMsdyn_aiconfiguration: Update (or upsert) a msdyn_aiconfiguration
- DELETE /msdyn_aiconfigurations({msdyn_aiconfigurationid}) — deleteMsdyn_aiconfiguration: Delete a msdyn_aiconfiguration
- POST /msdyn_aiconfigurations({msdyn_aiconfigurationid})/Microsoft.Dynamics.CRM.CancelTraining — cancelTrainingOnMsdyn_aiconfiguration: CancelTraining action
- POST /msdyn_aiconfigurations({msdyn_aiconfigurationid})/Microsoft.Dynamics.CRM.PublishAIConfiguration — publishAIConfigurationOnMsdyn_aiconfiguration: PublishAIConfiguration action
- POST /msdyn_aiconfigurations({msdyn_aiconfigurationid})/Microsoft.Dynamics.CRM.QuickTest — quickTestOnMsdyn_aiconfiguration: QuickTest action
- POST /msdyn_aiconfigurations({msdyn_aiconfigurationid})/Microsoft.Dynamics.CRM.ScheduleTraining — scheduleTrainingOnMsdyn_aiconfiguration: ScheduleTraining action
- POST /msdyn_aiconfigurations({msdyn_aiconfigurationid})/Microsoft.Dynamics.CRM.Train — trainOnMsdyn_aiconfiguration: Train action
- POST /msdyn_aiconfigurations({msdyn_aiconfigurationid})/Microsoft.Dynamics.CRM.UnpublishAIConfiguration — unpublishAIConfigurationOnMsdyn_aiconfiguration: UnpublishAIConfiguration action
- POST /msdyn_aiconfigurations({msdyn_aiconfigurationid})/Microsoft.Dynamics.CRM.UnscheduleTraining — unscheduleTrainingOnMsdyn_aiconfiguration: UnscheduleTraining action

## msdyn_aiconfiguration_documenttemplate
- GET /msdyn_aiconfiguration_documenttemplateset — listMsdyn_aiconfiguration_documenttemplateset: List msdyn_aiconfiguration_documenttemplateset

## msdyn_aiconnectormapping
- GET /msdyn_aiconnectormappings — listMsdyn_aiconnectormappings: List msdyn_aiconnectormappings
- POST /msdyn_aiconnectormappings — createMsdyn_aiconnectormapping: Create a msdyn_aiconnectormapping
- GET /msdyn_aiconnectormappings({msdyn_aiconnectormappingid}) — getMsdyn_aiconnectormapping: Retrieve a msdyn_aiconnectormapping
- PATCH /msdyn_aiconnectormappings({msdyn_aiconnectormappingid}) — updateMsdyn_aiconnectormapping: Update (or upsert) a msdyn_aiconnectormapping
- DELETE /msdyn_aiconnectormappings({msdyn_aiconnectormappingid}) — deleteMsdyn_aiconnectormapping: Delete a msdyn_aiconnectormapping

## msdyn_aicontactsuggestion
- GET /msdyn_aicontactsuggestions — listMsdyn_aicontactsuggestions: List msdyn_aicontactsuggestions
- POST /msdyn_aicontactsuggestions — createMsdyn_aicontactsuggestion: Create a msdyn_aicontactsuggestion
- GET /msdyn_aicontactsuggestions({msdyn_aicontactsuggestionid}) — getMsdyn_aicontactsuggestion: Retrieve a msdyn_aicontactsuggestion
- PATCH /msdyn_aicontactsuggestions({msdyn_aicontactsuggestionid}) — updateMsdyn_aicontactsuggestion: Update (or upsert) a msdyn_aicontactsuggestion
- DELETE /msdyn_aicontactsuggestions({msdyn_aicontactsuggestionid}) — deleteMsdyn_aicontactsuggestion: Delete a msdyn_aicontactsuggestion

## msdyn_aidataprocessingevent
- GET /msdyn_aidataprocessingevents — listMsdyn_aidataprocessingevents: List msdyn_aidataprocessingevents
- POST /msdyn_aidataprocessingevents — createMsdyn_aidataprocessingevent: Create a msdyn_aidataprocessingevent
- GET /msdyn_aidataprocessingevents({msdyn_aidataprocessingeventid}) — getMsdyn_aidataprocessingevent: Retrieve a msdyn_aidataprocessingevent
- PATCH /msdyn_aidataprocessingevents({msdyn_aidataprocessingeventid}) — updateMsdyn_aidataprocessingevent: Update (or upsert) a msdyn_aidataprocessingevent
- DELETE /msdyn_aidataprocessingevents({msdyn_aidataprocessingeventid}) — deleteMsdyn_aidataprocessingevent: Delete a msdyn_aidataprocessingevent

## msdyn_aidescoptimizationrun
- GET /msdyn_aidescoptimizationruns — listMsdyn_aidescoptimizationruns: List msdyn_aidescoptimizationruns
- POST /msdyn_aidescoptimizationruns — createMsdyn_aidescoptimizationrun: Create a msdyn_aidescoptimizationrun
- GET /msdyn_aidescoptimizationruns({msdyn_aidescoptimizationrunid}) — getMsdyn_aidescoptimizationrun: Retrieve a msdyn_aidescoptimizationrun
- PATCH /msdyn_aidescoptimizationruns({msdyn_aidescoptimizationrunid}) — updateMsdyn_aidescoptimizationrun: Update (or upsert) a msdyn_aidescoptimizationrun
- DELETE /msdyn_aidescoptimizationruns({msdyn_aidescoptimizationrunid}) — deleteMsdyn_aidescoptimizationrun: Delete a msdyn_aidescoptimizationrun

## msdyn_aidescriptioncandidate
- GET /msdyn_aidescriptioncandidates — listMsdyn_aidescriptioncandidates: List msdyn_aidescriptioncandidates
- POST /msdyn_aidescriptioncandidates — createMsdyn_aidescriptioncandidate: Create a msdyn_aidescriptioncandidate
- GET /msdyn_aidescriptioncandidates({msdyn_aidescriptioncandidateid}) — getMsdyn_aidescriptioncandidate: Retrieve a msdyn_aidescriptioncandidate
- PATCH /msdyn_aidescriptioncandidates({msdyn_aidescriptioncandidateid}) — updateMsdyn_aidescriptioncandidate: Update (or upsert) a msdyn_aidescriptioncandidate
- DELETE /msdyn_aidescriptioncandidates({msdyn_aidescriptioncandidateid}) — deleteMsdyn_aidescriptioncandidate: Delete a msdyn_aidescriptioncandidate

## msdyn_aidescriptionpublishjob
- GET /msdyn_aidescriptionpublishjobs — listMsdyn_aidescriptionpublishjobs: List msdyn_aidescriptionpublishjobs
- POST /msdyn_aidescriptionpublishjobs — createMsdyn_aidescriptionpublishjob: Create a msdyn_aidescriptionpublishjob
- GET /msdyn_aidescriptionpublishjobs({msdyn_aidescriptionpublishjobid}) — getMsdyn_aidescriptionpublishjob: Retrieve a msdyn_aidescriptionpublishjob
- PATCH /msdyn_aidescriptionpublishjobs({msdyn_aidescriptionpublishjobid}) — updateMsdyn_aidescriptionpublishjob: Update (or upsert) a msdyn_aidescriptionpublishjob
- DELETE /msdyn_aidescriptionpublishjobs({msdyn_aidescriptionpublishjobid}) — deleteMsdyn_aidescriptionpublishjob: Delete a msdyn_aidescriptionpublishjob

## msdyn_aidescriptionrun
- GET /msdyn_aidescriptionruns — listMsdyn_aidescriptionruns: List msdyn_aidescriptionruns
- POST /msdyn_aidescriptionruns — createMsdyn_aidescriptionrun: Create a msdyn_aidescriptionrun
- GET /msdyn_aidescriptionruns({msdyn_aidescriptionrunid}) — getMsdyn_aidescriptionrun: Retrieve a msdyn_aidescriptionrun
- PATCH /msdyn_aidescriptionruns({msdyn_aidescriptionrunid}) — updateMsdyn_aidescriptionrun: Update (or upsert) a msdyn_aidescriptionrun
- DELETE /msdyn_aidescriptionruns({msdyn_aidescriptionrunid}) — deleteMsdyn_aidescriptionrun: Delete a msdyn_aidescriptionrun

## msdyn_aidescriptionsettings
- GET /msdyn_aidescriptionsettings — listMsdyn_aidescriptionsettings: List msdyn_aidescriptionsettings
- POST /msdyn_aidescriptionsettings — createMsdyn_aidescriptionsettings: Create a msdyn_aidescriptionsettings
- GET /msdyn_aidescriptionsettings({msdyn_aidescriptionsettingsid}) — getMsdyn_aidescriptionsettings: Retrieve a msdyn_aidescriptionsettings
- PATCH /msdyn_aidescriptionsettings({msdyn_aidescriptionsettingsid}) — updateMsdyn_aidescriptionsettings: Update (or upsert) a msdyn_aidescriptionsettings
- DELETE /msdyn_aidescriptionsettings({msdyn_aidescriptionsettingsid}) — deleteMsdyn_aidescriptionsettings: Delete a msdyn_aidescriptionsettings

## msdyn_aidescriptionvalue
- GET /msdyn_aidescriptionvalues — listMsdyn_aidescriptionvalues: List msdyn_aidescriptionvalues
- POST /msdyn_aidescriptionvalues — createMsdyn_aidescriptionvalue: Create a msdyn_aidescriptionvalue
- GET /msdyn_aidescriptionvalues({msdyn_aidescriptionvalueid}) — getMsdyn_aidescriptionvalue: Retrieve a msdyn_aidescriptionvalue
- PATCH /msdyn_aidescriptionvalues({msdyn_aidescriptionvalueid}) — updateMsdyn_aidescriptionvalue: Update (or upsert) a msdyn_aidescriptionvalue
- DELETE /msdyn_aidescriptionvalues({msdyn_aidescriptionvalueid}) — deleteMsdyn_aidescriptionvalue: Delete a msdyn_aidescriptionvalue

## msdyn_aidocumenttemplate
- GET /msdyn_aidocumenttemplates — listMsdyn_aidocumenttemplates: List msdyn_aidocumenttemplates
- POST /msdyn_aidocumenttemplates — createMsdyn_aidocumenttemplate: Create a msdyn_aidocumenttemplate
- GET /msdyn_aidocumenttemplates({msdyn_aidocumenttemplateid}) — getMsdyn_aidocumenttemplate: Retrieve a msdyn_aidocumenttemplate
- PATCH /msdyn_aidocumenttemplates({msdyn_aidocumenttemplateid}) — updateMsdyn_aidocumenttemplate: Update (or upsert) a msdyn_aidocumenttemplate
- DELETE /msdyn_aidocumenttemplates({msdyn_aidocumenttemplateid}) — deleteMsdyn_aidocumenttemplate: Delete a msdyn_aidocumenttemplate

## msdyn_aievaluationconfiguration
- GET /msdyn_aievaluationconfigurations — listMsdyn_aievaluationconfigurations: List msdyn_aievaluationconfigurations
- POST /msdyn_aievaluationconfigurations — createMsdyn_aievaluationconfiguration: Create a msdyn_aievaluationconfiguration
- GET /msdyn_aievaluationconfigurations({msdyn_aievaluationconfigurationid}) — getMsdyn_aievaluationconfiguration: Retrieve a msdyn_aievaluationconfiguration
- PATCH /msdyn_aievaluationconfigurations({msdyn_aievaluationconfigurationid}) — updateMsdyn_aievaluationconfiguration: Update (or upsert) a msdyn_aievaluationconfiguration
- DELETE /msdyn_aievaluationconfigurations({msdyn_aievaluationconfigurationid}) — deleteMsdyn_aievaluationconfiguration: Delete a msdyn_aievaluationconfiguration

## msdyn_aievaluationrun
- GET /msdyn_aievaluationruns — listMsdyn_aievaluationruns: List msdyn_aievaluationruns
- POST /msdyn_aievaluationruns — createMsdyn_aievaluationrun: Create a msdyn_aievaluationrun
- GET /msdyn_aievaluationruns({msdyn_aievaluationrunid}) — getMsdyn_aievaluationrun: Retrieve a msdyn_aievaluationrun
- PATCH /msdyn_aievaluationruns({msdyn_aievaluationrunid}) — updateMsdyn_aievaluationrun: Update (or upsert) a msdyn_aievaluationrun
- DELETE /msdyn_aievaluationruns({msdyn_aievaluationrunid}) — deleteMsdyn_aievaluationrun: Delete a msdyn_aievaluationrun

## msdyn_aievent
- GET /msdyn_aievents — listMsdyn_aievents: List msdyn_aievents
- POST /msdyn_aievents — createMsdyn_aievent: Create a msdyn_aievent
- GET /msdyn_aievents({msdyn_aieventid}) — getMsdyn_aievent: Retrieve a msdyn_aievent
- PATCH /msdyn_aievents({msdyn_aieventid}) — updateMsdyn_aievent: Update (or upsert) a msdyn_aievent
- DELETE /msdyn_aievents({msdyn_aieventid}) — deleteMsdyn_aievent: Delete a msdyn_aievent

## msdyn_aifptrainingdocument
- GET /msdyn_aifptrainingdocuments — listMsdyn_aifptrainingdocuments: List msdyn_aifptrainingdocuments
- POST /msdyn_aifptrainingdocuments — createMsdyn_aifptrainingdocument: Create a msdyn_aifptrainingdocument
- GET /msdyn_aifptrainingdocuments({msdyn_aifptrainingdocumentid}) — getMsdyn_aifptrainingdocument: Retrieve a msdyn_aifptrainingdocument
- PATCH /msdyn_aifptrainingdocuments({msdyn_aifptrainingdocumentid}) — updateMsdyn_aifptrainingdocument: Update (or upsert) a msdyn_aifptrainingdocument
- DELETE /msdyn_aifptrainingdocuments({msdyn_aifptrainingdocumentid}) — deleteMsdyn_aifptrainingdocument: Delete a msdyn_aifptrainingdocument

## msdyn_aimodel
- GET /msdyn_aimodels — listMsdyn_aimodels: List msdyn_aimodels
- POST /msdyn_aimodels — createMsdyn_aimodel: Create a msdyn_aimodel
- GET /msdyn_aimodels({msdyn_aimodelid}) — getMsdyn_aimodel: Retrieve a msdyn_aimodel
- PATCH /msdyn_aimodels({msdyn_aimodelid}) — updateMsdyn_aimodel: Update (or upsert) a msdyn_aimodel
- DELETE /msdyn_aimodels({msdyn_aimodelid}) — deleteMsdyn_aimodel: Delete a msdyn_aimodel
- POST /msdyn_aimodels({msdyn_aimodelid})/Microsoft.Dynamics.CRM.AddToFeedbackLoop — addToFeedbackLoopOnMsdyn_aimodel: AddToFeedbackLoop action
- POST /msdyn_aimodels({msdyn_aimodelid})/Microsoft.Dynamics.CRM.BatchPrediction — batchPredictionOnMsdyn_aimodel: BatchPrediction action
- POST /msdyn_aimodels({msdyn_aimodelid})/Microsoft.Dynamics.CRM.Predict — predictOnMsdyn_aimodel: Predict action
- POST /msdyn_aimodels({msdyn_aimodelid})/Microsoft.Dynamics.CRM.PredictByReference — predictByReferenceOnMsdyn_aimodel: PredictByReference action
- POST /msdyn_aimodels({msdyn_aimodelid})/Microsoft.Dynamics.CRM.PredictionSchema — predictionSchemaOnMsdyn_aimodel: PredictionSchema action
- POST /msdyn_aimodels({msdyn_aimodelid})/Microsoft.Dynamics.CRM.SchedulePrediction — schedulePredictionOnMsdyn_aimodel: SchedulePrediction action
- POST /msdyn_aimodels({msdyn_aimodelid})/Microsoft.Dynamics.CRM.ScheduleRetrain — scheduleRetrainOnMsdyn_aimodel: ScheduleRetrain action
- POST /msdyn_aimodels({msdyn_aimodelid})/Microsoft.Dynamics.CRM.UnschedulePrediction — unschedulePredictionOnMsdyn_aimodel: UnschedulePrediction action

## msdyn_aiodimage
- GET /msdyn_aiodimages — listMsdyn_aiodimages: List msdyn_aiodimages
- POST /msdyn_aiodimages — createMsdyn_aiodimage: Create a msdyn_aiodimage
- GET /msdyn_aiodimages({msdyn_aiodimageid}) — getMsdyn_aiodimage: Retrieve a msdyn_aiodimage
- PATCH /msdyn_aiodimages({msdyn_aiodimageid}) — updateMsdyn_aiodimage: Update (or upsert) a msdyn_aiodimage
- DELETE /msdyn_aiodimages({msdyn_aiodimageid}) — deleteMsdyn_aiodimage: Delete a msdyn_aiodimage

## msdyn_aiodlabel
- GET /msdyn_aiodlabels — listMsdyn_aiodlabels: List msdyn_aiodlabels
- POST /msdyn_aiodlabels — createMsdyn_aiodlabel: Create a msdyn_aiodlabel
- GET /msdyn_aiodlabels({msdyn_aiodlabelid}) — getMsdyn_aiodlabel: Retrieve a msdyn_aiodlabel
- PATCH /msdyn_aiodlabels({msdyn_aiodlabelid}) — updateMsdyn_aiodlabel: Update (or upsert) a msdyn_aiodlabel
- DELETE /msdyn_aiodlabels({msdyn_aiodlabelid}) — deleteMsdyn_aiodlabel: Delete a msdyn_aiodlabel

## msdyn_aiodtrainingboundingbox
- GET /msdyn_aiodtrainingboundingboxes — listMsdyn_aiodtrainingboundingboxes: List msdyn_aiodtrainingboundingboxes
- POST /msdyn_aiodtrainingboundingboxes — createMsdyn_aiodtrainingboundingbox: Create a msdyn_aiodtrainingboundingbox
- GET /msdyn_aiodtrainingboundingboxes({msdyn_aiodtrainingboundingboxid}) — getMsdyn_aiodtrainingboundingbox: Retrieve a msdyn_aiodtrainingboundingbox
- PATCH /msdyn_aiodtrainingboundingboxes({msdyn_aiodtrainingboundingboxid}) — updateMsdyn_aiodtrainingboundingbox: Update (or upsert) a msdyn_aiodtrainingboundingbox
- DELETE /msdyn_aiodtrainingboundingboxes({msdyn_aiodtrainingboundingboxid}) — deleteMsdyn_aiodtrainingboundingbox: Delete a msdyn_aiodtrainingboundingbox

## msdyn_aiodtrainingimage
- GET /msdyn_aiodtrainingimages — listMsdyn_aiodtrainingimages: List msdyn_aiodtrainingimages
- POST /msdyn_aiodtrainingimages — createMsdyn_aiodtrainingimage: Create a msdyn_aiodtrainingimage
- GET /msdyn_aiodtrainingimages({msdyn_aiodtrainingimageid}) — getMsdyn_aiodtrainingimage: Retrieve a msdyn_aiodtrainingimage
- PATCH /msdyn_aiodtrainingimages({msdyn_aiodtrainingimageid}) — updateMsdyn_aiodtrainingimage: Update (or upsert) a msdyn_aiodtrainingimage
- DELETE /msdyn_aiodtrainingimages({msdyn_aiodtrainingimageid}) — deleteMsdyn_aiodtrainingimage: Delete a msdyn_aiodtrainingimage

## msdyn_aisimulationresult
- GET /msdyn_aisimulationresults — listMsdyn_aisimulationresults: List msdyn_aisimulationresults
- POST /msdyn_aisimulationresults — createMsdyn_aisimulationresult: Create a msdyn_aisimulationresult
- GET /msdyn_aisimulationresults({msdyn_aisimulationresultid}) — getMsdyn_aisimulationresult: Retrieve a msdyn_aisimulationresult
- PATCH /msdyn_aisimulationresults({msdyn_aisimulationresultid}) — updateMsdyn_aisimulationresult: Update (or upsert) a msdyn_aisimulationresult
- DELETE /msdyn_aisimulationresults({msdyn_aisimulationresultid}) — deleteMsdyn_aisimulationresult: Delete a msdyn_aisimulationresult

## msdyn_aisimulationrun
- GET /msdyn_aisimulationruns — listMsdyn_aisimulationruns: List msdyn_aisimulationruns
- POST /msdyn_aisimulationruns — createMsdyn_aisimulationrun: Create a msdyn_aisimulationrun
- GET /msdyn_aisimulationruns({msdyn_aisimulationrunid}) — getMsdyn_aisimulationrun: Retrieve a msdyn_aisimulationrun
- PATCH /msdyn_aisimulationruns({msdyn_aisimulationrunid}) — updateMsdyn_aisimulationrun: Update (or upsert) a msdyn_aisimulationrun
- DELETE /msdyn_aisimulationruns({msdyn_aisimulationrunid}) — deleteMsdyn_aisimulationrun: Delete a msdyn_aisimulationrun

## msdyn_aitemplate
- GET /msdyn_aitemplates — listMsdyn_aitemplates: List msdyn_aitemplates
- POST /msdyn_aitemplates — createMsdyn_aitemplate: Create a msdyn_aitemplate
- GET /msdyn_aitemplates({msdyn_aitemplateid}) — getMsdyn_aitemplate: Retrieve a msdyn_aitemplate
- PATCH /msdyn_aitemplates({msdyn_aitemplateid}) — updateMsdyn_aitemplate: Update (or upsert) a msdyn_aitemplate
- DELETE /msdyn_aitemplates({msdyn_aitemplateid}) — deleteMsdyn_aitemplate: Delete a msdyn_aitemplate

## msdyn_aitestcase
- GET /msdyn_aitestcases — listMsdyn_aitestcases: List msdyn_aitestcases
- POST /msdyn_aitestcases — createMsdyn_aitestcase: Create a msdyn_aitestcase
- GET /msdyn_aitestcases({msdyn_aitestcaseid}) — getMsdyn_aitestcase: Retrieve a msdyn_aitestcase
- PATCH /msdyn_aitestcases({msdyn_aitestcaseid}) — updateMsdyn_aitestcase: Update (or upsert) a msdyn_aitestcase
- DELETE /msdyn_aitestcases({msdyn_aitestcaseid}) — deleteMsdyn_aitestcase: Delete a msdyn_aitestcase

## msdyn_aitestcasedocument
- GET /msdyn_aitestcasedocuments — listMsdyn_aitestcasedocuments: List msdyn_aitestcasedocuments
- POST /msdyn_aitestcasedocuments — createMsdyn_aitestcasedocument: Create a msdyn_aitestcasedocument
- GET /msdyn_aitestcasedocuments({msdyn_aitestcasedocumentid}) — getMsdyn_aitestcasedocument: Retrieve a msdyn_aitestcasedocument
- PATCH /msdyn_aitestcasedocuments({msdyn_aitestcasedocumentid}) — updateMsdyn_aitestcasedocument: Update (or upsert) a msdyn_aitestcasedocument
- DELETE /msdyn_aitestcasedocuments({msdyn_aitestcasedocumentid}) — deleteMsdyn_aitestcasedocument: Delete a msdyn_aitestcasedocument

## msdyn_aitestcaseinput
- GET /msdyn_aitestcaseinputs — listMsdyn_aitestcaseinputs: List msdyn_aitestcaseinputs
- POST /msdyn_aitestcaseinputs — createMsdyn_aitestcaseinput: Create a msdyn_aitestcaseinput
- GET /msdyn_aitestcaseinputs({msdyn_aitestcaseinputid}) — getMsdyn_aitestcaseinput: Retrieve a msdyn_aitestcaseinput
- PATCH /msdyn_aitestcaseinputs({msdyn_aitestcaseinputid}) — updateMsdyn_aitestcaseinput: Update (or upsert) a msdyn_aitestcaseinput
- DELETE /msdyn_aitestcaseinputs({msdyn_aitestcaseinputid}) — deleteMsdyn_aitestcaseinput: Delete a msdyn_aitestcaseinput

## msdyn_aitestrun
- GET /msdyn_aitestruns — listMsdyn_aitestruns: List msdyn_aitestruns
- POST /msdyn_aitestruns — createMsdyn_aitestrun: Create a msdyn_aitestrun
- GET /msdyn_aitestruns({msdyn_aitestrunid}) — getMsdyn_aitestrun: Retrieve a msdyn_aitestrun
- PATCH /msdyn_aitestruns({msdyn_aitestrunid}) — updateMsdyn_aitestrun: Update (or upsert) a msdyn_aitestrun
- DELETE /msdyn_aitestruns({msdyn_aitestrunid}) — deleteMsdyn_aitestrun: Delete a msdyn_aitestrun

## msdyn_aitestrunbatch
- GET /msdyn_aitestrunbatches — listMsdyn_aitestrunbatches: List msdyn_aitestrunbatches
- POST /msdyn_aitestrunbatches — createMsdyn_aitestrunbatch: Create a msdyn_aitestrunbatch
- GET /msdyn_aitestrunbatches({msdyn_aitestrunbatchid}) — getMsdyn_aitestrunbatch: Retrieve a msdyn_aitestrunbatch
- PATCH /msdyn_aitestrunbatches({msdyn_aitestrunbatchid}) — updateMsdyn_aitestrunbatch: Update (or upsert) a msdyn_aitestrunbatch
- DELETE /msdyn_aitestrunbatches({msdyn_aitestrunbatchid}) — deleteMsdyn_aitestrunbatch: Delete a msdyn_aitestrunbatch

## msdyn_alwaysrunsqasegment
- GET /msdyn_alwaysrunsqasegments — listMsdyn_alwaysrunsqasegments: List msdyn_alwaysrunsqasegments
- POST /msdyn_alwaysrunsqasegments — createMsdyn_alwaysrunsqasegment: Create a msdyn_alwaysrunsqasegment
- GET /msdyn_alwaysrunsqasegments({msdyn_alwaysrunsqasegmentid}) — getMsdyn_alwaysrunsqasegment: Retrieve a msdyn_alwaysrunsqasegment
- PATCH /msdyn_alwaysrunsqasegments({msdyn_alwaysrunsqasegmentid}) — updateMsdyn_alwaysrunsqasegment: Update (or upsert) a msdyn_alwaysrunsqasegment
- DELETE /msdyn_alwaysrunsqasegments({msdyn_alwaysrunsqasegmentid}) — deleteMsdyn_alwaysrunsqasegment: Delete a msdyn_alwaysrunsqasegment

## msdyn_analysiscomponent
- GET /msdyn_analysiscomponents — listMsdyn_analysiscomponents: List msdyn_analysiscomponents
- POST /msdyn_analysiscomponents — createMsdyn_analysiscomponent: Create a msdyn_analysiscomponent
- GET /msdyn_analysiscomponents({msdyn_analysiscomponentid}) — getMsdyn_analysiscomponent: Retrieve a msdyn_analysiscomponent
- PATCH /msdyn_analysiscomponents({msdyn_analysiscomponentid}) — updateMsdyn_analysiscomponent: Update (or upsert) a msdyn_analysiscomponent
- DELETE /msdyn_analysiscomponents({msdyn_analysiscomponentid}) — deleteMsdyn_analysiscomponent: Delete a msdyn_analysiscomponent

## msdyn_analysisjob
- GET /msdyn_analysisjobs — listMsdyn_analysisjobs: List msdyn_analysisjobs
- POST /msdyn_analysisjobs — createMsdyn_analysisjob: Create a msdyn_analysisjob
- GET /msdyn_analysisjobs({msdyn_analysisjobid}) — getMsdyn_analysisjob: Retrieve a msdyn_analysisjob
- PATCH /msdyn_analysisjobs({msdyn_analysisjobid}) — updateMsdyn_analysisjob: Update (or upsert) a msdyn_analysisjob
- DELETE /msdyn_analysisjobs({msdyn_analysisjobid}) — deleteMsdyn_analysisjob: Delete a msdyn_analysisjob

## msdyn_analysisoverride
- GET /msdyn_analysisoverrides — listMsdyn_analysisoverrides: List msdyn_analysisoverrides
- POST /msdyn_analysisoverrides — createMsdyn_analysisoverride: Create a msdyn_analysisoverride
- GET /msdyn_analysisoverrides({msdyn_analysisoverrideid}) — getMsdyn_analysisoverride: Retrieve a msdyn_analysisoverride
- PATCH /msdyn_analysisoverrides({msdyn_analysisoverrideid}) — updateMsdyn_analysisoverride: Update (or upsert) a msdyn_analysisoverride
- DELETE /msdyn_analysisoverrides({msdyn_analysisoverrideid}) — deleteMsdyn_analysisoverride: Delete a msdyn_analysisoverride

## msdyn_analysisresult
- GET /msdyn_analysisresults — listMsdyn_analysisresults: List msdyn_analysisresults
- POST /msdyn_analysisresults — createMsdyn_analysisresult: Create a msdyn_analysisresult
- GET /msdyn_analysisresults({msdyn_analysisresultid}) — getMsdyn_analysisresult: Retrieve a msdyn_analysisresult
- PATCH /msdyn_analysisresults({msdyn_analysisresultid}) — updateMsdyn_analysisresult: Update (or upsert) a msdyn_analysisresult
- DELETE /msdyn_analysisresults({msdyn_analysisresultid}) — deleteMsdyn_analysisresult: Delete a msdyn_analysisresult

## msdyn_analysisresultdetail
- GET /msdyn_analysisresultdetails — listMsdyn_analysisresultdetails: List msdyn_analysisresultdetails
- POST /msdyn_analysisresultdetails — createMsdyn_analysisresultdetail: Create a msdyn_analysisresultdetail
- GET /msdyn_analysisresultdetails({msdyn_analysisresultdetailid}) — getMsdyn_analysisresultdetail: Retrieve a msdyn_analysisresultdetail
- PATCH /msdyn_analysisresultdetails({msdyn_analysisresultdetailid}) — updateMsdyn_analysisresultdetail: Update (or upsert) a msdyn_analysisresultdetail
- DELETE /msdyn_analysisresultdetails({msdyn_analysisresultdetailid}) — deleteMsdyn_analysisresultdetail: Delete a msdyn_analysisresultdetail

## msdyn_analytics
- GET /msdyn_analyticses — listMsdyn_analyticses: List msdyn_analyticses
- POST /msdyn_analyticses — createMsdyn_analytics: Create a msdyn_analytics
- GET /msdyn_analyticses({msdyn_analyticsid}) — getMsdyn_analytics: Retrieve a msdyn_analytics
- PATCH /msdyn_analyticses({msdyn_analyticsid}) — updateMsdyn_analytics: Update (or upsert) a msdyn_analytics
- DELETE /msdyn_analyticses({msdyn_analyticsid}) — deleteMsdyn_analytics: Delete a msdyn_analytics

## msdyn_appconfiguration
- GET /msdyn_appconfigurations — listMsdyn_appconfigurations: List msdyn_appconfigurations
- POST /msdyn_appconfigurations — createMsdyn_appconfiguration: Create a msdyn_appconfiguration
- GET /msdyn_appconfigurations({msdyn_appconfigurationid}) — getMsdyn_appconfiguration: Retrieve a msdyn_appconfiguration
- PATCH /msdyn_appconfigurations({msdyn_appconfigurationid}) — updateMsdyn_appconfiguration: Update (or upsert) a msdyn_appconfiguration
- DELETE /msdyn_appconfigurations({msdyn_appconfigurationid}) — deleteMsdyn_appconfiguration: Delete a msdyn_appconfiguration

## msdyn_appcopilotconfiguration
- GET /msdyn_appcopilotconfigurations — listMsdyn_appcopilotconfigurations: List msdyn_appcopilotconfigurations
- POST /msdyn_appcopilotconfigurations — createMsdyn_appcopilotconfiguration: Create a msdyn_appcopilotconfiguration
- GET /msdyn_appcopilotconfigurations({msdyn_appcopilotconfigurationid}) — getMsdyn_appcopilotconfiguration: Retrieve a msdyn_appcopilotconfiguration
- PATCH /msdyn_appcopilotconfigurations({msdyn_appcopilotconfigurationid}) — updateMsdyn_appcopilotconfiguration: Update (or upsert) a msdyn_appcopilotconfiguration
- DELETE /msdyn_appcopilotconfigurations({msdyn_appcopilotconfigurationid}) — deleteMsdyn_appcopilotconfiguration: Delete a msdyn_appcopilotconfiguration

## msdyn_appinsightsmetadata
- GET /msdyn_appinsightsmetadatas — listMsdyn_appinsightsmetadatas: List msdyn_appinsightsmetadatas
- POST /msdyn_appinsightsmetadatas — createMsdyn_appinsightsmetadata: Create a msdyn_appinsightsmetadata
- GET /msdyn_appinsightsmetadatas({msdyn_appinsightsmetadataid}) — getMsdyn_appinsightsmetadata: Retrieve a msdyn_appinsightsmetadata
- PATCH /msdyn_appinsightsmetadatas({msdyn_appinsightsmetadataid}) — updateMsdyn_appinsightsmetadata: Update (or upsert) a msdyn_appinsightsmetadata
- DELETE /msdyn_appinsightsmetadatas({msdyn_appinsightsmetadataid}) — deleteMsdyn_appinsightsmetadata: Delete a msdyn_appinsightsmetadata

## msdyn_applicationextension
- GET /msdyn_applicationextensions — listMsdyn_applicationextensions: List msdyn_applicationextensions
- POST /msdyn_applicationextensions — createMsdyn_applicationextension: Create a msdyn_applicationextension
- GET /msdyn_applicationextensions({msdyn_applicationextensionid}) — getMsdyn_applicationextension: Retrieve a msdyn_applicationextension
- PATCH /msdyn_applicationextensions({msdyn_applicationextensionid}) — updateMsdyn_applicationextension: Update (or upsert) a msdyn_applicationextension
- DELETE /msdyn_applicationextensions({msdyn_applicationextensionid}) — deleteMsdyn_applicationextension: Delete a msdyn_applicationextension

## msdyn_applicationtabtemplate
- GET /msdyn_applicationtabtemplates — listMsdyn_applicationtabtemplates: List msdyn_applicationtabtemplates
- POST /msdyn_applicationtabtemplates — createMsdyn_applicationtabtemplate: Create a msdyn_applicationtabtemplate
- GET /msdyn_applicationtabtemplates({msdyn_applicationtabtemplateid}) — getMsdyn_applicationtabtemplate: Retrieve a msdyn_applicationtabtemplate
- PATCH /msdyn_applicationtabtemplates({msdyn_applicationtabtemplateid}) — updateMsdyn_applicationtabtemplate: Update (or upsert) a msdyn_applicationtabtemplate
- DELETE /msdyn_applicationtabtemplates({msdyn_applicationtabtemplateid}) — deleteMsdyn_applicationtabtemplate: Delete a msdyn_applicationtabtemplate

## msdyn_appprofilerolemapping
- GET /msdyn_appprofilerolemappings — listMsdyn_appprofilerolemappings: List msdyn_appprofilerolemappings
- POST /msdyn_appprofilerolemappings — createMsdyn_appprofilerolemapping: Create a msdyn_appprofilerolemapping
- GET /msdyn_appprofilerolemappings({msdyn_appprofilerolemappingid}) — getMsdyn_appprofilerolemapping: Retrieve a msdyn_appprofilerolemapping
- PATCH /msdyn_appprofilerolemappings({msdyn_appprofilerolemappingid}) — updateMsdyn_appprofilerolemapping: Update (or upsert) a msdyn_appprofilerolemapping
- DELETE /msdyn_appprofilerolemappings({msdyn_appprofilerolemappingid}) — deleteMsdyn_appprofilerolemapping: Delete a msdyn_appprofilerolemapping

## msdyn_appstate
- GET /msdyn_appstates — listMsdyn_appstates: List msdyn_appstates
- POST /msdyn_appstates — createMsdyn_appstate: Create a msdyn_appstate
- GET /msdyn_appstates({msdyn_appstateid}) — getMsdyn_appstate: Retrieve a msdyn_appstate
- PATCH /msdyn_appstates({msdyn_appstateid}) — updateMsdyn_appstate: Update (or upsert) a msdyn_appstate
- DELETE /msdyn_appstates({msdyn_appstateid}) — deleteMsdyn_appstate: Delete a msdyn_appstate

## msdyn_assetcategorytemplateassociation
- GET /msdyn_assetcategorytemplateassociations — listMsdyn_assetcategorytemplateassociations: List msdyn_assetcategorytemplateassociations
- POST /msdyn_assetcategorytemplateassociations — createMsdyn_assetcategorytemplateassociation: Create a msdyn_assetcategorytemplateassociation
- GET /msdyn_assetcategorytemplateassociations({msdyn_assetcategorytemplateassociationid}) — getMsdyn_assetcategorytemplateassociation: Retrieve a msdyn_assetcategorytemplateassociation
- PATCH /msdyn_assetcategorytemplateassociations({msdyn_assetcategorytemplateassociationid}) — updateMsdyn_assetcategorytemplateassociation: Update (or upsert) a msdyn_assetcategorytemplateassociation
- DELETE /msdyn_assetcategorytemplateassociations({msdyn_assetcategorytemplateassociationid}) — deleteMsdyn_assetcategorytemplateassociation: Delete a msdyn_assetcategorytemplateassociation

## msdyn_assettemplateassociation
- GET /msdyn_assettemplateassociations — listMsdyn_assettemplateassociations: List msdyn_assettemplateassociations
- POST /msdyn_assettemplateassociations — createMsdyn_assettemplateassociation: Create a msdyn_assettemplateassociation
- GET /msdyn_assettemplateassociations({msdyn_assettemplateassociationid}) — getMsdyn_assettemplateassociation: Retrieve a msdyn_assettemplateassociation
- PATCH /msdyn_assettemplateassociations({msdyn_assettemplateassociationid}) — updateMsdyn_assettemplateassociation: Update (or upsert) a msdyn_assettemplateassociation
- DELETE /msdyn_assettemplateassociations({msdyn_assettemplateassociationid}) — deleteMsdyn_assettemplateassociation: Delete a msdyn_assettemplateassociation

## msdyn_assignmentconfiguration
- GET /msdyn_assignmentconfigurations — listMsdyn_assignmentconfigurations: List msdyn_assignmentconfigurations
- POST /msdyn_assignmentconfigurations — createMsdyn_assignmentconfiguration: Create a msdyn_assignmentconfiguration
- GET /msdyn_assignmentconfigurations({msdyn_assignmentconfigurationid}) — getMsdyn_assignmentconfiguration: Retrieve a msdyn_assignmentconfiguration
- PATCH /msdyn_assignmentconfigurations({msdyn_assignmentconfigurationid}) — updateMsdyn_assignmentconfiguration: Update (or upsert) a msdyn_assignmentconfiguration
- DELETE /msdyn_assignmentconfigurations({msdyn_assignmentconfigurationid}) — deleteMsdyn_assignmentconfiguration: Delete a msdyn_assignmentconfiguration

## msdyn_assignmentconfigurationstep
- GET /msdyn_assignmentconfigurationsteps — listMsdyn_assignmentconfigurationsteps: List msdyn_assignmentconfigurationsteps
- POST /msdyn_assignmentconfigurationsteps — createMsdyn_assignmentconfigurationstep: Create a msdyn_assignmentconfigurationstep
- GET /msdyn_assignmentconfigurationsteps({msdyn_assignmentconfigurationstepid}) — getMsdyn_assignmentconfigurationstep: Retrieve a msdyn_assignmentconfigurationstep
- PATCH /msdyn_assignmentconfigurationsteps({msdyn_assignmentconfigurationstepid}) — updateMsdyn_assignmentconfigurationstep: Update (or upsert) a msdyn_assignmentconfigurationstep
- DELETE /msdyn_assignmentconfigurationsteps({msdyn_assignmentconfigurationstepid}) — deleteMsdyn_assignmentconfigurationstep: Delete a msdyn_assignmentconfigurationstep

## msdyn_assignmentmap
- GET /msdyn_assignmentmaps — listMsdyn_assignmentmaps: List msdyn_assignmentmaps
- POST /msdyn_assignmentmaps — createMsdyn_assignmentmap: Create a msdyn_assignmentmap
- GET /msdyn_assignmentmaps({msdyn_assignmentmapid}) — getMsdyn_assignmentmap: Retrieve a msdyn_assignmentmap
- PATCH /msdyn_assignmentmaps({msdyn_assignmentmapid}) — updateMsdyn_assignmentmap: Update (or upsert) a msdyn_assignmentmap
- DELETE /msdyn_assignmentmaps({msdyn_assignmentmapid}) — deleteMsdyn_assignmentmap: Delete a msdyn_assignmentmap

## msdyn_assignmentrule
- GET /msdyn_assignmentrules — listMsdyn_assignmentrules: List msdyn_assignmentrules
- POST /msdyn_assignmentrules — createMsdyn_assignmentrule: Create a msdyn_assignmentrule
- GET /msdyn_assignmentrules({msdyn_assignmentruleid}) — getMsdyn_assignmentrule: Retrieve a msdyn_assignmentrule
- PATCH /msdyn_assignmentrules({msdyn_assignmentruleid}) — updateMsdyn_assignmentrule: Update (or upsert) a msdyn_assignmentrule
- DELETE /msdyn_assignmentrules({msdyn_assignmentruleid}) — deleteMsdyn_assignmentrule: Delete a msdyn_assignmentrule

## msdyn_attribute
- GET /msdyn_attribute — listMsdyn_attribute: List msdyn_attribute
- POST /msdyn_attribute — createMsdyn_attribute: Create a msdyn_attribute
- GET /msdyn_attribute({msdyn_attributeid}) — getMsdyn_attribute: Retrieve a msdyn_attribute
- PATCH /msdyn_attribute({msdyn_attributeid}) — updateMsdyn_attribute: Update (or upsert) a msdyn_attribute
- DELETE /msdyn_attribute({msdyn_attributeid}) — deleteMsdyn_attribute: Delete a msdyn_attribute

## msdyn_attributeinfluencestatistics
- GET /msdyn_attributeinfluencestatisticses — listMsdyn_attributeinfluencestatisticses: List msdyn_attributeinfluencestatisticses
- POST /msdyn_attributeinfluencestatisticses — createMsdyn_attributeinfluencestatistics: Create a msdyn_attributeinfluencestatistics
- GET /msdyn_attributeinfluencestatisticses({msdyn_attributeinfluencestatisticsid}) — getMsdyn_attributeinfluencestatistics: Retrieve a msdyn_attributeinfluencestatistics
- PATCH /msdyn_attributeinfluencestatisticses({msdyn_attributeinfluencestatisticsid}) — updateMsdyn_attributeinfluencestatistics: Update (or upsert) a msdyn_attributeinfluencestatistics
- DELETE /msdyn_attributeinfluencestatisticses({msdyn_attributeinfluencestatisticsid}) — deleteMsdyn_attributeinfluencestatistics: Delete a msdyn_attributeinfluencestatistics

## msdyn_attributevalue
- GET /msdyn_attributevalues — listMsdyn_attributevalues: List msdyn_attributevalues
- POST /msdyn_attributevalues — createMsdyn_attributevalue: Create a msdyn_attributevalue
- GET /msdyn_attributevalues({msdyn_attributevalueid}) — getMsdyn_attributevalue: Retrieve a msdyn_attributevalue
- PATCH /msdyn_attributevalues({msdyn_attributevalueid}) — updateMsdyn_attributevalue: Update (or upsert) a msdyn_attributevalue
- DELETE /msdyn_attributevalues({msdyn_attributevalueid}) — deleteMsdyn_attributevalue: Delete a msdyn_attributevalue

## msdyn_authenticationsettings
- GET /msdyn_authenticationsettingses — listMsdyn_authenticationsettingses: List msdyn_authenticationsettingses
- POST /msdyn_authenticationsettingses — createMsdyn_authenticationsettings: Create a msdyn_authenticationsettings
- GET /msdyn_authenticationsettingses({msdyn_authenticationsettingsid}) — getMsdyn_authenticationsettings: Retrieve a msdyn_authenticationsettings
- PATCH /msdyn_authenticationsettingses({msdyn_authenticationsettingsid}) — updateMsdyn_authenticationsettings: Update (or upsert) a msdyn_authenticationsettings
- DELETE /msdyn_authenticationsettingses({msdyn_authenticationsettingsid}) — deleteMsdyn_authenticationsettings: Delete a msdyn_authenticationsettings

## msdyn_authsettingsentry
- GET /msdyn_authsettingsentries — listMsdyn_authsettingsentries: List msdyn_authsettingsentries
- POST /msdyn_authsettingsentries — createMsdyn_authsettingsentry: Create a msdyn_authsettingsentry
- GET /msdyn_authsettingsentries({msdyn_authsettingsentryid}) — getMsdyn_authsettingsentry: Retrieve a msdyn_authsettingsentry
- PATCH /msdyn_authsettingsentries({msdyn_authsettingsentryid}) — updateMsdyn_authsettingsentry: Update (or upsert) a msdyn_authsettingsentry
- DELETE /msdyn_authsettingsentries({msdyn_authsettingsentryid}) — deleteMsdyn_authsettingsentry: Delete a msdyn_authsettingsentry

## msdyn_autocapturerule
- GET /msdyn_autocapturerules — listMsdyn_autocapturerules: List msdyn_autocapturerules
- POST /msdyn_autocapturerules — createMsdyn_autocapturerule: Create a msdyn_autocapturerule
- GET /msdyn_autocapturerules({msdyn_autocaptureruleid}) — getMsdyn_autocapturerule: Retrieve a msdyn_autocapturerule
- PATCH /msdyn_autocapturerules({msdyn_autocaptureruleid}) — updateMsdyn_autocapturerule: Update (or upsert) a msdyn_autocapturerule
- DELETE /msdyn_autocapturerules({msdyn_autocaptureruleid}) — deleteMsdyn_autocapturerule: Delete a msdyn_autocapturerule

## msdyn_autocapturesettings
- GET /msdyn_autocapturesettingses — listMsdyn_autocapturesettingses: List msdyn_autocapturesettingses
- POST /msdyn_autocapturesettingses — createMsdyn_autocapturesettings: Create a msdyn_autocapturesettings
- GET /msdyn_autocapturesettingses({msdyn_autocapturesettingsid}) — getMsdyn_autocapturesettings: Retrieve a msdyn_autocapturesettings
- PATCH /msdyn_autocapturesettingses({msdyn_autocapturesettingsid}) — updateMsdyn_autocapturesettings: Update (or upsert) a msdyn_autocapturesettings
- DELETE /msdyn_autocapturesettingses({msdyn_autocapturesettingsid}) — deleteMsdyn_autocapturesettings: Delete a msdyn_autocapturesettings

## msdyn_autocaseclosureagentactivity
- GET /msdyn_autocaseclosureagentactivities — listMsdyn_autocaseclosureagentactivities: List msdyn_autocaseclosureagentactivities
- POST /msdyn_autocaseclosureagentactivities — createMsdyn_autocaseclosureagentactivity: Create a msdyn_autocaseclosureagentactivity
- GET /msdyn_autocaseclosureagentactivities({msdyn_autocaseclosureagentactivityid}) — getMsdyn_autocaseclosureagentactivity: Retrieve a msdyn_autocaseclosureagentactivity
- PATCH /msdyn_autocaseclosureagentactivities({msdyn_autocaseclosureagentactivityid}) — updateMsdyn_autocaseclosureagentactivity: Update (or upsert) a msdyn_autocaseclosureagentactivity
- DELETE /msdyn_autocaseclosureagentactivities({msdyn_autocaseclosureagentactivityid}) — deleteMsdyn_autocaseclosureagentactivity: Delete a msdyn_autocaseclosureagentactivity

## msdyn_autocaseclosureagentmonitoring
- GET /msdyn_autocaseclosureagentmonitorings — listMsdyn_autocaseclosureagentmonitorings: List msdyn_autocaseclosureagentmonitorings
- POST /msdyn_autocaseclosureagentmonitorings — createMsdyn_autocaseclosureagentmonitoring: Create a msdyn_autocaseclosureagentmonitoring
- GET /msdyn_autocaseclosureagentmonitorings({msdyn_autocaseclosureagentmonitoringid}) — getMsdyn_autocaseclosureagentmonitoring: Retrieve a msdyn_autocaseclosureagentmonitoring
- PATCH /msdyn_autocaseclosureagentmonitorings({msdyn_autocaseclosureagentmonitoringid}) — updateMsdyn_autocaseclosureagentmonitoring: Update (or upsert) a msdyn_autocaseclosureagentmonitoring
- DELETE /msdyn_autocaseclosureagentmonitorings({msdyn_autocaseclosureagentmonitoringid}) — deleteMsdyn_autocaseclosureagentmonitoring: Delete a msdyn_autocaseclosureagentmonitoring

## msdyn_autonomousagentmapping
- GET /msdyn_autonomousagentmappings — listMsdyn_autonomousagentmappings: List msdyn_autonomousagentmappings
- POST /msdyn_autonomousagentmappings — createMsdyn_autonomousagentmapping: Create a msdyn_autonomousagentmapping
- GET /msdyn_autonomousagentmappings({msdyn_autonomousagentmappingid}) — getMsdyn_autonomousagentmapping: Retrieve a msdyn_autonomousagentmapping
- PATCH /msdyn_autonomousagentmappings({msdyn_autonomousagentmappingid}) — updateMsdyn_autonomousagentmapping: Update (or upsert) a msdyn_autonomousagentmapping
- DELETE /msdyn_autonomousagentmappings({msdyn_autonomousagentmappingid}) — deleteMsdyn_autonomousagentmapping: Delete a msdyn_autonomousagentmapping

## msdyn_autonomouscasecreationrule
- GET /msdyn_autonomouscasecreationrules — listMsdyn_autonomouscasecreationrules: List msdyn_autonomouscasecreationrules
- POST /msdyn_autonomouscasecreationrules — createMsdyn_autonomouscasecreationrule: Create a msdyn_autonomouscasecreationrule
- GET /msdyn_autonomouscasecreationrules({msdyn_autonomouscasecreationruleid}) — getMsdyn_autonomouscasecreationrule: Retrieve a msdyn_autonomouscasecreationrule
- PATCH /msdyn_autonomouscasecreationrules({msdyn_autonomouscasecreationruleid}) — updateMsdyn_autonomouscasecreationrule: Update (or upsert) a msdyn_autonomouscasecreationrule
- DELETE /msdyn_autonomouscasecreationrules({msdyn_autonomouscasecreationruleid}) — deleteMsdyn_autonomouscasecreationrule: Delete a msdyn_autonomouscasecreationrule

## msdyn_autonomousprofile
- GET /msdyn_autonomousprofiles — listMsdyn_autonomousprofiles: List msdyn_autonomousprofiles
- POST /msdyn_autonomousprofiles — createMsdyn_autonomousprofile: Create a msdyn_autonomousprofile
- GET /msdyn_autonomousprofiles({msdyn_autonomousprofileid}) — getMsdyn_autonomousprofile: Retrieve a msdyn_autonomousprofile
- PATCH /msdyn_autonomousprofiles({msdyn_autonomousprofileid}) — updateMsdyn_autonomousprofile: Update (or upsert) a msdyn_autonomousprofile
- DELETE /msdyn_autonomousprofiles({msdyn_autonomousprofileid}) — deleteMsdyn_autonomousprofile: Delete a msdyn_autonomousprofile

## msdyn_bookableresourcecapacityprofile
- GET /msdyn_bookableresourcecapacityprofiles — listMsdyn_bookableresourcecapacityprofiles: List msdyn_bookableresourcecapacityprofiles
- POST /msdyn_bookableresourcecapacityprofiles — createMsdyn_bookableresourcecapacityprofile: Create a msdyn_bookableresourcecapacityprofile
- GET /msdyn_bookableresourcecapacityprofiles({msdyn_bookableresourcecapacityprofileid}) — getMsdyn_bookableresourcecapacityprofile: Retrieve a msdyn_bookableresourcecapacityprofile
- PATCH /msdyn_bookableresourcecapacityprofiles({msdyn_bookableresourcecapacityprofileid}) — updateMsdyn_bookableresourcecapacityprofile: Update (or upsert) a msdyn_bookableresourcecapacityprofile
- DELETE /msdyn_bookableresourcecapacityprofiles({msdyn_bookableresourcecapacityprofileid}) — deleteMsdyn_bookableresourcecapacityprofile: Delete a msdyn_bookableresourcecapacityprofile

## msdyn_bot_variable
- GET /msdyn_bot_variables — listMsdyn_bot_variables: List msdyn_bot_variables
- POST /msdyn_bot_variables — createMsdyn_bot_variable: Create a msdyn_bot_variable
- GET /msdyn_bot_variables({msdyn_bot_variableid}) — getMsdyn_bot_variable: Retrieve a msdyn_bot_variable
- PATCH /msdyn_bot_variables({msdyn_bot_variableid}) — updateMsdyn_bot_variable: Update (or upsert) a msdyn_bot_variable
- DELETE /msdyn_bot_variables({msdyn_bot_variableid}) — deleteMsdyn_bot_variable: Delete a msdyn_bot_variable

## msdyn_botsession
- GET /msdyn_botsessions — listMsdyn_botsessions: List msdyn_botsessions
- POST /msdyn_botsessions — createMsdyn_botsession: Create a msdyn_botsession
- GET /msdyn_botsessions({msdyn_botsessionid}) — getMsdyn_botsession: Retrieve a msdyn_botsession
- PATCH /msdyn_botsessions({msdyn_botsessionid}) — updateMsdyn_botsession: Update (or upsert) a msdyn_botsession
- DELETE /msdyn_botsessions({msdyn_botsessionid}) — deleteMsdyn_botsession: Delete a msdyn_botsession

## msdyn_botusermapping
- GET /msdyn_botusermappings — listMsdyn_botusermappings: List msdyn_botusermappings
- POST /msdyn_botusermappings — createMsdyn_botusermapping: Create a msdyn_botusermapping
- GET /msdyn_botusermappings({msdyn_botusermappingid}) — getMsdyn_botusermapping: Retrieve a msdyn_botusermapping
- PATCH /msdyn_botusermappings({msdyn_botusermappingid}) — updateMsdyn_botusermapping: Update (or upsert) a msdyn_botusermapping
- DELETE /msdyn_botusermappings({msdyn_botusermappingid}) — deleteMsdyn_botusermapping: Delete a msdyn_botusermapping

## msdyn_broadcastmessagebulkactionapiprivilege
- GET /msdyn_broadcastmessagebulkactionapiprivileges — listMsdyn_broadcastmessagebulkactionapiprivileges: List msdyn_broadcastmessagebulkactionapiprivileges
- POST /msdyn_broadcastmessagebulkactionapiprivileges — createMsdyn_broadcastmessagebulkactionapiprivilege: Create a msdyn_broadcastmessagebulkactionapiprivilege
- GET /msdyn_broadcastmessagebulkactionapiprivileges({msdyn_broadcastmessagebulkactionapiprivilegeid}) — getMsdyn_broadcastmessagebulkactionapiprivilege: Retrieve a msdyn_broadcastmessagebulkactionapiprivilege
- PATCH /msdyn_broadcastmessagebulkactionapiprivileges({msdyn_broadcastmessagebulkactionapiprivilegeid}) — updateMsdyn_broadcastmessagebulkactionapiprivilege: Update (or upsert) a msdyn_broadcastmessagebulkactionapiprivilege
- DELETE /msdyn_broadcastmessagebulkactionapiprivileges({msdyn_broadcastmessagebulkactionapiprivilegeid}) — deleteMsdyn_broadcastmessagebulkactionapiprivilege: Delete a msdyn_broadcastmessagebulkactionapiprivilege

## msdyn_bulkassigntoqueueapiprivilege
- GET /msdyn_bulkassigntoqueueapiprivileges — listMsdyn_bulkassigntoqueueapiprivileges: List msdyn_bulkassigntoqueueapiprivileges
- POST /msdyn_bulkassigntoqueueapiprivileges — createMsdyn_bulkassigntoqueueapiprivilege: Create a msdyn_bulkassigntoqueueapiprivilege
- GET /msdyn_bulkassigntoqueueapiprivileges({msdyn_bulkassigntoqueueapiprivilegeid}) — getMsdyn_bulkassigntoqueueapiprivilege: Retrieve a msdyn_bulkassigntoqueueapiprivilege
- PATCH /msdyn_bulkassigntoqueueapiprivileges({msdyn_bulkassigntoqueueapiprivilegeid}) — updateMsdyn_bulkassigntoqueueapiprivilege: Update (or upsert) a msdyn_bulkassigntoqueueapiprivilege
- DELETE /msdyn_bulkassigntoqueueapiprivileges({msdyn_bulkassigntoqueueapiprivilegeid}) — deleteMsdyn_bulkassigntoqueueapiprivilege: Delete a msdyn_bulkassigntoqueueapiprivilege

## msdyn_bulkforcecloseapiprivilege
- GET /msdyn_bulkforcecloseapiprivileges — listMsdyn_bulkforcecloseapiprivileges: List msdyn_bulkforcecloseapiprivileges
- POST /msdyn_bulkforcecloseapiprivileges — createMsdyn_bulkforcecloseapiprivilege: Create a msdyn_bulkforcecloseapiprivilege
- GET /msdyn_bulkforcecloseapiprivileges({msdyn_bulkforcecloseapiprivilegeid}) — getMsdyn_bulkforcecloseapiprivilege: Retrieve a msdyn_bulkforcecloseapiprivilege
- PATCH /msdyn_bulkforcecloseapiprivileges({msdyn_bulkforcecloseapiprivilegeid}) — updateMsdyn_bulkforcecloseapiprivilege: Update (or upsert) a msdyn_bulkforcecloseapiprivilege
- DELETE /msdyn_bulkforcecloseapiprivileges({msdyn_bulkforcecloseapiprivilegeid}) — deleteMsdyn_bulkforcecloseapiprivilege: Delete a msdyn_bulkforcecloseapiprivilege

## msdyn_bulkharvestrunlog
- GET /msdyn_bulkharvestrunlogs — listMsdyn_bulkharvestrunlogs: List msdyn_bulkharvestrunlogs
- POST /msdyn_bulkharvestrunlogs — createMsdyn_bulkharvestrunlog: Create a msdyn_bulkharvestrunlog
- GET /msdyn_bulkharvestrunlogs({msdyn_bulkharvestrunlogid}) — getMsdyn_bulkharvestrunlog: Retrieve a msdyn_bulkharvestrunlog
- PATCH /msdyn_bulkharvestrunlogs({msdyn_bulkharvestrunlogid}) — updateMsdyn_bulkharvestrunlog: Update (or upsert) a msdyn_bulkharvestrunlog
- DELETE /msdyn_bulkharvestrunlogs({msdyn_bulkharvestrunlogid}) — deleteMsdyn_bulkharvestrunlog: Delete a msdyn_bulkharvestrunlog

## msdyn_businessprofile
- GET /msdyn_businessprofiles — listMsdyn_businessprofiles: List msdyn_businessprofiles
- POST /msdyn_businessprofiles — createMsdyn_businessprofile: Create a msdyn_businessprofile
- GET /msdyn_businessprofiles({msdyn_businessprofileid}) — getMsdyn_businessprofile: Retrieve a msdyn_businessprofile
- PATCH /msdyn_businessprofiles({msdyn_businessprofileid}) — updateMsdyn_businessprofile: Update (or upsert) a msdyn_businessprofile
- DELETE /msdyn_businessprofiles({msdyn_businessprofileid}) — deleteMsdyn_businessprofile: Delete a msdyn_businessprofile

## msdyn_cannedmessage
- GET /msdyn_cannedmessages — listMsdyn_cannedmessages: List msdyn_cannedmessages
- POST /msdyn_cannedmessages — createMsdyn_cannedmessage: Create a msdyn_cannedmessage
- GET /msdyn_cannedmessages({msdyn_cannedmessageid}) — getMsdyn_cannedmessage: Retrieve a msdyn_cannedmessage
- PATCH /msdyn_cannedmessages({msdyn_cannedmessageid}) — updateMsdyn_cannedmessage: Update (or upsert) a msdyn_cannedmessage
- DELETE /msdyn_cannedmessages({msdyn_cannedmessageid}) — deleteMsdyn_cannedmessage: Delete a msdyn_cannedmessage

## msdyn_capacityprofile
- GET /msdyn_capacityprofiles — listMsdyn_capacityprofiles: List msdyn_capacityprofiles
- POST /msdyn_capacityprofiles — createMsdyn_capacityprofile: Create a msdyn_capacityprofile
- GET /msdyn_capacityprofiles({msdyn_capacityprofileid}) — getMsdyn_capacityprofile: Retrieve a msdyn_capacityprofile
- PATCH /msdyn_capacityprofiles({msdyn_capacityprofileid}) — updateMsdyn_capacityprofile: Update (or upsert) a msdyn_capacityprofile
- DELETE /msdyn_capacityprofiles({msdyn_capacityprofileid}) — deleteMsdyn_capacityprofile: Delete a msdyn_capacityprofile

## msdyn_capacitywrapuptime
- GET /msdyn_capacitywrapuptimes — listMsdyn_capacitywrapuptimes: List msdyn_capacitywrapuptimes
- POST /msdyn_capacitywrapuptimes — createMsdyn_capacitywrapuptime: Create a msdyn_capacitywrapuptime
- GET /msdyn_capacitywrapuptimes({msdyn_capacitywrapuptimeid}) — getMsdyn_capacitywrapuptime: Retrieve a msdyn_capacitywrapuptime
- PATCH /msdyn_capacitywrapuptimes({msdyn_capacitywrapuptimeid}) — updateMsdyn_capacitywrapuptime: Update (or upsert) a msdyn_capacitywrapuptime
- DELETE /msdyn_capacitywrapuptimes({msdyn_capacitywrapuptimeid}) — deleteMsdyn_capacitywrapuptime: Delete a msdyn_capacitywrapuptime

## msdyn_caseaiprediction
- GET /msdyn_caseaipredictions — listMsdyn_caseaipredictions: List msdyn_caseaipredictions
- POST /msdyn_caseaipredictions — createMsdyn_caseaiprediction: Create a msdyn_caseaiprediction
- GET /msdyn_caseaipredictions({msdyn_caseaipredictionid}) — getMsdyn_caseaiprediction: Retrieve a msdyn_caseaiprediction
- PATCH /msdyn_caseaipredictions({msdyn_caseaipredictionid}) — updateMsdyn_caseaiprediction: Update (or upsert) a msdyn_caseaiprediction
- DELETE /msdyn_caseaipredictions({msdyn_caseaipredictionid}) — deleteMsdyn_caseaiprediction: Delete a msdyn_caseaiprediction

## msdyn_casecoachingresult
- GET /msdyn_casecoachingresults — listMsdyn_casecoachingresults: List msdyn_casecoachingresults
- POST /msdyn_casecoachingresults — createMsdyn_casecoachingresult: Create a msdyn_casecoachingresult
- GET /msdyn_casecoachingresults({msdyn_casecoachingresultid}) — getMsdyn_casecoachingresult: Retrieve a msdyn_casecoachingresult
- PATCH /msdyn_casecoachingresults({msdyn_casecoachingresultid}) — updateMsdyn_casecoachingresult: Update (or upsert) a msdyn_casecoachingresult
- DELETE /msdyn_casecoachingresults({msdyn_casecoachingresultid}) — deleteMsdyn_casecoachingresult: Delete a msdyn_casecoachingresult

## msdyn_caseenrichment
- GET /msdyn_caseenrichments — listMsdyn_caseenrichments: List msdyn_caseenrichments
- POST /msdyn_caseenrichments — createMsdyn_caseenrichment: Create a msdyn_caseenrichment
- GET /msdyn_caseenrichments({msdyn_caseenrichmentid}) — getMsdyn_caseenrichment: Retrieve a msdyn_caseenrichment
- PATCH /msdyn_caseenrichments({msdyn_caseenrichmentid}) — updateMsdyn_caseenrichment: Update (or upsert) a msdyn_caseenrichment
- DELETE /msdyn_caseenrichments({msdyn_caseenrichmentid}) — deleteMsdyn_caseenrichment: Delete a msdyn_caseenrichment

## msdyn_casefollowupandclosureconfiguration
- GET /msdyn_casefollowupandclosureconfigurations — listMsdyn_casefollowupandclosureconfigurations: List msdyn_casefollowupandclosureconfigurations
- POST /msdyn_casefollowupandclosureconfigurations — createMsdyn_casefollowupandclosureconfiguration: Create a msdyn_casefollowupandclosureconfiguration
- GET /msdyn_casefollowupandclosureconfigurations({msdyn_casefollowupandclosureconfigurationid}) — getMsdyn_casefollowupandclosureconfiguration: Retrieve a msdyn_casefollowupandclosureconfiguration
- PATCH /msdyn_casefollowupandclosureconfigurations({msdyn_casefollowupandclosureconfigurationid}) — updateMsdyn_casefollowupandclosureconfiguration: Update (or upsert) a msdyn_casefollowupandclosureconfiguration
- DELETE /msdyn_casefollowupandclosureconfigurations({msdyn_casefollowupandclosureconfigurationid}) — deleteMsdyn_casefollowupandclosureconfiguration: Delete a msdyn_casefollowupandclosureconfiguration

## msdyn_casesentimentsetting
- GET /msdyn_casesentimentsettings — listMsdyn_casesentimentsettings: List msdyn_casesentimentsettings
- POST /msdyn_casesentimentsettings — createMsdyn_casesentimentsetting: Create a msdyn_casesentimentsetting
- GET /msdyn_casesentimentsettings({msdyn_casesentimentsettingid}) — getMsdyn_casesentimentsetting: Retrieve a msdyn_casesentimentsetting
- PATCH /msdyn_casesentimentsettings({msdyn_casesentimentsettingid}) — updateMsdyn_casesentimentsetting: Update (or upsert) a msdyn_casesentimentsetting
- DELETE /msdyn_casesentimentsettings({msdyn_casesentimentsettingid}) — deleteMsdyn_casesentimentsetting: Delete a msdyn_casesentimentsetting

## msdyn_casesuggestion
- GET /msdyn_casesuggestions — listMsdyn_casesuggestions: List msdyn_casesuggestions
- POST /msdyn_casesuggestions — createMsdyn_casesuggestion: Create a msdyn_casesuggestion
- GET /msdyn_casesuggestions({msdyn_casesuggestionid}) — getMsdyn_casesuggestion: Retrieve a msdyn_casesuggestion
- PATCH /msdyn_casesuggestions({msdyn_casesuggestionid}) — updateMsdyn_casesuggestion: Update (or upsert) a msdyn_casesuggestion
- DELETE /msdyn_casesuggestions({msdyn_casesuggestionid}) — deleteMsdyn_casesuggestion: Delete a msdyn_casesuggestion

## msdyn_casesuggestionrequestpayload
- GET /msdyn_casesuggestionrequestpayloads — listMsdyn_casesuggestionrequestpayloads: List msdyn_casesuggestionrequestpayloads
- POST /msdyn_casesuggestionrequestpayloads — createMsdyn_casesuggestionrequestpayload: Create a msdyn_casesuggestionrequestpayload
- GET /msdyn_casesuggestionrequestpayloads({msdyn_casesuggestionrequestpayloadid}) — getMsdyn_casesuggestionrequestpayload: Retrieve a msdyn_casesuggestionrequestpayload
- PATCH /msdyn_casesuggestionrequestpayloads({msdyn_casesuggestionrequestpayloadid}) — updateMsdyn_casesuggestionrequestpayload: Update (or upsert) a msdyn_casesuggestionrequestpayload
- DELETE /msdyn_casesuggestionrequestpayloads({msdyn_casesuggestionrequestpayloadid}) — deleteMsdyn_casesuggestionrequestpayload: Delete a msdyn_casesuggestionrequestpayload

## msdyn_casesuggestionsdatasource
- GET /msdyn_casesuggestionsdatasources — listMsdyn_casesuggestionsdatasources: List msdyn_casesuggestionsdatasources
- POST /msdyn_casesuggestionsdatasources — createMsdyn_casesuggestionsdatasource: Create a msdyn_casesuggestionsdatasource
- GET /msdyn_casesuggestionsdatasources({msdyn_casesuggestionsdatasourceid}) — getMsdyn_casesuggestionsdatasource: Retrieve a msdyn_casesuggestionsdatasource
- PATCH /msdyn_casesuggestionsdatasources({msdyn_casesuggestionsdatasourceid}) — updateMsdyn_casesuggestionsdatasource: Update (or upsert) a msdyn_casesuggestionsdatasource
- DELETE /msdyn_casesuggestionsdatasources({msdyn_casesuggestionsdatasourceid}) — deleteMsdyn_casesuggestionsdatasource: Delete a msdyn_casesuggestionsdatasource

## msdyn_casetopic
- GET /msdyn_casetopics — listMsdyn_casetopics: List msdyn_casetopics
- POST /msdyn_casetopics — createMsdyn_casetopic: Create a msdyn_casetopic
- GET /msdyn_casetopics({msdyn_casetopicid}) — getMsdyn_casetopic: Retrieve a msdyn_casetopic
- PATCH /msdyn_casetopics({msdyn_casetopicid}) — updateMsdyn_casetopic: Update (or upsert) a msdyn_casetopic
- DELETE /msdyn_casetopics({msdyn_casetopicid}) — deleteMsdyn_casetopic: Delete a msdyn_casetopic

## msdyn_casetopic_incident
- GET /msdyn_casetopic_incidents — listMsdyn_casetopic_incidents: List msdyn_casetopic_incidents
- POST /msdyn_casetopic_incidents — createMsdyn_casetopic_incident: Create a msdyn_casetopic_incident
- GET /msdyn_casetopic_incidents({msdyn_casetopic_incidentid}) — getMsdyn_casetopic_incident: Retrieve a msdyn_casetopic_incident
- PATCH /msdyn_casetopic_incidents({msdyn_casetopic_incidentid}) — updateMsdyn_casetopic_incident: Update (or upsert) a msdyn_casetopic_incident
- DELETE /msdyn_casetopic_incidents({msdyn_casetopic_incidentid}) — deleteMsdyn_casetopic_incident: Delete a msdyn_casetopic_incident

## msdyn_casetopicsetting
- GET /msdyn_casetopicsettings — listMsdyn_casetopicsettings: List msdyn_casetopicsettings
- POST /msdyn_casetopicsettings — createMsdyn_casetopicsetting: Create a msdyn_casetopicsetting
- GET /msdyn_casetopicsettings({msdyn_casetopicsettingid}) — getMsdyn_casetopicsetting: Retrieve a msdyn_casetopicsetting
- PATCH /msdyn_casetopicsettings({msdyn_casetopicsettingid}) — updateMsdyn_casetopicsetting: Update (or upsert) a msdyn_casetopicsetting
- DELETE /msdyn_casetopicsettings({msdyn_casetopicsettingid}) — deleteMsdyn_casetopicsetting: Delete a msdyn_casetopicsetting

## msdyn_casetopicsummary
- GET /msdyn_casetopicsummaries — listMsdyn_casetopicsummaries: List msdyn_casetopicsummaries
- POST /msdyn_casetopicsummaries — createMsdyn_casetopicsummary: Create a msdyn_casetopicsummary
- GET /msdyn_casetopicsummaries({msdyn_casetopicsummaryid}) — getMsdyn_casetopicsummary: Retrieve a msdyn_casetopicsummary
- PATCH /msdyn_casetopicsummaries({msdyn_casetopicsummaryid}) — updateMsdyn_casetopicsummary: Update (or upsert) a msdyn_casetopicsummary
- DELETE /msdyn_casetopicsummaries({msdyn_casetopicsummaryid}) — deleteMsdyn_casetopicsummary: Delete a msdyn_casetopicsummary

## msdyn_cceventingscenario
- GET /msdyn_cceventingscenarios — listMsdyn_cceventingscenarios: List msdyn_cceventingscenarios
- POST /msdyn_cceventingscenarios — createMsdyn_cceventingscenario: Create a msdyn_cceventingscenario
- GET /msdyn_cceventingscenarios({msdyn_cceventingscenarioid}) — getMsdyn_cceventingscenario: Retrieve a msdyn_cceventingscenario
- PATCH /msdyn_cceventingscenarios({msdyn_cceventingscenarioid}) — updateMsdyn_cceventingscenario: Update (or upsert) a msdyn_cceventingscenario
- DELETE /msdyn_cceventingscenarios({msdyn_cceventingscenarioid}) — deleteMsdyn_cceventingscenario: Delete a msdyn_cceventingscenario

## msdyn_ccplaybookpolicy
- GET /msdyn_ccplaybookpolicies — listMsdyn_ccplaybookpolicies: List msdyn_ccplaybookpolicies
- POST /msdyn_ccplaybookpolicies — createMsdyn_ccplaybookpolicy: Create a msdyn_ccplaybookpolicy
- GET /msdyn_ccplaybookpolicies({msdyn_ccplaybookpolicyid}) — getMsdyn_ccplaybookpolicy: Retrieve a msdyn_ccplaybookpolicy
- PATCH /msdyn_ccplaybookpolicies({msdyn_ccplaybookpolicyid}) — updateMsdyn_ccplaybookpolicy: Update (or upsert) a msdyn_ccplaybookpolicy
- DELETE /msdyn_ccplaybookpolicies({msdyn_ccplaybookpolicyid}) — deleteMsdyn_ccplaybookpolicy: Delete a msdyn_ccplaybookpolicy

## msdyn_ccrtakpidefinition
- GET /msdyn_ccrtakpidefinitions — listMsdyn_ccrtakpidefinitions: List msdyn_ccrtakpidefinitions
- POST /msdyn_ccrtakpidefinitions — createMsdyn_ccrtakpidefinition: Create a msdyn_ccrtakpidefinition
- GET /msdyn_ccrtakpidefinitions({msdyn_ccrtakpidefinitionid}) — getMsdyn_ccrtakpidefinition: Retrieve a msdyn_ccrtakpidefinition
- PATCH /msdyn_ccrtakpidefinitions({msdyn_ccrtakpidefinitionid}) — updateMsdyn_ccrtakpidefinition: Update (or upsert) a msdyn_ccrtakpidefinition
- DELETE /msdyn_ccrtakpidefinitions({msdyn_ccrtakpidefinitionid}) — deleteMsdyn_ccrtakpidefinition: Delete a msdyn_ccrtakpidefinition

## msdyn_ccrtalivebanner
- GET /msdyn_ccrtalivebanners — listMsdyn_ccrtalivebanners: List msdyn_ccrtalivebanners
- POST /msdyn_ccrtalivebanners — createMsdyn_ccrtalivebanner: Create a msdyn_ccrtalivebanner
- GET /msdyn_ccrtalivebanners({msdyn_ccrtalivebannerid}) — getMsdyn_ccrtalivebanner: Retrieve a msdyn_ccrtalivebanner
- PATCH /msdyn_ccrtalivebanners({msdyn_ccrtalivebannerid}) — updateMsdyn_ccrtalivebanner: Update (or upsert) a msdyn_ccrtalivebanner
- DELETE /msdyn_ccrtalivebanners({msdyn_ccrtalivebannerid}) — deleteMsdyn_ccrtalivebanner: Delete a msdyn_ccrtalivebanner

## msdyn_ccrtalivebannermessage
- GET /msdyn_ccrtalivebannermessages — listMsdyn_ccrtalivebannermessages: List msdyn_ccrtalivebannermessages
- POST /msdyn_ccrtalivebannermessages — createMsdyn_ccrtalivebannermessage: Create a msdyn_ccrtalivebannermessage
- GET /msdyn_ccrtalivebannermessages({msdyn_ccrtalivebannermessageid}) — getMsdyn_ccrtalivebannermessage: Retrieve a msdyn_ccrtalivebannermessage
- PATCH /msdyn_ccrtalivebannermessages({msdyn_ccrtalivebannermessageid}) — updateMsdyn_ccrtalivebannermessage: Update (or upsert) a msdyn_ccrtalivebannermessage
- DELETE /msdyn_ccrtalivebannermessages({msdyn_ccrtalivebannermessageid}) — deleteMsdyn_ccrtalivebannermessage: Delete a msdyn_ccrtalivebannermessage

## msdyn_ccrtapreference
- GET /msdyn_ccrtapreferences — listMsdyn_ccrtapreferences: List msdyn_ccrtapreferences
- POST /msdyn_ccrtapreferences — createMsdyn_ccrtapreference: Create a msdyn_ccrtapreference
- GET /msdyn_ccrtapreferences({msdyn_ccrtapreferenceid}) — getMsdyn_ccrtapreference: Retrieve a msdyn_ccrtapreference
- PATCH /msdyn_ccrtapreferences({msdyn_ccrtapreferenceid}) — updateMsdyn_ccrtapreference: Update (or upsert) a msdyn_ccrtapreference
- DELETE /msdyn_ccrtapreferences({msdyn_ccrtapreferenceid}) — deleteMsdyn_ccrtapreference: Delete a msdyn_ccrtapreference

## msdyn_ccrtareport
- GET /msdyn_ccrtareports — listMsdyn_ccrtareports: List msdyn_ccrtareports
- POST /msdyn_ccrtareports — createMsdyn_ccrtareport: Create a msdyn_ccrtareport
- GET /msdyn_ccrtareports({msdyn_ccrtareportid}) — getMsdyn_ccrtareport: Retrieve a msdyn_ccrtareport
- PATCH /msdyn_ccrtareports({msdyn_ccrtareportid}) — updateMsdyn_ccrtareport: Update (or upsert) a msdyn_ccrtareport
- DELETE /msdyn_ccrtareports({msdyn_ccrtareportid}) — deleteMsdyn_ccrtareport: Delete a msdyn_ccrtareport

## msdyn_ccrtareportpage
- GET /msdyn_ccrtareportpages — listMsdyn_ccrtareportpages: List msdyn_ccrtareportpages
- POST /msdyn_ccrtareportpages — createMsdyn_ccrtareportpage: Create a msdyn_ccrtareportpage
- GET /msdyn_ccrtareportpages({msdyn_ccrtareportpageid}) — getMsdyn_ccrtareportpage: Retrieve a msdyn_ccrtareportpage
- PATCH /msdyn_ccrtareportpages({msdyn_ccrtareportpageid}) — updateMsdyn_ccrtareportpage: Update (or upsert) a msdyn_ccrtareportpage
- DELETE /msdyn_ccrtareportpages({msdyn_ccrtareportpageid}) — deleteMsdyn_ccrtareportpage: Delete a msdyn_ccrtareportpage

## msdyn_ccrtathreshold
- GET /msdyn_ccrtathresholds — listMsdyn_ccrtathresholds: List msdyn_ccrtathresholds
- POST /msdyn_ccrtathresholds — createMsdyn_ccrtathreshold: Create a msdyn_ccrtathreshold
- GET /msdyn_ccrtathresholds({msdyn_ccrtathresholdid}) — getMsdyn_ccrtathreshold: Retrieve a msdyn_ccrtathreshold
- PATCH /msdyn_ccrtathresholds({msdyn_ccrtathresholdid}) — updateMsdyn_ccrtathreshold: Update (or upsert) a msdyn_ccrtathreshold
- DELETE /msdyn_ccrtathresholds({msdyn_ccrtathresholdid}) — deleteMsdyn_ccrtathreshold: Delete a msdyn_ccrtathreshold

## msdyn_ccuserprompt
- GET /msdyn_ccuserprompts — listMsdyn_ccuserprompts: List msdyn_ccuserprompts
- POST /msdyn_ccuserprompts — createMsdyn_ccuserprompt: Create a msdyn_ccuserprompt
- GET /msdyn_ccuserprompts({msdyn_ccuserpromptid}) — getMsdyn_ccuserprompt: Retrieve a msdyn_ccuserprompt
- PATCH /msdyn_ccuserprompts({msdyn_ccuserpromptid}) — updateMsdyn_ccuserprompt: Update (or upsert) a msdyn_ccuserprompt
- DELETE /msdyn_ccuserprompts({msdyn_ccuserpromptid}) — deleteMsdyn_ccuserprompt: Delete a msdyn_ccuserprompt

## msdyn_cdsentityengagementctx
- GET /msdyn_cdsentityengagementctxes — listMsdyn_cdsentityengagementctxes: List msdyn_cdsentityengagementctxes
- POST /msdyn_cdsentityengagementctxes — createMsdyn_cdsentityengagementctx: Create a msdyn_cdsentityengagementctx
- GET /msdyn_cdsentityengagementctxes({msdyn_cdsentityengagementctxid}) — getMsdyn_cdsentityengagementctx: Retrieve a msdyn_cdsentityengagementctx
- PATCH /msdyn_cdsentityengagementctxes({msdyn_cdsentityengagementctxid}) — updateMsdyn_cdsentityengagementctx: Update (or upsert) a msdyn_cdsentityengagementctx
- DELETE /msdyn_cdsentityengagementctxes({msdyn_cdsentityengagementctxid}) — deleteMsdyn_cdsentityengagementctx: Delete a msdyn_cdsentityengagementctx

## msdyn_channelcapability
- GET /msdyn_channelcapabilities — listMsdyn_channelcapabilities: List msdyn_channelcapabilities
- POST /msdyn_channelcapabilities — createMsdyn_channelcapability: Create a msdyn_channelcapability
- GET /msdyn_channelcapabilities({msdyn_channelcapabilityid}) — getMsdyn_channelcapability: Retrieve a msdyn_channelcapability
- PATCH /msdyn_channelcapabilities({msdyn_channelcapabilityid}) — updateMsdyn_channelcapability: Update (or upsert) a msdyn_channelcapability
- DELETE /msdyn_channelcapabilities({msdyn_channelcapabilityid}) — deleteMsdyn_channelcapability: Delete a msdyn_channelcapability

## msdyn_channeldefinition
- GET /msdyn_channeldefinitions — listMsdyn_channeldefinitions: List msdyn_channeldefinitions
- POST /msdyn_channeldefinitions — createMsdyn_channeldefinition: Create a msdyn_channeldefinition
- GET /msdyn_channeldefinitions({msdyn_channeldefinitionid}) — getMsdyn_channeldefinition: Retrieve a msdyn_channeldefinition
- PATCH /msdyn_channeldefinitions({msdyn_channeldefinitionid}) — updateMsdyn_channeldefinition: Update (or upsert) a msdyn_channeldefinition
- DELETE /msdyn_channeldefinitions({msdyn_channeldefinitionid}) — deleteMsdyn_channeldefinition: Delete a msdyn_channeldefinition

## msdyn_channeldefinitionconsent
- GET /msdyn_channeldefinitionconsents — listMsdyn_channeldefinitionconsents: List msdyn_channeldefinitionconsents
- POST /msdyn_channeldefinitionconsents — createMsdyn_channeldefinitionconsent: Create a msdyn_channeldefinitionconsent
- GET /msdyn_channeldefinitionconsents({msdyn_channeldefinitionconsentid}) — getMsdyn_channeldefinitionconsent: Retrieve a msdyn_channeldefinitionconsent
- PATCH /msdyn_channeldefinitionconsents({msdyn_channeldefinitionconsentid}) — updateMsdyn_channeldefinitionconsent: Update (or upsert) a msdyn_channeldefinitionconsent
- DELETE /msdyn_channeldefinitionconsents({msdyn_channeldefinitionconsentid}) — deleteMsdyn_channeldefinitionconsent: Delete a msdyn_channeldefinitionconsent

## msdyn_channeldefinitionlocale
- GET /msdyn_channeldefinitionlocales — listMsdyn_channeldefinitionlocales: List msdyn_channeldefinitionlocales
- POST /msdyn_channeldefinitionlocales — createMsdyn_channeldefinitionlocale: Create a msdyn_channeldefinitionlocale
- GET /msdyn_channeldefinitionlocales({msdyn_channeldefinitionlocaleid}) — getMsdyn_channeldefinitionlocale: Retrieve a msdyn_channeldefinitionlocale
- PATCH /msdyn_channeldefinitionlocales({msdyn_channeldefinitionlocaleid}) — updateMsdyn_channeldefinitionlocale: Update (or upsert) a msdyn_channeldefinitionlocale
- DELETE /msdyn_channeldefinitionlocales({msdyn_channeldefinitionlocaleid}) — deleteMsdyn_channeldefinitionlocale: Delete a msdyn_channeldefinitionlocale

## msdyn_channelinstance
- GET /msdyn_channelinstances — listMsdyn_channelinstances: List msdyn_channelinstances
- POST /msdyn_channelinstances — createMsdyn_channelinstance: Create a msdyn_channelinstance
- GET /msdyn_channelinstances({msdyn_channelinstanceid}) — getMsdyn_channelinstance: Retrieve a msdyn_channelinstance
- PATCH /msdyn_channelinstances({msdyn_channelinstanceid}) — updateMsdyn_channelinstance: Update (or upsert) a msdyn_channelinstance
- DELETE /msdyn_channelinstances({msdyn_channelinstanceid}) — deleteMsdyn_channelinstance: Delete a msdyn_channelinstance

## msdyn_channelinstanceaccount
- GET /msdyn_channelinstanceaccounts — listMsdyn_channelinstanceaccounts: List msdyn_channelinstanceaccounts
- POST /msdyn_channelinstanceaccounts — createMsdyn_channelinstanceaccount: Create a msdyn_channelinstanceaccount
- GET /msdyn_channelinstanceaccounts({msdyn_channelinstanceaccountid}) — getMsdyn_channelinstanceaccount: Retrieve a msdyn_channelinstanceaccount
- PATCH /msdyn_channelinstanceaccounts({msdyn_channelinstanceaccountid}) — updateMsdyn_channelinstanceaccount: Update (or upsert) a msdyn_channelinstanceaccount
- DELETE /msdyn_channelinstanceaccounts({msdyn_channelinstanceaccountid}) — deleteMsdyn_channelinstanceaccount: Delete a msdyn_channelinstanceaccount

## msdyn_channelinstancecontextvariable
- GET /msdyn_channelinstancecontextvariables — listMsdyn_channelinstancecontextvariables: List msdyn_channelinstancecontextvariables
- POST /msdyn_channelinstancecontextvariables — createMsdyn_channelinstancecontextvariable: Create a msdyn_channelinstancecontextvariable
- GET /msdyn_channelinstancecontextvariables({msdyn_channelinstancecontextvariableid}) — getMsdyn_channelinstancecontextvariable: Retrieve a msdyn_channelinstancecontextvariable
- PATCH /msdyn_channelinstancecontextvariables({msdyn_channelinstancecontextvariableid}) — updateMsdyn_channelinstancecontextvariable: Update (or upsert) a msdyn_channelinstancecontextvariable
- DELETE /msdyn_channelinstancecontextvariables({msdyn_channelinstancecontextvariableid}) — deleteMsdyn_channelinstancecontextvariable: Delete a msdyn_channelinstancecontextvariable

## msdyn_channelmessageattachment
- GET /msdyn_channelmessageattachments — listMsdyn_channelmessageattachments: List msdyn_channelmessageattachments
- POST /msdyn_channelmessageattachments — createMsdyn_channelmessageattachment: Create a msdyn_channelmessageattachment
- GET /msdyn_channelmessageattachments({msdyn_channelmessageattachmentid}) — getMsdyn_channelmessageattachment: Retrieve a msdyn_channelmessageattachment
- PATCH /msdyn_channelmessageattachments({msdyn_channelmessageattachmentid}) — updateMsdyn_channelmessageattachment: Update (or upsert) a msdyn_channelmessageattachment
- DELETE /msdyn_channelmessageattachments({msdyn_channelmessageattachmentid}) — deleteMsdyn_channelmessageattachment: Delete a msdyn_channelmessageattachment

## msdyn_channelmessagecontextpart
- GET /msdyn_channelmessagecontextparts — listMsdyn_channelmessagecontextparts: List msdyn_channelmessagecontextparts
- POST /msdyn_channelmessagecontextparts — createMsdyn_channelmessagecontextpart: Create a msdyn_channelmessagecontextpart
- GET /msdyn_channelmessagecontextparts({msdyn_channelmessagecontextpartid}) — getMsdyn_channelmessagecontextpart: Retrieve a msdyn_channelmessagecontextpart
- PATCH /msdyn_channelmessagecontextparts({msdyn_channelmessagecontextpartid}) — updateMsdyn_channelmessagecontextpart: Update (or upsert) a msdyn_channelmessagecontextpart
- DELETE /msdyn_channelmessagecontextparts({msdyn_channelmessagecontextpartid}) — deleteMsdyn_channelmessagecontextpart: Delete a msdyn_channelmessagecontextpart

## msdyn_channelmessagepart
- GET /msdyn_channelmessageparts — listMsdyn_channelmessageparts: List msdyn_channelmessageparts
- POST /msdyn_channelmessageparts — createMsdyn_channelmessagepart: Create a msdyn_channelmessagepart
- GET /msdyn_channelmessageparts({msdyn_channelmessagepartid}) — getMsdyn_channelmessagepart: Retrieve a msdyn_channelmessagepart
- PATCH /msdyn_channelmessageparts({msdyn_channelmessagepartid}) — updateMsdyn_channelmessagepart: Update (or upsert) a msdyn_channelmessagepart
- DELETE /msdyn_channelmessageparts({msdyn_channelmessagepartid}) — deleteMsdyn_channelmessagepart: Delete a msdyn_channelmessagepart

## msdyn_channelprofile
- GET /msdyn_channelprofiles — listMsdyn_channelprofiles: List msdyn_channelprofiles
- POST /msdyn_channelprofiles — createMsdyn_channelprofile: Create a msdyn_channelprofile
- GET /msdyn_channelprofiles({msdyn_channelprofileid}) — getMsdyn_channelprofile: Retrieve a msdyn_channelprofile
- PATCH /msdyn_channelprofiles({msdyn_channelprofileid}) — updateMsdyn_channelprofile: Update (or upsert) a msdyn_channelprofile
- DELETE /msdyn_channelprofiles({msdyn_channelprofileid}) — deleteMsdyn_channelprofile: Delete a msdyn_channelprofile

## msdyn_channelprofile_msdyn_ocautomateda
- GET /msdyn_channelprofile_msdyn_ocautomatedaset — listMsdyn_channelprofile_msdyn_ocautomatedaset: List msdyn_channelprofile_msdyn_ocautomatedaset

## msdyn_channelprofilenotificationtemplate
- GET /msdyn_channelprofilenotificationtemplates — listMsdyn_channelprofilenotificationtemplates: List msdyn_channelprofilenotificationtemplates
- POST /msdyn_channelprofilenotificationtemplates — createMsdyn_channelprofilenotificationtemplate: Create a msdyn_channelprofilenotificationtemplate
- GET /msdyn_channelprofilenotificationtemplates({msdyn_channelprofilenotificationtemplateid}) — getMsdyn_channelprofilenotificationtemplate: Retrieve a msdyn_channelprofilenotificationtemplate
- PATCH /msdyn_channelprofilenotificationtemplates({msdyn_channelprofilenotificationtemplateid}) — updateMsdyn_channelprofilenotificationtemplate: Update (or upsert) a msdyn_channelprofilenotificationtemplate
- DELETE /msdyn_channelprofilenotificationtemplates({msdyn_channelprofilenotificationtemplateid}) — deleteMsdyn_channelprofilenotificationtemplate: Delete a msdyn_channelprofilenotificationtemplate

## msdyn_channelprofilesurveyconfig
- GET /msdyn_channelprofilesurveyconfigs — listMsdyn_channelprofilesurveyconfigs: List msdyn_channelprofilesurveyconfigs
- POST /msdyn_channelprofilesurveyconfigs — createMsdyn_channelprofilesurveyconfig: Create a msdyn_channelprofilesurveyconfig
- GET /msdyn_channelprofilesurveyconfigs({msdyn_channelprofilesurveyconfigid}) — getMsdyn_channelprofilesurveyconfig: Retrieve a msdyn_channelprofilesurveyconfig
- PATCH /msdyn_channelprofilesurveyconfigs({msdyn_channelprofilesurveyconfigid}) — updateMsdyn_channelprofilesurveyconfig: Update (or upsert) a msdyn_channelprofilesurveyconfig
- DELETE /msdyn_channelprofilesurveyconfigs({msdyn_channelprofilesurveyconfigid}) — deleteMsdyn_channelprofilesurveyconfig: Delete a msdyn_channelprofilesurveyconfig

## msdyn_channelprovider
- GET /msdyn_channelproviders — listMsdyn_channelproviders: List msdyn_channelproviders
- POST /msdyn_channelproviders — createMsdyn_channelprovider: Create a msdyn_channelprovider
- GET /msdyn_channelproviders({msdyn_channelproviderid}) — getMsdyn_channelprovider: Retrieve a msdyn_channelprovider
- PATCH /msdyn_channelproviders({msdyn_channelproviderid}) — updateMsdyn_channelprovider: Update (or upsert) a msdyn_channelprovider
- DELETE /msdyn_channelproviders({msdyn_channelproviderid}) — deleteMsdyn_channelprovider: Delete a msdyn_channelprovider

## msdyn_chtprofileconfiguration
- GET /msdyn_chtprofileconfigurations — listMsdyn_chtprofileconfigurations: List msdyn_chtprofileconfigurations
- POST /msdyn_chtprofileconfigurations — createMsdyn_chtprofileconfiguration: Create a msdyn_chtprofileconfiguration
- GET /msdyn_chtprofileconfigurations({msdyn_chtprofileconfigurationid}) — getMsdyn_chtprofileconfiguration: Retrieve a msdyn_chtprofileconfiguration
- PATCH /msdyn_chtprofileconfigurations({msdyn_chtprofileconfigurationid}) — updateMsdyn_chtprofileconfiguration: Update (or upsert) a msdyn_chtprofileconfiguration
- DELETE /msdyn_chtprofileconfigurations({msdyn_chtprofileconfigurationid}) — deleteMsdyn_chtprofileconfiguration: Delete a msdyn_chtprofileconfiguration

## msdyn_ciprovider
- GET /msdyn_ciproviders — listMsdyn_ciproviders: List msdyn_ciproviders
- POST /msdyn_ciproviders — createMsdyn_ciprovider: Create a msdyn_ciprovider
- GET /msdyn_ciproviders({msdyn_ciproviderid}) — getMsdyn_ciprovider: Retrieve a msdyn_ciprovider
- PATCH /msdyn_ciproviders({msdyn_ciproviderid}) — updateMsdyn_ciprovider: Update (or upsert) a msdyn_ciprovider
- DELETE /msdyn_ciproviders({msdyn_ciproviderid}) — deleteMsdyn_ciprovider: Delete a msdyn_ciprovider

## msdyn_collabgraphresource
- GET /msdyn_collabgraphresource — listMsdyn_collabgraphresource: List msdyn_collabgraphresource
- POST /msdyn_collabgraphresource — createMsdyn_collabgraphresource: Create a msdyn_collabgraphresource
- GET /msdyn_collabgraphresource({msdyn_collabgraphresourceid}) — getMsdyn_collabgraphresource: Retrieve a msdyn_collabgraphresource
- PATCH /msdyn_collabgraphresource({msdyn_collabgraphresourceid}) — updateMsdyn_collabgraphresource: Update (or upsert) a msdyn_collabgraphresource
- DELETE /msdyn_collabgraphresource({msdyn_collabgraphresourceid}) — deleteMsdyn_collabgraphresource: Delete a msdyn_collabgraphresource

## msdyn_collabspaceteamassociation
- GET /msdyn_collabspaceteamassociations — listMsdyn_collabspaceteamassociations: List msdyn_collabspaceteamassociations
- POST /msdyn_collabspaceteamassociations — createMsdyn_collabspaceteamassociation: Create a msdyn_collabspaceteamassociation
- GET /msdyn_collabspaceteamassociations({msdyn_collabspaceteamassociationid}) — getMsdyn_collabspaceteamassociation: Retrieve a msdyn_collabspaceteamassociation
- PATCH /msdyn_collabspaceteamassociations({msdyn_collabspaceteamassociationid}) — updateMsdyn_collabspaceteamassociation: Update (or upsert) a msdyn_collabspaceteamassociation
- DELETE /msdyn_collabspaceteamassociations({msdyn_collabspaceteamassociationid}) — deleteMsdyn_collabspaceteamassociation: Delete a msdyn_collabspaceteamassociation

## msdyn_commonchannelconfig
- GET /msdyn_commonchannelconfigs — listMsdyn_commonchannelconfigs: List msdyn_commonchannelconfigs
- POST /msdyn_commonchannelconfigs — createMsdyn_commonchannelconfig: Create a msdyn_commonchannelconfig
- GET /msdyn_commonchannelconfigs({msdyn_commonchannelconfigid}) — getMsdyn_commonchannelconfig: Retrieve a msdyn_commonchannelconfig
- PATCH /msdyn_commonchannelconfigs({msdyn_commonchannelconfigid}) — updateMsdyn_commonchannelconfig: Update (or upsert) a msdyn_commonchannelconfig
- DELETE /msdyn_commonchannelconfigs({msdyn_commonchannelconfigid}) — deleteMsdyn_commonchannelconfig: Delete a msdyn_commonchannelconfig

## msdyn_commontranscriptmessage
- GET /msdyn_commontranscriptmessages — listMsdyn_commontranscriptmessages: List msdyn_commontranscriptmessages
- POST /msdyn_commontranscriptmessages — createMsdyn_commontranscriptmessage: Create a msdyn_commontranscriptmessage
- GET /msdyn_commontranscriptmessages({msdyn_commontranscriptmessageid}) — getMsdyn_commontranscriptmessage: Retrieve a msdyn_commontranscriptmessage
- PATCH /msdyn_commontranscriptmessages({msdyn_commontranscriptmessageid}) — updateMsdyn_commontranscriptmessage: Update (or upsert) a msdyn_commontranscriptmessage
- DELETE /msdyn_commontranscriptmessages({msdyn_commontranscriptmessageid}) — deleteMsdyn_commontranscriptmessage: Delete a msdyn_commontranscriptmessage

## msdyn_competitorresearchagenttrigger
- GET /msdyn_competitorresearchagenttriggers — listMsdyn_competitorresearchagenttriggers: List msdyn_competitorresearchagenttriggers
- POST /msdyn_competitorresearchagenttriggers — createMsdyn_competitorresearchagenttrigger: Create a msdyn_competitorresearchagenttrigger
- GET /msdyn_competitorresearchagenttriggers({msdyn_competitorresearchagenttriggerid}) — getMsdyn_competitorresearchagenttrigger: Retrieve a msdyn_competitorresearchagenttrigger
- PATCH /msdyn_competitorresearchagenttriggers({msdyn_competitorresearchagenttriggerid}) — updateMsdyn_competitorresearchagenttrigger: Update (or upsert) a msdyn_competitorresearchagenttrigger
- DELETE /msdyn_competitorresearchagenttriggers({msdyn_competitorresearchagenttriggerid}) — deleteMsdyn_competitorresearchagenttrigger: Delete a msdyn_competitorresearchagenttrigger

## msdyn_competitorwebresearchagenttrigger
- GET /msdyn_competitorwebresearchagenttriggers — listMsdyn_competitorwebresearchagenttriggers: List msdyn_competitorwebresearchagenttriggers
- POST /msdyn_competitorwebresearchagenttriggers — createMsdyn_competitorwebresearchagenttrigger: Create a msdyn_competitorwebresearchagenttrigger
- GET /msdyn_competitorwebresearchagenttriggers({msdyn_competitorwebresearchagenttriggerid}) — getMsdyn_competitorwebresearchagenttrigger: Retrieve a msdyn_competitorwebresearchagenttrigger
- PATCH /msdyn_competitorwebresearchagenttriggers({msdyn_competitorwebresearchagenttriggerid}) — updateMsdyn_competitorwebresearchagenttrigger: Update (or upsert) a msdyn_competitorwebresearchagenttrigger
- DELETE /msdyn_competitorwebresearchagenttriggers({msdyn_competitorwebresearchagenttriggerid}) — deleteMsdyn_competitorwebresearchagenttrigger: Delete a msdyn_competitorwebresearchagenttrigger

## msdyn_compliancerule
- GET /msdyn_compliancerules — listMsdyn_compliancerules: List msdyn_compliancerules
- POST /msdyn_compliancerules — createMsdyn_compliancerule: Create a msdyn_compliancerule
- GET /msdyn_compliancerules({msdyn_complianceruleid}) — getMsdyn_compliancerule: Retrieve a msdyn_compliancerule
- PATCH /msdyn_compliancerules({msdyn_complianceruleid}) — updateMsdyn_compliancerule: Update (or upsert) a msdyn_compliancerule
- DELETE /msdyn_compliancerules({msdyn_complianceruleid}) — deleteMsdyn_compliancerule: Delete a msdyn_compliancerule

## msdyn_componentlayer
- GET /msdyn_componentlayers — listMsdyn_componentlayers: List msdyn_componentlayers
- POST /msdyn_componentlayers — createMsdyn_componentlayer: Create a msdyn_componentlayer
- GET /msdyn_componentlayers({msdyn_componentlayerid}) — getMsdyn_componentlayer: Retrieve a msdyn_componentlayer
- PATCH /msdyn_componentlayers({msdyn_componentlayerid}) — updateMsdyn_componentlayer: Update (or upsert) a msdyn_componentlayer
- DELETE /msdyn_componentlayers({msdyn_componentlayerid}) — deleteMsdyn_componentlayer: Delete a msdyn_componentlayer

## msdyn_componentlayerdatasource
- GET /msdyn_componentlayerdatasources — listMsdyn_componentlayerdatasources: List msdyn_componentlayerdatasources
- POST /msdyn_componentlayerdatasources — createMsdyn_componentlayerdatasource: Create a msdyn_componentlayerdatasource
- GET /msdyn_componentlayerdatasources({msdyn_componentlayerdatasourceid}) — getMsdyn_componentlayerdatasource: Retrieve a msdyn_componentlayerdatasource
- PATCH /msdyn_componentlayerdatasources({msdyn_componentlayerdatasourceid}) — updateMsdyn_componentlayerdatasource: Update (or upsert) a msdyn_componentlayerdatasource
- DELETE /msdyn_componentlayerdatasources({msdyn_componentlayerdatasourceid}) — deleteMsdyn_componentlayerdatasource: Delete a msdyn_componentlayerdatasource

## msdyn_connectordatasource
- GET /msdyn_connectordatasources — listMsdyn_connectordatasources: List msdyn_connectordatasources
- POST /msdyn_connectordatasources — createMsdyn_connectordatasource: Create a msdyn_connectordatasource
- GET /msdyn_connectordatasources({msdyn_connectordatasourceid}) — getMsdyn_connectordatasource: Retrieve a msdyn_connectordatasource
- PATCH /msdyn_connectordatasources({msdyn_connectordatasourceid}) — updateMsdyn_connectordatasource: Update (or upsert) a msdyn_connectordatasource
- DELETE /msdyn_connectordatasources({msdyn_connectordatasourceid}) — deleteMsdyn_connectordatasource: Delete a msdyn_connectordatasource

## msdyn_consumingapplication
- GET /msdyn_consumingapplications — listMsdyn_consumingapplications: List msdyn_consumingapplications
- POST /msdyn_consumingapplications — createMsdyn_consumingapplication: Create a msdyn_consumingapplication
- GET /msdyn_consumingapplications({msdyn_consumingapplicationid}) — getMsdyn_consumingapplication: Retrieve a msdyn_consumingapplication
- PATCH /msdyn_consumingapplications({msdyn_consumingapplicationid}) — updateMsdyn_consumingapplication: Update (or upsert) a msdyn_consumingapplication
- DELETE /msdyn_consumingapplications({msdyn_consumingapplicationid}) — deleteMsdyn_consumingapplication: Delete a msdyn_consumingapplication

## msdyn_contactcenteragentskill
- GET /msdyn_contactcenteragentskills — listMsdyn_contactcenteragentskills: List msdyn_contactcenteragentskills
- POST /msdyn_contactcenteragentskills — createMsdyn_contactcenteragentskill: Create a msdyn_contactcenteragentskill
- GET /msdyn_contactcenteragentskills({msdyn_contactcenteragentskillid}) — getMsdyn_contactcenteragentskill: Retrieve a msdyn_contactcenteragentskill
- PATCH /msdyn_contactcenteragentskills({msdyn_contactcenteragentskillid}) — updateMsdyn_contactcenteragentskill: Update (or upsert) a msdyn_contactcenteragentskill
- DELETE /msdyn_contactcenteragentskills({msdyn_contactcenteragentskillid}) — deleteMsdyn_contactcenteragentskill: Delete a msdyn_contactcenteragentskill

## msdyn_contactcenteragentskillsetting
- GET /msdyn_contactcenteragentskillsettings — listMsdyn_contactcenteragentskillsettings: List msdyn_contactcenteragentskillsettings
- POST /msdyn_contactcenteragentskillsettings — createMsdyn_contactcenteragentskillsetting: Create a msdyn_contactcenteragentskillsetting
- GET /msdyn_contactcenteragentskillsettings({msdyn_contactcenteragentskillsettingid}) — getMsdyn_contactcenteragentskillsetting: Retrieve a msdyn_contactcenteragentskillsetting
- PATCH /msdyn_contactcenteragentskillsettings({msdyn_contactcenteragentskillsettingid}) — updateMsdyn_contactcenteragentskillsetting: Update (or upsert) a msdyn_contactcenteragentskillsetting
- DELETE /msdyn_contactcenteragentskillsettings({msdyn_contactcenteragentskillsettingid}) — deleteMsdyn_contactcenteragentskillsetting: Delete a msdyn_contactcenteragentskillsetting

## msdyn_contactcentergeneratedrule
- GET /msdyn_contactcentergeneratedrules — listMsdyn_contactcentergeneratedrules: List msdyn_contactcentergeneratedrules
- POST /msdyn_contactcentergeneratedrules — createMsdyn_contactcentergeneratedrule: Create a msdyn_contactcentergeneratedrule
- GET /msdyn_contactcentergeneratedrules({msdyn_contactcentergeneratedruleid}) — getMsdyn_contactcentergeneratedrule: Retrieve a msdyn_contactcentergeneratedrule
- PATCH /msdyn_contactcentergeneratedrules({msdyn_contactcentergeneratedruleid}) — updateMsdyn_contactcentergeneratedrule: Update (or upsert) a msdyn_contactcentergeneratedrule
- DELETE /msdyn_contactcentergeneratedrules({msdyn_contactcentergeneratedruleid}) — deleteMsdyn_contactcentergeneratedrule: Delete a msdyn_contactcentergeneratedrule

## msdyn_contactcenterworkstreamskill
- GET /msdyn_contactcenterworkstreamskills — listMsdyn_contactcenterworkstreamskills: List msdyn_contactcenterworkstreamskills
- POST /msdyn_contactcenterworkstreamskills — createMsdyn_contactcenterworkstreamskill: Create a msdyn_contactcenterworkstreamskill
- GET /msdyn_contactcenterworkstreamskills({msdyn_contactcenterworkstreamskillid}) — getMsdyn_contactcenterworkstreamskill: Retrieve a msdyn_contactcenterworkstreamskill
- PATCH /msdyn_contactcenterworkstreamskills({msdyn_contactcenterworkstreamskillid}) — updateMsdyn_contactcenterworkstreamskill: Update (or upsert) a msdyn_contactcenterworkstreamskill
- DELETE /msdyn_contactcenterworkstreamskills({msdyn_contactcenterworkstreamskillid}) — deleteMsdyn_contactcenterworkstreamskill: Delete a msdyn_contactcenterworkstreamskill

## msdyn_contactkpiitem
- GET /msdyn_contactkpiitems — listMsdyn_contactkpiitems: List msdyn_contactkpiitems
- POST /msdyn_contactkpiitems — createMsdyn_contactkpiitem: Create a msdyn_contactkpiitem
- GET /msdyn_contactkpiitems({msdyn_contactkpiitemid}) — getMsdyn_contactkpiitem: Retrieve a msdyn_contactkpiitem
- PATCH /msdyn_contactkpiitems({msdyn_contactkpiitemid}) — updateMsdyn_contactkpiitem: Update (or upsert) a msdyn_contactkpiitem
- DELETE /msdyn_contactkpiitems({msdyn_contactkpiitemid}) — deleteMsdyn_contactkpiitem: Delete a msdyn_contactkpiitem

## msdyn_contactprofilerdetail
- GET /msdyn_contactprofilerdetails — listMsdyn_contactprofilerdetails: List msdyn_contactprofilerdetails
- POST /msdyn_contactprofilerdetails — createMsdyn_contactprofilerdetail: Create a msdyn_contactprofilerdetail
- GET /msdyn_contactprofilerdetails({msdyn_contactprofilerdetailid}) — getMsdyn_contactprofilerdetail: Retrieve a msdyn_contactprofilerdetail
- PATCH /msdyn_contactprofilerdetails({msdyn_contactprofilerdetailid}) — updateMsdyn_contactprofilerdetail: Update (or upsert) a msdyn_contactprofilerdetail
- DELETE /msdyn_contactprofilerdetails({msdyn_contactprofilerdetailid}) — deleteMsdyn_contactprofilerdetail: Delete a msdyn_contactprofilerdetail

## msdyn_contactprofilerresult
- GET /msdyn_contactprofilerresults — listMsdyn_contactprofilerresults: List msdyn_contactprofilerresults
- POST /msdyn_contactprofilerresults — createMsdyn_contactprofilerresult: Create a msdyn_contactprofilerresult
- GET /msdyn_contactprofilerresults({msdyn_contactprofilerresultid}) — getMsdyn_contactprofilerresult: Retrieve a msdyn_contactprofilerresult
- PATCH /msdyn_contactprofilerresults({msdyn_contactprofilerresultid}) — updateMsdyn_contactprofilerresult: Update (or upsert) a msdyn_contactprofilerresult
- DELETE /msdyn_contactprofilerresults({msdyn_contactprofilerresultid}) — deleteMsdyn_contactprofilerresult: Delete a msdyn_contactprofilerresult

## msdyn_contactsuggestionrule
- GET /msdyn_contactsuggestionrules — listMsdyn_contactsuggestionrules: List msdyn_contactsuggestionrules
- POST /msdyn_contactsuggestionrules — createMsdyn_contactsuggestionrule: Create a msdyn_contactsuggestionrule
- GET /msdyn_contactsuggestionrules({msdyn_contactsuggestionruleid}) — getMsdyn_contactsuggestionrule: Retrieve a msdyn_contactsuggestionrule
- PATCH /msdyn_contactsuggestionrules({msdyn_contactsuggestionruleid}) — updateMsdyn_contactsuggestionrule: Update (or upsert) a msdyn_contactsuggestionrule
- DELETE /msdyn_contactsuggestionrules({msdyn_contactsuggestionruleid}) — deleteMsdyn_contactsuggestionrule: Delete a msdyn_contactsuggestionrule

## msdyn_contactsuggestionruleset
- GET /msdyn_contactsuggestionrulesets — listMsdyn_contactsuggestionrulesets: List msdyn_contactsuggestionrulesets
- POST /msdyn_contactsuggestionrulesets — createMsdyn_contactsuggestionruleset: Create a msdyn_contactsuggestionruleset
- GET /msdyn_contactsuggestionrulesets({msdyn_contactsuggestionrulesetid}) — getMsdyn_contactsuggestionruleset: Retrieve a msdyn_contactsuggestionruleset
- PATCH /msdyn_contactsuggestionrulesets({msdyn_contactsuggestionrulesetid}) — updateMsdyn_contactsuggestionruleset: Update (or upsert) a msdyn_contactsuggestionruleset
- DELETE /msdyn_contactsuggestionrulesets({msdyn_contactsuggestionrulesetid}) — deleteMsdyn_contactsuggestionruleset: Delete a msdyn_contactsuggestionruleset

## msdyn_conversationaction
- GET /msdyn_conversationactions — listMsdyn_conversationactions: List msdyn_conversationactions
- POST /msdyn_conversationactions — createMsdyn_conversationaction: Create a msdyn_conversationaction
- GET /msdyn_conversationactions({msdyn_conversationactionid}) — getMsdyn_conversationaction: Retrieve a msdyn_conversationaction
- PATCH /msdyn_conversationactions({msdyn_conversationactionid}) — updateMsdyn_conversationaction: Update (or upsert) a msdyn_conversationaction
- DELETE /msdyn_conversationactions({msdyn_conversationactionid}) — deleteMsdyn_conversationaction: Delete a msdyn_conversationaction

## msdyn_conversationactionitem
- GET /msdyn_conversationactionitems — listMsdyn_conversationactionitems: List msdyn_conversationactionitems
- POST /msdyn_conversationactionitems — createMsdyn_conversationactionitem: Create a msdyn_conversationactionitem
- GET /msdyn_conversationactionitems({msdyn_conversationactionitemid}) — getMsdyn_conversationactionitem: Retrieve a msdyn_conversationactionitem
- PATCH /msdyn_conversationactionitems({msdyn_conversationactionitemid}) — updateMsdyn_conversationactionitem: Update (or upsert) a msdyn_conversationactionitem
- DELETE /msdyn_conversationactionitems({msdyn_conversationactionitemid}) — deleteMsdyn_conversationactionitem: Delete a msdyn_conversationactionitem

## msdyn_conversationactionlocale
- GET /msdyn_conversationactionlocales — listMsdyn_conversationactionlocales: List msdyn_conversationactionlocales
- POST /msdyn_conversationactionlocales — createMsdyn_conversationactionlocale: Create a msdyn_conversationactionlocale
- GET /msdyn_conversationactionlocales({msdyn_conversationactionlocaleid}) — getMsdyn_conversationactionlocale: Retrieve a msdyn_conversationactionlocale
- PATCH /msdyn_conversationactionlocales({msdyn_conversationactionlocaleid}) — updateMsdyn_conversationactionlocale: Update (or upsert) a msdyn_conversationactionlocale
- DELETE /msdyn_conversationactionlocales({msdyn_conversationactionlocaleid}) — deleteMsdyn_conversationactionlocale: Delete a msdyn_conversationactionlocale

## msdyn_conversationaggregatedinsights
- GET /msdyn_conversationaggregatedinsights — listMsdyn_conversationaggregatedinsights: List msdyn_conversationaggregatedinsights
- POST /msdyn_conversationaggregatedinsights — createMsdyn_conversationaggregatedinsights: Create a msdyn_conversationaggregatedinsights
- GET /msdyn_conversationaggregatedinsights({msdyn_conversationaggregatedinsightsid}) — getMsdyn_conversationaggregatedinsights: Retrieve a msdyn_conversationaggregatedinsights
- PATCH /msdyn_conversationaggregatedinsights({msdyn_conversationaggregatedinsightsid}) — updateMsdyn_conversationaggregatedinsights: Update (or upsert) a msdyn_conversationaggregatedinsights
- DELETE /msdyn_conversationaggregatedinsights({msdyn_conversationaggregatedinsightsid}) — deleteMsdyn_conversationaggregatedinsights: Delete a msdyn_conversationaggregatedinsights

## msdyn_conversationcomment
- GET /msdyn_conversationcomments — listMsdyn_conversationcomments: List msdyn_conversationcomments
- POST /msdyn_conversationcomments — createMsdyn_conversationcomment: Create a msdyn_conversationcomment
- GET /msdyn_conversationcomments({msdyn_conversationcommentid}) — getMsdyn_conversationcomment: Retrieve a msdyn_conversationcomment
- PATCH /msdyn_conversationcomments({msdyn_conversationcommentid}) — updateMsdyn_conversationcomment: Update (or upsert) a msdyn_conversationcomment
- DELETE /msdyn_conversationcomments({msdyn_conversationcommentid}) — deleteMsdyn_conversationcomment: Delete a msdyn_conversationcomment

## msdyn_conversationdispositioncodemap
- GET /msdyn_conversationdispositioncodemaps — listMsdyn_conversationdispositioncodemaps: List msdyn_conversationdispositioncodemaps
- POST /msdyn_conversationdispositioncodemaps — createMsdyn_conversationdispositioncodemap: Create a msdyn_conversationdispositioncodemap
- GET /msdyn_conversationdispositioncodemaps({msdyn_conversationdispositioncodemapid}) — getMsdyn_conversationdispositioncodemap: Retrieve a msdyn_conversationdispositioncodemap
- PATCH /msdyn_conversationdispositioncodemaps({msdyn_conversationdispositioncodemapid}) — updateMsdyn_conversationdispositioncodemap: Update (or upsert) a msdyn_conversationdispositioncodemap
- DELETE /msdyn_conversationdispositioncodemaps({msdyn_conversationdispositioncodemapid}) — deleteMsdyn_conversationdispositioncodemap: Delete a msdyn_conversationdispositioncodemap

## msdyn_conversationinsight
- GET /msdyn_conversationinsights — listMsdyn_conversationinsights: List msdyn_conversationinsights
- POST /msdyn_conversationinsights — createMsdyn_conversationinsight: Create a msdyn_conversationinsight
- GET /msdyn_conversationinsights({msdyn_conversationinsightid}) — getMsdyn_conversationinsight: Retrieve a msdyn_conversationinsight
- PATCH /msdyn_conversationinsights({msdyn_conversationinsightid}) — updateMsdyn_conversationinsight: Update (or upsert) a msdyn_conversationinsight
- DELETE /msdyn_conversationinsights({msdyn_conversationinsightid}) — deleteMsdyn_conversationinsight: Delete a msdyn_conversationinsight

## msdyn_conversationmessageblock
- GET /msdyn_conversationmessageblocks — listMsdyn_conversationmessageblocks: List msdyn_conversationmessageblocks
- POST /msdyn_conversationmessageblocks — createMsdyn_conversationmessageblock: Create a msdyn_conversationmessageblock
- GET /msdyn_conversationmessageblocks({msdyn_conversationmessageblockid}) — getMsdyn_conversationmessageblock: Retrieve a msdyn_conversationmessageblock
- PATCH /msdyn_conversationmessageblocks({msdyn_conversationmessageblockid}) — updateMsdyn_conversationmessageblock: Update (or upsert) a msdyn_conversationmessageblock
- DELETE /msdyn_conversationmessageblocks({msdyn_conversationmessageblockid}) — deleteMsdyn_conversationmessageblock: Delete a msdyn_conversationmessageblock

## msdyn_conversationparticipantinsights
- GET /msdyn_conversationparticipantinsights — listMsdyn_conversationparticipantinsights: List msdyn_conversationparticipantinsights
- POST /msdyn_conversationparticipantinsights — createMsdyn_conversationparticipantinsights: Create a msdyn_conversationparticipantinsights
- GET /msdyn_conversationparticipantinsights({msdyn_conversationparticipantinsightsid}) — getMsdyn_conversationparticipantinsights: Retrieve a msdyn_conversationparticipantinsights
- PATCH /msdyn_conversationparticipantinsights({msdyn_conversationparticipantinsightsid}) — updateMsdyn_conversationparticipantinsights: Update (or upsert) a msdyn_conversationparticipantinsights
- DELETE /msdyn_conversationparticipantinsights({msdyn_conversationparticipantinsightsid}) — deleteMsdyn_conversationparticipantinsights: Delete a msdyn_conversationparticipantinsights

## msdyn_conversationparticipantsentiment
- GET /msdyn_conversationparticipantsentiments — listMsdyn_conversationparticipantsentiments: List msdyn_conversationparticipantsentiments
- POST /msdyn_conversationparticipantsentiments — createMsdyn_conversationparticipantsentiment: Create a msdyn_conversationparticipantsentiment
- GET /msdyn_conversationparticipantsentiments({msdyn_conversationparticipantsentimentid}) — getMsdyn_conversationparticipantsentiment: Retrieve a msdyn_conversationparticipantsentiment
- PATCH /msdyn_conversationparticipantsentiments({msdyn_conversationparticipantsentimentid}) — updateMsdyn_conversationparticipantsentiment: Update (or upsert) a msdyn_conversationparticipantsentiment
- DELETE /msdyn_conversationparticipantsentiments({msdyn_conversationparticipantsentimentid}) — deleteMsdyn_conversationparticipantsentiment: Delete a msdyn_conversationparticipantsentiment

## msdyn_conversationprofile
- GET /msdyn_conversationprofiles — listMsdyn_conversationprofiles: List msdyn_conversationprofiles
- POST /msdyn_conversationprofiles — createMsdyn_conversationprofile: Create a msdyn_conversationprofile
- GET /msdyn_conversationprofiles({msdyn_conversationprofileid}) — getMsdyn_conversationprofile: Retrieve a msdyn_conversationprofile
- PATCH /msdyn_conversationprofiles({msdyn_conversationprofileid}) — updateMsdyn_conversationprofile: Update (or upsert) a msdyn_conversationprofile
- DELETE /msdyn_conversationprofiles({msdyn_conversationprofileid}) — deleteMsdyn_conversationprofile: Delete a msdyn_conversationprofile

## msdyn_conversationquestion
- GET /msdyn_conversationquestions — listMsdyn_conversationquestions: List msdyn_conversationquestions
- POST /msdyn_conversationquestions — createMsdyn_conversationquestion: Create a msdyn_conversationquestion
- GET /msdyn_conversationquestions({msdyn_conversationquestionid}) — getMsdyn_conversationquestion: Retrieve a msdyn_conversationquestion
- PATCH /msdyn_conversationquestions({msdyn_conversationquestionid}) — updateMsdyn_conversationquestion: Update (or upsert) a msdyn_conversationquestion
- DELETE /msdyn_conversationquestions({msdyn_conversationquestionid}) — deleteMsdyn_conversationquestion: Delete a msdyn_conversationquestion

## msdyn_conversationrecord
- GET /msdyn_conversationrecords — listMsdyn_conversationrecords: List msdyn_conversationrecords
- POST /msdyn_conversationrecords — createMsdyn_conversationrecord: Create a msdyn_conversationrecord
- GET /msdyn_conversationrecords({msdyn_conversationrecordid}) — getMsdyn_conversationrecord: Retrieve a msdyn_conversationrecord
- PATCH /msdyn_conversationrecords({msdyn_conversationrecordid}) — updateMsdyn_conversationrecord: Update (or upsert) a msdyn_conversationrecord
- DELETE /msdyn_conversationrecords({msdyn_conversationrecordid}) — deleteMsdyn_conversationrecord: Delete a msdyn_conversationrecord

## msdyn_conversationsegmentsentiment
- GET /msdyn_conversationsegmentsentiments — listMsdyn_conversationsegmentsentiments: List msdyn_conversationsegmentsentiments
- POST /msdyn_conversationsegmentsentiments — createMsdyn_conversationsegmentsentiment: Create a msdyn_conversationsegmentsentiment
- GET /msdyn_conversationsegmentsentiments({msdyn_conversationsegmentsentimentid}) — getMsdyn_conversationsegmentsentiment: Retrieve a msdyn_conversationsegmentsentiment
- PATCH /msdyn_conversationsegmentsentiments({msdyn_conversationsegmentsentimentid}) — updateMsdyn_conversationsegmentsentiment: Update (or upsert) a msdyn_conversationsegmentsentiment
- DELETE /msdyn_conversationsegmentsentiments({msdyn_conversationsegmentsentimentid}) — deleteMsdyn_conversationsegmentsentiment: Delete a msdyn_conversationsegmentsentiment

## msdyn_conversationsentiment
- GET /msdyn_conversationsentiments — listMsdyn_conversationsentiments: List msdyn_conversationsentiments
- POST /msdyn_conversationsentiments — createMsdyn_conversationsentiment: Create a msdyn_conversationsentiment
- GET /msdyn_conversationsentiments({msdyn_conversationsentimentid}) — getMsdyn_conversationsentiment: Retrieve a msdyn_conversationsentiment
- PATCH /msdyn_conversationsentiments({msdyn_conversationsentimentid}) — updateMsdyn_conversationsentiment: Update (or upsert) a msdyn_conversationsentiment
- DELETE /msdyn_conversationsentiments({msdyn_conversationsentimentid}) — deleteMsdyn_conversationsentiment: Delete a msdyn_conversationsentiment

## msdyn_conversationsignal
- GET /msdyn_conversationsignals — listMsdyn_conversationsignals: List msdyn_conversationsignals
- POST /msdyn_conversationsignals — createMsdyn_conversationsignal: Create a msdyn_conversationsignal
- GET /msdyn_conversationsignals({msdyn_conversationsignalid}) — getMsdyn_conversationsignal: Retrieve a msdyn_conversationsignal
- PATCH /msdyn_conversationsignals({msdyn_conversationsignalid}) — updateMsdyn_conversationsignal: Update (or upsert) a msdyn_conversationsignal
- DELETE /msdyn_conversationsignals({msdyn_conversationsignalid}) — deleteMsdyn_conversationsignal: Delete a msdyn_conversationsignal

## msdyn_conversationstep
- GET /msdyn_conversationsteps — listMsdyn_conversationsteps: List msdyn_conversationsteps
- POST /msdyn_conversationsteps — createMsdyn_conversationstep: Create a msdyn_conversationstep
- GET /msdyn_conversationsteps({msdyn_conversationstepid}) — getMsdyn_conversationstep: Retrieve a msdyn_conversationstep
- PATCH /msdyn_conversationsteps({msdyn_conversationstepid}) — updateMsdyn_conversationstep: Update (or upsert) a msdyn_conversationstep
- DELETE /msdyn_conversationsteps({msdyn_conversationstepid}) — deleteMsdyn_conversationstep: Delete a msdyn_conversationstep

## msdyn_conversationsubject
- GET /msdyn_conversationsubjects — listMsdyn_conversationsubjects: List msdyn_conversationsubjects
- POST /msdyn_conversationsubjects — createMsdyn_conversationsubject: Create a msdyn_conversationsubject
- GET /msdyn_conversationsubjects({msdyn_conversationsubjectid}) — getMsdyn_conversationsubject: Retrieve a msdyn_conversationsubject
- PATCH /msdyn_conversationsubjects({msdyn_conversationsubjectid}) — updateMsdyn_conversationsubject: Update (or upsert) a msdyn_conversationsubject
- DELETE /msdyn_conversationsubjects({msdyn_conversationsubjectid}) — deleteMsdyn_conversationsubject: Delete a msdyn_conversationsubject

## msdyn_conversationsummaryinteraction
- GET /msdyn_conversationsummaryinteractions — listMsdyn_conversationsummaryinteractions: List msdyn_conversationsummaryinteractions
- POST /msdyn_conversationsummaryinteractions — createMsdyn_conversationsummaryinteraction: Create a msdyn_conversationsummaryinteraction
- GET /msdyn_conversationsummaryinteractions({msdyn_conversationsummaryinteractionid}) — getMsdyn_conversationsummaryinteraction: Retrieve a msdyn_conversationsummaryinteraction
- PATCH /msdyn_conversationsummaryinteractions({msdyn_conversationsummaryinteractionid}) — updateMsdyn_conversationsummaryinteraction: Update (or upsert) a msdyn_conversationsummaryinteraction
- DELETE /msdyn_conversationsummaryinteractions({msdyn_conversationsummaryinteractionid}) — deleteMsdyn_conversationsummaryinteraction: Delete a msdyn_conversationsummaryinteraction

## msdyn_conversationsummarysetting
- GET /msdyn_conversationsummarysettings — listMsdyn_conversationsummarysettings: List msdyn_conversationsummarysettings
- POST /msdyn_conversationsummarysettings — createMsdyn_conversationsummarysetting: Create a msdyn_conversationsummarysetting
- GET /msdyn_conversationsummarysettings({msdyn_conversationsummarysettingid}) — getMsdyn_conversationsummarysetting: Retrieve a msdyn_conversationsummarysetting
- PATCH /msdyn_conversationsummarysettings({msdyn_conversationsummarysettingid}) — updateMsdyn_conversationsummarysetting: Update (or upsert) a msdyn_conversationsummarysetting
- DELETE /msdyn_conversationsummarysettings({msdyn_conversationsummarysettingid}) — deleteMsdyn_conversationsummarysetting: Delete a msdyn_conversationsummarysetting

## msdyn_conversationsummarysuggestion
- GET /msdyn_conversationsummarysuggestions — listMsdyn_conversationsummarysuggestions: List msdyn_conversationsummarysuggestions
- POST /msdyn_conversationsummarysuggestions — createMsdyn_conversationsummarysuggestion: Create a msdyn_conversationsummarysuggestion
- GET /msdyn_conversationsummarysuggestions({msdyn_conversationsummarysuggestionid}) — getMsdyn_conversationsummarysuggestion: Retrieve a msdyn_conversationsummarysuggestion
- PATCH /msdyn_conversationsummarysuggestions({msdyn_conversationsummarysuggestionid}) — updateMsdyn_conversationsummarysuggestion: Update (or upsert) a msdyn_conversationsummarysuggestion
- DELETE /msdyn_conversationsummarysuggestions({msdyn_conversationsummarysuggestionid}) — deleteMsdyn_conversationsummarysuggestion: Delete a msdyn_conversationsummarysuggestion

## msdyn_conversationsystemtag
- GET /msdyn_conversationsystemtags — listMsdyn_conversationsystemtags: List msdyn_conversationsystemtags
- POST /msdyn_conversationsystemtags — createMsdyn_conversationsystemtag: Create a msdyn_conversationsystemtag
- GET /msdyn_conversationsystemtags({msdyn_conversationsystemtagid}) — getMsdyn_conversationsystemtag: Retrieve a msdyn_conversationsystemtag
- PATCH /msdyn_conversationsystemtags({msdyn_conversationsystemtagid}) — updateMsdyn_conversationsystemtag: Update (or upsert) a msdyn_conversationsystemtag
- DELETE /msdyn_conversationsystemtags({msdyn_conversationsystemtagid}) — deleteMsdyn_conversationsystemtag: Delete a msdyn_conversationsystemtag

## msdyn_conversationtag
- GET /msdyn_conversationtags — listMsdyn_conversationtags: List msdyn_conversationtags
- POST /msdyn_conversationtags — createMsdyn_conversationtag: Create a msdyn_conversationtag
- GET /msdyn_conversationtags({msdyn_conversationtagid}) — getMsdyn_conversationtag: Retrieve a msdyn_conversationtag
- PATCH /msdyn_conversationtags({msdyn_conversationtagid}) — updateMsdyn_conversationtag: Update (or upsert) a msdyn_conversationtag
- DELETE /msdyn_conversationtags({msdyn_conversationtagid}) — deleteMsdyn_conversationtag: Delete a msdyn_conversationtag

## msdyn_conversationtopic
- GET /msdyn_conversationtopics — listMsdyn_conversationtopics: List msdyn_conversationtopics
- POST /msdyn_conversationtopics — createMsdyn_conversationtopic: Create a msdyn_conversationtopic
- GET /msdyn_conversationtopics({msdyn_conversationtopicid}) — getMsdyn_conversationtopic: Retrieve a msdyn_conversationtopic
- PATCH /msdyn_conversationtopics({msdyn_conversationtopicid}) — updateMsdyn_conversationtopic: Update (or upsert) a msdyn_conversationtopic
- DELETE /msdyn_conversationtopics({msdyn_conversationtopicid}) — deleteMsdyn_conversationtopic: Delete a msdyn_conversationtopic

## msdyn_conversationtopic_conversation
- GET /msdyn_conversationtopic_conversations — listMsdyn_conversationtopic_conversations: List msdyn_conversationtopic_conversations
- POST /msdyn_conversationtopic_conversations — createMsdyn_conversationtopic_conversation: Create a msdyn_conversationtopic_conversation
- GET /msdyn_conversationtopic_conversations({msdyn_conversationtopic_conversationid}) — getMsdyn_conversationtopic_conversation: Retrieve a msdyn_conversationtopic_conversation
- PATCH /msdyn_conversationtopic_conversations({msdyn_conversationtopic_conversationid}) — updateMsdyn_conversationtopic_conversation: Update (or upsert) a msdyn_conversationtopic_conversation
- DELETE /msdyn_conversationtopic_conversations({msdyn_conversationtopic_conversationid}) — deleteMsdyn_conversationtopic_conversation: Delete a msdyn_conversationtopic_conversation

## msdyn_conversationtopicsetting
- GET /msdyn_conversationtopicsettings — listMsdyn_conversationtopicsettings: List msdyn_conversationtopicsettings
- POST /msdyn_conversationtopicsettings — createMsdyn_conversationtopicsetting: Create a msdyn_conversationtopicsetting
- GET /msdyn_conversationtopicsettings({msdyn_conversationtopicsettingid}) — getMsdyn_conversationtopicsetting: Retrieve a msdyn_conversationtopicsetting
- PATCH /msdyn_conversationtopicsettings({msdyn_conversationtopicsettingid}) — updateMsdyn_conversationtopicsetting: Update (or upsert) a msdyn_conversationtopicsetting
- DELETE /msdyn_conversationtopicsettings({msdyn_conversationtopicsettingid}) — deleteMsdyn_conversationtopicsetting: Delete a msdyn_conversationtopicsetting

## msdyn_conversationtopicsummary
- GET /msdyn_conversationtopicsummaries — listMsdyn_conversationtopicsummaries: List msdyn_conversationtopicsummaries
- POST /msdyn_conversationtopicsummaries — createMsdyn_conversationtopicsummary: Create a msdyn_conversationtopicsummary
- GET /msdyn_conversationtopicsummaries({msdyn_conversationtopicsummaryid}) — getMsdyn_conversationtopicsummary: Retrieve a msdyn_conversationtopicsummary
- PATCH /msdyn_conversationtopicsummaries({msdyn_conversationtopicsummaryid}) — updateMsdyn_conversationtopicsummary: Update (or upsert) a msdyn_conversationtopicsummary
- DELETE /msdyn_conversationtopicsummaries({msdyn_conversationtopicsummaryid}) — deleteMsdyn_conversationtopicsummary: Delete a msdyn_conversationtopicsummary

## msdyn_copilotagentpreference
- GET /msdyn_copilotagentpreferences — listMsdyn_copilotagentpreferences: List msdyn_copilotagentpreferences
- POST /msdyn_copilotagentpreferences — createMsdyn_copilotagentpreference: Create a msdyn_copilotagentpreference
- GET /msdyn_copilotagentpreferences({msdyn_copilotagentpreferenceid}) — getMsdyn_copilotagentpreference: Retrieve a msdyn_copilotagentpreference
- PATCH /msdyn_copilotagentpreferences({msdyn_copilotagentpreferenceid}) — updateMsdyn_copilotagentpreference: Update (or upsert) a msdyn_copilotagentpreference
- DELETE /msdyn_copilotagentpreferences({msdyn_copilotagentpreferenceid}) — deleteMsdyn_copilotagentpreference: Delete a msdyn_copilotagentpreference

## msdyn_copilotcaseformfillsetting
- GET /msdyn_copilotcaseformfillsettings — listMsdyn_copilotcaseformfillsettings: List msdyn_copilotcaseformfillsettings
- POST /msdyn_copilotcaseformfillsettings — createMsdyn_copilotcaseformfillsetting: Create a msdyn_copilotcaseformfillsetting
- GET /msdyn_copilotcaseformfillsettings({msdyn_copilotcaseformfillsettingid}) — getMsdyn_copilotcaseformfillsetting: Retrieve a msdyn_copilotcaseformfillsetting
- PATCH /msdyn_copilotcaseformfillsettings({msdyn_copilotcaseformfillsettingid}) — updateMsdyn_copilotcaseformfillsetting: Update (or upsert) a msdyn_copilotcaseformfillsetting
- DELETE /msdyn_copilotcaseformfillsettings({msdyn_copilotcaseformfillsettingid}) — deleteMsdyn_copilotcaseformfillsetting: Delete a msdyn_copilotcaseformfillsetting

## msdyn_copilotevent
- GET /msdyn_copilotevents — listMsdyn_copilotevents: List msdyn_copilotevents
- POST /msdyn_copilotevents — createMsdyn_copilotevent: Create a msdyn_copilotevent
- GET /msdyn_copilotevents({msdyn_copiloteventid}) — getMsdyn_copilotevent: Retrieve a msdyn_copilotevent
- PATCH /msdyn_copilotevents({msdyn_copiloteventid}) — updateMsdyn_copilotevent: Update (or upsert) a msdyn_copilotevent
- DELETE /msdyn_copilotevents({msdyn_copiloteventid}) — deleteMsdyn_copilotevent: Delete a msdyn_copilotevent

## msdyn_copilotinteraction
- GET /msdyn_copilotinteractions — listMsdyn_copilotinteractions: List msdyn_copilotinteractions
- POST /msdyn_copilotinteractions — createMsdyn_copilotinteraction: Create a msdyn_copilotinteraction
- GET /msdyn_copilotinteractions({msdyn_copilotinteractionid}) — getMsdyn_copilotinteraction: Retrieve a msdyn_copilotinteraction
- PATCH /msdyn_copilotinteractions({msdyn_copilotinteractionid}) — updateMsdyn_copilotinteraction: Update (or upsert) a msdyn_copilotinteraction
- DELETE /msdyn_copilotinteractions({msdyn_copilotinteractionid}) — deleteMsdyn_copilotinteraction: Delete a msdyn_copilotinteraction

## msdyn_copilotinteractiondata
- GET /msdyn_copilotinteractiondatas — listMsdyn_copilotinteractiondatas: List msdyn_copilotinteractiondatas
- POST /msdyn_copilotinteractiondatas — createMsdyn_copilotinteractiondata: Create a msdyn_copilotinteractiondata
- GET /msdyn_copilotinteractiondatas({msdyn_copilotinteractiondataid}) — getMsdyn_copilotinteractiondata: Retrieve a msdyn_copilotinteractiondata
- PATCH /msdyn_copilotinteractiondatas({msdyn_copilotinteractiondataid}) — updateMsdyn_copilotinteractiondata: Update (or upsert) a msdyn_copilotinteractiondata
- DELETE /msdyn_copilotinteractiondatas({msdyn_copilotinteractiondataid}) — deleteMsdyn_copilotinteractiondata: Delete a msdyn_copilotinteractiondata

## msdyn_copilotinteractions
- GET /msdyn_copilotinteractionses — listMsdyn_copilotinteractionses: List msdyn_copilotinteractionses
- POST /msdyn_copilotinteractionses — createMsdyn_copilotinteractions: Create a msdyn_copilotinteractions
- GET /msdyn_copilotinteractionses({msdyn_copilotinteractionsid}) — getMsdyn_copilotinteractions: Retrieve a msdyn_copilotinteractions
- PATCH /msdyn_copilotinteractionses({msdyn_copilotinteractionsid}) — updateMsdyn_copilotinteractions: Update (or upsert) a msdyn_copilotinteractions
- DELETE /msdyn_copilotinteractionses({msdyn_copilotinteractionsid}) — deleteMsdyn_copilotinteractions: Delete a msdyn_copilotinteractions

## msdyn_copilotknowledgeinteraction
- GET /msdyn_copilotknowledgeinteractions — listMsdyn_copilotknowledgeinteractions: List msdyn_copilotknowledgeinteractions
- POST /msdyn_copilotknowledgeinteractions — createMsdyn_copilotknowledgeinteraction: Create a msdyn_copilotknowledgeinteraction
- GET /msdyn_copilotknowledgeinteractions({msdyn_copilotknowledgeinteractionid}) — getMsdyn_copilotknowledgeinteraction: Retrieve a msdyn_copilotknowledgeinteraction
- PATCH /msdyn_copilotknowledgeinteractions({msdyn_copilotknowledgeinteractionid}) — updateMsdyn_copilotknowledgeinteraction: Update (or upsert) a msdyn_copilotknowledgeinteraction
- DELETE /msdyn_copilotknowledgeinteractions({msdyn_copilotknowledgeinteractionid}) — deleteMsdyn_copilotknowledgeinteraction: Delete a msdyn_copilotknowledgeinteraction

## msdyn_copilotorganizationworkload
- GET /msdyn_copilotorganizationworkloads — listMsdyn_copilotorganizationworkloads: List msdyn_copilotorganizationworkloads
- POST /msdyn_copilotorganizationworkloads — createMsdyn_copilotorganizationworkload: Create a msdyn_copilotorganizationworkload
- GET /msdyn_copilotorganizationworkloads({msdyn_copilotorganizationworkloadid}) — getMsdyn_copilotorganizationworkload: Retrieve a msdyn_copilotorganizationworkload
- PATCH /msdyn_copilotorganizationworkloads({msdyn_copilotorganizationworkloadid}) — updateMsdyn_copilotorganizationworkload: Update (or upsert) a msdyn_copilotorganizationworkload
- DELETE /msdyn_copilotorganizationworkloads({msdyn_copilotorganizationworkloadid}) — deleteMsdyn_copilotorganizationworkload: Delete a msdyn_copilotorganizationworkload

## msdyn_copilotscenariosetting
- GET /msdyn_copilotscenariosettings — listMsdyn_copilotscenariosettings: List msdyn_copilotscenariosettings
- POST /msdyn_copilotscenariosettings — createMsdyn_copilotscenariosetting: Create a msdyn_copilotscenariosetting
- GET /msdyn_copilotscenariosettings({msdyn_copilotscenariosettingid}) — getMsdyn_copilotscenariosetting: Retrieve a msdyn_copilotscenariosetting
- PATCH /msdyn_copilotscenariosettings({msdyn_copilotscenariosettingid}) — updateMsdyn_copilotscenariosetting: Update (or upsert) a msdyn_copilotscenariosetting
- DELETE /msdyn_copilotscenariosettings({msdyn_copilotscenariosettingid}) — deleteMsdyn_copilotscenariosetting: Delete a msdyn_copilotscenariosetting

## msdyn_copilotskill
- GET /msdyn_copilotskills — listMsdyn_copilotskills: List msdyn_copilotskills
- POST /msdyn_copilotskills — createMsdyn_copilotskill: Create a msdyn_copilotskill
- GET /msdyn_copilotskills({msdyn_copilotskillid}) — getMsdyn_copilotskill: Retrieve a msdyn_copilotskill
- PATCH /msdyn_copilotskills({msdyn_copilotskillid}) — updateMsdyn_copilotskill: Update (or upsert) a msdyn_copilotskill
- DELETE /msdyn_copilotskills({msdyn_copilotskillid}) — deleteMsdyn_copilotskill: Delete a msdyn_copilotskill

## msdyn_copilotskillmapping
- GET /msdyn_copilotskillmappings — listMsdyn_copilotskillmappings: List msdyn_copilotskillmappings
- POST /msdyn_copilotskillmappings — createMsdyn_copilotskillmapping: Create a msdyn_copilotskillmapping
- GET /msdyn_copilotskillmappings({msdyn_copilotskillmappingid}) — getMsdyn_copilotskillmapping: Retrieve a msdyn_copilotskillmapping
- PATCH /msdyn_copilotskillmappings({msdyn_copilotskillmappingid}) — updateMsdyn_copilotskillmapping: Update (or upsert) a msdyn_copilotskillmapping
- DELETE /msdyn_copilotskillmappings({msdyn_copilotskillmappingid}) — deleteMsdyn_copilotskillmapping: Delete a msdyn_copilotskillmapping

## msdyn_copilotskillrole
- GET /msdyn_copilotskillroles — listMsdyn_copilotskillroles: List msdyn_copilotskillroles
- POST /msdyn_copilotskillroles — createMsdyn_copilotskillrole: Create a msdyn_copilotskillrole
- GET /msdyn_copilotskillroles({msdyn_copilotskillroleid}) — getMsdyn_copilotskillrole: Retrieve a msdyn_copilotskillrole
- PATCH /msdyn_copilotskillroles({msdyn_copilotskillroleid}) — updateMsdyn_copilotskillrole: Update (or upsert) a msdyn_copilotskillrole
- DELETE /msdyn_copilotskillroles({msdyn_copilotskillroleid}) — deleteMsdyn_copilotskillrole: Delete a msdyn_copilotskillrole

## msdyn_copilotstarterprompt
- GET /msdyn_copilotstarterprompts — listMsdyn_copilotstarterprompts: List msdyn_copilotstarterprompts
- POST /msdyn_copilotstarterprompts — createMsdyn_copilotstarterprompt: Create a msdyn_copilotstarterprompt
- GET /msdyn_copilotstarterprompts({msdyn_copilotstarterpromptid}) — getMsdyn_copilotstarterprompt: Retrieve a msdyn_copilotstarterprompt
- PATCH /msdyn_copilotstarterprompts({msdyn_copilotstarterpromptid}) — updateMsdyn_copilotstarterprompt: Update (or upsert) a msdyn_copilotstarterprompt
- DELETE /msdyn_copilotstarterprompts({msdyn_copilotstarterpromptid}) — deleteMsdyn_copilotstarterprompt: Delete a msdyn_copilotstarterprompt

## msdyn_copilotsummarizationsetting
- GET /msdyn_copilotsummarizationsettings — listMsdyn_copilotsummarizationsettings: List msdyn_copilotsummarizationsettings
- POST /msdyn_copilotsummarizationsettings — createMsdyn_copilotsummarizationsetting: Create a msdyn_copilotsummarizationsetting
- GET /msdyn_copilotsummarizationsettings({msdyn_copilotsummarizationsettingid}) — getMsdyn_copilotsummarizationsetting: Retrieve a msdyn_copilotsummarizationsetting
- PATCH /msdyn_copilotsummarizationsettings({msdyn_copilotsummarizationsettingid}) — updateMsdyn_copilotsummarizationsetting: Update (or upsert) a msdyn_copilotsummarizationsetting
- DELETE /msdyn_copilotsummarizationsettings({msdyn_copilotsummarizationsettingid}) — deleteMsdyn_copilotsummarizationsetting: Delete a msdyn_copilotsummarizationsetting

## msdyn_copilottool
- GET /msdyn_copilottools — listMsdyn_copilottools: List msdyn_copilottools
- POST /msdyn_copilottools — createMsdyn_copilottool: Create a msdyn_copilottool
- GET /msdyn_copilottools({msdyn_copilottoolid}) — getMsdyn_copilottool: Retrieve a msdyn_copilottool
- PATCH /msdyn_copilottools({msdyn_copilottoolid}) — updateMsdyn_copilottool: Update (or upsert) a msdyn_copilottool
- DELETE /msdyn_copilottools({msdyn_copilottoolid}) — deleteMsdyn_copilottool: Delete a msdyn_copilottool

## msdyn_copilottranscript
- GET /msdyn_copilottranscripts — listMsdyn_copilottranscripts: List msdyn_copilottranscripts
- POST /msdyn_copilottranscripts — createMsdyn_copilottranscript: Create a msdyn_copilottranscript
- GET /msdyn_copilottranscripts({activityid}) — getMsdyn_copilottranscript: Retrieve a msdyn_copilottranscript
- PATCH /msdyn_copilottranscripts({activityid}) — updateMsdyn_copilottranscript: Update (or upsert) a msdyn_copilottranscript
- DELETE /msdyn_copilottranscripts({activityid}) — deleteMsdyn_copilottranscript: Delete a msdyn_copilottranscript

## msdyn_copilottranscriptdata
- GET /msdyn_copilottranscriptdatas — listMsdyn_copilottranscriptdatas: List msdyn_copilottranscriptdatas
- POST /msdyn_copilottranscriptdatas — createMsdyn_copilottranscriptdata: Create a msdyn_copilottranscriptdata
- GET /msdyn_copilottranscriptdatas({msdyn_copilottranscriptdataid}) — getMsdyn_copilottranscriptdata: Retrieve a msdyn_copilottranscriptdata
- PATCH /msdyn_copilottranscriptdatas({msdyn_copilottranscriptdataid}) — updateMsdyn_copilottranscriptdata: Update (or upsert) a msdyn_copilottranscriptdata
- DELETE /msdyn_copilottranscriptdatas({msdyn_copilottranscriptdataid}) — deleteMsdyn_copilottranscriptdata: Delete a msdyn_copilottranscriptdata

## msdyn_copilotuserworkload
- GET /msdyn_copilotuserworkloads — listMsdyn_copilotuserworkloads: List msdyn_copilotuserworkloads
- POST /msdyn_copilotuserworkloads — createMsdyn_copilotuserworkload: Create a msdyn_copilotuserworkload
- GET /msdyn_copilotuserworkloads({msdyn_copilotuserworkloadid}) — getMsdyn_copilotuserworkload: Retrieve a msdyn_copilotuserworkload
- PATCH /msdyn_copilotuserworkloads({msdyn_copilotuserworkloadid}) — updateMsdyn_copilotuserworkload: Update (or upsert) a msdyn_copilotuserworkload
- DELETE /msdyn_copilotuserworkloads({msdyn_copilotuserworkloadid}) — deleteMsdyn_copilotuserworkload: Delete a msdyn_copilotuserworkload

## msdyn_crmactivitymapping
- GET /msdyn_crmactivitymappings — listMsdyn_crmactivitymappings: List msdyn_crmactivitymappings
- POST /msdyn_crmactivitymappings — createMsdyn_crmactivitymapping: Create a msdyn_crmactivitymapping
- GET /msdyn_crmactivitymappings({msdyn_crmactivitymappingid}) — getMsdyn_crmactivitymapping: Retrieve a msdyn_crmactivitymapping
- PATCH /msdyn_crmactivitymappings({msdyn_crmactivitymappingid}) — updateMsdyn_crmactivitymapping: Update (or upsert) a msdyn_crmactivitymapping
- DELETE /msdyn_crmactivitymappings({msdyn_crmactivitymappingid}) — deleteMsdyn_crmactivitymapping: Delete a msdyn_crmactivitymapping

## msdyn_crmconnection
- GET /msdyn_crmconnections — listMsdyn_crmconnections: List msdyn_crmconnections
- POST /msdyn_crmconnections — createMsdyn_crmconnection: Create a msdyn_crmconnection
- GET /msdyn_crmconnections({msdyn_crmconnectionid}) — getMsdyn_crmconnection: Retrieve a msdyn_crmconnection
- PATCH /msdyn_crmconnections({msdyn_crmconnectionid}) — updateMsdyn_crmconnection: Update (or upsert) a msdyn_crmconnection
- DELETE /msdyn_crmconnections({msdyn_crmconnectionid}) — deleteMsdyn_crmconnection: Delete a msdyn_crmconnection

## msdyn_csadminconfig
- GET /msdyn_csadminconfigs — listMsdyn_csadminconfigs: List msdyn_csadminconfigs
- POST /msdyn_csadminconfigs — createMsdyn_csadminconfig: Create a msdyn_csadminconfig
- GET /msdyn_csadminconfigs({msdyn_csadminconfigid}) — getMsdyn_csadminconfig: Retrieve a msdyn_csadminconfig
- PATCH /msdyn_csadminconfigs({msdyn_csadminconfigid}) — updateMsdyn_csadminconfig: Update (or upsert) a msdyn_csadminconfig
- DELETE /msdyn_csadminconfigs({msdyn_csadminconfigid}) — deleteMsdyn_csadminconfig: Delete a msdyn_csadminconfig

## msdyn_cskeyvalueconfig
- GET /msdyn_cskeyvalueconfigs — listMsdyn_cskeyvalueconfigs: List msdyn_cskeyvalueconfigs
- POST /msdyn_cskeyvalueconfigs — createMsdyn_cskeyvalueconfig: Create a msdyn_cskeyvalueconfig
- GET /msdyn_cskeyvalueconfigs({msdyn_cskeyvalueconfigid}) — getMsdyn_cskeyvalueconfig: Retrieve a msdyn_cskeyvalueconfig
- PATCH /msdyn_cskeyvalueconfigs({msdyn_cskeyvalueconfigid}) — updateMsdyn_cskeyvalueconfig: Update (or upsert) a msdyn_cskeyvalueconfig
- DELETE /msdyn_cskeyvalueconfigs({msdyn_cskeyvalueconfigid}) — deleteMsdyn_cskeyvalueconfig: Delete a msdyn_cskeyvalueconfig

## msdyn_customaccountinsightsresult
- GET /msdyn_customaccountinsightsresults — listMsdyn_customaccountinsightsresults: List msdyn_customaccountinsightsresults
- POST /msdyn_customaccountinsightsresults — createMsdyn_customaccountinsightsresult: Create a msdyn_customaccountinsightsresult
- GET /msdyn_customaccountinsightsresults({msdyn_customaccountinsightsresultid}) — getMsdyn_customaccountinsightsresult: Retrieve a msdyn_customaccountinsightsresult
- PATCH /msdyn_customaccountinsightsresults({msdyn_customaccountinsightsresultid}) — updateMsdyn_customaccountinsightsresult: Update (or upsert) a msdyn_customaccountinsightsresult
- DELETE /msdyn_customaccountinsightsresults({msdyn_customaccountinsightsresultid}) — deleteMsdyn_customaccountinsightsresult: Delete a msdyn_customaccountinsightsresult

## msdyn_customapirulesetconfiguration
- GET /msdyn_customapirulesetconfigurations — listMsdyn_customapirulesetconfigurations: List msdyn_customapirulesetconfigurations
- POST /msdyn_customapirulesetconfigurations — createMsdyn_customapirulesetconfiguration: Create a msdyn_customapirulesetconfiguration
- GET /msdyn_customapirulesetconfigurations({msdyn_customapirulesetconfigurationid}) — getMsdyn_customapirulesetconfiguration: Retrieve a msdyn_customapirulesetconfiguration
- PATCH /msdyn_customapirulesetconfigurations({msdyn_customapirulesetconfigurationid}) — updateMsdyn_customapirulesetconfiguration: Update (or upsert) a msdyn_customapirulesetconfiguration
- DELETE /msdyn_customapirulesetconfigurations({msdyn_customapirulesetconfigurationid}) — deleteMsdyn_customapirulesetconfiguration: Delete a msdyn_customapirulesetconfiguration

## msdyn_customcontrolextendedsettings
- GET /msdyn_customcontrolextendedsettingses — listMsdyn_customcontrolextendedsettingses: List msdyn_customcontrolextendedsettingses
- POST /msdyn_customcontrolextendedsettingses — createMsdyn_customcontrolextendedsettings: Create a msdyn_customcontrolextendedsettings
- GET /msdyn_customcontrolextendedsettingses({msdyn_customcontrolextendedsettingsid}) — getMsdyn_customcontrolextendedsettings: Retrieve a msdyn_customcontrolextendedsettings
- PATCH /msdyn_customcontrolextendedsettingses({msdyn_customcontrolextendedsettingsid}) — updateMsdyn_customcontrolextendedsettings: Update (or upsert) a msdyn_customcontrolextendedsettings
- DELETE /msdyn_customcontrolextendedsettingses({msdyn_customcontrolextendedsettingsid}) — deleteMsdyn_customcontrolextendedsettings: Delete a msdyn_customcontrolextendedsettings

## msdyn_customerasset
- GET /msdyn_customerassets — listMsdyn_customerassets: List msdyn_customerassets
- POST /msdyn_customerassets — createMsdyn_customerasset: Create a msdyn_customerasset
- GET /msdyn_customerassets({msdyn_customerassetid}) — getMsdyn_customerasset: Retrieve a msdyn_customerasset
- PATCH /msdyn_customerassets({msdyn_customerassetid}) — updateMsdyn_customerasset: Update (or upsert) a msdyn_customerasset
- DELETE /msdyn_customerassets({msdyn_customerassetid}) — deleteMsdyn_customerasset: Delete a msdyn_customerasset

## msdyn_customerassetattachment
- GET /msdyn_customerassetattachments — listMsdyn_customerassetattachments: List msdyn_customerassetattachments
- POST /msdyn_customerassetattachments — createMsdyn_customerassetattachment: Create a msdyn_customerassetattachment
- GET /msdyn_customerassetattachments({msdyn_customerassetattachmentid}) — getMsdyn_customerassetattachment: Retrieve a msdyn_customerassetattachment
- PATCH /msdyn_customerassetattachments({msdyn_customerassetattachmentid}) — updateMsdyn_customerassetattachment: Update (or upsert) a msdyn_customerassetattachment
- DELETE /msdyn_customerassetattachments({msdyn_customerassetattachmentid}) — deleteMsdyn_customerassetattachment: Delete a msdyn_customerassetattachment

## msdyn_customerassetcategory
- GET /msdyn_customerassetcategories — listMsdyn_customerassetcategories: List msdyn_customerassetcategories
- POST /msdyn_customerassetcategories — createMsdyn_customerassetcategory: Create a msdyn_customerassetcategory
- GET /msdyn_customerassetcategories({msdyn_customerassetcategoryid}) — getMsdyn_customerassetcategory: Retrieve a msdyn_customerassetcategory
- PATCH /msdyn_customerassetcategories({msdyn_customerassetcategoryid}) — updateMsdyn_customerassetcategory: Update (or upsert) a msdyn_customerassetcategory
- DELETE /msdyn_customerassetcategories({msdyn_customerassetcategoryid}) — deleteMsdyn_customerassetcategory: Delete a msdyn_customerassetcategory

## msdyn_customeremailcommunication
- GET /msdyn_customeremailcommunications — listMsdyn_customeremailcommunications: List msdyn_customeremailcommunications
- POST /msdyn_customeremailcommunications — createMsdyn_customeremailcommunication: Create a msdyn_customeremailcommunication
- GET /msdyn_customeremailcommunications({msdyn_customeremailcommunicationid}) — getMsdyn_customeremailcommunication: Retrieve a msdyn_customeremailcommunication
- PATCH /msdyn_customeremailcommunications({msdyn_customeremailcommunicationid}) — updateMsdyn_customeremailcommunication: Update (or upsert) a msdyn_customeremailcommunication
- DELETE /msdyn_customeremailcommunications({msdyn_customeremailcommunicationid}) — deleteMsdyn_customeremailcommunication: Delete a msdyn_customeremailcommunication

## msdyn_customerfeedbacksurvey
- GET /msdyn_customerfeedbacksurveys — listMsdyn_customerfeedbacksurveys: List msdyn_customerfeedbacksurveys
- POST /msdyn_customerfeedbacksurveys — createMsdyn_customerfeedbacksurvey: Create a msdyn_customerfeedbacksurvey
- GET /msdyn_customerfeedbacksurveys({msdyn_customerfeedbacksurveyid}) — getMsdyn_customerfeedbacksurvey: Retrieve a msdyn_customerfeedbacksurvey
- PATCH /msdyn_customerfeedbacksurveys({msdyn_customerfeedbacksurveyid}) — updateMsdyn_customerfeedbacksurvey: Update (or upsert) a msdyn_customerfeedbacksurvey
- DELETE /msdyn_customerfeedbacksurveys({msdyn_customerfeedbacksurveyid}) — deleteMsdyn_customerfeedbacksurvey: Delete a msdyn_customerfeedbacksurvey

## msdyn_customerfeedbacksurveyinvite
- GET /msdyn_customerfeedbacksurveyinvites — listMsdyn_customerfeedbacksurveyinvites: List msdyn_customerfeedbacksurveyinvites
- POST /msdyn_customerfeedbacksurveyinvites — createMsdyn_customerfeedbacksurveyinvite: Create a msdyn_customerfeedbacksurveyinvite
- GET /msdyn_customerfeedbacksurveyinvites({msdyn_customerfeedbacksurveyinviteid}) — getMsdyn_customerfeedbacksurveyinvite: Retrieve a msdyn_customerfeedbacksurveyinvite
- PATCH /msdyn_customerfeedbacksurveyinvites({msdyn_customerfeedbacksurveyinviteid}) — updateMsdyn_customerfeedbacksurveyinvite: Update (or upsert) a msdyn_customerfeedbacksurveyinvite
- DELETE /msdyn_customerfeedbacksurveyinvites({msdyn_customerfeedbacksurveyinviteid}) — deleteMsdyn_customerfeedbacksurveyinvite: Delete a msdyn_customerfeedbacksurveyinvite

## msdyn_customerfeedbacksurveyresponse
- GET /msdyn_customerfeedbacksurveyresponses — listMsdyn_customerfeedbacksurveyresponses: List msdyn_customerfeedbacksurveyresponses
- POST /msdyn_customerfeedbacksurveyresponses — createMsdyn_customerfeedbacksurveyresponse: Create a msdyn_customerfeedbacksurveyresponse
- GET /msdyn_customerfeedbacksurveyresponses({msdyn_customerfeedbacksurveyresponseid}) — getMsdyn_customerfeedbacksurveyresponse: Retrieve a msdyn_customerfeedbacksurveyresponse
- PATCH /msdyn_customerfeedbacksurveyresponses({msdyn_customerfeedbacksurveyresponseid}) — updateMsdyn_customerfeedbacksurveyresponse: Update (or upsert) a msdyn_customerfeedbacksurveyresponse
- DELETE /msdyn_customerfeedbacksurveyresponses({msdyn_customerfeedbacksurveyresponseid}) — deleteMsdyn_customerfeedbacksurveyresponse: Delete a msdyn_customerfeedbacksurveyresponse

## msdyn_customizationagenttrigger
- GET /msdyn_customizationagenttriggers — listMsdyn_customizationagenttriggers: List msdyn_customizationagenttriggers
- POST /msdyn_customizationagenttriggers — createMsdyn_customizationagenttrigger: Create a msdyn_customizationagenttrigger
- GET /msdyn_customizationagenttriggers({msdyn_customizationagenttriggerid}) — getMsdyn_customizationagenttrigger: Retrieve a msdyn_customizationagenttrigger
- PATCH /msdyn_customizationagenttriggers({msdyn_customizationagenttriggerid}) — updateMsdyn_customizationagenttrigger: Update (or upsert) a msdyn_customizationagenttrigger
- DELETE /msdyn_customizationagenttriggers({msdyn_customizationagenttriggerid}) — deleteMsdyn_customizationagenttrigger: Delete a msdyn_customizationagenttrigger

## msdyn_customoobresearchresult
- GET /msdyn_customoobresearchresults — listMsdyn_customoobresearchresults: List msdyn_customoobresearchresults
- POST /msdyn_customoobresearchresults — createMsdyn_customoobresearchresult: Create a msdyn_customoobresearchresult
- GET /msdyn_customoobresearchresults({msdyn_customoobresearchresultid}) — getMsdyn_customoobresearchresult: Retrieve a msdyn_customoobresearchresult
- PATCH /msdyn_customoobresearchresults({msdyn_customoobresearchresultid}) — updateMsdyn_customoobresearchresult: Update (or upsert) a msdyn_customoobresearchresult
- DELETE /msdyn_customoobresearchresults({msdyn_customoobresearchresultid}) — deleteMsdyn_customoobresearchresult: Delete a msdyn_customoobresearchresult

## msdyn_dailyaccountkpiitem
- GET /msdyn_dailyaccountkpiitems — listMsdyn_dailyaccountkpiitems: List msdyn_dailyaccountkpiitems
- POST /msdyn_dailyaccountkpiitems — createMsdyn_dailyaccountkpiitem: Create a msdyn_dailyaccountkpiitem
- GET /msdyn_dailyaccountkpiitems({msdyn_dailyaccountkpiitemid}) — getMsdyn_dailyaccountkpiitem: Retrieve a msdyn_dailyaccountkpiitem
- PATCH /msdyn_dailyaccountkpiitems({msdyn_dailyaccountkpiitemid}) — updateMsdyn_dailyaccountkpiitem: Update (or upsert) a msdyn_dailyaccountkpiitem
- DELETE /msdyn_dailyaccountkpiitems({msdyn_dailyaccountkpiitemid}) — deleteMsdyn_dailyaccountkpiitem: Delete a msdyn_dailyaccountkpiitem

## msdyn_dailycontactkpiitem
- GET /msdyn_dailycontactkpiitems — listMsdyn_dailycontactkpiitems: List msdyn_dailycontactkpiitems
- POST /msdyn_dailycontactkpiitems — createMsdyn_dailycontactkpiitem: Create a msdyn_dailycontactkpiitem
- GET /msdyn_dailycontactkpiitems({msdyn_dailycontactkpiitemid}) — getMsdyn_dailycontactkpiitem: Retrieve a msdyn_dailycontactkpiitem
- PATCH /msdyn_dailycontactkpiitems({msdyn_dailycontactkpiitemid}) — updateMsdyn_dailycontactkpiitem: Update (or upsert) a msdyn_dailycontactkpiitem
- DELETE /msdyn_dailycontactkpiitems({msdyn_dailycontactkpiitemid}) — deleteMsdyn_dailycontactkpiitem: Delete a msdyn_dailycontactkpiitem

## msdyn_dailyleadkpiitem
- GET /msdyn_dailyleadkpiitems — listMsdyn_dailyleadkpiitems: List msdyn_dailyleadkpiitems
- POST /msdyn_dailyleadkpiitems — createMsdyn_dailyleadkpiitem: Create a msdyn_dailyleadkpiitem
- GET /msdyn_dailyleadkpiitems({msdyn_dailyleadkpiitemid}) — getMsdyn_dailyleadkpiitem: Retrieve a msdyn_dailyleadkpiitem
- PATCH /msdyn_dailyleadkpiitems({msdyn_dailyleadkpiitemid}) — updateMsdyn_dailyleadkpiitem: Update (or upsert) a msdyn_dailyleadkpiitem
- DELETE /msdyn_dailyleadkpiitems({msdyn_dailyleadkpiitemid}) — deleteMsdyn_dailyleadkpiitem: Delete a msdyn_dailyleadkpiitem

## msdyn_dailyopportunitykpiitem
- GET /msdyn_dailyopportunitykpiitems — listMsdyn_dailyopportunitykpiitems: List msdyn_dailyopportunitykpiitems
- POST /msdyn_dailyopportunitykpiitems — createMsdyn_dailyopportunitykpiitem: Create a msdyn_dailyopportunitykpiitem
- GET /msdyn_dailyopportunitykpiitems({msdyn_dailyopportunitykpiitemid}) — getMsdyn_dailyopportunitykpiitem: Retrieve a msdyn_dailyopportunitykpiitem
- PATCH /msdyn_dailyopportunitykpiitems({msdyn_dailyopportunitykpiitemid}) — updateMsdyn_dailyopportunitykpiitem: Update (or upsert) a msdyn_dailyopportunitykpiitem
- DELETE /msdyn_dailyopportunitykpiitems({msdyn_dailyopportunitykpiitemid}) — deleteMsdyn_dailyopportunitykpiitem: Delete a msdyn_dailyopportunitykpiitem

## msdyn_dataanalyticscustomizedreport
- GET /msdyn_dataanalyticscustomizedreports — listMsdyn_dataanalyticscustomizedreports: List msdyn_dataanalyticscustomizedreports
- POST /msdyn_dataanalyticscustomizedreports — createMsdyn_dataanalyticscustomizedreport: Create a msdyn_dataanalyticscustomizedreport
- GET /msdyn_dataanalyticscustomizedreports({msdyn_dataanalyticscustomizedreportid}) — getMsdyn_dataanalyticscustomizedreport: Retrieve a msdyn_dataanalyticscustomizedreport
- PATCH /msdyn_dataanalyticscustomizedreports({msdyn_dataanalyticscustomizedreportid}) — updateMsdyn_dataanalyticscustomizedreport: Update (or upsert) a msdyn_dataanalyticscustomizedreport
- DELETE /msdyn_dataanalyticscustomizedreports({msdyn_dataanalyticscustomizedreportid}) — deleteMsdyn_dataanalyticscustomizedreport: Delete a msdyn_dataanalyticscustomizedreport

## msdyn_dataanalyticsdataset
- GET /msdyn_dataanalyticsdatasets — listMsdyn_dataanalyticsdatasets: List msdyn_dataanalyticsdatasets
- POST /msdyn_dataanalyticsdatasets — createMsdyn_dataanalyticsdataset: Create a msdyn_dataanalyticsdataset
- GET /msdyn_dataanalyticsdatasets({msdyn_dataanalyticsdatasetid}) — getMsdyn_dataanalyticsdataset: Retrieve a msdyn_dataanalyticsdataset
- PATCH /msdyn_dataanalyticsdatasets({msdyn_dataanalyticsdatasetid}) — updateMsdyn_dataanalyticsdataset: Update (or upsert) a msdyn_dataanalyticsdataset
- DELETE /msdyn_dataanalyticsdatasets({msdyn_dataanalyticsdatasetid}) — deleteMsdyn_dataanalyticsdataset: Delete a msdyn_dataanalyticsdataset

## msdyn_dataanalyticsreport
- GET /msdyn_dataanalyticsreports — listMsdyn_dataanalyticsreports: List msdyn_dataanalyticsreports
- POST /msdyn_dataanalyticsreports — createMsdyn_dataanalyticsreport: Create a msdyn_dataanalyticsreport
- GET /msdyn_dataanalyticsreports({msdyn_dataanalyticsreportid}) — getMsdyn_dataanalyticsreport: Retrieve a msdyn_dataanalyticsreport
- PATCH /msdyn_dataanalyticsreports({msdyn_dataanalyticsreportid}) — updateMsdyn_dataanalyticsreport: Update (or upsert) a msdyn_dataanalyticsreport
- DELETE /msdyn_dataanalyticsreports({msdyn_dataanalyticsreportid}) — deleteMsdyn_dataanalyticsreport: Delete a msdyn_dataanalyticsreport

## msdyn_dataanalyticsreport_caseprocessingagent
- GET /msdyn_dataanalyticsreports_caseprocessingagent — listMsdyn_dataanalyticsreports_caseprocessingagent: List msdyn_dataanalyticsreports_caseprocessingagent
- POST /msdyn_dataanalyticsreports_caseprocessingagent — createMsdyn_dataanalyticsreport_caseprocessingagent: Create a msdyn_dataanalyticsreport_caseprocessingagent
- GET /msdyn_dataanalyticsreports_caseprocessingagent({msdyn_dataanalyticsreport_caseprocessingagentid}) — getMsdyn_dataanalyticsreport_caseprocessingagent: Retrieve a msdyn_dataanalyticsreport_caseprocessingagent
- PATCH /msdyn_dataanalyticsreports_caseprocessingagent({msdyn_dataanalyticsreport_caseprocessingagentid}) — updateMsdyn_dataanalyticsreport_caseprocessingagent: Update (or upsert) a msdyn_dataanalyticsreport_caseprocessingagent
- DELETE /msdyn_dataanalyticsreports_caseprocessingagent({msdyn_dataanalyticsreport_caseprocessingagentid}) — deleteMsdyn_dataanalyticsreport_caseprocessingagent: Delete a msdyn_dataanalyticsreport_caseprocessingagent

## msdyn_dataanalyticsreport_copilot
- GET /msdyn_dataanalyticsreport_copilots — listMsdyn_dataanalyticsreport_copilots: List msdyn_dataanalyticsreport_copilots
- POST /msdyn_dataanalyticsreport_copilots — createMsdyn_dataanalyticsreport_copilot: Create a msdyn_dataanalyticsreport_copilot
- GET /msdyn_dataanalyticsreport_copilots({msdyn_dataanalyticsreport_copilotid}) — getMsdyn_dataanalyticsreport_copilot: Retrieve a msdyn_dataanalyticsreport_copilot
- PATCH /msdyn_dataanalyticsreport_copilots({msdyn_dataanalyticsreport_copilotid}) — updateMsdyn_dataanalyticsreport_copilot: Update (or upsert) a msdyn_dataanalyticsreport_copilot
- DELETE /msdyn_dataanalyticsreport_copilots({msdyn_dataanalyticsreport_copilotid}) — deleteMsdyn_dataanalyticsreport_copilot: Delete a msdyn_dataanalyticsreport_copilot

## msdyn_dataanalyticsreport_csrmanager
- GET /msdyn_dataanalyticsreports_csrmanager — listMsdyn_dataanalyticsreports_csrmanager: List msdyn_dataanalyticsreports_csrmanager
- POST /msdyn_dataanalyticsreports_csrmanager — createMsdyn_dataanalyticsreport_csrmanager: Create a msdyn_dataanalyticsreport_csrmanager
- GET /msdyn_dataanalyticsreports_csrmanager({msdyn_dataanalyticsreport_csrmanagerid}) — getMsdyn_dataanalyticsreport_csrmanager: Retrieve a msdyn_dataanalyticsreport_csrmanager
- PATCH /msdyn_dataanalyticsreports_csrmanager({msdyn_dataanalyticsreport_csrmanagerid}) — updateMsdyn_dataanalyticsreport_csrmanager: Update (or upsert) a msdyn_dataanalyticsreport_csrmanager
- DELETE /msdyn_dataanalyticsreports_csrmanager({msdyn_dataanalyticsreport_csrmanagerid}) — deleteMsdyn_dataanalyticsreport_csrmanager: Delete a msdyn_dataanalyticsreport_csrmanager

## msdyn_dataanalyticsreport_email
- GET /msdyn_dataanalyticsreports_emails — listMsdyn_dataanalyticsreports_emails: List msdyn_dataanalyticsreports_emails
- POST /msdyn_dataanalyticsreports_emails — createMsdyn_dataanalyticsreport_email: Create a msdyn_dataanalyticsreport_email
- GET /msdyn_dataanalyticsreports_emails({msdyn_dataanalyticsreport_emailid}) — getMsdyn_dataanalyticsreport_email: Retrieve a msdyn_dataanalyticsreport_email
- PATCH /msdyn_dataanalyticsreports_emails({msdyn_dataanalyticsreport_emailid}) — updateMsdyn_dataanalyticsreport_email: Update (or upsert) a msdyn_dataanalyticsreport_email
- DELETE /msdyn_dataanalyticsreports_emails({msdyn_dataanalyticsreport_emailid}) — deleteMsdyn_dataanalyticsreport_email: Delete a msdyn_dataanalyticsreport_email

## msdyn_dataanalyticsreport_forecast
- GET /msdyn_dataanalyticsreports_forecast — listMsdyn_dataanalyticsreports_forecast: List msdyn_dataanalyticsreports_forecast
- POST /msdyn_dataanalyticsreports_forecast — createMsdyn_dataanalyticsreport_forecast: Create a msdyn_dataanalyticsreport_forecast
- GET /msdyn_dataanalyticsreports_forecast({msdyn_dataanalyticsreport_forecastid}) — getMsdyn_dataanalyticsreport_forecast: Retrieve a msdyn_dataanalyticsreport_forecast
- PATCH /msdyn_dataanalyticsreports_forecast({msdyn_dataanalyticsreport_forecastid}) — updateMsdyn_dataanalyticsreport_forecast: Update (or upsert) a msdyn_dataanalyticsreport_forecast
- DELETE /msdyn_dataanalyticsreports_forecast({msdyn_dataanalyticsreport_forecastid}) — deleteMsdyn_dataanalyticsreport_forecast: Delete a msdyn_dataanalyticsreport_forecast

## msdyn_dataanalyticsreport_ksinsights
- GET /msdyn_dataanalyticsreports_ksinsights — listMsdyn_dataanalyticsreports_ksinsights: List msdyn_dataanalyticsreports_ksinsights
- POST /msdyn_dataanalyticsreports_ksinsights — createMsdyn_dataanalyticsreport_ksinsights: Create a msdyn_dataanalyticsreport_ksinsights
- GET /msdyn_dataanalyticsreports_ksinsights({msdyn_dataanalyticsreport_ksinsightsid}) — getMsdyn_dataanalyticsreport_ksinsights: Retrieve a msdyn_dataanalyticsreport_ksinsights
- PATCH /msdyn_dataanalyticsreports_ksinsights({msdyn_dataanalyticsreport_ksinsightsid}) — updateMsdyn_dataanalyticsreport_ksinsights: Update (or upsert) a msdyn_dataanalyticsreport_ksinsights
- DELETE /msdyn_dataanalyticsreports_ksinsights({msdyn_dataanalyticsreport_ksinsightsid}) — deleteMsdyn_dataanalyticsreport_ksinsights: Delete a msdyn_dataanalyticsreport_ksinsights

## msdyn_dataanalyticsreport_mc
- GET /msdyn_dataanalyticsreport_mcs — listMsdyn_dataanalyticsreport_mcs: List msdyn_dataanalyticsreport_mcs
- POST /msdyn_dataanalyticsreport_mcs — createMsdyn_dataanalyticsreport_mc: Create a msdyn_dataanalyticsreport_mc
- GET /msdyn_dataanalyticsreport_mcs({msdyn_dataanalyticsreport_mcid}) — getMsdyn_dataanalyticsreport_mc: Retrieve a msdyn_dataanalyticsreport_mc
- PATCH /msdyn_dataanalyticsreport_mcs({msdyn_dataanalyticsreport_mcid}) — updateMsdyn_dataanalyticsreport_mc: Update (or upsert) a msdyn_dataanalyticsreport_mc
- DELETE /msdyn_dataanalyticsreport_mcs({msdyn_dataanalyticsreport_mcid}) — deleteMsdyn_dataanalyticsreport_mc: Delete a msdyn_dataanalyticsreport_mc

## msdyn_dataanalyticsreport_oc
- GET /msdyn_dataanalyticsreport_ocs — listMsdyn_dataanalyticsreport_ocs: List msdyn_dataanalyticsreport_ocs
- POST /msdyn_dataanalyticsreport_ocs — createMsdyn_dataanalyticsreport_oc: Create a msdyn_dataanalyticsreport_oc
- GET /msdyn_dataanalyticsreport_ocs({msdyn_dataanalyticsreport_ocid}) — getMsdyn_dataanalyticsreport_oc: Retrieve a msdyn_dataanalyticsreport_oc
- PATCH /msdyn_dataanalyticsreport_ocs({msdyn_dataanalyticsreport_ocid}) — updateMsdyn_dataanalyticsreport_oc: Update (or upsert) a msdyn_dataanalyticsreport_oc
- DELETE /msdyn_dataanalyticsreport_ocs({msdyn_dataanalyticsreport_ocid}) — deleteMsdyn_dataanalyticsreport_oc: Delete a msdyn_dataanalyticsreport_oc

## msdyn_dataanalyticsreport_oc_rt
- GET /msdyn_dataanalyticsreport_oc_rtes — listMsdyn_dataanalyticsreport_oc_rtes: List msdyn_dataanalyticsreport_oc_rtes
- POST /msdyn_dataanalyticsreport_oc_rtes — createMsdyn_dataanalyticsreport_oc_rt: Create a msdyn_dataanalyticsreport_oc_rt
- GET /msdyn_dataanalyticsreport_oc_rtes({msdyn_dataanalyticsreport_oc_rtid}) — getMsdyn_dataanalyticsreport_oc_rt: Retrieve a msdyn_dataanalyticsreport_oc_rt
- PATCH /msdyn_dataanalyticsreport_oc_rtes({msdyn_dataanalyticsreport_oc_rtid}) — updateMsdyn_dataanalyticsreport_oc_rt: Update (or upsert) a msdyn_dataanalyticsreport_oc_rt
- DELETE /msdyn_dataanalyticsreport_oc_rtes({msdyn_dataanalyticsreport_oc_rtid}) — deleteMsdyn_dataanalyticsreport_oc_rt: Delete a msdyn_dataanalyticsreport_oc_rt

## msdyn_dataanalyticsreport_ocmodern
- GET /msdyn_dataanalyticsreport_ocmoderns — listMsdyn_dataanalyticsreport_ocmoderns: List msdyn_dataanalyticsreport_ocmoderns
- POST /msdyn_dataanalyticsreport_ocmoderns — createMsdyn_dataanalyticsreport_ocmodern: Create a msdyn_dataanalyticsreport_ocmodern
- GET /msdyn_dataanalyticsreport_ocmoderns({msdyn_dataanalyticsreport_ocmodernid}) — getMsdyn_dataanalyticsreport_ocmodern: Retrieve a msdyn_dataanalyticsreport_ocmodern
- PATCH /msdyn_dataanalyticsreport_ocmoderns({msdyn_dataanalyticsreport_ocmodernid}) — updateMsdyn_dataanalyticsreport_ocmodern: Update (or upsert) a msdyn_dataanalyticsreport_ocmodern
- DELETE /msdyn_dataanalyticsreport_ocmoderns({msdyn_dataanalyticsreport_ocmodernid}) — deleteMsdyn_dataanalyticsreport_ocmodern: Delete a msdyn_dataanalyticsreport_ocmodern

## msdyn_dataanalyticsreport_qualityevaluationagent
- GET /msdyn_dataanalyticsreports_qualityevaluationagent — listMsdyn_dataanalyticsreports_qualityevaluationagent: List msdyn_dataanalyticsreports_qualityevaluationagent
- POST /msdyn_dataanalyticsreports_qualityevaluationagent — createMsdyn_dataanalyticsreport_qualityevaluationagent: Create a msdyn_dataanalyticsreport_qualityevaluationagent
- GET /msdyn_dataanalyticsreports_qualityevaluationagent({msdyn_dataanalyticsreport_qualityevaluationagentid}) — getMsdyn_dataanalyticsreport_qualityevaluationagent: Retrieve a msdyn_dataanalyticsreport_qualityevaluationagent
- PATCH /msdyn_dataanalyticsreports_qualityevaluationagent({msdyn_dataanalyticsreport_qualityevaluationagentid}) — updateMsdyn_dataanalyticsreport_qualityevaluationagent: Update (or upsert) a msdyn_dataanalyticsreport_qualityevaluationagent
- DELETE /msdyn_dataanalyticsreports_qualityevaluationagent({msdyn_dataanalyticsreport_qualityevaluationagentid}) — deleteMsdyn_dataanalyticsreport_qualityevaluationagent: Delete a msdyn_dataanalyticsreport_qualityevaluationagent

## msdyn_dataanalyticsreport_sareporting
- GET /msdyn_dataanalyticsreports_sareporting — listMsdyn_dataanalyticsreports_sareporting: List msdyn_dataanalyticsreports_sareporting
- POST /msdyn_dataanalyticsreports_sareporting — createMsdyn_dataanalyticsreport_sareporting: Create a msdyn_dataanalyticsreport_sareporting
- GET /msdyn_dataanalyticsreports_sareporting({msdyn_dataanalyticsreport_sareportingid}) — getMsdyn_dataanalyticsreport_sareporting: Retrieve a msdyn_dataanalyticsreport_sareporting
- PATCH /msdyn_dataanalyticsreports_sareporting({msdyn_dataanalyticsreport_sareportingid}) — updateMsdyn_dataanalyticsreport_sareporting: Update (or upsert) a msdyn_dataanalyticsreport_sareporting
- DELETE /msdyn_dataanalyticsreports_sareporting({msdyn_dataanalyticsreport_sareportingid}) — deleteMsdyn_dataanalyticsreport_sareporting: Delete a msdyn_dataanalyticsreport_sareporting

## msdyn_dataanalyticsreport_ur_recordrouting_rt
- GET /msdyn_dataanalyticsreport_ur_recordrouting_rtes — listMsdyn_dataanalyticsreport_ur_recordrouting_rtes: List msdyn_dataanalyticsreport_ur_recordrouting_rtes
- POST /msdyn_dataanalyticsreport_ur_recordrouting_rtes — createMsdyn_dataanalyticsreport_ur_recordrouting_rt: Create a msdyn_dataanalyticsreport_ur_recordrouting_rt
- GET /msdyn_dataanalyticsreport_ur_recordrouting_rtes({msdyn_dataanalyticsreport_ur_recordrouting_rtid}) — getMsdyn_dataanalyticsreport_ur_recordrouting_rt: Retrieve a msdyn_dataanalyticsreport_ur_recordrouting_rt
- PATCH /msdyn_dataanalyticsreport_ur_recordrouting_rtes({msdyn_dataanalyticsreport_ur_recordrouting_rtid}) — updateMsdyn_dataanalyticsreport_ur_recordrouting_rt: Update (or upsert) a msdyn_dataanalyticsreport_ur_recordrouting_rt
- DELETE /msdyn_dataanalyticsreport_ur_recordrouting_rtes({msdyn_dataanalyticsreport_ur_recordrouting_rtid}) — deleteMsdyn_dataanalyticsreport_ur_recordrouting_rt: Delete a msdyn_dataanalyticsreport_ur_recordrouting_rt

## msdyn_dataanalyticsworkspace
- GET /msdyn_dataanalyticsworkspaces — listMsdyn_dataanalyticsworkspaces: List msdyn_dataanalyticsworkspaces
- POST /msdyn_dataanalyticsworkspaces — createMsdyn_dataanalyticsworkspace: Create a msdyn_dataanalyticsworkspace
- GET /msdyn_dataanalyticsworkspaces({msdyn_dataanalyticsworkspaceid}) — getMsdyn_dataanalyticsworkspace: Retrieve a msdyn_dataanalyticsworkspace
- PATCH /msdyn_dataanalyticsworkspaces({msdyn_dataanalyticsworkspaceid}) — updateMsdyn_dataanalyticsworkspace: Update (or upsert) a msdyn_dataanalyticsworkspace
- DELETE /msdyn_dataanalyticsworkspaces({msdyn_dataanalyticsworkspaceid}) — deleteMsdyn_dataanalyticsworkspace: Delete a msdyn_dataanalyticsworkspace

## msdyn_databaseversion
- GET /msdyn_databaseversions — listMsdyn_databaseversions: List msdyn_databaseversions
- POST /msdyn_databaseversions — createMsdyn_databaseversion: Create a msdyn_databaseversion
- GET /msdyn_databaseversions({msdyn_databaseversionid}) — getMsdyn_databaseversion: Retrieve a msdyn_databaseversion
- PATCH /msdyn_databaseversions({msdyn_databaseversionid}) — updateMsdyn_databaseversion: Update (or upsert) a msdyn_databaseversion
- DELETE /msdyn_databaseversions({msdyn_databaseversionid}) — deleteMsdyn_databaseversion: Delete a msdyn_databaseversion

## msdyn_dataclassification
- GET /msdyn_dataclassifications — listMsdyn_dataclassifications: List msdyn_dataclassifications
- POST /msdyn_dataclassifications — createMsdyn_dataclassification: Create a msdyn_dataclassification
- GET /msdyn_dataclassifications({msdyn_dataclassificationid}) — getMsdyn_dataclassification: Retrieve a msdyn_dataclassification
- PATCH /msdyn_dataclassifications({msdyn_dataclassificationid}) — updateMsdyn_dataclassification: Update (or upsert) a msdyn_dataclassification
- DELETE /msdyn_dataclassifications({msdyn_dataclassificationid}) — deleteMsdyn_dataclassification: Delete a msdyn_dataclassification

## msdyn_dataflow
- GET /msdyn_dataflows — listMsdyn_dataflows: List msdyn_dataflows
- POST /msdyn_dataflows — createMsdyn_dataflow: Create a msdyn_dataflow
- GET /msdyn_dataflows({msdyn_dataflowid}) — getMsdyn_dataflow: Retrieve a msdyn_dataflow
- PATCH /msdyn_dataflows({msdyn_dataflowid}) — updateMsdyn_dataflow: Update (or upsert) a msdyn_dataflow
- DELETE /msdyn_dataflows({msdyn_dataflowid}) — deleteMsdyn_dataflow: Delete a msdyn_dataflow

## msdyn_dataflow_datalakefolder
- GET /msdyn_dataflow_datalakefolders — listMsdyn_dataflow_datalakefolders: List msdyn_dataflow_datalakefolders
- POST /msdyn_dataflow_datalakefolders — createMsdyn_dataflow_datalakefolder: Create a msdyn_dataflow_datalakefolder
- GET /msdyn_dataflow_datalakefolders({msdyn_dataflow_datalakefolderid}) — getMsdyn_dataflow_datalakefolder: Retrieve a msdyn_dataflow_datalakefolder
- PATCH /msdyn_dataflow_datalakefolders({msdyn_dataflow_datalakefolderid}) — updateMsdyn_dataflow_datalakefolder: Update (or upsert) a msdyn_dataflow_datalakefolder
- DELETE /msdyn_dataflow_datalakefolders({msdyn_dataflow_datalakefolderid}) — deleteMsdyn_dataflow_datalakefolder: Delete a msdyn_dataflow_datalakefolder

## msdyn_dataflowconnectionreference
- GET /msdyn_dataflowconnectionreferences — listMsdyn_dataflowconnectionreferences: List msdyn_dataflowconnectionreferences
- POST /msdyn_dataflowconnectionreferences — createMsdyn_dataflowconnectionreference: Create a msdyn_dataflowconnectionreference
- GET /msdyn_dataflowconnectionreferences({msdyn_dataflowconnectionreferenceid}) — getMsdyn_dataflowconnectionreference: Retrieve a msdyn_dataflowconnectionreference
- PATCH /msdyn_dataflowconnectionreferences({msdyn_dataflowconnectionreferenceid}) — updateMsdyn_dataflowconnectionreference: Update (or upsert) a msdyn_dataflowconnectionreference
- DELETE /msdyn_dataflowconnectionreferences({msdyn_dataflowconnectionreferenceid}) — deleteMsdyn_dataflowconnectionreference: Delete a msdyn_dataflowconnectionreference

## msdyn_dataflowrefreshhistory
- GET /msdyn_dataflowrefreshhistories — listMsdyn_dataflowrefreshhistories: List msdyn_dataflowrefreshhistories
- POST /msdyn_dataflowrefreshhistories — createMsdyn_dataflowrefreshhistory: Create a msdyn_dataflowrefreshhistory
- GET /msdyn_dataflowrefreshhistories({msdyn_dataflowrefreshhistoryid}) — getMsdyn_dataflowrefreshhistory: Retrieve a msdyn_dataflowrefreshhistory
- PATCH /msdyn_dataflowrefreshhistories({msdyn_dataflowrefreshhistoryid}) — updateMsdyn_dataflowrefreshhistory: Update (or upsert) a msdyn_dataflowrefreshhistory
- DELETE /msdyn_dataflowrefreshhistories({msdyn_dataflowrefreshhistoryid}) — deleteMsdyn_dataflowrefreshhistory: Delete a msdyn_dataflowrefreshhistory

## msdyn_dataflowtemplate
- GET /msdyn_dataflowtemplates — listMsdyn_dataflowtemplates: List msdyn_dataflowtemplates
- POST /msdyn_dataflowtemplates — createMsdyn_dataflowtemplate: Create a msdyn_dataflowtemplate
- GET /msdyn_dataflowtemplates({msdyn_dataflowtemplateid}) — getMsdyn_dataflowtemplate: Retrieve a msdyn_dataflowtemplate
- PATCH /msdyn_dataflowtemplates({msdyn_dataflowtemplateid}) — updateMsdyn_dataflowtemplate: Update (or upsert) a msdyn_dataflowtemplate
- DELETE /msdyn_dataflowtemplates({msdyn_dataflowtemplateid}) — deleteMsdyn_dataflowtemplate: Delete a msdyn_dataflowtemplate

## msdyn_datahygienesettinginfo
- GET /msdyn_datahygienesettinginfo — listMsdyn_datahygienesettinginfo: List msdyn_datahygienesettinginfo
- POST /msdyn_datahygienesettinginfo — createMsdyn_datahygienesettinginfo: Create a msdyn_datahygienesettinginfo
- GET /msdyn_datahygienesettinginfo({msdyn_datahygienesettinginfoid}) — getMsdyn_datahygienesettinginfo: Retrieve a msdyn_datahygienesettinginfo
- PATCH /msdyn_datahygienesettinginfo({msdyn_datahygienesettinginfoid}) — updateMsdyn_datahygienesettinginfo: Update (or upsert) a msdyn_datahygienesettinginfo
- DELETE /msdyn_datahygienesettinginfo({msdyn_datahygienesettinginfoid}) — deleteMsdyn_datahygienesettinginfo: Delete a msdyn_datahygienesettinginfo

## msdyn_datainsightsandanalyticsfeature
- GET /msdyn_datainsightsandanalyticsfeatures — listMsdyn_datainsightsandanalyticsfeatures: List msdyn_datainsightsandanalyticsfeatures
- POST /msdyn_datainsightsandanalyticsfeatures — createMsdyn_datainsightsandanalyticsfeature: Create a msdyn_datainsightsandanalyticsfeature
- GET /msdyn_datainsightsandanalyticsfeatures({msdyn_datainsightsandanalyticsfeatureid}) — getMsdyn_datainsightsandanalyticsfeature: Retrieve a msdyn_datainsightsandanalyticsfeature
- PATCH /msdyn_datainsightsandanalyticsfeatures({msdyn_datainsightsandanalyticsfeatureid}) — updateMsdyn_datainsightsandanalyticsfeature: Update (or upsert) a msdyn_datainsightsandanalyticsfeature
- DELETE /msdyn_datainsightsandanalyticsfeatures({msdyn_datainsightsandanalyticsfeatureid}) — deleteMsdyn_datainsightsandanalyticsfeature: Delete a msdyn_datainsightsandanalyticsfeature

## msdyn_datalakeds
- GET /msdyn_datalakedses — listMsdyn_datalakedses: List msdyn_datalakedses
- POST /msdyn_datalakedses — createMsdyn_datalakeds: Create a msdyn_datalakeds
- GET /msdyn_datalakedses({msdyn_datalakedsid}) — getMsdyn_datalakeds: Retrieve a msdyn_datalakeds
- PATCH /msdyn_datalakedses({msdyn_datalakedsid}) — updateMsdyn_datalakeds: Update (or upsert) a msdyn_datalakeds
- DELETE /msdyn_datalakedses({msdyn_datalakedsid}) — deleteMsdyn_datalakeds: Delete a msdyn_datalakeds

## msdyn_dataqualitylog
- GET /msdyn_dataqualitylogs — listMsdyn_dataqualitylogs: List msdyn_dataqualitylogs
- POST /msdyn_dataqualitylogs — createMsdyn_dataqualitylog: Create a msdyn_dataqualitylog
- GET /msdyn_dataqualitylogs({msdyn_dataqualitylogid}) — getMsdyn_dataqualitylog: Retrieve a msdyn_dataqualitylog
- PATCH /msdyn_dataqualitylogs({msdyn_dataqualitylogid}) — updateMsdyn_dataqualitylog: Update (or upsert) a msdyn_dataqualitylog
- DELETE /msdyn_dataqualitylogs({msdyn_dataqualitylogid}) — deleteMsdyn_dataqualitylog: Delete a msdyn_dataqualitylog

## msdyn_dataqualityreassignment
- GET /msdyn_dataqualityreassignments — listMsdyn_dataqualityreassignments: List msdyn_dataqualityreassignments
- POST /msdyn_dataqualityreassignments — createMsdyn_dataqualityreassignment: Create a msdyn_dataqualityreassignment
- GET /msdyn_dataqualityreassignments({msdyn_dataqualityreassignmentid}) — getMsdyn_dataqualityreassignment: Retrieve a msdyn_dataqualityreassignment
- PATCH /msdyn_dataqualityreassignments({msdyn_dataqualityreassignmentid}) — updateMsdyn_dataqualityreassignment: Update (or upsert) a msdyn_dataqualityreassignment
- DELETE /msdyn_dataqualityreassignments({msdyn_dataqualityreassignmentid}) — deleteMsdyn_dataqualityreassignment: Delete a msdyn_dataqualityreassignment

## msdyn_dataqualitysource
- GET /msdyn_dataqualitysources — listMsdyn_dataqualitysources: List msdyn_dataqualitysources
- POST /msdyn_dataqualitysources — createMsdyn_dataqualitysource: Create a msdyn_dataqualitysource
- GET /msdyn_dataqualitysources({msdyn_dataqualitysourceid}) — getMsdyn_dataqualitysource: Retrieve a msdyn_dataqualitysource
- PATCH /msdyn_dataqualitysources({msdyn_dataqualitysourceid}) — updateMsdyn_dataqualitysource: Update (or upsert) a msdyn_dataqualitysource
- DELETE /msdyn_dataqualitysources({msdyn_dataqualitysourceid}) — deleteMsdyn_dataqualitysource: Delete a msdyn_dataqualitysource

## msdyn_dataqualitysuggestion
- GET /msdyn_dataqualitysuggestions — listMsdyn_dataqualitysuggestions: List msdyn_dataqualitysuggestions
- POST /msdyn_dataqualitysuggestions — createMsdyn_dataqualitysuggestion: Create a msdyn_dataqualitysuggestion
- GET /msdyn_dataqualitysuggestions({msdyn_dataqualitysuggestionid}) — getMsdyn_dataqualitysuggestion: Retrieve a msdyn_dataqualitysuggestion
- PATCH /msdyn_dataqualitysuggestions({msdyn_dataqualitysuggestionid}) — updateMsdyn_dataqualitysuggestion: Update (or upsert) a msdyn_dataqualitysuggestion
- DELETE /msdyn_dataqualitysuggestions({msdyn_dataqualitysuggestionid}) — deleteMsdyn_dataqualitysuggestion: Delete a msdyn_dataqualitysuggestion

## msdyn_dcaengageagentresult
- GET /msdyn_dcaengageagentresults — listMsdyn_dcaengageagentresults: List msdyn_dcaengageagentresults
- POST /msdyn_dcaengageagentresults — createMsdyn_dcaengageagentresult: Create a msdyn_dcaengageagentresult
- GET /msdyn_dcaengageagentresults({msdyn_dcaengageagentresultid}) — getMsdyn_dcaengageagentresult: Retrieve a msdyn_dcaengageagentresult
- PATCH /msdyn_dcaengageagentresults({msdyn_dcaengageagentresultid}) — updateMsdyn_dcaengageagentresult: Update (or upsert) a msdyn_dcaengageagentresult
- DELETE /msdyn_dcaengageagentresults({msdyn_dcaengageagentresultid}) — deleteMsdyn_dcaengageagentresult: Delete a msdyn_dcaengageagentresult

## msdyn_dealmanageraccess
- GET /msdyn_dealmanageraccesses — listMsdyn_dealmanageraccesses: List msdyn_dealmanageraccesses
- POST /msdyn_dealmanageraccesses — createMsdyn_dealmanageraccess: Create a msdyn_dealmanageraccess
- GET /msdyn_dealmanageraccesses({msdyn_dealmanageraccessid}) — getMsdyn_dealmanageraccess: Retrieve a msdyn_dealmanageraccess
- PATCH /msdyn_dealmanageraccesses({msdyn_dealmanageraccessid}) — updateMsdyn_dealmanageraccess: Update (or upsert) a msdyn_dealmanageraccess
- DELETE /msdyn_dealmanageraccesses({msdyn_dealmanageraccessid}) — deleteMsdyn_dealmanageraccess: Delete a msdyn_dealmanageraccess

## msdyn_dealmanagersettings
- GET /msdyn_dealmanagersettings — listMsdyn_dealmanagersettings: List msdyn_dealmanagersettings
- POST /msdyn_dealmanagersettings — createMsdyn_dealmanagersettings: Create a msdyn_dealmanagersettings
- GET /msdyn_dealmanagersettings({msdyn_dealmanagersettingsid}) — getMsdyn_dealmanagersettings: Retrieve a msdyn_dealmanagersettings
- PATCH /msdyn_dealmanagersettings({msdyn_dealmanagersettingsid}) — updateMsdyn_dealmanagersettings: Update (or upsert) a msdyn_dealmanagersettings
- DELETE /msdyn_dealmanagersettings({msdyn_dealmanagersettingsid}) — deleteMsdyn_dealmanagersettings: Delete a msdyn_dealmanagersettings

## msdyn_decisioncontract
- GET /msdyn_decisioncontracts — listMsdyn_decisioncontracts: List msdyn_decisioncontracts
- POST /msdyn_decisioncontracts — createMsdyn_decisioncontract: Create a msdyn_decisioncontract
- GET /msdyn_decisioncontracts({msdyn_decisioncontractid}) — getMsdyn_decisioncontract: Retrieve a msdyn_decisioncontract
- PATCH /msdyn_decisioncontracts({msdyn_decisioncontractid}) — updateMsdyn_decisioncontract: Update (or upsert) a msdyn_decisioncontract
- DELETE /msdyn_decisioncontracts({msdyn_decisioncontractid}) — deleteMsdyn_decisioncontract: Delete a msdyn_decisioncontract

## msdyn_decisionruleset
- GET /msdyn_decisionrulesets — listMsdyn_decisionrulesets: List msdyn_decisionrulesets
- POST /msdyn_decisionrulesets — createMsdyn_decisionruleset: Create a msdyn_decisionruleset
- GET /msdyn_decisionrulesets({msdyn_decisionrulesetid}) — getMsdyn_decisionruleset: Retrieve a msdyn_decisionruleset
- PATCH /msdyn_decisionrulesets({msdyn_decisionrulesetid}) — updateMsdyn_decisionruleset: Update (or upsert) a msdyn_decisionruleset
- DELETE /msdyn_decisionrulesets({msdyn_decisionrulesetid}) — deleteMsdyn_decisionruleset: Delete a msdyn_decisionruleset

## msdyn_deletedconversation
- GET /msdyn_deletedconversations — listMsdyn_deletedconversations: List msdyn_deletedconversations
- POST /msdyn_deletedconversations — createMsdyn_deletedconversation: Create a msdyn_deletedconversation
- GET /msdyn_deletedconversations({msdyn_deletedconversationid}) — getMsdyn_deletedconversation: Retrieve a msdyn_deletedconversation
- PATCH /msdyn_deletedconversations({msdyn_deletedconversationid}) — updateMsdyn_deletedconversation: Update (or upsert) a msdyn_deletedconversation
- DELETE /msdyn_deletedconversations({msdyn_deletedconversationid}) — deleteMsdyn_deletedconversation: Delete a msdyn_deletedconversation

## msdyn_derivedinsightsrelatedentity
- GET /msdyn_derivedinsightsrelatedentities — listMsdyn_derivedinsightsrelatedentities: List msdyn_derivedinsightsrelatedentities
- POST /msdyn_derivedinsightsrelatedentities — createMsdyn_derivedinsightsrelatedentity: Create a msdyn_derivedinsightsrelatedentity
- GET /msdyn_derivedinsightsrelatedentities({msdyn_derivedinsightsrelatedentityid}) — getMsdyn_derivedinsightsrelatedentity: Retrieve a msdyn_derivedinsightsrelatedentity
- PATCH /msdyn_derivedinsightsrelatedentities({msdyn_derivedinsightsrelatedentityid}) — updateMsdyn_derivedinsightsrelatedentity: Update (or upsert) a msdyn_derivedinsightsrelatedentity
- DELETE /msdyn_derivedinsightsrelatedentities({msdyn_derivedinsightsrelatedentityid}) — deleteMsdyn_derivedinsightsrelatedentity: Delete a msdyn_derivedinsightsrelatedentity

## msdyn_digitalsellingactivetask
- GET /msdyn_digitalsellingactivetasks — listMsdyn_digitalsellingactivetasks: List msdyn_digitalsellingactivetasks
- POST /msdyn_digitalsellingactivetasks — createMsdyn_digitalsellingactivetask: Create a msdyn_digitalsellingactivetask
- GET /msdyn_digitalsellingactivetasks({msdyn_digitalsellingactivetaskid}) — getMsdyn_digitalsellingactivetask: Retrieve a msdyn_digitalsellingactivetask
- PATCH /msdyn_digitalsellingactivetasks({msdyn_digitalsellingactivetaskid}) — updateMsdyn_digitalsellingactivetask: Update (or upsert) a msdyn_digitalsellingactivetask
- DELETE /msdyn_digitalsellingactivetasks({msdyn_digitalsellingactivetaskid}) — deleteMsdyn_digitalsellingactivetask: Delete a msdyn_digitalsellingactivetask

## msdyn_digitalsellingcompletedtask
- GET /msdyn_digitalsellingcompletedtasks — listMsdyn_digitalsellingcompletedtasks: List msdyn_digitalsellingcompletedtasks
- POST /msdyn_digitalsellingcompletedtasks — createMsdyn_digitalsellingcompletedtask: Create a msdyn_digitalsellingcompletedtask
- GET /msdyn_digitalsellingcompletedtasks({msdyn_digitalsellingcompletedtaskid}) — getMsdyn_digitalsellingcompletedtask: Retrieve a msdyn_digitalsellingcompletedtask
- PATCH /msdyn_digitalsellingcompletedtasks({msdyn_digitalsellingcompletedtaskid}) — updateMsdyn_digitalsellingcompletedtask: Update (or upsert) a msdyn_digitalsellingcompletedtask
- DELETE /msdyn_digitalsellingcompletedtasks({msdyn_digitalsellingcompletedtaskid}) — deleteMsdyn_digitalsellingcompletedtask: Delete a msdyn_digitalsellingcompletedtask

## msdyn_dispositioncodecategory
- GET /msdyn_dispositioncodecategories — listMsdyn_dispositioncodecategories: List msdyn_dispositioncodecategories
- POST /msdyn_dispositioncodecategories — createMsdyn_dispositioncodecategory: Create a msdyn_dispositioncodecategory
- GET /msdyn_dispositioncodecategories({msdyn_dispositioncodecategoryid}) — getMsdyn_dispositioncodecategory: Retrieve a msdyn_dispositioncodecategory
- PATCH /msdyn_dispositioncodecategories({msdyn_dispositioncodecategoryid}) — updateMsdyn_dispositioncodecategory: Update (or upsert) a msdyn_dispositioncodecategory
- DELETE /msdyn_dispositioncodecategories({msdyn_dispositioncodecategoryid}) — deleteMsdyn_dispositioncodecategory: Delete a msdyn_dispositioncodecategory

## msdyn_distributedlock
- GET /msdyn_distributedlocks — listMsdyn_distributedlocks: List msdyn_distributedlocks
- POST /msdyn_distributedlocks — createMsdyn_distributedlock: Create a msdyn_distributedlock
- GET /msdyn_distributedlocks({msdyn_distributedlockid}) — getMsdyn_distributedlock: Retrieve a msdyn_distributedlock
- PATCH /msdyn_distributedlocks({msdyn_distributedlockid}) — updateMsdyn_distributedlock: Update (or upsert) a msdyn_distributedlock
- DELETE /msdyn_distributedlocks({msdyn_distributedlockid}) — deleteMsdyn_distributedlock: Delete a msdyn_distributedlock

## msdyn_dmsrequest
- GET /msdyn_dmsrequests — listMsdyn_dmsrequests: List msdyn_dmsrequests
- POST /msdyn_dmsrequests — createMsdyn_dmsrequest: Create a msdyn_dmsrequest
- GET /msdyn_dmsrequests({msdyn_dmsrequestid}) — getMsdyn_dmsrequest: Retrieve a msdyn_dmsrequest
- PATCH /msdyn_dmsrequests({msdyn_dmsrequestid}) — updateMsdyn_dmsrequest: Update (or upsert) a msdyn_dmsrequest
- DELETE /msdyn_dmsrequests({msdyn_dmsrequestid}) — deleteMsdyn_dmsrequest: Delete a msdyn_dmsrequest

## msdyn_dmsrequeststatus
- GET /msdyn_dmsrequeststatuses — listMsdyn_dmsrequeststatuses: List msdyn_dmsrequeststatuses
- POST /msdyn_dmsrequeststatuses — createMsdyn_dmsrequeststatus: Create a msdyn_dmsrequeststatus
- GET /msdyn_dmsrequeststatuses({msdyn_dmsrequeststatusid}) — getMsdyn_dmsrequeststatus: Retrieve a msdyn_dmsrequeststatus
- PATCH /msdyn_dmsrequeststatuses({msdyn_dmsrequeststatusid}) — updateMsdyn_dmsrequeststatus: Update (or upsert) a msdyn_dmsrequeststatus
- DELETE /msdyn_dmsrequeststatuses({msdyn_dmsrequeststatusid}) — deleteMsdyn_dmsrequeststatus: Delete a msdyn_dmsrequeststatus

## msdyn_dmssyncrequest
- GET /msdyn_dmssyncrequests — listMsdyn_dmssyncrequests: List msdyn_dmssyncrequests
- POST /msdyn_dmssyncrequests — createMsdyn_dmssyncrequest: Create a msdyn_dmssyncrequest
- GET /msdyn_dmssyncrequests({msdyn_dmssyncrequestid}) — getMsdyn_dmssyncrequest: Retrieve a msdyn_dmssyncrequest
- PATCH /msdyn_dmssyncrequests({msdyn_dmssyncrequestid}) — updateMsdyn_dmssyncrequest: Update (or upsert) a msdyn_dmssyncrequest
- DELETE /msdyn_dmssyncrequests({msdyn_dmssyncrequestid}) — deleteMsdyn_dmssyncrequest: Delete a msdyn_dmssyncrequest

## msdyn_dmssyncstatus
- GET /msdyn_dmssyncstatuses — listMsdyn_dmssyncstatuses: List msdyn_dmssyncstatuses
- POST /msdyn_dmssyncstatuses — createMsdyn_dmssyncstatus: Create a msdyn_dmssyncstatus
- GET /msdyn_dmssyncstatuses({msdyn_dmssyncstatusid}) — getMsdyn_dmssyncstatus: Retrieve a msdyn_dmssyncstatus
- PATCH /msdyn_dmssyncstatuses({msdyn_dmssyncstatusid}) — updateMsdyn_dmssyncstatus: Update (or upsert) a msdyn_dmssyncstatus
- DELETE /msdyn_dmssyncstatuses({msdyn_dmssyncstatusid}) — deleteMsdyn_dmssyncstatus: Delete a msdyn_dmssyncstatus

## msdyn_dqarankertrigger
- GET /msdyn_dqarankertriggers — listMsdyn_dqarankertriggers: List msdyn_dqarankertriggers
- POST /msdyn_dqarankertriggers — createMsdyn_dqarankertrigger: Create a msdyn_dqarankertrigger
- GET /msdyn_dqarankertriggers({msdyn_dqarankertriggerid}) — getMsdyn_dqarankertrigger: Retrieve a msdyn_dqarankertrigger
- PATCH /msdyn_dqarankertriggers({msdyn_dqarankertriggerid}) — updateMsdyn_dqarankertrigger: Update (or upsert) a msdyn_dqarankertrigger
- DELETE /msdyn_dqarankertriggers({msdyn_dqarankertriggerid}) — deleteMsdyn_dqarankertrigger: Delete a msdyn_dqarankertrigger

## msdyn_duplicatedetectionpluginrun
- GET /msdyn_duplicatedetectionpluginruns — listMsdyn_duplicatedetectionpluginruns: List msdyn_duplicatedetectionpluginruns
- POST /msdyn_duplicatedetectionpluginruns — createMsdyn_duplicatedetectionpluginrun: Create a msdyn_duplicatedetectionpluginrun
- GET /msdyn_duplicatedetectionpluginruns({msdyn_duplicatedetectionpluginrunid}) — getMsdyn_duplicatedetectionpluginrun: Retrieve a msdyn_duplicatedetectionpluginrun
- PATCH /msdyn_duplicatedetectionpluginruns({msdyn_duplicatedetectionpluginrunid}) — updateMsdyn_duplicatedetectionpluginrun: Update (or upsert) a msdyn_duplicatedetectionpluginrun
- DELETE /msdyn_duplicatedetectionpluginruns({msdyn_duplicatedetectionpluginrunid}) — deleteMsdyn_duplicatedetectionpluginrun: Delete a msdyn_duplicatedetectionpluginrun

## msdyn_duplicateleadmapping
- GET /msdyn_duplicateleadmappings — listMsdyn_duplicateleadmappings: List msdyn_duplicateleadmappings
- POST /msdyn_duplicateleadmappings — createMsdyn_duplicateleadmapping: Create a msdyn_duplicateleadmapping
- GET /msdyn_duplicateleadmappings({msdyn_duplicateleadmappingid}) — getMsdyn_duplicateleadmapping: Retrieve a msdyn_duplicateleadmapping
- PATCH /msdyn_duplicateleadmappings({msdyn_duplicateleadmappingid}) — updateMsdyn_duplicateleadmapping: Update (or upsert) a msdyn_duplicateleadmapping
- DELETE /msdyn_duplicateleadmappings({msdyn_duplicateleadmappingid}) — deleteMsdyn_duplicateleadmapping: Delete a msdyn_duplicateleadmapping

## msdyn_ecccatscoperule_ecccategory
- GET /msdyn_ecccatscoperule_ecccategoryset — listMsdyn_ecccatscoperule_ecccategoryset: List msdyn_ecccatscoperule_ecccategoryset

## msdyn_effortpredictionresult
- GET /msdyn_effortpredictionresults — listMsdyn_effortpredictionresults: List msdyn_effortpredictionresults
- POST /msdyn_effortpredictionresults — createMsdyn_effortpredictionresult: Create a msdyn_effortpredictionresult
- GET /msdyn_effortpredictionresults({msdyn_effortpredictionresultid}) — getMsdyn_effortpredictionresult: Retrieve a msdyn_effortpredictionresult
- PATCH /msdyn_effortpredictionresults({msdyn_effortpredictionresultid}) — updateMsdyn_effortpredictionresult: Update (or upsert) a msdyn_effortpredictionresult
- DELETE /msdyn_effortpredictionresults({msdyn_effortpredictionresultid}) — deleteMsdyn_effortpredictionresult: Delete a msdyn_effortpredictionresult

## msdyn_emailclassificationcategory
- GET /msdyn_emailclassificationcategories — listMsdyn_emailclassificationcategories: List msdyn_emailclassificationcategories
- POST /msdyn_emailclassificationcategories — createMsdyn_emailclassificationcategory: Create a msdyn_emailclassificationcategory
- GET /msdyn_emailclassificationcategories({msdyn_emailclassificationcategoryid}) — getMsdyn_emailclassificationcategory: Retrieve a msdyn_emailclassificationcategory
- PATCH /msdyn_emailclassificationcategories({msdyn_emailclassificationcategoryid}) — updateMsdyn_emailclassificationcategory: Update (or upsert) a msdyn_emailclassificationcategory
- DELETE /msdyn_emailclassificationcategories({msdyn_emailclassificationcategoryid}) — deleteMsdyn_emailclassificationcategory: Delete a msdyn_emailclassificationcategory

## msdyn_emailclassificationcategoryscoperule
- GET /msdyn_emailclassificationcategoryscoperules — listMsdyn_emailclassificationcategoryscoperules: List msdyn_emailclassificationcategoryscoperules
- POST /msdyn_emailclassificationcategoryscoperules — createMsdyn_emailclassificationcategoryscoperule: Create a msdyn_emailclassificationcategoryscoperule
- GET /msdyn_emailclassificationcategoryscoperules({msdyn_emailclassificationcategoryscoperuleid}) — getMsdyn_emailclassificationcategoryscoperule: Retrieve a msdyn_emailclassificationcategoryscoperule
- PATCH /msdyn_emailclassificationcategoryscoperules({msdyn_emailclassificationcategoryscoperuleid}) — updateMsdyn_emailclassificationcategoryscoperule: Update (or upsert) a msdyn_emailclassificationcategoryscoperule
- DELETE /msdyn_emailclassificationcategoryscoperules({msdyn_emailclassificationcategoryscoperuleid}) — deleteMsdyn_emailclassificationcategoryscoperule: Delete a msdyn_emailclassificationcategoryscoperule

## msdyn_emailclassificationcategoryversion
- GET /msdyn_emailclassificationcategoryversions — listMsdyn_emailclassificationcategoryversions: List msdyn_emailclassificationcategoryversions
- POST /msdyn_emailclassificationcategoryversions — createMsdyn_emailclassificationcategoryversion: Create a msdyn_emailclassificationcategoryversion
- GET /msdyn_emailclassificationcategoryversions({msdyn_emailclassificationcategoryversionid}) — getMsdyn_emailclassificationcategoryversion: Retrieve a msdyn_emailclassificationcategoryversion
- PATCH /msdyn_emailclassificationcategoryversions({msdyn_emailclassificationcategoryversionid}) — updateMsdyn_emailclassificationcategoryversion: Update (or upsert) a msdyn_emailclassificationcategoryversion
- DELETE /msdyn_emailclassificationcategoryversions({msdyn_emailclassificationcategoryversionid}) — deleteMsdyn_emailclassificationcategoryversion: Delete a msdyn_emailclassificationcategoryversion

## msdyn_emailcoachingresult
- GET /msdyn_emailcoachingresults — listMsdyn_emailcoachingresults: List msdyn_emailcoachingresults
- POST /msdyn_emailcoachingresults — createMsdyn_emailcoachingresult: Create a msdyn_emailcoachingresult
- GET /msdyn_emailcoachingresults({msdyn_emailcoachingresultid}) — getMsdyn_emailcoachingresult: Retrieve a msdyn_emailcoachingresult
- PATCH /msdyn_emailcoachingresults({msdyn_emailcoachingresultid}) — updateMsdyn_emailcoachingresult: Update (or upsert) a msdyn_emailcoachingresult
- DELETE /msdyn_emailcoachingresults({msdyn_emailcoachingresultid}) — deleteMsdyn_emailcoachingresult: Delete a msdyn_emailcoachingresult

## msdyn_emailsentiment
- GET /msdyn_emailsentiments — listMsdyn_emailsentiments: List msdyn_emailsentiments
- POST /msdyn_emailsentiments — createMsdyn_emailsentiment: Create a msdyn_emailsentiment
- GET /msdyn_emailsentiments({msdyn_emailsentimentid}) — getMsdyn_emailsentiment: Retrieve a msdyn_emailsentiment
- PATCH /msdyn_emailsentiments({msdyn_emailsentimentid}) — updateMsdyn_emailsentiment: Update (or upsert) a msdyn_emailsentiment
- DELETE /msdyn_emailsentiments({msdyn_emailsentimentid}) — deleteMsdyn_emailsentiment: Delete a msdyn_emailsentiment

## msdyn_emailtemplatelanguagegroup
- GET /msdyn_emailtemplatelanguagegroups — listMsdyn_emailtemplatelanguagegroups: List msdyn_emailtemplatelanguagegroups
- POST /msdyn_emailtemplatelanguagegroups — createMsdyn_emailtemplatelanguagegroup: Create a msdyn_emailtemplatelanguagegroup
- GET /msdyn_emailtemplatelanguagegroups({msdyn_emailtemplatelanguagegroupid}) — getMsdyn_emailtemplatelanguagegroup: Retrieve a msdyn_emailtemplatelanguagegroup
- PATCH /msdyn_emailtemplatelanguagegroups({msdyn_emailtemplatelanguagegroupid}) — updateMsdyn_emailtemplatelanguagegroup: Update (or upsert) a msdyn_emailtemplatelanguagegroup
- DELETE /msdyn_emailtemplatelanguagegroups({msdyn_emailtemplatelanguagegroupid}) — deleteMsdyn_emailtemplatelanguagegroup: Delete a msdyn_emailtemplatelanguagegroup

## msdyn_emailtemplatelanguagegroupitem
- GET /msdyn_emailtemplatelanguagegroupitems — listMsdyn_emailtemplatelanguagegroupitems: List msdyn_emailtemplatelanguagegroupitems
- POST /msdyn_emailtemplatelanguagegroupitems — createMsdyn_emailtemplatelanguagegroupitem: Create a msdyn_emailtemplatelanguagegroupitem
- GET /msdyn_emailtemplatelanguagegroupitems({msdyn_emailtemplatelanguagegroupitemid}) — getMsdyn_emailtemplatelanguagegroupitem: Retrieve a msdyn_emailtemplatelanguagegroupitem
- PATCH /msdyn_emailtemplatelanguagegroupitems({msdyn_emailtemplatelanguagegroupitemid}) — updateMsdyn_emailtemplatelanguagegroupitem: Update (or upsert) a msdyn_emailtemplatelanguagegroupitem
- DELETE /msdyn_emailtemplatelanguagegroupitems({msdyn_emailtemplatelanguagegroupitemid}) — deleteMsdyn_emailtemplatelanguagegroupitem: Delete a msdyn_emailtemplatelanguagegroupitem

## msdyn_emailthread
- GET /msdyn_emailthreads — listMsdyn_emailthreads: List msdyn_emailthreads
- POST /msdyn_emailthreads — createMsdyn_emailthread: Create a msdyn_emailthread
- GET /msdyn_emailthreads({msdyn_emailthreadid}) — getMsdyn_emailthread: Retrieve a msdyn_emailthread
- PATCH /msdyn_emailthreads({msdyn_emailthreadid}) — updateMsdyn_emailthread: Update (or upsert) a msdyn_emailthread
- DELETE /msdyn_emailthreads({msdyn_emailthreadid}) — deleteMsdyn_emailthread: Delete a msdyn_emailthread

## msdyn_engageandreadinessagentresult
- GET /msdyn_engageandreadinessagentresults — listMsdyn_engageandreadinessagentresults: List msdyn_engageandreadinessagentresults
- POST /msdyn_engageandreadinessagentresults — createMsdyn_engageandreadinessagentresult: Create a msdyn_engageandreadinessagentresult
- GET /msdyn_engageandreadinessagentresults({msdyn_engageandreadinessagentresultid}) — getMsdyn_engageandreadinessagentresult: Retrieve a msdyn_engageandreadinessagentresult
- PATCH /msdyn_engageandreadinessagentresults({msdyn_engageandreadinessagentresultid}) — updateMsdyn_engageandreadinessagentresult: Update (or upsert) a msdyn_engageandreadinessagentresult
- DELETE /msdyn_engageandreadinessagentresults({msdyn_engageandreadinessagentresultid}) — deleteMsdyn_engageandreadinessagentresult: Delete a msdyn_engageandreadinessagentresult

## msdyn_engagereadinessagentresult
- GET /msdyn_engagereadinessagentresults — listMsdyn_engagereadinessagentresults: List msdyn_engagereadinessagentresults
- POST /msdyn_engagereadinessagentresults — createMsdyn_engagereadinessagentresult: Create a msdyn_engagereadinessagentresult
- GET /msdyn_engagereadinessagentresults({msdyn_engagereadinessagentresultid}) — getMsdyn_engagereadinessagentresult: Retrieve a msdyn_engagereadinessagentresult
- PATCH /msdyn_engagereadinessagentresults({msdyn_engagereadinessagentresultid}) — updateMsdyn_engagereadinessagentresult: Update (or upsert) a msdyn_engagereadinessagentresult
- DELETE /msdyn_engagereadinessagentresults({msdyn_engagereadinessagentresultid}) — deleteMsdyn_engagereadinessagentresult: Delete a msdyn_engagereadinessagentresult

## msdyn_entityattachment
- GET /msdyn_entityattachments — listMsdyn_entityattachments: List msdyn_entityattachments
- POST /msdyn_entityattachments — createMsdyn_entityattachment: Create a msdyn_entityattachment
- GET /msdyn_entityattachments({msdyn_entityattachmentid}) — getMsdyn_entityattachment: Retrieve a msdyn_entityattachment
- PATCH /msdyn_entityattachments({msdyn_entityattachmentid}) — updateMsdyn_entityattachment: Update (or upsert) a msdyn_entityattachment
- DELETE /msdyn_entityattachments({msdyn_entityattachmentid}) — deleteMsdyn_entityattachment: Delete a msdyn_entityattachment

## msdyn_entityattributepredictionrule
- GET /msdyn_entityattributepredictionrules — listMsdyn_entityattributepredictionrules: List msdyn_entityattributepredictionrules
- POST /msdyn_entityattributepredictionrules — createMsdyn_entityattributepredictionrule: Create a msdyn_entityattributepredictionrule
- GET /msdyn_entityattributepredictionrules({msdyn_entityattributepredictionruleid}) — getMsdyn_entityattributepredictionrule: Retrieve a msdyn_entityattributepredictionrule
- PATCH /msdyn_entityattributepredictionrules({msdyn_entityattributepredictionruleid}) — updateMsdyn_entityattributepredictionrule: Update (or upsert) a msdyn_entityattributepredictionrule
- DELETE /msdyn_entityattributepredictionrules({msdyn_entityattributepredictionruleid}) — deleteMsdyn_entityattributepredictionrule: Delete a msdyn_entityattributepredictionrule

## msdyn_entitycopilotconfiguration
- GET /msdyn_entitycopilotconfigurations — listMsdyn_entitycopilotconfigurations: List msdyn_entitycopilotconfigurations
- POST /msdyn_entitycopilotconfigurations — createMsdyn_entitycopilotconfiguration: Create a msdyn_entitycopilotconfiguration
- GET /msdyn_entitycopilotconfigurations({msdyn_entitycopilotconfigurationid}) — getMsdyn_entitycopilotconfiguration: Retrieve a msdyn_entitycopilotconfiguration
- PATCH /msdyn_entitycopilotconfigurations({msdyn_entitycopilotconfigurationid}) — updateMsdyn_entitycopilotconfiguration: Update (or upsert) a msdyn_entitycopilotconfiguration
- DELETE /msdyn_entitycopilotconfigurations({msdyn_entitycopilotconfigurationid}) — deleteMsdyn_entitycopilotconfiguration: Delete a msdyn_entitycopilotconfiguration

## msdyn_entitydeltachange
- GET /msdyn_entitydeltachanges — listMsdyn_entitydeltachanges: List msdyn_entitydeltachanges
- POST /msdyn_entitydeltachanges — createMsdyn_entitydeltachange: Create a msdyn_entitydeltachange
- GET /msdyn_entitydeltachanges({msdyn_entitydeltachangeid}) — getMsdyn_entitydeltachange: Retrieve a msdyn_entitydeltachange
- PATCH /msdyn_entitydeltachanges({msdyn_entitydeltachangeid}) — updateMsdyn_entitydeltachange: Update (or upsert) a msdyn_entitydeltachange
- DELETE /msdyn_entitydeltachanges({msdyn_entitydeltachangeid}) — deleteMsdyn_entitydeltachange: Delete a msdyn_entitydeltachange

## msdyn_entityderivedinsight
- GET /msdyn_entityderivedinsights — listMsdyn_entityderivedinsights: List msdyn_entityderivedinsights
- POST /msdyn_entityderivedinsights — createMsdyn_entityderivedinsight: Create a msdyn_entityderivedinsight
- GET /msdyn_entityderivedinsights({msdyn_entityderivedinsightid}) — getMsdyn_entityderivedinsight: Retrieve a msdyn_entityderivedinsight
- PATCH /msdyn_entityderivedinsights({msdyn_entityderivedinsightid}) — updateMsdyn_entityderivedinsight: Update (or upsert) a msdyn_entityderivedinsight
- DELETE /msdyn_entityderivedinsights({msdyn_entityderivedinsightid}) — deleteMsdyn_entityderivedinsight: Delete a msdyn_entityderivedinsight

## msdyn_entitylinkchatconfiguration
- GET /msdyn_entitylinkchatconfigurations — listMsdyn_entitylinkchatconfigurations: List msdyn_entitylinkchatconfigurations
- POST /msdyn_entitylinkchatconfigurations — createMsdyn_entitylinkchatconfiguration: Create a msdyn_entitylinkchatconfiguration
- GET /msdyn_entitylinkchatconfigurations({msdyn_entitylinkchatconfigurationid}) — getMsdyn_entitylinkchatconfiguration: Retrieve a msdyn_entitylinkchatconfiguration
- PATCH /msdyn_entitylinkchatconfigurations({msdyn_entitylinkchatconfigurationid}) — updateMsdyn_entitylinkchatconfiguration: Update (or upsert) a msdyn_entitylinkchatconfiguration
- DELETE /msdyn_entitylinkchatconfigurations({msdyn_entitylinkchatconfigurationid}) — deleteMsdyn_entitylinkchatconfiguration: Delete a msdyn_entitylinkchatconfiguration

## msdyn_entityrankingrule
- GET /msdyn_entityrankingrules — listMsdyn_entityrankingrules: List msdyn_entityrankingrules
- POST /msdyn_entityrankingrules — createMsdyn_entityrankingrule: Create a msdyn_entityrankingrule
- GET /msdyn_entityrankingrules({msdyn_entityrankingruleid}) — getMsdyn_entityrankingrule: Retrieve a msdyn_entityrankingrule
- PATCH /msdyn_entityrankingrules({msdyn_entityrankingruleid}) — updateMsdyn_entityrankingrule: Update (or upsert) a msdyn_entityrankingrule
- DELETE /msdyn_entityrankingrules({msdyn_entityrankingruleid}) — deleteMsdyn_entityrankingrule: Delete a msdyn_entityrankingrule

## msdyn_entityrefreshhistory
- GET /msdyn_entityrefreshhistories — listMsdyn_entityrefreshhistories: List msdyn_entityrefreshhistories
- POST /msdyn_entityrefreshhistories — createMsdyn_entityrefreshhistory: Create a msdyn_entityrefreshhistory
- GET /msdyn_entityrefreshhistories({msdyn_entityrefreshhistoryid}) — getMsdyn_entityrefreshhistory: Retrieve a msdyn_entityrefreshhistory
- PATCH /msdyn_entityrefreshhistories({msdyn_entityrefreshhistoryid}) — updateMsdyn_entityrefreshhistory: Update (or upsert) a msdyn_entityrefreshhistory
- DELETE /msdyn_entityrefreshhistories({msdyn_entityrefreshhistoryid}) — deleteMsdyn_entityrefreshhistory: Delete a msdyn_entityrefreshhistory

## msdyn_entityroutingconfiguration
- GET /msdyn_entityroutingconfigurations — listMsdyn_entityroutingconfigurations: List msdyn_entityroutingconfigurations
- POST /msdyn_entityroutingconfigurations — createMsdyn_entityroutingconfiguration: Create a msdyn_entityroutingconfiguration
- GET /msdyn_entityroutingconfigurations({msdyn_entityroutingconfigurationid}) — getMsdyn_entityroutingconfiguration: Retrieve a msdyn_entityroutingconfiguration
- PATCH /msdyn_entityroutingconfigurations({msdyn_entityroutingconfigurationid}) — updateMsdyn_entityroutingconfiguration: Update (or upsert) a msdyn_entityroutingconfiguration
- DELETE /msdyn_entityroutingconfigurations({msdyn_entityroutingconfigurationid}) — deleteMsdyn_entityroutingconfiguration: Delete a msdyn_entityroutingconfiguration

## msdyn_entityworkstreammap
- GET /msdyn_entityworkstreammaps — listMsdyn_entityworkstreammaps: List msdyn_entityworkstreammaps
- POST /msdyn_entityworkstreammaps — createMsdyn_entityworkstreammap: Create a msdyn_entityworkstreammap
- GET /msdyn_entityworkstreammaps({msdyn_entityworkstreammapid}) — getMsdyn_entityworkstreammap: Retrieve a msdyn_entityworkstreammap
- PATCH /msdyn_entityworkstreammaps({msdyn_entityworkstreammapid}) — updateMsdyn_entityworkstreammap: Update (or upsert) a msdyn_entityworkstreammap
- DELETE /msdyn_entityworkstreammaps({msdyn_entityworkstreammapid}) — deleteMsdyn_entityworkstreammap: Delete a msdyn_entityworkstreammap

## msdyn_evalassertion
- GET /msdyn_evalassertions — listMsdyn_evalassertions: List msdyn_evalassertions
- POST /msdyn_evalassertions — createMsdyn_evalassertion: Create a msdyn_evalassertion
- GET /msdyn_evalassertions({msdyn_evalassertionid}) — getMsdyn_evalassertion: Retrieve a msdyn_evalassertion
- PATCH /msdyn_evalassertions({msdyn_evalassertionid}) — updateMsdyn_evalassertion: Update (or upsert) a msdyn_evalassertion
- DELETE /msdyn_evalassertions({msdyn_evalassertionid}) — deleteMsdyn_evalassertion: Delete a msdyn_evalassertion

## msdyn_evaldataset
- GET /msdyn_evaldatasets — listMsdyn_evaldatasets: List msdyn_evaldatasets
- POST /msdyn_evaldatasets — createMsdyn_evaldataset: Create a msdyn_evaldataset
- GET /msdyn_evaldatasets({msdyn_evaldatasetid}) — getMsdyn_evaldataset: Retrieve a msdyn_evaldataset
- PATCH /msdyn_evaldatasets({msdyn_evaldatasetid}) — updateMsdyn_evaldataset: Update (or upsert) a msdyn_evaldataset
- DELETE /msdyn_evaldatasets({msdyn_evaldatasetid}) — deleteMsdyn_evaldataset: Delete a msdyn_evaldataset

## msdyn_evalprompt
- GET /msdyn_evalprompts — listMsdyn_evalprompts: List msdyn_evalprompts
- POST /msdyn_evalprompts — createMsdyn_evalprompt: Create a msdyn_evalprompt
- GET /msdyn_evalprompts({msdyn_evalpromptid}) — getMsdyn_evalprompt: Retrieve a msdyn_evalprompt
- PATCH /msdyn_evalprompts({msdyn_evalpromptid}) — updateMsdyn_evalprompt: Update (or upsert) a msdyn_evalprompt
- DELETE /msdyn_evalprompts({msdyn_evalpromptid}) — deleteMsdyn_evalprompt: Delete a msdyn_evalprompt

## msdyn_evalresult
- GET /msdyn_evalresults — listMsdyn_evalresults: List msdyn_evalresults
- POST /msdyn_evalresults — createMsdyn_evalresult: Create a msdyn_evalresult
- GET /msdyn_evalresults({msdyn_evalresultid}) — getMsdyn_evalresult: Retrieve a msdyn_evalresult
- PATCH /msdyn_evalresults({msdyn_evalresultid}) — updateMsdyn_evalresult: Update (or upsert) a msdyn_evalresult
- DELETE /msdyn_evalresults({msdyn_evalresultid}) — deleteMsdyn_evalresult: Delete a msdyn_evalresult

## msdyn_evalrun
- GET /msdyn_evalruns — listMsdyn_evalruns: List msdyn_evalruns
- POST /msdyn_evalruns — createMsdyn_evalrun: Create a msdyn_evalrun
- GET /msdyn_evalruns({msdyn_evalrunid}) — getMsdyn_evalrun: Retrieve a msdyn_evalrun
- PATCH /msdyn_evalruns({msdyn_evalrunid}) — updateMsdyn_evalrun: Update (or upsert) a msdyn_evalrun
- DELETE /msdyn_evalruns({msdyn_evalrunid}) — deleteMsdyn_evalrun: Delete a msdyn_evalrun

## msdyn_evaluation
- GET /msdyn_evaluations — listMsdyn_evaluations: List msdyn_evaluations
- POST /msdyn_evaluations — createMsdyn_evaluation: Create a msdyn_evaluation
- GET /msdyn_evaluations({msdyn_evaluationid}) — getMsdyn_evaluation: Retrieve a msdyn_evaluation
- PATCH /msdyn_evaluations({msdyn_evaluationid}) — updateMsdyn_evaluation: Update (or upsert) a msdyn_evaluation
- DELETE /msdyn_evaluations({msdyn_evaluationid}) — deleteMsdyn_evaluation: Delete a msdyn_evaluation

## msdyn_evaluationcategory
- GET /msdyn_evaluationcategories — listMsdyn_evaluationcategories: List msdyn_evaluationcategories
- POST /msdyn_evaluationcategories — createMsdyn_evaluationcategory: Create a msdyn_evaluationcategory
- GET /msdyn_evaluationcategories({msdyn_evaluationcategoryid}) — getMsdyn_evaluationcategory: Retrieve a msdyn_evaluationcategory
- PATCH /msdyn_evaluationcategories({msdyn_evaluationcategoryid}) — updateMsdyn_evaluationcategory: Update (or upsert) a msdyn_evaluationcategory
- DELETE /msdyn_evaluationcategories({msdyn_evaluationcategoryid}) — deleteMsdyn_evaluationcategory: Delete a msdyn_evaluationcategory

## msdyn_evaluationcriteria
- GET /msdyn_evaluationcriterias — listMsdyn_evaluationcriterias: List msdyn_evaluationcriterias
- POST /msdyn_evaluationcriterias — createMsdyn_evaluationcriteria: Create a msdyn_evaluationcriteria
- GET /msdyn_evaluationcriterias({msdyn_evaluationcriteriaid}) — getMsdyn_evaluationcriteria: Retrieve a msdyn_evaluationcriteria
- PATCH /msdyn_evaluationcriterias({msdyn_evaluationcriteriaid}) — updateMsdyn_evaluationcriteria: Update (or upsert) a msdyn_evaluationcriteria
- DELETE /msdyn_evaluationcriterias({msdyn_evaluationcriteriaid}) — deleteMsdyn_evaluationcriteria: Delete a msdyn_evaluationcriteria

## msdyn_evaluationcriteriaversion
- GET /msdyn_evaluationcriteriaversions — listMsdyn_evaluationcriteriaversions: List msdyn_evaluationcriteriaversions
- POST /msdyn_evaluationcriteriaversions — createMsdyn_evaluationcriteriaversion: Create a msdyn_evaluationcriteriaversion
- GET /msdyn_evaluationcriteriaversions({msdyn_evaluationcriteriaversionid}) — getMsdyn_evaluationcriteriaversion: Retrieve a msdyn_evaluationcriteriaversion
- PATCH /msdyn_evaluationcriteriaversions({msdyn_evaluationcriteriaversionid}) — updateMsdyn_evaluationcriteriaversion: Update (or upsert) a msdyn_evaluationcriteriaversion
- DELETE /msdyn_evaluationcriteriaversions({msdyn_evaluationcriteriaversionid}) — deleteMsdyn_evaluationcriteriaversion: Delete a msdyn_evaluationcriteriaversion

## msdyn_evaluationdetail
- GET /msdyn_evaluationdetails — listMsdyn_evaluationdetails: List msdyn_evaluationdetails
- POST /msdyn_evaluationdetails — createMsdyn_evaluationdetail: Create a msdyn_evaluationdetail
- GET /msdyn_evaluationdetails({msdyn_evaluationdetailid}) — getMsdyn_evaluationdetail: Retrieve a msdyn_evaluationdetail
- PATCH /msdyn_evaluationdetails({msdyn_evaluationdetailid}) — updateMsdyn_evaluationdetail: Update (or upsert) a msdyn_evaluationdetail
- DELETE /msdyn_evaluationdetails({msdyn_evaluationdetailid}) — deleteMsdyn_evaluationdetail: Delete a msdyn_evaluationdetail

## msdyn_evaluationentityconfig
- GET /msdyn_evaluationentityconfigs — listMsdyn_evaluationentityconfigs: List msdyn_evaluationentityconfigs
- POST /msdyn_evaluationentityconfigs — createMsdyn_evaluationentityconfig: Create a msdyn_evaluationentityconfig
- GET /msdyn_evaluationentityconfigs({msdyn_evaluationentityconfigid}) — getMsdyn_evaluationentityconfig: Retrieve a msdyn_evaluationentityconfig
- PATCH /msdyn_evaluationentityconfigs({msdyn_evaluationentityconfigid}) — updateMsdyn_evaluationentityconfig: Update (or upsert) a msdyn_evaluationentityconfig
- DELETE /msdyn_evaluationentityconfigs({msdyn_evaluationentityconfigid}) — deleteMsdyn_evaluationentityconfig: Delete a msdyn_evaluationentityconfig

## msdyn_evaluationextension
- GET /msdyn_evaluationextensions — listMsdyn_evaluationextensions: List msdyn_evaluationextensions
- POST /msdyn_evaluationextensions — createMsdyn_evaluationextension: Create a msdyn_evaluationextension
- GET /msdyn_evaluationextensions({msdyn_evaluationextensionid}) — getMsdyn_evaluationextension: Retrieve a msdyn_evaluationextension
- PATCH /msdyn_evaluationextensions({msdyn_evaluationextensionid}) — updateMsdyn_evaluationextension: Update (or upsert) a msdyn_evaluationextension
- DELETE /msdyn_evaluationextensions({msdyn_evaluationextensionid}) — deleteMsdyn_evaluationextension: Delete a msdyn_evaluationextension

## msdyn_evaluationglobalconfig
- GET /msdyn_evaluationglobalconfigs — listMsdyn_evaluationglobalconfigs: List msdyn_evaluationglobalconfigs
- POST /msdyn_evaluationglobalconfigs — createMsdyn_evaluationglobalconfig: Create a msdyn_evaluationglobalconfig
- GET /msdyn_evaluationglobalconfigs({msdyn_evaluationglobalconfigid}) — getMsdyn_evaluationglobalconfig: Retrieve a msdyn_evaluationglobalconfig
- PATCH /msdyn_evaluationglobalconfigs({msdyn_evaluationglobalconfigid}) — updateMsdyn_evaluationglobalconfig: Update (or upsert) a msdyn_evaluationglobalconfig
- DELETE /msdyn_evaluationglobalconfigs({msdyn_evaluationglobalconfigid}) — deleteMsdyn_evaluationglobalconfig: Delete a msdyn_evaluationglobalconfig

## msdyn_evaluationhistory
- GET /msdyn_evaluationhistories — listMsdyn_evaluationhistories: List msdyn_evaluationhistories
- POST /msdyn_evaluationhistories — createMsdyn_evaluationhistory: Create a msdyn_evaluationhistory
- GET /msdyn_evaluationhistories({msdyn_evaluationhistoryid}) — getMsdyn_evaluationhistory: Retrieve a msdyn_evaluationhistory
- PATCH /msdyn_evaluationhistories({msdyn_evaluationhistoryid}) — updateMsdyn_evaluationhistory: Update (or upsert) a msdyn_evaluationhistory
- DELETE /msdyn_evaluationhistories({msdyn_evaluationhistoryid}) — deleteMsdyn_evaluationhistory: Delete a msdyn_evaluationhistory

## msdyn_evaluationinputconfig
- GET /msdyn_evaluationinputconfigs — listMsdyn_evaluationinputconfigs: List msdyn_evaluationinputconfigs
- POST /msdyn_evaluationinputconfigs — createMsdyn_evaluationinputconfig: Create a msdyn_evaluationinputconfig
- GET /msdyn_evaluationinputconfigs({msdyn_evaluationinputconfigid}) — getMsdyn_evaluationinputconfig: Retrieve a msdyn_evaluationinputconfig
- PATCH /msdyn_evaluationinputconfigs({msdyn_evaluationinputconfigid}) — updateMsdyn_evaluationinputconfig: Update (or upsert) a msdyn_evaluationinputconfig
- DELETE /msdyn_evaluationinputconfigs({msdyn_evaluationinputconfigid}) — deleteMsdyn_evaluationinputconfig: Delete a msdyn_evaluationinputconfig

## msdyn_evaluationlocalizedcontent
- GET /msdyn_evaluationlocalizedcontents — listMsdyn_evaluationlocalizedcontents: List msdyn_evaluationlocalizedcontents
- POST /msdyn_evaluationlocalizedcontents — createMsdyn_evaluationlocalizedcontent: Create a msdyn_evaluationlocalizedcontent
- GET /msdyn_evaluationlocalizedcontents({msdyn_evaluationlocalizedcontentid}) — getMsdyn_evaluationlocalizedcontent: Retrieve a msdyn_evaluationlocalizedcontent
- PATCH /msdyn_evaluationlocalizedcontents({msdyn_evaluationlocalizedcontentid}) — updateMsdyn_evaluationlocalizedcontent: Update (or upsert) a msdyn_evaluationlocalizedcontent
- DELETE /msdyn_evaluationlocalizedcontents({msdyn_evaluationlocalizedcontentid}) — deleteMsdyn_evaluationlocalizedcontent: Delete a msdyn_evaluationlocalizedcontent

## msdyn_evaluationnotificationconfiguration
- GET /msdyn_evaluationnotificationconfigurations — listMsdyn_evaluationnotificationconfigurations: List msdyn_evaluationnotificationconfigurations
- POST /msdyn_evaluationnotificationconfigurations — createMsdyn_evaluationnotificationconfiguration: Create a msdyn_evaluationnotificationconfiguration
- GET /msdyn_evaluationnotificationconfigurations({msdyn_evaluationnotificationconfigurationid}) — getMsdyn_evaluationnotificationconfiguration: Retrieve a msdyn_evaluationnotificationconfiguration
- PATCH /msdyn_evaluationnotificationconfigurations({msdyn_evaluationnotificationconfigurationid}) — updateMsdyn_evaluationnotificationconfiguration: Update (or upsert) a msdyn_evaluationnotificationconfiguration
- DELETE /msdyn_evaluationnotificationconfigurations({msdyn_evaluationnotificationconfigurationid}) — deleteMsdyn_evaluationnotificationconfiguration: Delete a msdyn_evaluationnotificationconfiguration

## msdyn_evaluationplan
- GET /msdyn_evaluationplans — listMsdyn_evaluationplans: List msdyn_evaluationplans
- POST /msdyn_evaluationplans — createMsdyn_evaluationplan: Create a msdyn_evaluationplan
- GET /msdyn_evaluationplans({msdyn_evaluationplanid}) — getMsdyn_evaluationplan: Retrieve a msdyn_evaluationplan
- PATCH /msdyn_evaluationplans({msdyn_evaluationplanid}) — updateMsdyn_evaluationplan: Update (or upsert) a msdyn_evaluationplan
- DELETE /msdyn_evaluationplans({msdyn_evaluationplanid}) — deleteMsdyn_evaluationplan: Delete a msdyn_evaluationplan

## msdyn_evaluationplanbatch
- GET /msdyn_evaluationplanbatchs — listMsdyn_evaluationplanbatchs: List msdyn_evaluationplanbatchs
- POST /msdyn_evaluationplanbatchs — createMsdyn_evaluationplanbatch: Create a msdyn_evaluationplanbatch
- GET /msdyn_evaluationplanbatchs({msdyn_evaluationplanbatchid}) — getMsdyn_evaluationplanbatch: Retrieve a msdyn_evaluationplanbatch
- PATCH /msdyn_evaluationplanbatchs({msdyn_evaluationplanbatchid}) — updateMsdyn_evaluationplanbatch: Update (or upsert) a msdyn_evaluationplanbatch
- DELETE /msdyn_evaluationplanbatchs({msdyn_evaluationplanbatchid}) — deleteMsdyn_evaluationplanbatch: Delete a msdyn_evaluationplanbatch

## msdyn_evaluationplanontriggerbacklog
- GET /msdyn_evaluationplanontriggerbacklogs — listMsdyn_evaluationplanontriggerbacklogs: List msdyn_evaluationplanontriggerbacklogs
- POST /msdyn_evaluationplanontriggerbacklogs — createMsdyn_evaluationplanontriggerbacklog: Create a msdyn_evaluationplanontriggerbacklog
- GET /msdyn_evaluationplanontriggerbacklogs({msdyn_evaluationplanontriggerbacklogid}) — getMsdyn_evaluationplanontriggerbacklog: Retrieve a msdyn_evaluationplanontriggerbacklog
- PATCH /msdyn_evaluationplanontriggerbacklogs({msdyn_evaluationplanontriggerbacklogid}) — updateMsdyn_evaluationplanontriggerbacklog: Update (or upsert) a msdyn_evaluationplanontriggerbacklog
- DELETE /msdyn_evaluationplanontriggerbacklogs({msdyn_evaluationplanontriggerbacklogid}) — deleteMsdyn_evaluationplanontriggerbacklog: Delete a msdyn_evaluationplanontriggerbacklog

## msdyn_evaluationplanrun
- GET /msdyn_evaluationplanruns — listMsdyn_evaluationplanruns: List msdyn_evaluationplanruns
- POST /msdyn_evaluationplanruns — createMsdyn_evaluationplanrun: Create a msdyn_evaluationplanrun
- GET /msdyn_evaluationplanruns({msdyn_evaluationplanrunid}) — getMsdyn_evaluationplanrun: Retrieve a msdyn_evaluationplanrun
- PATCH /msdyn_evaluationplanruns({msdyn_evaluationplanrunid}) — updateMsdyn_evaluationplanrun: Update (or upsert) a msdyn_evaluationplanrun
- DELETE /msdyn_evaluationplanruns({msdyn_evaluationplanrunid}) — deleteMsdyn_evaluationplanrun: Delete a msdyn_evaluationplanrun

## msdyn_evaluationquestion
- GET /msdyn_evaluationquestions — listMsdyn_evaluationquestions: List msdyn_evaluationquestions
- POST /msdyn_evaluationquestions — createMsdyn_evaluationquestion: Create a msdyn_evaluationquestion
- GET /msdyn_evaluationquestions({msdyn_evaluationquestionid}) — getMsdyn_evaluationquestion: Retrieve a msdyn_evaluationquestion
- PATCH /msdyn_evaluationquestions({msdyn_evaluationquestionid}) — updateMsdyn_evaluationquestion: Update (or upsert) a msdyn_evaluationquestion
- DELETE /msdyn_evaluationquestions({msdyn_evaluationquestionid}) — deleteMsdyn_evaluationquestion: Delete a msdyn_evaluationquestion

## msdyn_evaluationrunconfig
- GET /msdyn_evaluationrunconfigs — listMsdyn_evaluationrunconfigs: List msdyn_evaluationrunconfigs
- POST /msdyn_evaluationrunconfigs — createMsdyn_evaluationrunconfig: Create a msdyn_evaluationrunconfig
- GET /msdyn_evaluationrunconfigs({msdyn_evaluationrunconfigid}) — getMsdyn_evaluationrunconfig: Retrieve a msdyn_evaluationrunconfig
- PATCH /msdyn_evaluationrunconfigs({msdyn_evaluationrunconfigid}) — updateMsdyn_evaluationrunconfig: Update (or upsert) a msdyn_evaluationrunconfig
- DELETE /msdyn_evaluationrunconfigs({msdyn_evaluationrunconfigid}) — deleteMsdyn_evaluationrunconfig: Delete a msdyn_evaluationrunconfig

## msdyn_evaluationsimulationrun
- GET /msdyn_evaluationsimulationruns — listMsdyn_evaluationsimulationruns: List msdyn_evaluationsimulationruns
- POST /msdyn_evaluationsimulationruns — createMsdyn_evaluationsimulationrun: Create a msdyn_evaluationsimulationrun
- GET /msdyn_evaluationsimulationruns({msdyn_evaluationsimulationrunid}) — getMsdyn_evaluationsimulationrun: Retrieve a msdyn_evaluationsimulationrun
- PATCH /msdyn_evaluationsimulationruns({msdyn_evaluationsimulationrunid}) — updateMsdyn_evaluationsimulationrun: Update (or upsert) a msdyn_evaluationsimulationrun
- DELETE /msdyn_evaluationsimulationruns({msdyn_evaluationsimulationrunid}) — deleteMsdyn_evaluationsimulationrun: Delete a msdyn_evaluationsimulationrun

## msdyn_evaluationtriggerconfig
- GET /msdyn_evaluationtriggerconfigs — listMsdyn_evaluationtriggerconfigs: List msdyn_evaluationtriggerconfigs
- POST /msdyn_evaluationtriggerconfigs — createMsdyn_evaluationtriggerconfig: Create a msdyn_evaluationtriggerconfig
- GET /msdyn_evaluationtriggerconfigs({msdyn_evaluationtriggerconfigid}) — getMsdyn_evaluationtriggerconfig: Retrieve a msdyn_evaluationtriggerconfig
- PATCH /msdyn_evaluationtriggerconfigs({msdyn_evaluationtriggerconfigid}) — updateMsdyn_evaluationtriggerconfig: Update (or upsert) a msdyn_evaluationtriggerconfig
- DELETE /msdyn_evaluationtriggerconfigs({msdyn_evaluationtriggerconfigid}) — deleteMsdyn_evaluationtriggerconfig: Delete a msdyn_evaluationtriggerconfig

## msdyn_extendedusersetting
- GET /msdyn_extendedusersettings — listMsdyn_extendedusersettings: List msdyn_extendedusersettings
- POST /msdyn_extendedusersettings — createMsdyn_extendedusersetting: Create a msdyn_extendedusersetting
- GET /msdyn_extendedusersettings({msdyn_extendedusersettingid}) — getMsdyn_extendedusersetting: Retrieve a msdyn_extendedusersetting
- PATCH /msdyn_extendedusersettings({msdyn_extendedusersettingid}) — updateMsdyn_extendedusersetting: Update (or upsert) a msdyn_extendedusersetting
- DELETE /msdyn_extendedusersettings({msdyn_extendedusersettingid}) — deleteMsdyn_extendedusersetting: Delete a msdyn_extendedusersetting

## msdyn_externalcrm
- GET /msdyn_externalcrms — listMsdyn_externalcrms: List msdyn_externalcrms
- POST /msdyn_externalcrms — createMsdyn_externalcrm: Create a msdyn_externalcrm
- GET /msdyn_externalcrms({msdyn_externalcrmid}) — getMsdyn_externalcrm: Retrieve a msdyn_externalcrm
- PATCH /msdyn_externalcrms({msdyn_externalcrmid}) — updateMsdyn_externalcrm: Update (or upsert) a msdyn_externalcrm
- DELETE /msdyn_externalcrms({msdyn_externalcrmid}) — deleteMsdyn_externalcrm: Delete a msdyn_externalcrm

## msdyn_externalrecord
- GET /msdyn_externalrecords — listMsdyn_externalrecords: List msdyn_externalrecords
- POST /msdyn_externalrecords — createMsdyn_externalrecord: Create a msdyn_externalrecord
- GET /msdyn_externalrecords({msdyn_externalrecordid}) — getMsdyn_externalrecord: Retrieve a msdyn_externalrecord
- PATCH /msdyn_externalrecords({msdyn_externalrecordid}) — updateMsdyn_externalrecord: Update (or upsert) a msdyn_externalrecord
- DELETE /msdyn_externalrecords({msdyn_externalrecordid}) — deleteMsdyn_externalrecord: Delete a msdyn_externalrecord

## msdyn_favoriteknowledgearticle
- GET /msdyn_favoriteknowledgearticles — listMsdyn_favoriteknowledgearticles: List msdyn_favoriteknowledgearticles
- POST /msdyn_favoriteknowledgearticles — createMsdyn_favoriteknowledgearticle: Create a msdyn_favoriteknowledgearticle
- GET /msdyn_favoriteknowledgearticles({msdyn_favoriteknowledgearticleid}) — getMsdyn_favoriteknowledgearticle: Retrieve a msdyn_favoriteknowledgearticle
- PATCH /msdyn_favoriteknowledgearticles({msdyn_favoriteknowledgearticleid}) — updateMsdyn_favoriteknowledgearticle: Update (or upsert) a msdyn_favoriteknowledgearticle
- DELETE /msdyn_favoriteknowledgearticles({msdyn_favoriteknowledgearticleid}) — deleteMsdyn_favoriteknowledgearticle: Delete a msdyn_favoriteknowledgearticle

## msdyn_federatedarticle
- GET /msdyn_federatedarticles — listMsdyn_federatedarticles: List msdyn_federatedarticles
- POST /msdyn_federatedarticles — createMsdyn_federatedarticle: Create a msdyn_federatedarticle
- GET /msdyn_federatedarticles({msdyn_federatedarticleid}) — getMsdyn_federatedarticle: Retrieve a msdyn_federatedarticle
- PATCH /msdyn_federatedarticles({msdyn_federatedarticleid}) — updateMsdyn_federatedarticle: Update (or upsert) a msdyn_federatedarticle
- DELETE /msdyn_federatedarticles({msdyn_federatedarticleid}) — deleteMsdyn_federatedarticle: Delete a msdyn_federatedarticle

## msdyn_federatedarticleincident
- GET /msdyn_federatedarticleincidents — listMsdyn_federatedarticleincidents: List msdyn_federatedarticleincidents
- POST /msdyn_federatedarticleincidents — createMsdyn_federatedarticleincident: Create a msdyn_federatedarticleincident
- GET /msdyn_federatedarticleincidents({msdyn_federatedarticleincidentid}) — getMsdyn_federatedarticleincident: Retrieve a msdyn_federatedarticleincident
- PATCH /msdyn_federatedarticleincidents({msdyn_federatedarticleincidentid}) — updateMsdyn_federatedarticleincident: Update (or upsert) a msdyn_federatedarticleincident
- DELETE /msdyn_federatedarticleincidents({msdyn_federatedarticleincidentid}) — deleteMsdyn_federatedarticleincident: Delete a msdyn_federatedarticleincident

## msdyn_fileupload
- GET /msdyn_fileuploads — listMsdyn_fileuploads: List msdyn_fileuploads
- POST /msdyn_fileuploads — createMsdyn_fileupload: Create a msdyn_fileupload
- GET /msdyn_fileuploads({msdyn_fileuploadid}) — getMsdyn_fileupload: Retrieve a msdyn_fileupload
- PATCH /msdyn_fileuploads({msdyn_fileuploadid}) — updateMsdyn_fileupload: Update (or upsert) a msdyn_fileupload
- DELETE /msdyn_fileuploads({msdyn_fileuploadid}) — deleteMsdyn_fileupload: Delete a msdyn_fileupload

## msdyn_fileuploadstatustracker
- GET /msdyn_fileuploadstatustrackers — listMsdyn_fileuploadstatustrackers: List msdyn_fileuploadstatustrackers
- POST /msdyn_fileuploadstatustrackers — createMsdyn_fileuploadstatustracker: Create a msdyn_fileuploadstatustracker
- GET /msdyn_fileuploadstatustrackers({msdyn_fileuploadstatustrackerid}) — getMsdyn_fileuploadstatustracker: Retrieve a msdyn_fileuploadstatustracker
- PATCH /msdyn_fileuploadstatustrackers({msdyn_fileuploadstatustrackerid}) — updateMsdyn_fileuploadstatustracker: Update (or upsert) a msdyn_fileuploadstatustracker
- DELETE /msdyn_fileuploadstatustrackers({msdyn_fileuploadstatustrackerid}) — deleteMsdyn_fileuploadstatustracker: Delete a msdyn_fileuploadstatustracker

## msdyn_flow_actionapprovalmodel
- GET /msdyn_flow_actionapprovalmodels — listMsdyn_flow_actionapprovalmodels: List msdyn_flow_actionapprovalmodels
- POST /msdyn_flow_actionapprovalmodels — createMsdyn_flow_actionapprovalmodel: Create a msdyn_flow_actionapprovalmodel
- GET /msdyn_flow_actionapprovalmodels({msdyn_flow_actionapprovalmodelid}) — getMsdyn_flow_actionapprovalmodel: Retrieve a msdyn_flow_actionapprovalmodel
- PATCH /msdyn_flow_actionapprovalmodels({msdyn_flow_actionapprovalmodelid}) — updateMsdyn_flow_actionapprovalmodel: Update (or upsert) a msdyn_flow_actionapprovalmodel
- DELETE /msdyn_flow_actionapprovalmodels({msdyn_flow_actionapprovalmodelid}) — deleteMsdyn_flow_actionapprovalmodel: Delete a msdyn_flow_actionapprovalmodel

## msdyn_flow_approval
- GET /msdyn_flow_approvals — listMsdyn_flow_approvals: List msdyn_flow_approvals
- POST /msdyn_flow_approvals — createMsdyn_flow_approval: Create a msdyn_flow_approval
- GET /msdyn_flow_approvals({msdyn_flow_approvalid}) — getMsdyn_flow_approval: Retrieve a msdyn_flow_approval
- PATCH /msdyn_flow_approvals({msdyn_flow_approvalid}) — updateMsdyn_flow_approval: Update (or upsert) a msdyn_flow_approval
- DELETE /msdyn_flow_approvals({msdyn_flow_approvalid}) — deleteMsdyn_flow_approval: Delete a msdyn_flow_approval

## msdyn_flow_approvalrequest
- GET /msdyn_flow_approvalrequests — listMsdyn_flow_approvalrequests: List msdyn_flow_approvalrequests
- POST /msdyn_flow_approvalrequests — createMsdyn_flow_approvalrequest: Create a msdyn_flow_approvalrequest
- GET /msdyn_flow_approvalrequests({msdyn_flow_approvalrequestid}) — getMsdyn_flow_approvalrequest: Retrieve a msdyn_flow_approvalrequest
- PATCH /msdyn_flow_approvalrequests({msdyn_flow_approvalrequestid}) — updateMsdyn_flow_approvalrequest: Update (or upsert) a msdyn_flow_approvalrequest
- DELETE /msdyn_flow_approvalrequests({msdyn_flow_approvalrequestid}) — deleteMsdyn_flow_approvalrequest: Delete a msdyn_flow_approvalrequest

## msdyn_flow_approvalresponse
- GET /msdyn_flow_approvalresponses — listMsdyn_flow_approvalresponses: List msdyn_flow_approvalresponses
- POST /msdyn_flow_approvalresponses — createMsdyn_flow_approvalresponse: Create a msdyn_flow_approvalresponse
- GET /msdyn_flow_approvalresponses({msdyn_flow_approvalresponseid}) — getMsdyn_flow_approvalresponse: Retrieve a msdyn_flow_approvalresponse
- PATCH /msdyn_flow_approvalresponses({msdyn_flow_approvalresponseid}) — updateMsdyn_flow_approvalresponse: Update (or upsert) a msdyn_flow_approvalresponse
- DELETE /msdyn_flow_approvalresponses({msdyn_flow_approvalresponseid}) — deleteMsdyn_flow_approvalresponse: Delete a msdyn_flow_approvalresponse

## msdyn_flow_approvalstep
- GET /msdyn_flow_approvalsteps — listMsdyn_flow_approvalsteps: List msdyn_flow_approvalsteps
- POST /msdyn_flow_approvalsteps — createMsdyn_flow_approvalstep: Create a msdyn_flow_approvalstep
- GET /msdyn_flow_approvalsteps({msdyn_flow_approvalstepid}) — getMsdyn_flow_approvalstep: Retrieve a msdyn_flow_approvalstep
- PATCH /msdyn_flow_approvalsteps({msdyn_flow_approvalstepid}) — updateMsdyn_flow_approvalstep: Update (or upsert) a msdyn_flow_approvalstep
- DELETE /msdyn_flow_approvalsteps({msdyn_flow_approvalstepid}) — deleteMsdyn_flow_approvalstep: Delete a msdyn_flow_approvalstep

## msdyn_flow_awaitallactionapprovalmodel
- GET /msdyn_flow_awaitallactionapprovalmodels — listMsdyn_flow_awaitallactionapprovalmodels: List msdyn_flow_awaitallactionapprovalmodels
- POST /msdyn_flow_awaitallactionapprovalmodels — createMsdyn_flow_awaitallactionapprovalmodel: Create a msdyn_flow_awaitallactionapprovalmodel
- GET /msdyn_flow_awaitallactionapprovalmodels({msdyn_flow_awaitallactionapprovalmodelid}) — getMsdyn_flow_awaitallactionapprovalmodel: Retrieve a msdyn_flow_awaitallactionapprovalmodel
- PATCH /msdyn_flow_awaitallactionapprovalmodels({msdyn_flow_awaitallactionapprovalmodelid}) — updateMsdyn_flow_awaitallactionapprovalmodel: Update (or upsert) a msdyn_flow_awaitallactionapprovalmodel
- DELETE /msdyn_flow_awaitallactionapprovalmodels({msdyn_flow_awaitallactionapprovalmodelid}) — deleteMsdyn_flow_awaitallactionapprovalmodel: Delete a msdyn_flow_awaitallactionapprovalmodel

## msdyn_flow_awaitallapprovalmodel
- GET /msdyn_flow_awaitallapprovalmodels — listMsdyn_flow_awaitallapprovalmodels: List msdyn_flow_awaitallapprovalmodels
- POST /msdyn_flow_awaitallapprovalmodels — createMsdyn_flow_awaitallapprovalmodel: Create a msdyn_flow_awaitallapprovalmodel
- GET /msdyn_flow_awaitallapprovalmodels({msdyn_flow_awaitallapprovalmodelid}) — getMsdyn_flow_awaitallapprovalmodel: Retrieve a msdyn_flow_awaitallapprovalmodel
- PATCH /msdyn_flow_awaitallapprovalmodels({msdyn_flow_awaitallapprovalmodelid}) — updateMsdyn_flow_awaitallapprovalmodel: Update (or upsert) a msdyn_flow_awaitallapprovalmodel
- DELETE /msdyn_flow_awaitallapprovalmodels({msdyn_flow_awaitallapprovalmodelid}) — deleteMsdyn_flow_awaitallapprovalmodel: Delete a msdyn_flow_awaitallapprovalmodel

## msdyn_flow_basicapprovalmodel
- GET /msdyn_flow_basicapprovalmodels — listMsdyn_flow_basicapprovalmodels: List msdyn_flow_basicapprovalmodels
- POST /msdyn_flow_basicapprovalmodels — createMsdyn_flow_basicapprovalmodel: Create a msdyn_flow_basicapprovalmodel
- GET /msdyn_flow_basicapprovalmodels({msdyn_flow_basicapprovalmodelid}) — getMsdyn_flow_basicapprovalmodel: Retrieve a msdyn_flow_basicapprovalmodel
- PATCH /msdyn_flow_basicapprovalmodels({msdyn_flow_basicapprovalmodelid}) — updateMsdyn_flow_basicapprovalmodel: Update (or upsert) a msdyn_flow_basicapprovalmodel
- DELETE /msdyn_flow_basicapprovalmodels({msdyn_flow_basicapprovalmodelid}) — deleteMsdyn_flow_basicapprovalmodel: Delete a msdyn_flow_basicapprovalmodel

## msdyn_flow_flowapproval
- GET /msdyn_flow_flowapprovals — listMsdyn_flow_flowapprovals: List msdyn_flow_flowapprovals
- POST /msdyn_flow_flowapprovals — createMsdyn_flow_flowapproval: Create a msdyn_flow_flowapproval
- GET /msdyn_flow_flowapprovals({msdyn_flow_flowapprovalid}) — getMsdyn_flow_flowapproval: Retrieve a msdyn_flow_flowapproval
- PATCH /msdyn_flow_flowapprovals({msdyn_flow_flowapprovalid}) — updateMsdyn_flow_flowapproval: Update (or upsert) a msdyn_flow_flowapproval
- DELETE /msdyn_flow_flowapprovals({msdyn_flow_flowapprovalid}) — deleteMsdyn_flow_flowapproval: Delete a msdyn_flow_flowapproval

## msdyn_flowcardtype
- GET /msdyn_flowcardtypes — listMsdyn_flowcardtypes: List msdyn_flowcardtypes
- POST /msdyn_flowcardtypes — createMsdyn_flowcardtype: Create a msdyn_flowcardtype
- GET /msdyn_flowcardtypes({msdyn_flowcardtypeid}) — getMsdyn_flowcardtype: Retrieve a msdyn_flowcardtype
- PATCH /msdyn_flowcardtypes({msdyn_flowcardtypeid}) — updateMsdyn_flowcardtype: Update (or upsert) a msdyn_flowcardtype
- DELETE /msdyn_flowcardtypes({msdyn_flowcardtypeid}) — deleteMsdyn_flowcardtype: Delete a msdyn_flowcardtype

## msdyn_forecast
- GET /msdyn_forecasts — listMsdyn_forecasts: List msdyn_forecasts
- POST /msdyn_forecasts — createMsdyn_forecast: Create a msdyn_forecast
- GET /msdyn_forecasts({msdyn_forecastid}) — getMsdyn_forecast: Retrieve a msdyn_forecast
- PATCH /msdyn_forecasts({msdyn_forecastid}) — updateMsdyn_forecast: Update (or upsert) a msdyn_forecast
- DELETE /msdyn_forecasts({msdyn_forecastid}) — deleteMsdyn_forecast: Delete a msdyn_forecast

## msdyn_forecastconfiguration
- GET /msdyn_forecastconfigurations — listMsdyn_forecastconfigurations: List msdyn_forecastconfigurations
- POST /msdyn_forecastconfigurations — createMsdyn_forecastconfiguration: Create a msdyn_forecastconfiguration
- GET /msdyn_forecastconfigurations({msdyn_forecastconfigurationid}) — getMsdyn_forecastconfiguration: Retrieve a msdyn_forecastconfiguration
- PATCH /msdyn_forecastconfigurations({msdyn_forecastconfigurationid}) — updateMsdyn_forecastconfiguration: Update (or upsert) a msdyn_forecastconfiguration
- DELETE /msdyn_forecastconfigurations({msdyn_forecastconfigurationid}) — deleteMsdyn_forecastconfiguration: Delete a msdyn_forecastconfiguration

## msdyn_forecastdefinition
- GET /msdyn_forecastdefinitions — listMsdyn_forecastdefinitions: List msdyn_forecastdefinitions
- POST /msdyn_forecastdefinitions — createMsdyn_forecastdefinition: Create a msdyn_forecastdefinition
- GET /msdyn_forecastdefinitions({msdyn_forecastdefinitionid}) — getMsdyn_forecastdefinition: Retrieve a msdyn_forecastdefinition
- PATCH /msdyn_forecastdefinitions({msdyn_forecastdefinitionid}) — updateMsdyn_forecastdefinition: Update (or upsert) a msdyn_forecastdefinition
- DELETE /msdyn_forecastdefinitions({msdyn_forecastdefinitionid}) — deleteMsdyn_forecastdefinition: Delete a msdyn_forecastdefinition

## msdyn_forecastingcache
- GET /msdyn_forecastingcaches — listMsdyn_forecastingcaches: List msdyn_forecastingcaches
- POST /msdyn_forecastingcaches — createMsdyn_forecastingcache: Create a msdyn_forecastingcache
- GET /msdyn_forecastingcaches({msdyn_forecastingcacheid}) — getMsdyn_forecastingcache: Retrieve a msdyn_forecastingcache
- PATCH /msdyn_forecastingcaches({msdyn_forecastingcacheid}) — updateMsdyn_forecastingcache: Update (or upsert) a msdyn_forecastingcache
- DELETE /msdyn_forecastingcaches({msdyn_forecastingcacheid}) — deleteMsdyn_forecastingcache: Delete a msdyn_forecastingcache

## msdyn_forecastinsight
- GET /msdyn_forecastinsights — listMsdyn_forecastinsights: List msdyn_forecastinsights
- POST /msdyn_forecastinsights — createMsdyn_forecastinsight: Create a msdyn_forecastinsight
- GET /msdyn_forecastinsights({msdyn_forecastinsightid}) — getMsdyn_forecastinsight: Retrieve a msdyn_forecastinsight
- PATCH /msdyn_forecastinsights({msdyn_forecastinsightid}) — updateMsdyn_forecastinsight: Update (or upsert) a msdyn_forecastinsight
- DELETE /msdyn_forecastinsights({msdyn_forecastinsightid}) — deleteMsdyn_forecastinsight: Delete a msdyn_forecastinsight

## msdyn_forecastinstance
- GET /msdyn_forecastinstances — listMsdyn_forecastinstances: List msdyn_forecastinstances
- POST /msdyn_forecastinstances — createMsdyn_forecastinstance: Create a msdyn_forecastinstance
- GET /msdyn_forecastinstances({msdyn_forecastinstanceid}) — getMsdyn_forecastinstance: Retrieve a msdyn_forecastinstance
- PATCH /msdyn_forecastinstances({msdyn_forecastinstanceid}) — updateMsdyn_forecastinstance: Update (or upsert) a msdyn_forecastinstance
- DELETE /msdyn_forecastinstances({msdyn_forecastinstanceid}) — deleteMsdyn_forecastinstance: Delete a msdyn_forecastinstance

## msdyn_forecastpredictiondata
- GET /msdyn_forecastpredictiondatas — listMsdyn_forecastpredictiondatas: List msdyn_forecastpredictiondatas
- POST /msdyn_forecastpredictiondatas — createMsdyn_forecastpredictiondata: Create a msdyn_forecastpredictiondata
- GET /msdyn_forecastpredictiondatas({msdyn_forecastpredictiondataid}) — getMsdyn_forecastpredictiondata: Retrieve a msdyn_forecastpredictiondata
- PATCH /msdyn_forecastpredictiondatas({msdyn_forecastpredictiondataid}) — updateMsdyn_forecastpredictiondata: Update (or upsert) a msdyn_forecastpredictiondata
- DELETE /msdyn_forecastpredictiondatas({msdyn_forecastpredictiondataid}) — deleteMsdyn_forecastpredictiondata: Delete a msdyn_forecastpredictiondata

## msdyn_forecastpredictionstatus
- GET /msdyn_forecastpredictionstatuses — listMsdyn_forecastpredictionstatuses: List msdyn_forecastpredictionstatuses
- POST /msdyn_forecastpredictionstatuses — createMsdyn_forecastpredictionstatus: Create a msdyn_forecastpredictionstatus
- GET /msdyn_forecastpredictionstatuses({msdyn_forecastpredictionstatusid}) — getMsdyn_forecastpredictionstatus: Retrieve a msdyn_forecastpredictionstatus
- PATCH /msdyn_forecastpredictionstatuses({msdyn_forecastpredictionstatusid}) — updateMsdyn_forecastpredictionstatus: Update (or upsert) a msdyn_forecastpredictionstatus
- DELETE /msdyn_forecastpredictionstatuses({msdyn_forecastpredictionstatusid}) — deleteMsdyn_forecastpredictionstatus: Delete a msdyn_forecastpredictionstatus

## msdyn_forecastrecurrence
- GET /msdyn_forecastrecurrences — listMsdyn_forecastrecurrences: List msdyn_forecastrecurrences
- POST /msdyn_forecastrecurrences — createMsdyn_forecastrecurrence: Create a msdyn_forecastrecurrence
- GET /msdyn_forecastrecurrences({msdyn_forecastrecurrenceid}) — getMsdyn_forecastrecurrence: Retrieve a msdyn_forecastrecurrence
- PATCH /msdyn_forecastrecurrences({msdyn_forecastrecurrenceid}) — updateMsdyn_forecastrecurrence: Update (or upsert) a msdyn_forecastrecurrence
- DELETE /msdyn_forecastrecurrences({msdyn_forecastrecurrenceid}) — deleteMsdyn_forecastrecurrence: Delete a msdyn_forecastrecurrence

## msdyn_forecastsettingsandsummary
- GET /msdyn_forecastsettingsandsummaries — listMsdyn_forecastsettingsandsummaries: List msdyn_forecastsettingsandsummaries
- POST /msdyn_forecastsettingsandsummaries — createMsdyn_forecastsettingsandsummary: Create a msdyn_forecastsettingsandsummary
- GET /msdyn_forecastsettingsandsummaries({msdyn_forecastsettingsandsummaryid}) — getMsdyn_forecastsettingsandsummary: Retrieve a msdyn_forecastsettingsandsummary
- PATCH /msdyn_forecastsettingsandsummaries({msdyn_forecastsettingsandsummaryid}) — updateMsdyn_forecastsettingsandsummary: Update (or upsert) a msdyn_forecastsettingsandsummary
- DELETE /msdyn_forecastsettingsandsummaries({msdyn_forecastsettingsandsummaryid}) — deleteMsdyn_forecastsettingsandsummary: Delete a msdyn_forecastsettingsandsummary

## msdyn_formmapping
- GET /msdyn_formmappings — listMsdyn_formmappings: List msdyn_formmappings
- POST /msdyn_formmappings — createMsdyn_formmapping: Create a msdyn_formmapping
- GET /msdyn_formmappings({msdyn_formmappingid}) — getMsdyn_formmapping: Retrieve a msdyn_formmapping
- PATCH /msdyn_formmappings({msdyn_formmappingid}) — updateMsdyn_formmapping: Update (or upsert) a msdyn_formmapping
- DELETE /msdyn_formmappings({msdyn_formmappingid}) — deleteMsdyn_formmapping: Delete a msdyn_formmapping

## msdyn_function
- GET /msdyn_functions — listMsdyn_functions: List msdyn_functions
- POST /msdyn_functions — createMsdyn_function: Create a msdyn_function
- GET /msdyn_functions({msdyn_functionid}) — getMsdyn_function: Retrieve a msdyn_function
- PATCH /msdyn_functions({msdyn_functionid}) — updateMsdyn_function: Update (or upsert) a msdyn_function
- DELETE /msdyn_functions({msdyn_functionid}) — deleteMsdyn_function: Delete a msdyn_function

## msdyn_functionallocation
- GET /msdyn_functionallocations — listMsdyn_functionallocations: List msdyn_functionallocations
- POST /msdyn_functionallocations — createMsdyn_functionallocation: Create a msdyn_functionallocation
- GET /msdyn_functionallocations({msdyn_functionallocationid}) — getMsdyn_functionallocation: Retrieve a msdyn_functionallocation
- PATCH /msdyn_functionallocations({msdyn_functionallocationid}) — updateMsdyn_functionallocation: Update (or upsert) a msdyn_functionallocation
- DELETE /msdyn_functionallocations({msdyn_functionallocationid}) — deleteMsdyn_functionallocation: Delete a msdyn_functionallocation

## msdyn_functionallocationtype
- GET /msdyn_functionallocationtypes — listMsdyn_functionallocationtypes: List msdyn_functionallocationtypes
- POST /msdyn_functionallocationtypes — createMsdyn_functionallocationtype: Create a msdyn_functionallocationtype
- GET /msdyn_functionallocationtypes({msdyn_functionallocationtypeid}) — getMsdyn_functionallocationtype: Retrieve a msdyn_functionallocationtype
- PATCH /msdyn_functionallocationtypes({msdyn_functionallocationtypeid}) — updateMsdyn_functionallocationtype: Update (or upsert) a msdyn_functionallocationtype
- DELETE /msdyn_functionallocationtypes({msdyn_functionallocationtypeid}) — deleteMsdyn_functionallocationtype: Delete a msdyn_functionallocationtype

## msdyn_gdprdata
- GET /msdyn_gdprdataset — listMsdyn_gdprdataset: List msdyn_gdprdataset
- POST /msdyn_gdprdataset — createMsdyn_gdprdata: Create a msdyn_gdprdata
- GET /msdyn_gdprdataset({msdyn_gdprdataid}) — getMsdyn_gdprdata: Retrieve a msdyn_gdprdata
- PATCH /msdyn_gdprdataset({msdyn_gdprdataid}) — updateMsdyn_gdprdata: Update (or upsert) a msdyn_gdprdata
- DELETE /msdyn_gdprdataset({msdyn_gdprdataid}) — deleteMsdyn_gdprdata: Delete a msdyn_gdprdata

## msdyn_globalrulesetconfiguration
- GET /msdyn_globalrulesetconfigurations — listMsdyn_globalrulesetconfigurations: List msdyn_globalrulesetconfigurations
- POST /msdyn_globalrulesetconfigurations — createMsdyn_globalrulesetconfiguration: Create a msdyn_globalrulesetconfiguration
- GET /msdyn_globalrulesetconfigurations({msdyn_globalrulesetconfigurationid}) — getMsdyn_globalrulesetconfiguration: Retrieve a msdyn_globalrulesetconfiguration
- PATCH /msdyn_globalrulesetconfigurations({msdyn_globalrulesetconfigurationid}) — updateMsdyn_globalrulesetconfiguration: Update (or upsert) a msdyn_globalrulesetconfiguration
- DELETE /msdyn_globalrulesetconfigurations({msdyn_globalrulesetconfigurationid}) — deleteMsdyn_globalrulesetconfiguration: Delete a msdyn_globalrulesetconfiguration

## msdyn_governanceagent_status
- GET /msdyn_governanceagent_statuses — listMsdyn_governanceagent_statuses: List msdyn_governanceagent_statuses
- POST /msdyn_governanceagent_statuses — createMsdyn_governanceagent_status: Create a msdyn_governanceagent_status
- GET /msdyn_governanceagent_statuses({msdyn_governanceagent_statusid}) — getMsdyn_governanceagent_status: Retrieve a msdyn_governanceagent_status
- PATCH /msdyn_governanceagent_statuses({msdyn_governanceagent_statusid}) — updateMsdyn_governanceagent_status: Update (or upsert) a msdyn_governanceagent_status
- DELETE /msdyn_governanceagent_statuses({msdyn_governanceagent_statusid}) — deleteMsdyn_governanceagent_status: Delete a msdyn_governanceagent_status

## msdyn_guardrail
- GET /msdyn_guardrails — listMsdyn_guardrails: List msdyn_guardrails
- POST /msdyn_guardrails — createMsdyn_guardrail: Create a msdyn_guardrail
- GET /msdyn_guardrails({msdyn_guardrailid}) — getMsdyn_guardrail: Retrieve a msdyn_guardrail
- PATCH /msdyn_guardrails({msdyn_guardrailid}) — updateMsdyn_guardrail: Update (or upsert) a msdyn_guardrail
- DELETE /msdyn_guardrails({msdyn_guardrailid}) — deleteMsdyn_guardrail: Delete a msdyn_guardrail

## msdyn_guardrail_consumer_mapping
- GET /msdyn_guardrail_consumer_mappings — listMsdyn_guardrail_consumer_mappings: List msdyn_guardrail_consumer_mappings
- POST /msdyn_guardrail_consumer_mappings — createMsdyn_guardrail_consumer_mapping: Create a msdyn_guardrail_consumer_mapping
- GET /msdyn_guardrail_consumer_mappings({msdyn_guardrail_consumer_mappingid}) — getMsdyn_guardrail_consumer_mapping: Retrieve a msdyn_guardrail_consumer_mapping
- PATCH /msdyn_guardrail_consumer_mappings({msdyn_guardrail_consumer_mappingid}) — updateMsdyn_guardrail_consumer_mapping: Update (or upsert) a msdyn_guardrail_consumer_mapping
- DELETE /msdyn_guardrail_consumer_mappings({msdyn_guardrail_consumer_mappingid}) — deleteMsdyn_guardrail_consumer_mapping: Delete a msdyn_guardrail_consumer_mapping

## msdyn_guardrail_execution_event
- GET /msdyn_guardrail_execution_events — listMsdyn_guardrail_execution_events: List msdyn_guardrail_execution_events
- POST /msdyn_guardrail_execution_events — createMsdyn_guardrail_execution_event: Create a msdyn_guardrail_execution_event
- GET /msdyn_guardrail_execution_events({msdyn_guardrail_execution_eventid}) — getMsdyn_guardrail_execution_event: Retrieve a msdyn_guardrail_execution_event
- PATCH /msdyn_guardrail_execution_events({msdyn_guardrail_execution_eventid}) — updateMsdyn_guardrail_execution_event: Update (or upsert) a msdyn_guardrail_execution_event
- DELETE /msdyn_guardrail_execution_events({msdyn_guardrail_execution_eventid}) — deleteMsdyn_guardrail_execution_event: Delete a msdyn_guardrail_execution_event

## msdyn_guardrail_execution_info
- GET /msdyn_guardrail_execution_infos — listMsdyn_guardrail_execution_infos: List msdyn_guardrail_execution_infos
- POST /msdyn_guardrail_execution_infos — createMsdyn_guardrail_execution_info: Create a msdyn_guardrail_execution_info
- GET /msdyn_guardrail_execution_infos({msdyn_guardrail_execution_infoid}) — getMsdyn_guardrail_execution_info: Retrieve a msdyn_guardrail_execution_info
- PATCH /msdyn_guardrail_execution_infos({msdyn_guardrail_execution_infoid}) — updateMsdyn_guardrail_execution_info: Update (or upsert) a msdyn_guardrail_execution_info
- DELETE /msdyn_guardrail_execution_infos({msdyn_guardrail_execution_infoid}) — deleteMsdyn_guardrail_execution_info: Delete a msdyn_guardrail_execution_info

## msdyn_guardrail_rule
- GET /msdyn_guardrail_rules — listMsdyn_guardrail_rules: List msdyn_guardrail_rules
- POST /msdyn_guardrail_rules — createMsdyn_guardrail_rule: Create a msdyn_guardrail_rule
- GET /msdyn_guardrail_rules({msdyn_guardrail_ruleid}) — getMsdyn_guardrail_rule: Retrieve a msdyn_guardrail_rule
- PATCH /msdyn_guardrail_rules({msdyn_guardrail_ruleid}) — updateMsdyn_guardrail_rule: Update (or upsert) a msdyn_guardrail_rule
- DELETE /msdyn_guardrail_rules({msdyn_guardrail_ruleid}) — deleteMsdyn_guardrail_rule: Delete a msdyn_guardrail_rule

## msdyn_guardrail_rule_version
- GET /msdyn_guardrail_rule_versions — listMsdyn_guardrail_rule_versions: List msdyn_guardrail_rule_versions
- POST /msdyn_guardrail_rule_versions — createMsdyn_guardrail_rule_version: Create a msdyn_guardrail_rule_version
- GET /msdyn_guardrail_rule_versions({msdyn_guardrail_rule_versionid}) — getMsdyn_guardrail_rule_version: Retrieve a msdyn_guardrail_rule_version
- PATCH /msdyn_guardrail_rule_versions({msdyn_guardrail_rule_versionid}) — updateMsdyn_guardrail_rule_version: Update (or upsert) a msdyn_guardrail_rule_version
- DELETE /msdyn_guardrail_rule_versions({msdyn_guardrail_rule_versionid}) — deleteMsdyn_guardrail_rule_version: Delete a msdyn_guardrail_rule_version

## msdyn_guardrail_scenariotype
- GET /msdyn_guardrail_scenariotypes — listMsdyn_guardrail_scenariotypes: List msdyn_guardrail_scenariotypes
- POST /msdyn_guardrail_scenariotypes — createMsdyn_guardrail_scenariotype: Create a msdyn_guardrail_scenariotype
- GET /msdyn_guardrail_scenariotypes({msdyn_guardrail_scenariotypeid}) — getMsdyn_guardrail_scenariotype: Retrieve a msdyn_guardrail_scenariotype
- PATCH /msdyn_guardrail_scenariotypes({msdyn_guardrail_scenariotypeid}) — updateMsdyn_guardrail_scenariotype: Update (or upsert) a msdyn_guardrail_scenariotype
- DELETE /msdyn_guardrail_scenariotypes({msdyn_guardrail_scenariotypeid}) — deleteMsdyn_guardrail_scenariotype: Delete a msdyn_guardrail_scenariotype

## msdyn_guardrailversion
- GET /msdyn_guardrailversions — listMsdyn_guardrailversions: List msdyn_guardrailversions
- POST /msdyn_guardrailversions — createMsdyn_guardrailversion: Create a msdyn_guardrailversion
- GET /msdyn_guardrailversions({msdyn_guardrailversionid}) — getMsdyn_guardrailversion: Retrieve a msdyn_guardrailversion
- PATCH /msdyn_guardrailversions({msdyn_guardrailversionid}) — updateMsdyn_guardrailversion: Update (or upsert) a msdyn_guardrailversion
- DELETE /msdyn_guardrailversions({msdyn_guardrailversionid}) — deleteMsdyn_guardrailversion: Delete a msdyn_guardrailversion

## msdyn_harvesteligibilitycondition
- GET /msdyn_harvesteligibilityconditions — listMsdyn_harvesteligibilityconditions: List msdyn_harvesteligibilityconditions
- POST /msdyn_harvesteligibilityconditions — createMsdyn_harvesteligibilitycondition: Create a msdyn_harvesteligibilitycondition
- GET /msdyn_harvesteligibilityconditions({msdyn_harvesteligibilityconditionid}) — getMsdyn_harvesteligibilitycondition: Retrieve a msdyn_harvesteligibilitycondition
- PATCH /msdyn_harvesteligibilityconditions({msdyn_harvesteligibilityconditionid}) — updateMsdyn_harvesteligibilitycondition: Update (or upsert) a msdyn_harvesteligibilitycondition
- DELETE /msdyn_harvesteligibilityconditions({msdyn_harvesteligibilityconditionid}) — deleteMsdyn_harvesteligibilitycondition: Delete a msdyn_harvesteligibilitycondition

## msdyn_harvestworkitem
- GET /msdyn_harvestworkitems — listMsdyn_harvestworkitems: List msdyn_harvestworkitems
- POST /msdyn_harvestworkitems — createMsdyn_harvestworkitem: Create a msdyn_harvestworkitem
- GET /msdyn_harvestworkitems({msdyn_harvestworkitemid}) — getMsdyn_harvestworkitem: Retrieve a msdyn_harvestworkitem
- PATCH /msdyn_harvestworkitems({msdyn_harvestworkitemid}) — updateMsdyn_harvestworkitem: Update (or upsert) a msdyn_harvestworkitem
- DELETE /msdyn_harvestworkitems({msdyn_harvestworkitemid}) — deleteMsdyn_harvestworkitem: Delete a msdyn_harvestworkitem

## msdyn_helppage
- GET /msdyn_helppages — listMsdyn_helppages: List msdyn_helppages
- POST /msdyn_helppages — createMsdyn_helppage: Create a msdyn_helppage
- GET /msdyn_helppages({msdyn_helppageid}) — getMsdyn_helppage: Retrieve a msdyn_helppage
- PATCH /msdyn_helppages({msdyn_helppageid}) — updateMsdyn_helppage: Update (or upsert) a msdyn_helppage
- DELETE /msdyn_helppages({msdyn_helppageid}) — deleteMsdyn_helppage: Delete a msdyn_helppage

## msdyn_hierarchyconfiguration
- GET /msdyn_hierarchyconfigurations — listMsdyn_hierarchyconfigurations: List msdyn_hierarchyconfigurations
- POST /msdyn_hierarchyconfigurations — createMsdyn_hierarchyconfiguration: Create a msdyn_hierarchyconfiguration
- GET /msdyn_hierarchyconfigurations({msdyn_hierarchyconfigurationid}) — getMsdyn_hierarchyconfiguration: Retrieve a msdyn_hierarchyconfiguration
- PATCH /msdyn_hierarchyconfigurations({msdyn_hierarchyconfigurationid}) — updateMsdyn_hierarchyconfiguration: Update (or upsert) a msdyn_hierarchyconfiguration
- DELETE /msdyn_hierarchyconfigurations({msdyn_hierarchyconfigurationid}) — deleteMsdyn_hierarchyconfiguration: Delete a msdyn_hierarchyconfiguration

## msdyn_historicalcaseharvestbatch
- GET /msdyn_historicalcaseharvestbatches — listMsdyn_historicalcaseharvestbatches: List msdyn_historicalcaseharvestbatches
- POST /msdyn_historicalcaseharvestbatches — createMsdyn_historicalcaseharvestbatch: Create a msdyn_historicalcaseharvestbatch
- GET /msdyn_historicalcaseharvestbatches({msdyn_historicalcaseharvestbatchid}) — getMsdyn_historicalcaseharvestbatch: Retrieve a msdyn_historicalcaseharvestbatch
- PATCH /msdyn_historicalcaseharvestbatches({msdyn_historicalcaseharvestbatchid}) — updateMsdyn_historicalcaseharvestbatch: Update (or upsert) a msdyn_historicalcaseharvestbatch
- DELETE /msdyn_historicalcaseharvestbatches({msdyn_historicalcaseharvestbatchid}) — deleteMsdyn_historicalcaseharvestbatch: Delete a msdyn_historicalcaseharvestbatch

## msdyn_historicalcaseharvestrun
- GET /msdyn_historicalcaseharvestruns — listMsdyn_historicalcaseharvestruns: List msdyn_historicalcaseharvestruns
- POST /msdyn_historicalcaseharvestruns — createMsdyn_historicalcaseharvestrun: Create a msdyn_historicalcaseharvestrun
- GET /msdyn_historicalcaseharvestruns({msdyn_historicalcaseharvestrunid}) — getMsdyn_historicalcaseharvestrun: Retrieve a msdyn_historicalcaseharvestrun
- PATCH /msdyn_historicalcaseharvestruns({msdyn_historicalcaseharvestrunid}) — updateMsdyn_historicalcaseharvestrun: Update (or upsert) a msdyn_historicalcaseharvestrun
- DELETE /msdyn_historicalcaseharvestruns({msdyn_historicalcaseharvestrunid}) — deleteMsdyn_historicalcaseharvestrun: Delete a msdyn_historicalcaseharvestrun

## msdyn_historicalcaseharvestrunlog
- GET /msdyn_historicalcaseharvestrunlogs — listMsdyn_historicalcaseharvestrunlogs: List msdyn_historicalcaseharvestrunlogs
- POST /msdyn_historicalcaseharvestrunlogs — createMsdyn_historicalcaseharvestrunlog: Create a msdyn_historicalcaseharvestrunlog
- GET /msdyn_historicalcaseharvestrunlogs({msdyn_historicalcaseharvestrunlogid}) — getMsdyn_historicalcaseharvestrunlog: Retrieve a msdyn_historicalcaseharvestrunlog
- PATCH /msdyn_historicalcaseharvestrunlogs({msdyn_historicalcaseharvestrunlogid}) — updateMsdyn_historicalcaseharvestrunlog: Update (or upsert) a msdyn_historicalcaseharvestrunlog
- DELETE /msdyn_historicalcaseharvestrunlogs({msdyn_historicalcaseharvestrunlogid}) — deleteMsdyn_historicalcaseharvestrunlog: Delete a msdyn_historicalcaseharvestrunlog

## msdyn_historicalqea
- GET /msdyn_historicalqeas — listMsdyn_historicalqeas: List msdyn_historicalqeas
- POST /msdyn_historicalqeas — createMsdyn_historicalqea: Create a msdyn_historicalqea
- GET /msdyn_historicalqeas({msdyn_historicalqeaid}) — getMsdyn_historicalqea: Retrieve a msdyn_historicalqea
- PATCH /msdyn_historicalqeas({msdyn_historicalqeaid}) — updateMsdyn_historicalqea: Update (or upsert) a msdyn_historicalqea
- DELETE /msdyn_historicalqeas({msdyn_historicalqeaid}) — deleteMsdyn_historicalqea: Delete a msdyn_historicalqea

## msdyn_historicalqeabacklog
- GET /msdyn_historicalqeabacklogs — listMsdyn_historicalqeabacklogs: List msdyn_historicalqeabacklogs
- POST /msdyn_historicalqeabacklogs — createMsdyn_historicalqeabacklog: Create a msdyn_historicalqeabacklog
- GET /msdyn_historicalqeabacklogs({msdyn_historicalqeabacklogid}) — getMsdyn_historicalqeabacklog: Retrieve a msdyn_historicalqeabacklog
- PATCH /msdyn_historicalqeabacklogs({msdyn_historicalqeabacklogid}) — updateMsdyn_historicalqeabacklog: Update (or upsert) a msdyn_historicalqeabacklog
- DELETE /msdyn_historicalqeabacklogs({msdyn_historicalqeabacklogid}) — deleteMsdyn_historicalqeabacklog: Delete a msdyn_historicalqeabacklog

## msdyn_icdextension
- GET /msdyn_icdextensions — listMsdyn_icdextensions: List msdyn_icdextensions
- POST /msdyn_icdextensions — createMsdyn_icdextension: Create a msdyn_icdextension
- GET /msdyn_icdextensions({msdyn_icdextensionid}) — getMsdyn_icdextension: Retrieve a msdyn_icdextension
- PATCH /msdyn_icdextensions({msdyn_icdextensionid}) — updateMsdyn_icdextension: Update (or upsert) a msdyn_icdextension
- DELETE /msdyn_icdextensions({msdyn_icdextensionid}) — deleteMsdyn_icdextension: Delete a msdyn_icdextension

## msdyn_icebreakersconfig
- GET /msdyn_icebreakersconfigs — listMsdyn_icebreakersconfigs: List msdyn_icebreakersconfigs
- POST /msdyn_icebreakersconfigs — createMsdyn_icebreakersconfig: Create a msdyn_icebreakersconfig
- GET /msdyn_icebreakersconfigs({msdyn_icebreakersconfigid}) — getMsdyn_icebreakersconfig: Retrieve a msdyn_icebreakersconfig
- PATCH /msdyn_icebreakersconfigs({msdyn_icebreakersconfigid}) — updateMsdyn_icebreakersconfig: Update (or upsert) a msdyn_icebreakersconfig
- DELETE /msdyn_icebreakersconfigs({msdyn_icebreakersconfigid}) — deleteMsdyn_icebreakersconfig: Delete a msdyn_icebreakersconfig

## msdyn_iermlmodel
- GET /msdyn_iermlmodels — listMsdyn_iermlmodels: List msdyn_iermlmodels
- POST /msdyn_iermlmodels — createMsdyn_iermlmodel: Create a msdyn_iermlmodel
- GET /msdyn_iermlmodels({msdyn_iermlmodelid}) — getMsdyn_iermlmodel: Retrieve a msdyn_iermlmodel
- PATCH /msdyn_iermlmodels({msdyn_iermlmodelid}) — updateMsdyn_iermlmodel: Update (or upsert) a msdyn_iermlmodel
- DELETE /msdyn_iermlmodels({msdyn_iermlmodelid}) — deleteMsdyn_iermlmodel: Delete a msdyn_iermlmodel

## msdyn_iermltraining
- GET /msdyn_iermltrainings — listMsdyn_iermltrainings: List msdyn_iermltrainings
- POST /msdyn_iermltrainings — createMsdyn_iermltraining: Create a msdyn_iermltraining
- GET /msdyn_iermltrainings({msdyn_iermltrainingid}) — getMsdyn_iermltraining: Retrieve a msdyn_iermltraining
- PATCH /msdyn_iermltrainings({msdyn_iermltrainingid}) — updateMsdyn_iermltraining: Update (or upsert) a msdyn_iermltraining
- DELETE /msdyn_iermltrainings({msdyn_iermltrainingid}) — deleteMsdyn_iermltraining: Delete a msdyn_iermltraining

## msdyn_inboxcardconfiguration
- GET /msdyn_inboxcardconfigurations — listMsdyn_inboxcardconfigurations: List msdyn_inboxcardconfigurations
- POST /msdyn_inboxcardconfigurations — createMsdyn_inboxcardconfiguration: Create a msdyn_inboxcardconfiguration
- GET /msdyn_inboxcardconfigurations({msdyn_inboxcardconfigurationid}) — getMsdyn_inboxcardconfiguration: Retrieve a msdyn_inboxcardconfiguration
- PATCH /msdyn_inboxcardconfigurations({msdyn_inboxcardconfigurationid}) — updateMsdyn_inboxcardconfiguration: Update (or upsert) a msdyn_inboxcardconfiguration
- DELETE /msdyn_inboxcardconfigurations({msdyn_inboxcardconfigurationid}) — deleteMsdyn_inboxcardconfiguration: Delete a msdyn_inboxcardconfiguration

## msdyn_inboxconfiguration
- GET /msdyn_inboxconfigurations — listMsdyn_inboxconfigurations: List msdyn_inboxconfigurations
- POST /msdyn_inboxconfigurations — createMsdyn_inboxconfiguration: Create a msdyn_inboxconfiguration
- GET /msdyn_inboxconfigurations({msdyn_inboxconfigurationid}) — getMsdyn_inboxconfiguration: Retrieve a msdyn_inboxconfiguration
- PATCH /msdyn_inboxconfigurations({msdyn_inboxconfigurationid}) — updateMsdyn_inboxconfiguration: Update (or upsert) a msdyn_inboxconfiguration
- DELETE /msdyn_inboxconfigurations({msdyn_inboxconfigurationid}) — deleteMsdyn_inboxconfiguration: Delete a msdyn_inboxconfiguration

## msdyn_inboxentityconfig
- GET /msdyn_inboxentityconfigs — listMsdyn_inboxentityconfigs: List msdyn_inboxentityconfigs
- POST /msdyn_inboxentityconfigs — createMsdyn_inboxentityconfig: Create a msdyn_inboxentityconfig
- GET /msdyn_inboxentityconfigs({msdyn_inboxentityconfigid}) — getMsdyn_inboxentityconfig: Retrieve a msdyn_inboxentityconfig
- PATCH /msdyn_inboxentityconfigs({msdyn_inboxentityconfigid}) — updateMsdyn_inboxentityconfig: Update (or upsert) a msdyn_inboxentityconfig
- DELETE /msdyn_inboxentityconfigs({msdyn_inboxentityconfigid}) — deleteMsdyn_inboxentityconfig: Delete a msdyn_inboxentityconfig

## msdyn_inboxpersonalizedconfiguration
- GET /msdyn_inboxpersonalizedconfigurations — listMsdyn_inboxpersonalizedconfigurations: List msdyn_inboxpersonalizedconfigurations
- POST /msdyn_inboxpersonalizedconfigurations — createMsdyn_inboxpersonalizedconfiguration: Create a msdyn_inboxpersonalizedconfiguration
- GET /msdyn_inboxpersonalizedconfigurations({msdyn_inboxpersonalizedconfigurationid}) — getMsdyn_inboxpersonalizedconfiguration: Retrieve a msdyn_inboxpersonalizedconfiguration
- PATCH /msdyn_inboxpersonalizedconfigurations({msdyn_inboxpersonalizedconfigurationid}) — updateMsdyn_inboxpersonalizedconfiguration: Update (or upsert) a msdyn_inboxpersonalizedconfiguration
- DELETE /msdyn_inboxpersonalizedconfigurations({msdyn_inboxpersonalizedconfigurationid}) — deleteMsdyn_inboxpersonalizedconfiguration: Delete a msdyn_inboxpersonalizedconfiguration

## msdyn_indicatorquestion
- GET /msdyn_indicatorquestions — listMsdyn_indicatorquestions: List msdyn_indicatorquestions
- POST /msdyn_indicatorquestions — createMsdyn_indicatorquestion: Create a msdyn_indicatorquestion
- GET /msdyn_indicatorquestions({msdyn_indicatorquestionid}) — getMsdyn_indicatorquestion: Retrieve a msdyn_indicatorquestion
- PATCH /msdyn_indicatorquestions({msdyn_indicatorquestionid}) — updateMsdyn_indicatorquestion: Update (or upsert) a msdyn_indicatorquestion
- DELETE /msdyn_indicatorquestions({msdyn_indicatorquestionid}) — deleteMsdyn_indicatorquestion: Delete a msdyn_indicatorquestion

## msdyn_insightsstorevirtualentity
- GET /msdyn_insightsstorevirtualentities — listMsdyn_insightsstorevirtualentities: List msdyn_insightsstorevirtualentities
- POST /msdyn_insightsstorevirtualentities — createMsdyn_insightsstorevirtualentity: Create a msdyn_insightsstorevirtualentity
- GET /msdyn_insightsstorevirtualentities({msdyn_insightsstorevirtualentityid}) — getMsdyn_insightsstorevirtualentity: Retrieve a msdyn_insightsstorevirtualentity
- PATCH /msdyn_insightsstorevirtualentities({msdyn_insightsstorevirtualentityid}) — updateMsdyn_insightsstorevirtualentity: Update (or upsert) a msdyn_insightsstorevirtualentity
- DELETE /msdyn_insightsstorevirtualentities({msdyn_insightsstorevirtualentityid}) — deleteMsdyn_insightsstorevirtualentity: Delete a msdyn_insightsstorevirtualentity

## msdyn_integratedsearchprovider
- GET /msdyn_integratedsearchproviders — listMsdyn_integratedsearchproviders: List msdyn_integratedsearchproviders
- POST /msdyn_integratedsearchproviders — createMsdyn_integratedsearchprovider: Create a msdyn_integratedsearchprovider
- GET /msdyn_integratedsearchproviders({msdyn_integratedsearchproviderid}) — getMsdyn_integratedsearchprovider: Retrieve a msdyn_integratedsearchprovider
- PATCH /msdyn_integratedsearchproviders({msdyn_integratedsearchproviderid}) — updateMsdyn_integratedsearchprovider: Update (or upsert) a msdyn_integratedsearchprovider
- DELETE /msdyn_integratedsearchproviders({msdyn_integratedsearchproviderid}) — deleteMsdyn_integratedsearchprovider: Delete a msdyn_integratedsearchprovider

## msdyn_intent
- GET /msdyn_intents — listMsdyn_intents: List msdyn_intents
- POST /msdyn_intents — createMsdyn_intent: Create a msdyn_intent
- GET /msdyn_intents({msdyn_intentid}) — getMsdyn_intent: Retrieve a msdyn_intent
- PATCH /msdyn_intents({msdyn_intentid}) — updateMsdyn_intent: Update (or upsert) a msdyn_intent
- DELETE /msdyn_intents({msdyn_intentid}) — deleteMsdyn_intent: Delete a msdyn_intent

## msdyn_intentattribute
- GET /msdyn_intentattributes — listMsdyn_intentattributes: List msdyn_intentattributes
- POST /msdyn_intentattributes — createMsdyn_intentattribute: Create a msdyn_intentattribute
- GET /msdyn_intentattributes({msdyn_intentattributeid}) — getMsdyn_intentattribute: Retrieve a msdyn_intentattribute
- PATCH /msdyn_intentattributes({msdyn_intentattributeid}) — updateMsdyn_intentattribute: Update (or upsert) a msdyn_intentattribute
- DELETE /msdyn_intentattributes({msdyn_intentattributeid}) — deleteMsdyn_intentattribute: Delete a msdyn_intentattribute

## msdyn_intentattribute_entity
- GET /msdyn_intentattribute_entities — listMsdyn_intentattribute_entities: List msdyn_intentattribute_entities
- POST /msdyn_intentattribute_entities — createMsdyn_intentattribute_entity: Create a msdyn_intentattribute_entity
- GET /msdyn_intentattribute_entities({msdyn_intentattribute_entityid}) — getMsdyn_intentattribute_entity: Retrieve a msdyn_intentattribute_entity
- PATCH /msdyn_intentattribute_entities({msdyn_intentattribute_entityid}) — updateMsdyn_intentattribute_entity: Update (or upsert) a msdyn_intentattribute_entity
- DELETE /msdyn_intentattribute_entities({msdyn_intentattribute_entityid}) — deleteMsdyn_intentattribute_entity: Delete a msdyn_intentattribute_entity

## msdyn_intentattributeset
- GET /msdyn_intentattributesets — listMsdyn_intentattributesets: List msdyn_intentattributesets
- POST /msdyn_intentattributesets — createMsdyn_intentattributeset: Create a msdyn_intentattributeset
- GET /msdyn_intentattributesets({msdyn_intentattributesetid}) — getMsdyn_intentattributeset: Retrieve a msdyn_intentattributeset
- PATCH /msdyn_intentattributesets({msdyn_intentattributesetid}) — updateMsdyn_intentattributeset: Update (or upsert) a msdyn_intentattributeset
- DELETE /msdyn_intentattributesets({msdyn_intentattributesetid}) — deleteMsdyn_intentattributeset: Delete a msdyn_intentattributeset

## msdyn_intentconfig
- GET /msdyn_intentconfigs — listMsdyn_intentconfigs: List msdyn_intentconfigs
- POST /msdyn_intentconfigs — createMsdyn_intentconfig: Create a msdyn_intentconfig
- GET /msdyn_intentconfigs({msdyn_intentconfigid}) — getMsdyn_intentconfig: Retrieve a msdyn_intentconfig
- PATCH /msdyn_intentconfigs({msdyn_intentconfigid}) — updateMsdyn_intentconfig: Update (or upsert) a msdyn_intentconfig
- DELETE /msdyn_intentconfigs({msdyn_intentconfigid}) — deleteMsdyn_intentconfig: Delete a msdyn_intentconfig

## msdyn_intentcontexthistory
- GET /msdyn_intentcontexthistories — listMsdyn_intentcontexthistories: List msdyn_intentcontexthistories
- POST /msdyn_intentcontexthistories — createMsdyn_intentcontexthistory: Create a msdyn_intentcontexthistory
- GET /msdyn_intentcontexthistories({msdyn_intentcontexthistoryid}) — getMsdyn_intentcontexthistory: Retrieve a msdyn_intentcontexthistory
- PATCH /msdyn_intentcontexthistories({msdyn_intentcontexthistoryid}) — updateMsdyn_intentcontexthistory: Update (or upsert) a msdyn_intentcontexthistory
- DELETE /msdyn_intentcontexthistories({msdyn_intentcontexthistoryid}) — deleteMsdyn_intentcontexthistory: Delete a msdyn_intentcontexthistory

## msdyn_intentcoreevaluationjob
- GET /msdyn_intentcoreevaluationjobs — listMsdyn_intentcoreevaluationjobs: List msdyn_intentcoreevaluationjobs
- POST /msdyn_intentcoreevaluationjobs — createMsdyn_intentcoreevaluationjob: Create a msdyn_intentcoreevaluationjob
- GET /msdyn_intentcoreevaluationjobs({msdyn_intentcoreevaluationjobid}) — getMsdyn_intentcoreevaluationjob: Retrieve a msdyn_intentcoreevaluationjob
- PATCH /msdyn_intentcoreevaluationjobs({msdyn_intentcoreevaluationjobid}) — updateMsdyn_intentcoreevaluationjob: Update (or upsert) a msdyn_intentcoreevaluationjob
- DELETE /msdyn_intentcoreevaluationjobs({msdyn_intentcoreevaluationjobid}) — deleteMsdyn_intentcoreevaluationjob: Delete a msdyn_intentcoreevaluationjob

## msdyn_intententity
- GET /msdyn_intententities — listMsdyn_intententities: List msdyn_intententities
- POST /msdyn_intententities — createMsdyn_intententity: Create a msdyn_intententity
- GET /msdyn_intententities({msdyn_intententityid}) — getMsdyn_intententity: Retrieve a msdyn_intententity
- PATCH /msdyn_intententities({msdyn_intententityid}) — updateMsdyn_intententity: Update (or upsert) a msdyn_intententity
- DELETE /msdyn_intententities({msdyn_intententityid}) — deleteMsdyn_intententity: Delete a msdyn_intententity

## msdyn_intententity_backfillstatus
- GET /msdyn_intententity_backfillstatuses — listMsdyn_intententity_backfillstatuses: List msdyn_intententity_backfillstatuses
- POST /msdyn_intententity_backfillstatuses — createMsdyn_intententity_backfillstatus: Create a msdyn_intententity_backfillstatus
- GET /msdyn_intententity_backfillstatuses({msdyn_intententity_backfillstatusid}) — getMsdyn_intententity_backfillstatus: Retrieve a msdyn_intententity_backfillstatus
- PATCH /msdyn_intententity_backfillstatuses({msdyn_intententity_backfillstatusid}) — updateMsdyn_intententity_backfillstatus: Update (or upsert) a msdyn_intententity_backfillstatus
- DELETE /msdyn_intententity_backfillstatuses({msdyn_intententity_backfillstatusid}) — deleteMsdyn_intententity_backfillstatus: Delete a msdyn_intententity_backfillstatus

## msdyn_intentfamily
- GET /msdyn_intentfamilies — listMsdyn_intentfamilies: List msdyn_intentfamilies
- POST /msdyn_intentfamilies — createMsdyn_intentfamily: Create a msdyn_intentfamily
- GET /msdyn_intentfamilies({msdyn_intentfamilyid}) — getMsdyn_intentfamily: Retrieve a msdyn_intentfamily
- PATCH /msdyn_intentfamilies({msdyn_intentfamilyid}) — updateMsdyn_intentfamily: Update (or upsert) a msdyn_intentfamily
- DELETE /msdyn_intentfamilies({msdyn_intentfamilyid}) — deleteMsdyn_intentfamily: Delete a msdyn_intentfamily

## msdyn_intentfamily_adminassignment
- GET /msdyn_intentfamily_adminassignments — listMsdyn_intentfamily_adminassignments: List msdyn_intentfamily_adminassignments
- POST /msdyn_intentfamily_adminassignments — createMsdyn_intentfamily_adminassignment: Create a msdyn_intentfamily_adminassignment
- GET /msdyn_intentfamily_adminassignments({msdyn_intentfamily_adminassignmentid}) — getMsdyn_intentfamily_adminassignment: Retrieve a msdyn_intentfamily_adminassignment
- PATCH /msdyn_intentfamily_adminassignments({msdyn_intentfamily_adminassignmentid}) — updateMsdyn_intentfamily_adminassignment: Update (or upsert) a msdyn_intentfamily_adminassignment
- DELETE /msdyn_intentfamily_adminassignments({msdyn_intentfamily_adminassignmentid}) — deleteMsdyn_intentfamily_adminassignment: Delete a msdyn_intentfamily_adminassignment

## msdyn_intentfamily_emailtemplateconfig
- GET /msdyn_intentfamily_emailtemplateconfigs — listMsdyn_intentfamily_emailtemplateconfigs: List msdyn_intentfamily_emailtemplateconfigs
- POST /msdyn_intentfamily_emailtemplateconfigs — createMsdyn_intentfamily_emailtemplateconfig: Create a msdyn_intentfamily_emailtemplateconfig
- GET /msdyn_intentfamily_emailtemplateconfigs({msdyn_intentfamily_emailtemplateconfigid}) — getMsdyn_intentfamily_emailtemplateconfig: Retrieve a msdyn_intentfamily_emailtemplateconfig
- PATCH /msdyn_intentfamily_emailtemplateconfigs({msdyn_intentfamily_emailtemplateconfigid}) — updateMsdyn_intentfamily_emailtemplateconfig: Update (or upsert) a msdyn_intentfamily_emailtemplateconfig
- DELETE /msdyn_intentfamily_emailtemplateconfigs({msdyn_intentfamily_emailtemplateconfigid}) — deleteMsdyn_intentfamily_emailtemplateconfig: Delete a msdyn_intentfamily_emailtemplateconfig

## msdyn_intentfamilysolutionmap
- GET /msdyn_intentfamilysolutionmaps — listMsdyn_intentfamilysolutionmaps: List msdyn_intentfamilysolutionmaps
- POST /msdyn_intentfamilysolutionmaps — createMsdyn_intentfamilysolutionmap: Create a msdyn_intentfamilysolutionmap
- GET /msdyn_intentfamilysolutionmaps({msdyn_intentfamilysolutionmapid}) — getMsdyn_intentfamilysolutionmap: Retrieve a msdyn_intentfamilysolutionmap
- PATCH /msdyn_intentfamilysolutionmaps({msdyn_intentfamilysolutionmapid}) — updateMsdyn_intentfamilysolutionmap: Update (or upsert) a msdyn_intentfamilysolutionmap
- DELETE /msdyn_intentfamilysolutionmaps({msdyn_intentfamilysolutionmapid}) — deleteMsdyn_intentfamilysolutionmap: Delete a msdyn_intentfamilysolutionmap

## msdyn_intentfeature_configuration
- GET /msdyn_intentfeature_configurations — listMsdyn_intentfeature_configurations: List msdyn_intentfeature_configurations
- POST /msdyn_intentfeature_configurations — createMsdyn_intentfeature_configuration: Create a msdyn_intentfeature_configuration
- GET /msdyn_intentfeature_configurations({msdyn_intentfeature_configurationid}) — getMsdyn_intentfeature_configuration: Retrieve a msdyn_intentfeature_configuration
- PATCH /msdyn_intentfeature_configurations({msdyn_intentfeature_configurationid}) — updateMsdyn_intentfeature_configuration: Update (or upsert) a msdyn_intentfeature_configuration
- DELETE /msdyn_intentfeature_configurations({msdyn_intentfeature_configurationid}) — deleteMsdyn_intentfeature_configuration: Delete a msdyn_intentfeature_configuration

## msdyn_intentgroupcondition
- GET /msdyn_intentgroupconditions — listMsdyn_intentgroupconditions: List msdyn_intentgroupconditions
- POST /msdyn_intentgroupconditions — createMsdyn_intentgroupcondition: Create a msdyn_intentgroupcondition
- GET /msdyn_intentgroupconditions({msdyn_intentgroupconditionid}) — getMsdyn_intentgroupcondition: Retrieve a msdyn_intentgroupcondition
- PATCH /msdyn_intentgroupconditions({msdyn_intentgroupconditionid}) — updateMsdyn_intentgroupcondition: Update (or upsert) a msdyn_intentgroupcondition
- DELETE /msdyn_intentgroupconditions({msdyn_intentgroupconditionid}) — deleteMsdyn_intentgroupcondition: Delete a msdyn_intentgroupcondition

## msdyn_intentharvesting_proposedintent
- GET /msdyn_intentharvesting_proposedintents — listMsdyn_intentharvesting_proposedintents: List msdyn_intentharvesting_proposedintents
- POST /msdyn_intentharvesting_proposedintents — createMsdyn_intentharvesting_proposedintent: Create a msdyn_intentharvesting_proposedintent
- GET /msdyn_intentharvesting_proposedintents({msdyn_intentharvesting_proposedintentid}) — getMsdyn_intentharvesting_proposedintent: Retrieve a msdyn_intentharvesting_proposedintent
- PATCH /msdyn_intentharvesting_proposedintents({msdyn_intentharvesting_proposedintentid}) — updateMsdyn_intentharvesting_proposedintent: Update (or upsert) a msdyn_intentharvesting_proposedintent
- DELETE /msdyn_intentharvesting_proposedintents({msdyn_intentharvesting_proposedintentid}) — deleteMsdyn_intentharvesting_proposedintent: Delete a msdyn_intentharvesting_proposedintent

## msdyn_intentharvesting_runtimeresult
- GET /msdyn_intentharvesting_runtimeresults — listMsdyn_intentharvesting_runtimeresults: List msdyn_intentharvesting_runtimeresults
- POST /msdyn_intentharvesting_runtimeresults — createMsdyn_intentharvesting_runtimeresult: Create a msdyn_intentharvesting_runtimeresult
- GET /msdyn_intentharvesting_runtimeresults({msdyn_intentharvesting_runtimeresultid}) — getMsdyn_intentharvesting_runtimeresult: Retrieve a msdyn_intentharvesting_runtimeresult
- PATCH /msdyn_intentharvesting_runtimeresults({msdyn_intentharvesting_runtimeresultid}) — updateMsdyn_intentharvesting_runtimeresult: Update (or upsert) a msdyn_intentharvesting_runtimeresult
- DELETE /msdyn_intentharvesting_runtimeresults({msdyn_intentharvesting_runtimeresultid}) — deleteMsdyn_intentharvesting_runtimeresult: Delete a msdyn_intentharvesting_runtimeresult

## msdyn_intentmetrics
- GET /msdyn_intentmetricses — listMsdyn_intentmetricses: List msdyn_intentmetricses
- POST /msdyn_intentmetricses — createMsdyn_intentmetrics: Create a msdyn_intentmetrics
- GET /msdyn_intentmetricses({msdyn_intentmetricsid}) — getMsdyn_intentmetrics: Retrieve a msdyn_intentmetrics
- PATCH /msdyn_intentmetricses({msdyn_intentmetricsid}) — updateMsdyn_intentmetrics: Update (or upsert) a msdyn_intentmetrics
- DELETE /msdyn_intentmetricses({msdyn_intentmetricsid}) — deleteMsdyn_intentmetrics: Delete a msdyn_intentmetrics

## msdyn_intentmetrics_aggregate
- GET /msdyn_intentmetrics_aggregates — listMsdyn_intentmetrics_aggregates: List msdyn_intentmetrics_aggregates
- POST /msdyn_intentmetrics_aggregates — createMsdyn_intentmetrics_aggregate: Create a msdyn_intentmetrics_aggregate
- GET /msdyn_intentmetrics_aggregates({msdyn_intentmetrics_aggregateid}) — getMsdyn_intentmetrics_aggregate: Retrieve a msdyn_intentmetrics_aggregate
- PATCH /msdyn_intentmetrics_aggregates({msdyn_intentmetrics_aggregateid}) — updateMsdyn_intentmetrics_aggregate: Update (or upsert) a msdyn_intentmetrics_aggregate
- DELETE /msdyn_intentmetrics_aggregates({msdyn_intentmetrics_aggregateid}) — deleteMsdyn_intentmetrics_aggregate: Delete a msdyn_intentmetrics_aggregate

## msdyn_intentmetrics_jobdata
- GET /msdyn_intentmetrics_jobdatas — listMsdyn_intentmetrics_jobdatas: List msdyn_intentmetrics_jobdatas
- POST /msdyn_intentmetrics_jobdatas — createMsdyn_intentmetrics_jobdata: Create a msdyn_intentmetrics_jobdata
- GET /msdyn_intentmetrics_jobdatas({msdyn_intentmetrics_jobdataid}) — getMsdyn_intentmetrics_jobdata: Retrieve a msdyn_intentmetrics_jobdata
- PATCH /msdyn_intentmetrics_jobdatas({msdyn_intentmetrics_jobdataid}) — updateMsdyn_intentmetrics_jobdata: Update (or upsert) a msdyn_intentmetrics_jobdata
- DELETE /msdyn_intentmetrics_jobdatas({msdyn_intentmetrics_jobdataid}) — deleteMsdyn_intentmetrics_jobdata: Delete a msdyn_intentmetrics_jobdata

## msdyn_intentplaybook
- GET /msdyn_intentplaybooks — listMsdyn_intentplaybooks: List msdyn_intentplaybooks
- POST /msdyn_intentplaybooks — createMsdyn_intentplaybook: Create a msdyn_intentplaybook
- GET /msdyn_intentplaybooks({msdyn_intentplaybookid}) — getMsdyn_intentplaybook: Retrieve a msdyn_intentplaybook
- PATCH /msdyn_intentplaybooks({msdyn_intentplaybookid}) — updateMsdyn_intentplaybook: Update (or upsert) a msdyn_intentplaybook
- DELETE /msdyn_intentplaybooks({msdyn_intentplaybookid}) — deleteMsdyn_intentplaybook: Delete a msdyn_intentplaybook

## msdyn_intentplaybookmap
- GET /msdyn_intentplaybookmaps — listMsdyn_intentplaybookmaps: List msdyn_intentplaybookmaps
- POST /msdyn_intentplaybookmaps — createMsdyn_intentplaybookmap: Create a msdyn_intentplaybookmap
- GET /msdyn_intentplaybookmaps({msdyn_intentplaybookmapid}) — getMsdyn_intentplaybookmap: Retrieve a msdyn_intentplaybookmap
- PATCH /msdyn_intentplaybookmaps({msdyn_intentplaybookmapid}) — updateMsdyn_intentplaybookmap: Update (or upsert) a msdyn_intentplaybookmap
- DELETE /msdyn_intentplaybookmaps({msdyn_intentplaybookmapid}) — deleteMsdyn_intentplaybookmap: Delete a msdyn_intentplaybookmap

## msdyn_intentsolutionmap
- GET /msdyn_intentsolutionmaps — listMsdyn_intentsolutionmaps: List msdyn_intentsolutionmaps
- POST /msdyn_intentsolutionmaps — createMsdyn_intentsolutionmap: Create a msdyn_intentsolutionmap
- GET /msdyn_intentsolutionmaps({msdyn_intentsolutionmapid}) — getMsdyn_intentsolutionmap: Retrieve a msdyn_intentsolutionmap
- PATCH /msdyn_intentsolutionmaps({msdyn_intentsolutionmapid}) — updateMsdyn_intentsolutionmap: Update (or upsert) a msdyn_intentsolutionmap
- DELETE /msdyn_intentsolutionmaps({msdyn_intentsolutionmapid}) — deleteMsdyn_intentsolutionmap: Delete a msdyn_intentsolutionmap

## msdyn_iotalert
- GET /msdyn_iotalerts — listMsdyn_iotalerts: List msdyn_iotalerts
- POST /msdyn_iotalerts — createMsdyn_iotalert: Create a msdyn_iotalert
- GET /msdyn_iotalerts({msdyn_iotalertid}) — getMsdyn_iotalert: Retrieve a msdyn_iotalert
- PATCH /msdyn_iotalerts({msdyn_iotalertid}) — updateMsdyn_iotalert: Update (or upsert) a msdyn_iotalert
- DELETE /msdyn_iotalerts({msdyn_iotalertid}) — deleteMsdyn_iotalert: Delete a msdyn_iotalert

## msdyn_iotdevice
- GET /msdyn_iotdevices — listMsdyn_iotdevices: List msdyn_iotdevices
- POST /msdyn_iotdevices — createMsdyn_iotdevice: Create a msdyn_iotdevice
- GET /msdyn_iotdevices({msdyn_iotdeviceid}) — getMsdyn_iotdevice: Retrieve a msdyn_iotdevice
- PATCH /msdyn_iotdevices({msdyn_iotdeviceid}) — updateMsdyn_iotdevice: Update (or upsert) a msdyn_iotdevice
- DELETE /msdyn_iotdevices({msdyn_iotdeviceid}) — deleteMsdyn_iotdevice: Delete a msdyn_iotdevice

## msdyn_iotdevicecategory
- GET /msdyn_iotdevicecategories — listMsdyn_iotdevicecategories: List msdyn_iotdevicecategories
- POST /msdyn_iotdevicecategories — createMsdyn_iotdevicecategory: Create a msdyn_iotdevicecategory
- GET /msdyn_iotdevicecategories({msdyn_iotdevicecategoryid}) — getMsdyn_iotdevicecategory: Retrieve a msdyn_iotdevicecategory
- PATCH /msdyn_iotdevicecategories({msdyn_iotdevicecategoryid}) — updateMsdyn_iotdevicecategory: Update (or upsert) a msdyn_iotdevicecategory
- DELETE /msdyn_iotdevicecategories({msdyn_iotdevicecategoryid}) — deleteMsdyn_iotdevicecategory: Delete a msdyn_iotdevicecategory

## msdyn_iotdevicecommand
- GET /msdyn_iotdevicecommands — listMsdyn_iotdevicecommands: List msdyn_iotdevicecommands
- POST /msdyn_iotdevicecommands — createMsdyn_iotdevicecommand: Create a msdyn_iotdevicecommand
- GET /msdyn_iotdevicecommands({msdyn_iotdevicecommandid}) — getMsdyn_iotdevicecommand: Retrieve a msdyn_iotdevicecommand
- PATCH /msdyn_iotdevicecommands({msdyn_iotdevicecommandid}) — updateMsdyn_iotdevicecommand: Update (or upsert) a msdyn_iotdevicecommand
- DELETE /msdyn_iotdevicecommands({msdyn_iotdevicecommandid}) — deleteMsdyn_iotdevicecommand: Delete a msdyn_iotdevicecommand

## msdyn_iotdevicecommanddefinition
- GET /msdyn_iotdevicecommanddefinitions — listMsdyn_iotdevicecommanddefinitions: List msdyn_iotdevicecommanddefinitions
- POST /msdyn_iotdevicecommanddefinitions — createMsdyn_iotdevicecommanddefinition: Create a msdyn_iotdevicecommanddefinition
- GET /msdyn_iotdevicecommanddefinitions({msdyn_iotdevicecommanddefinitionid}) — getMsdyn_iotdevicecommanddefinition: Retrieve a msdyn_iotdevicecommanddefinition
- PATCH /msdyn_iotdevicecommanddefinitions({msdyn_iotdevicecommanddefinitionid}) — updateMsdyn_iotdevicecommanddefinition: Update (or upsert) a msdyn_iotdevicecommanddefinition
- DELETE /msdyn_iotdevicecommanddefinitions({msdyn_iotdevicecommanddefinitionid}) — deleteMsdyn_iotdevicecommanddefinition: Delete a msdyn_iotdevicecommanddefinition

## msdyn_iotdevicedatahistory
- GET /msdyn_iotdevicedatahistory — listMsdyn_iotdevicedatahistory: List msdyn_iotdevicedatahistory
- POST /msdyn_iotdevicedatahistory — createMsdyn_iotdevicedatahistory: Create a msdyn_iotdevicedatahistory
- GET /msdyn_iotdevicedatahistory({msdyn_iotdevicedatahistoryid}) — getMsdyn_iotdevicedatahistory: Retrieve a msdyn_iotdevicedatahistory
- PATCH /msdyn_iotdevicedatahistory({msdyn_iotdevicedatahistoryid}) — updateMsdyn_iotdevicedatahistory: Update (or upsert) a msdyn_iotdevicedatahistory
- DELETE /msdyn_iotdevicedatahistory({msdyn_iotdevicedatahistoryid}) — deleteMsdyn_iotdevicedatahistory: Delete a msdyn_iotdevicedatahistory

## msdyn_iotdeviceproperty
- GET /msdyn_iotdeviceproperties — listMsdyn_iotdeviceproperties: List msdyn_iotdeviceproperties
- POST /msdyn_iotdeviceproperties — createMsdyn_iotdeviceproperty: Create a msdyn_iotdeviceproperty
- GET /msdyn_iotdeviceproperties({msdyn_iotdevicepropertyid}) — getMsdyn_iotdeviceproperty: Retrieve a msdyn_iotdeviceproperty
- PATCH /msdyn_iotdeviceproperties({msdyn_iotdevicepropertyid}) — updateMsdyn_iotdeviceproperty: Update (or upsert) a msdyn_iotdeviceproperty
- DELETE /msdyn_iotdeviceproperties({msdyn_iotdevicepropertyid}) — deleteMsdyn_iotdeviceproperty: Delete a msdyn_iotdeviceproperty

## msdyn_iotdeviceregistrationhistory
- GET /msdyn_iotdeviceregistrationhistories — listMsdyn_iotdeviceregistrationhistories: List msdyn_iotdeviceregistrationhistories
- POST /msdyn_iotdeviceregistrationhistories — createMsdyn_iotdeviceregistrationhistory: Create a msdyn_iotdeviceregistrationhistory
- GET /msdyn_iotdeviceregistrationhistories({msdyn_iotdeviceregistrationhistoryid}) — getMsdyn_iotdeviceregistrationhistory: Retrieve a msdyn_iotdeviceregistrationhistory
- PATCH /msdyn_iotdeviceregistrationhistories({msdyn_iotdeviceregistrationhistoryid}) — updateMsdyn_iotdeviceregistrationhistory: Update (or upsert) a msdyn_iotdeviceregistrationhistory
- DELETE /msdyn_iotdeviceregistrationhistories({msdyn_iotdeviceregistrationhistoryid}) — deleteMsdyn_iotdeviceregistrationhistory: Delete a msdyn_iotdeviceregistrationhistory

## msdyn_iotdevicevisualizationconfiguration
- GET /msdyn_iotdevicevisualizationconfigurations — listMsdyn_iotdevicevisualizationconfigurations: List msdyn_iotdevicevisualizationconfigurations
- POST /msdyn_iotdevicevisualizationconfigurations — createMsdyn_iotdevicevisualizationconfiguration: Create a msdyn_iotdevicevisualizationconfiguration
- GET /msdyn_iotdevicevisualizationconfigurations({msdyn_iotdevicevisualizationconfigurationid}) — getMsdyn_iotdevicevisualizationconfiguration: Retrieve a msdyn_iotdevicevisualizationconfiguration
- PATCH /msdyn_iotdevicevisualizationconfigurations({msdyn_iotdevicevisualizationconfigurationid}) — updateMsdyn_iotdevicevisualizationconfiguration: Update (or upsert) a msdyn_iotdevicevisualizationconfiguration
- DELETE /msdyn_iotdevicevisualizationconfigurations({msdyn_iotdevicevisualizationconfigurationid}) — deleteMsdyn_iotdevicevisualizationconfiguration: Delete a msdyn_iotdevicevisualizationconfiguration

## msdyn_iotfieldmapping
- GET /msdyn_iotfieldmappings — listMsdyn_iotfieldmappings: List msdyn_iotfieldmappings
- POST /msdyn_iotfieldmappings — createMsdyn_iotfieldmapping: Create a msdyn_iotfieldmapping
- GET /msdyn_iotfieldmappings({msdyn_iotfieldmappingid}) — getMsdyn_iotfieldmapping: Retrieve a msdyn_iotfieldmapping
- PATCH /msdyn_iotfieldmappings({msdyn_iotfieldmappingid}) — updateMsdyn_iotfieldmapping: Update (or upsert) a msdyn_iotfieldmapping
- DELETE /msdyn_iotfieldmappings({msdyn_iotfieldmappingid}) — deleteMsdyn_iotfieldmapping: Delete a msdyn_iotfieldmapping

## msdyn_iotpropertydefinition
- GET /msdyn_iotpropertydefinitions — listMsdyn_iotpropertydefinitions: List msdyn_iotpropertydefinitions
- POST /msdyn_iotpropertydefinitions — createMsdyn_iotpropertydefinition: Create a msdyn_iotpropertydefinition
- GET /msdyn_iotpropertydefinitions({msdyn_iotpropertydefinitionid}) — getMsdyn_iotpropertydefinition: Retrieve a msdyn_iotpropertydefinition
- PATCH /msdyn_iotpropertydefinitions({msdyn_iotpropertydefinitionid}) — updateMsdyn_iotpropertydefinition: Update (or upsert) a msdyn_iotpropertydefinition
- DELETE /msdyn_iotpropertydefinitions({msdyn_iotpropertydefinitionid}) — deleteMsdyn_iotpropertydefinition: Delete a msdyn_iotpropertydefinition

## msdyn_iotprovider
- GET /msdyn_iotproviders — listMsdyn_iotproviders: List msdyn_iotproviders
- POST /msdyn_iotproviders — createMsdyn_iotprovider: Create a msdyn_iotprovider
- GET /msdyn_iotproviders({msdyn_iotproviderid}) — getMsdyn_iotprovider: Retrieve a msdyn_iotprovider
- PATCH /msdyn_iotproviders({msdyn_iotproviderid}) — updateMsdyn_iotprovider: Update (or upsert) a msdyn_iotprovider
- DELETE /msdyn_iotproviders({msdyn_iotproviderid}) — deleteMsdyn_iotprovider: Delete a msdyn_iotprovider

## msdyn_iotproviderinstance
- GET /msdyn_iotproviderinstances — listMsdyn_iotproviderinstances: List msdyn_iotproviderinstances
- POST /msdyn_iotproviderinstances — createMsdyn_iotproviderinstance: Create a msdyn_iotproviderinstance
- GET /msdyn_iotproviderinstances({msdyn_iotproviderinstanceid}) — getMsdyn_iotproviderinstance: Retrieve a msdyn_iotproviderinstance
- PATCH /msdyn_iotproviderinstances({msdyn_iotproviderinstanceid}) — updateMsdyn_iotproviderinstance: Update (or upsert) a msdyn_iotproviderinstance
- DELETE /msdyn_iotproviderinstances({msdyn_iotproviderinstanceid}) — deleteMsdyn_iotproviderinstance: Delete a msdyn_iotproviderinstance

## msdyn_iotsettings
- GET /msdyn_iotsettingses — listMsdyn_iotsettingses: List msdyn_iotsettingses
- POST /msdyn_iotsettingses — createMsdyn_iotsettings: Create a msdyn_iotsettings
- GET /msdyn_iotsettingses({msdyn_iotsettingsid}) — getMsdyn_iotsettings: Retrieve a msdyn_iotsettings
- PATCH /msdyn_iotsettingses({msdyn_iotsettingsid}) — updateMsdyn_iotsettings: Update (or upsert) a msdyn_iotsettings
- DELETE /msdyn_iotsettingses({msdyn_iotsettingsid}) — deleteMsdyn_iotsettings: Delete a msdyn_iotsettings

## msdyn_iottocaseprocess
- GET /msdyn_iottocaseprocesses — listMsdyn_iottocaseprocesses: List msdyn_iottocaseprocesses
- POST /msdyn_iottocaseprocesses — createMsdyn_iottocaseprocess: Create a msdyn_iottocaseprocess
- GET /msdyn_iottocaseprocesses({businessprocessflowinstanceid}) — getMsdyn_iottocaseprocess: Retrieve a msdyn_iottocaseprocess
- PATCH /msdyn_iottocaseprocesses({businessprocessflowinstanceid}) — updateMsdyn_iottocaseprocess: Update (or upsert) a msdyn_iottocaseprocess
- DELETE /msdyn_iottocaseprocesses({businessprocessflowinstanceid}) — deleteMsdyn_iottocaseprocess: Delete a msdyn_iottocaseprocess

## msdyn_kalanguagesetting
- GET /msdyn_kalanguagesettings — listMsdyn_kalanguagesettings: List msdyn_kalanguagesettings
- POST /msdyn_kalanguagesettings — createMsdyn_kalanguagesetting: Create a msdyn_kalanguagesetting
- GET /msdyn_kalanguagesettings({msdyn_kalanguagesettingid}) — getMsdyn_kalanguagesetting: Retrieve a msdyn_kalanguagesetting
- PATCH /msdyn_kalanguagesettings({msdyn_kalanguagesettingid}) — updateMsdyn_kalanguagesetting: Update (or upsert) a msdyn_kalanguagesetting
- DELETE /msdyn_kalanguagesettings({msdyn_kalanguagesettingid}) — deleteMsdyn_kalanguagesetting: Delete a msdyn_kalanguagesetting

## msdyn_kbattachment
- GET /msdyn_kbattachments — listMsdyn_kbattachments: List msdyn_kbattachments
- POST /msdyn_kbattachments — createMsdyn_kbattachment: Create a msdyn_kbattachment
- GET /msdyn_kbattachments({msdyn_kbattachmentid}) — getMsdyn_kbattachment: Retrieve a msdyn_kbattachment
- PATCH /msdyn_kbattachments({msdyn_kbattachmentid}) — updateMsdyn_kbattachment: Update (or upsert) a msdyn_kbattachment
- DELETE /msdyn_kbattachments({msdyn_kbattachmentid}) — deleteMsdyn_kbattachment: Delete a msdyn_kbattachment

## msdyn_kbenrichment
- GET /msdyn_kbenrichments — listMsdyn_kbenrichments: List msdyn_kbenrichments
- POST /msdyn_kbenrichments — createMsdyn_kbenrichment: Create a msdyn_kbenrichment
- GET /msdyn_kbenrichments({msdyn_kbenrichmentid}) — getMsdyn_kbenrichment: Retrieve a msdyn_kbenrichment
- PATCH /msdyn_kbenrichments({msdyn_kbenrichmentid}) — updateMsdyn_kbenrichment: Update (or upsert) a msdyn_kbenrichment
- DELETE /msdyn_kbenrichments({msdyn_kbenrichmentid}) — deleteMsdyn_kbenrichment: Delete a msdyn_kbenrichment

## msdyn_kbkeywordsdescsuggestionsetting
- GET /msdyn_kbkeywordsdescsuggestionsettings — listMsdyn_kbkeywordsdescsuggestionsettings: List msdyn_kbkeywordsdescsuggestionsettings
- POST /msdyn_kbkeywordsdescsuggestionsettings — createMsdyn_kbkeywordsdescsuggestionsetting: Create a msdyn_kbkeywordsdescsuggestionsetting
- GET /msdyn_kbkeywordsdescsuggestionsettings({msdyn_kbkeywordsdescsuggestionsettingid}) — getMsdyn_kbkeywordsdescsuggestionsetting: Retrieve a msdyn_kbkeywordsdescsuggestionsetting
- PATCH /msdyn_kbkeywordsdescsuggestionsettings({msdyn_kbkeywordsdescsuggestionsettingid}) — updateMsdyn_kbkeywordsdescsuggestionsetting: Update (or upsert) a msdyn_kbkeywordsdescsuggestionsetting
- DELETE /msdyn_kbkeywordsdescsuggestionsettings({msdyn_kbkeywordsdescsuggestionsettingid}) — deleteMsdyn_kbkeywordsdescsuggestionsetting: Delete a msdyn_kbkeywordsdescsuggestionsetting

## msdyn_kmfederatedsearchconfig
- GET /msdyn_kmfederatedsearchconfigs — listMsdyn_kmfederatedsearchconfigs: List msdyn_kmfederatedsearchconfigs
- POST /msdyn_kmfederatedsearchconfigs — createMsdyn_kmfederatedsearchconfig: Create a msdyn_kmfederatedsearchconfig
- GET /msdyn_kmfederatedsearchconfigs({msdyn_kmfederatedsearchconfigid}) — getMsdyn_kmfederatedsearchconfig: Retrieve a msdyn_kmfederatedsearchconfig
- PATCH /msdyn_kmfederatedsearchconfigs({msdyn_kmfederatedsearchconfigid}) — updateMsdyn_kmfederatedsearchconfig: Update (or upsert) a msdyn_kmfederatedsearchconfig
- DELETE /msdyn_kmfederatedsearchconfigs({msdyn_kmfederatedsearchconfigid}) — deleteMsdyn_kmfederatedsearchconfig: Delete a msdyn_kmfederatedsearchconfig

## msdyn_kmpersonalizationsetting
- GET /msdyn_kmpersonalizationsettings — listMsdyn_kmpersonalizationsettings: List msdyn_kmpersonalizationsettings
- POST /msdyn_kmpersonalizationsettings — createMsdyn_kmpersonalizationsetting: Create a msdyn_kmpersonalizationsetting
- GET /msdyn_kmpersonalizationsettings({msdyn_kmpersonalizationsettingid}) — getMsdyn_kmpersonalizationsetting: Retrieve a msdyn_kmpersonalizationsetting
- PATCH /msdyn_kmpersonalizationsettings({msdyn_kmpersonalizationsettingid}) — updateMsdyn_kmpersonalizationsetting: Update (or upsert) a msdyn_kmpersonalizationsetting
- DELETE /msdyn_kmpersonalizationsettings({msdyn_kmpersonalizationsettingid}) — deleteMsdyn_kmpersonalizationsetting: Delete a msdyn_kmpersonalizationsetting

## msdyn_knowledgearticleimage
- GET /msdyn_knowledgearticleimages — listMsdyn_knowledgearticleimages: List msdyn_knowledgearticleimages
- POST /msdyn_knowledgearticleimages — createMsdyn_knowledgearticleimage: Create a msdyn_knowledgearticleimage
- GET /msdyn_knowledgearticleimages({msdyn_knowledgearticleimageid}) — getMsdyn_knowledgearticleimage: Retrieve a msdyn_knowledgearticleimage
- PATCH /msdyn_knowledgearticleimages({msdyn_knowledgearticleimageid}) — updateMsdyn_knowledgearticleimage: Update (or upsert) a msdyn_knowledgearticleimage
- DELETE /msdyn_knowledgearticleimages({msdyn_knowledgearticleimageid}) — deleteMsdyn_knowledgearticleimage: Delete a msdyn_knowledgearticleimage

## msdyn_knowledgearticlesuggestion
- GET /msdyn_knowledgearticlesuggestions — listMsdyn_knowledgearticlesuggestions: List msdyn_knowledgearticlesuggestions
- POST /msdyn_knowledgearticlesuggestions — createMsdyn_knowledgearticlesuggestion: Create a msdyn_knowledgearticlesuggestion
- GET /msdyn_knowledgearticlesuggestions({msdyn_knowledgearticlesuggestionid}) — getMsdyn_knowledgearticlesuggestion: Retrieve a msdyn_knowledgearticlesuggestion
- PATCH /msdyn_knowledgearticlesuggestions({msdyn_knowledgearticlesuggestionid}) — updateMsdyn_knowledgearticlesuggestion: Update (or upsert) a msdyn_knowledgearticlesuggestion
- DELETE /msdyn_knowledgearticlesuggestions({msdyn_knowledgearticlesuggestionid}) — deleteMsdyn_knowledgearticlesuggestion: Delete a msdyn_knowledgearticlesuggestion

## msdyn_knowledgearticlesuggestiondatasource
- GET /msdyn_knowledgearticlesuggestiondatasources — listMsdyn_knowledgearticlesuggestiondatasources: List msdyn_knowledgearticlesuggestiondatasources
- POST /msdyn_knowledgearticlesuggestiondatasources — createMsdyn_knowledgearticlesuggestiondatasource: Create a msdyn_knowledgearticlesuggestiondatasource
- GET /msdyn_knowledgearticlesuggestiondatasources({msdyn_knowledgearticlesuggestiondatasourceid}) — getMsdyn_knowledgearticlesuggestiondatasource: Retrieve a msdyn_knowledgearticlesuggestiondatasource
- PATCH /msdyn_knowledgearticlesuggestiondatasources({msdyn_knowledgearticlesuggestiondatasourceid}) — updateMsdyn_knowledgearticlesuggestiondatasource: Update (or upsert) a msdyn_knowledgearticlesuggestiondatasource
- DELETE /msdyn_knowledgearticlesuggestiondatasources({msdyn_knowledgearticlesuggestiondatasourceid}) — deleteMsdyn_knowledgearticlesuggestiondatasource: Delete a msdyn_knowledgearticlesuggestiondatasource

## msdyn_knowledgearticletemplate
- GET /msdyn_knowledgearticletemplates — listMsdyn_knowledgearticletemplates: List msdyn_knowledgearticletemplates
- POST /msdyn_knowledgearticletemplates — createMsdyn_knowledgearticletemplate: Create a msdyn_knowledgearticletemplate
- GET /msdyn_knowledgearticletemplates({msdyn_knowledgearticletemplateid}) — getMsdyn_knowledgearticletemplate: Retrieve a msdyn_knowledgearticletemplate
- PATCH /msdyn_knowledgearticletemplates({msdyn_knowledgearticletemplateid}) — updateMsdyn_knowledgearticletemplate: Update (or upsert) a msdyn_knowledgearticletemplate
- DELETE /msdyn_knowledgearticletemplates({msdyn_knowledgearticletemplateid}) — deleteMsdyn_knowledgearticletemplate: Delete a msdyn_knowledgearticletemplate

## msdyn_knowledgeassetconfiguration
- GET /msdyn_knowledgeassetconfigurations — listMsdyn_knowledgeassetconfigurations: List msdyn_knowledgeassetconfigurations
- POST /msdyn_knowledgeassetconfigurations — createMsdyn_knowledgeassetconfiguration: Create a msdyn_knowledgeassetconfiguration
- GET /msdyn_knowledgeassetconfigurations({msdyn_knowledgeassetconfigurationid}) — getMsdyn_knowledgeassetconfiguration: Retrieve a msdyn_knowledgeassetconfiguration
- PATCH /msdyn_knowledgeassetconfigurations({msdyn_knowledgeassetconfigurationid}) — updateMsdyn_knowledgeassetconfiguration: Update (or upsert) a msdyn_knowledgeassetconfiguration
- DELETE /msdyn_knowledgeassetconfigurations({msdyn_knowledgeassetconfigurationid}) — deleteMsdyn_knowledgeassetconfiguration: Delete a msdyn_knowledgeassetconfiguration

## msdyn_knowledgeconfiguration
- GET /msdyn_knowledgeconfigurations — listMsdyn_knowledgeconfigurations: List msdyn_knowledgeconfigurations
- POST /msdyn_knowledgeconfigurations — createMsdyn_knowledgeconfiguration: Create a msdyn_knowledgeconfiguration
- GET /msdyn_knowledgeconfigurations({msdyn_knowledgeconfigurationid}) — getMsdyn_knowledgeconfiguration: Retrieve a msdyn_knowledgeconfiguration
- PATCH /msdyn_knowledgeconfigurations({msdyn_knowledgeconfigurationid}) — updateMsdyn_knowledgeconfiguration: Update (or upsert) a msdyn_knowledgeconfiguration
- DELETE /msdyn_knowledgeconfigurations({msdyn_knowledgeconfigurationid}) — deleteMsdyn_knowledgeconfiguration: Delete a msdyn_knowledgeconfiguration

## msdyn_knowledgeharvestjobrecord
- GET /msdyn_knowledgeharvestjobrecords — listMsdyn_knowledgeharvestjobrecords: List msdyn_knowledgeharvestjobrecords
- POST /msdyn_knowledgeharvestjobrecords — createMsdyn_knowledgeharvestjobrecord: Create a msdyn_knowledgeharvestjobrecord
- GET /msdyn_knowledgeharvestjobrecords({msdyn_knowledgeharvestjobrecordid}) — getMsdyn_knowledgeharvestjobrecord: Retrieve a msdyn_knowledgeharvestjobrecord
- PATCH /msdyn_knowledgeharvestjobrecords({msdyn_knowledgeharvestjobrecordid}) — updateMsdyn_knowledgeharvestjobrecord: Update (or upsert) a msdyn_knowledgeharvestjobrecord
- DELETE /msdyn_knowledgeharvestjobrecords({msdyn_knowledgeharvestjobrecordid}) — deleteMsdyn_knowledgeharvestjobrecord: Delete a msdyn_knowledgeharvestjobrecord

## msdyn_knowledgeharvestplan
- GET /msdyn_knowledgeharvestplans — listMsdyn_knowledgeharvestplans: List msdyn_knowledgeharvestplans
- POST /msdyn_knowledgeharvestplans — createMsdyn_knowledgeharvestplan: Create a msdyn_knowledgeharvestplan
- GET /msdyn_knowledgeharvestplans({msdyn_knowledgeharvestplanid}) — getMsdyn_knowledgeharvestplan: Retrieve a msdyn_knowledgeharvestplan
- PATCH /msdyn_knowledgeharvestplans({msdyn_knowledgeharvestplanid}) — updateMsdyn_knowledgeharvestplan: Update (or upsert) a msdyn_knowledgeharvestplan
- DELETE /msdyn_knowledgeharvestplans({msdyn_knowledgeharvestplanid}) — deleteMsdyn_knowledgeharvestplan: Delete a msdyn_knowledgeharvestplan

## msdyn_knowledgeinteractioninsight
- GET /msdyn_knowledgeinteractioninsights — listMsdyn_knowledgeinteractioninsights: List msdyn_knowledgeinteractioninsights
- POST /msdyn_knowledgeinteractioninsights — createMsdyn_knowledgeinteractioninsight: Create a msdyn_knowledgeinteractioninsight
- GET /msdyn_knowledgeinteractioninsights({msdyn_knowledgeinteractioninsightid}) — getMsdyn_knowledgeinteractioninsight: Retrieve a msdyn_knowledgeinteractioninsight
- PATCH /msdyn_knowledgeinteractioninsights({msdyn_knowledgeinteractioninsightid}) — updateMsdyn_knowledgeinteractioninsight: Update (or upsert) a msdyn_knowledgeinteractioninsight
- DELETE /msdyn_knowledgeinteractioninsights({msdyn_knowledgeinteractioninsightid}) — deleteMsdyn_knowledgeinteractioninsight: Delete a msdyn_knowledgeinteractioninsight

## msdyn_knowledgemanagementsetting
- GET /msdyn_knowledgemanagementsettings — listMsdyn_knowledgemanagementsettings: List msdyn_knowledgemanagementsettings
- POST /msdyn_knowledgemanagementsettings — createMsdyn_knowledgemanagementsetting: Create a msdyn_knowledgemanagementsetting
- GET /msdyn_knowledgemanagementsettings({msdyn_knowledgemanagementsettingid}) — getMsdyn_knowledgemanagementsetting: Retrieve a msdyn_knowledgemanagementsetting
- PATCH /msdyn_knowledgemanagementsettings({msdyn_knowledgemanagementsettingid}) — updateMsdyn_knowledgemanagementsetting: Update (or upsert) a msdyn_knowledgemanagementsetting
- DELETE /msdyn_knowledgemanagementsettings({msdyn_knowledgemanagementsettingid}) — deleteMsdyn_knowledgemanagementsetting: Delete a msdyn_knowledgemanagementsetting

## msdyn_knowledgepersonalfilter
- GET /msdyn_knowledgepersonalfilters — listMsdyn_knowledgepersonalfilters: List msdyn_knowledgepersonalfilters
- POST /msdyn_knowledgepersonalfilters — createMsdyn_knowledgepersonalfilter: Create a msdyn_knowledgepersonalfilter
- GET /msdyn_knowledgepersonalfilters({msdyn_knowledgepersonalfilterid}) — getMsdyn_knowledgepersonalfilter: Retrieve a msdyn_knowledgepersonalfilter
- PATCH /msdyn_knowledgepersonalfilters({msdyn_knowledgepersonalfilterid}) — updateMsdyn_knowledgepersonalfilter: Update (or upsert) a msdyn_knowledgepersonalfilter
- DELETE /msdyn_knowledgepersonalfilters({msdyn_knowledgepersonalfilterid}) — deleteMsdyn_knowledgepersonalfilter: Delete a msdyn_knowledgepersonalfilter

## msdyn_knowledgesearchfilter
- GET /msdyn_knowledgesearchfilters — listMsdyn_knowledgesearchfilters: List msdyn_knowledgesearchfilters
- POST /msdyn_knowledgesearchfilters — createMsdyn_knowledgesearchfilter: Create a msdyn_knowledgesearchfilter
- GET /msdyn_knowledgesearchfilters({msdyn_knowledgesearchfilterid}) — getMsdyn_knowledgesearchfilter: Retrieve a msdyn_knowledgesearchfilter
- PATCH /msdyn_knowledgesearchfilters({msdyn_knowledgesearchfilterid}) — updateMsdyn_knowledgesearchfilter: Update (or upsert) a msdyn_knowledgesearchfilter
- DELETE /msdyn_knowledgesearchfilters({msdyn_knowledgesearchfilterid}) — deleteMsdyn_knowledgesearchfilter: Delete a msdyn_knowledgesearchfilter

## msdyn_knowledgesearchinsight
- GET /msdyn_knowledgesearchinsights — listMsdyn_knowledgesearchinsights: List msdyn_knowledgesearchinsights
- POST /msdyn_knowledgesearchinsights — createMsdyn_knowledgesearchinsight: Create a msdyn_knowledgesearchinsight
- GET /msdyn_knowledgesearchinsights({msdyn_knowledgesearchinsightid}) — getMsdyn_knowledgesearchinsight: Retrieve a msdyn_knowledgesearchinsight
- PATCH /msdyn_knowledgesearchinsights({msdyn_knowledgesearchinsightid}) — updateMsdyn_knowledgesearchinsight: Update (or upsert) a msdyn_knowledgesearchinsight
- DELETE /msdyn_knowledgesearchinsights({msdyn_knowledgesearchinsightid}) — deleteMsdyn_knowledgesearchinsight: Delete a msdyn_knowledgesearchinsight

## msdyn_kpieventdata
- GET /msdyn_kpieventsdata — listMsdyn_kpieventsdata: List msdyn_kpieventsdata
- POST /msdyn_kpieventsdata — createMsdyn_kpieventdata: Create a msdyn_kpieventdata
- GET /msdyn_kpieventsdata({msdyn_kpieventdataid}) — getMsdyn_kpieventdata: Retrieve a msdyn_kpieventdata
- PATCH /msdyn_kpieventsdata({msdyn_kpieventdataid}) — updateMsdyn_kpieventdata: Update (or upsert) a msdyn_kpieventdata
- DELETE /msdyn_kpieventsdata({msdyn_kpieventdataid}) — deleteMsdyn_kpieventdata: Delete a msdyn_kpieventdata

## msdyn_kpieventdefinition
- GET /msdyn_kpieventdefinitions — listMsdyn_kpieventdefinitions: List msdyn_kpieventdefinitions
- POST /msdyn_kpieventdefinitions — createMsdyn_kpieventdefinition: Create a msdyn_kpieventdefinition
- GET /msdyn_kpieventdefinitions({msdyn_kpieventdefinitionid}) — getMsdyn_kpieventdefinition: Retrieve a msdyn_kpieventdefinition
- PATCH /msdyn_kpieventdefinitions({msdyn_kpieventdefinitionid}) — updateMsdyn_kpieventdefinition: Update (or upsert) a msdyn_kpieventdefinition
- DELETE /msdyn_kpieventdefinitions({msdyn_kpieventdefinitionid}) — deleteMsdyn_kpieventdefinition: Delete a msdyn_kpieventdefinition

## msdyn_language
- GET /msdyn_languages — listMsdyn_languages: List msdyn_languages
- POST /msdyn_languages — createMsdyn_language: Create a msdyn_language
- GET /msdyn_languages({msdyn_languageid}) — getMsdyn_language: Retrieve a msdyn_language
- PATCH /msdyn_languages({msdyn_languageid}) — updateMsdyn_language: Update (or upsert) a msdyn_language
- DELETE /msdyn_languages({msdyn_languageid}) — deleteMsdyn_language: Delete a msdyn_language

## msdyn_lastagent
- GET /msdyn_lastagents — listMsdyn_lastagents: List msdyn_lastagents
- POST /msdyn_lastagents — createMsdyn_lastagent: Create a msdyn_lastagent
- GET /msdyn_lastagents({msdyn_lastagentid}) — getMsdyn_lastagent: Retrieve a msdyn_lastagent
- PATCH /msdyn_lastagents({msdyn_lastagentid}) — updateMsdyn_lastagent: Update (or upsert) a msdyn_lastagent
- DELETE /msdyn_lastagents({msdyn_lastagentid}) — deleteMsdyn_lastagent: Delete a msdyn_lastagent

## msdyn_lastmessageinfo
- GET /msdyn_lastmessageinfos — listMsdyn_lastmessageinfos: List msdyn_lastmessageinfos
- POST /msdyn_lastmessageinfos — createMsdyn_lastmessageinfo: Create a msdyn_lastmessageinfo
- GET /msdyn_lastmessageinfos({msdyn_lastmessageinfoid}) — getMsdyn_lastmessageinfo: Retrieve a msdyn_lastmessageinfo
- PATCH /msdyn_lastmessageinfos({msdyn_lastmessageinfoid}) — updateMsdyn_lastmessageinfo: Update (or upsert) a msdyn_lastmessageinfo
- DELETE /msdyn_lastmessageinfos({msdyn_lastmessageinfoid}) — deleteMsdyn_lastmessageinfo: Delete a msdyn_lastmessageinfo

## msdyn_leadagentresult
- GET /msdyn_leadagentresults — listMsdyn_leadagentresults: List msdyn_leadagentresults
- POST /msdyn_leadagentresults — createMsdyn_leadagentresult: Create a msdyn_leadagentresult
- GET /msdyn_leadagentresults({msdyn_leadagentresultid}) — getMsdyn_leadagentresult: Retrieve a msdyn_leadagentresult
- PATCH /msdyn_leadagentresults({msdyn_leadagentresultid}) — updateMsdyn_leadagentresult: Update (or upsert) a msdyn_leadagentresult
- DELETE /msdyn_leadagentresults({msdyn_leadagentresultid}) — deleteMsdyn_leadagentresult: Delete a msdyn_leadagentresult

## msdyn_leaddelinkresult
- GET /msdyn_leaddelinkresults — listMsdyn_leaddelinkresults: List msdyn_leaddelinkresults
- POST /msdyn_leaddelinkresults — createMsdyn_leaddelinkresult: Create a msdyn_leaddelinkresult
- GET /msdyn_leaddelinkresults({msdyn_leaddelinkresultid}) — getMsdyn_leaddelinkresult: Retrieve a msdyn_leaddelinkresult
- PATCH /msdyn_leaddelinkresults({msdyn_leaddelinkresultid}) — updateMsdyn_leaddelinkresult: Update (or upsert) a msdyn_leaddelinkresult
- DELETE /msdyn_leaddelinkresults({msdyn_leaddelinkresultid}) — deleteMsdyn_leaddelinkresult: Delete a msdyn_leaddelinkresult

## msdyn_leademailextension
- GET /msdyn_leademailextensions — listMsdyn_leademailextensions: List msdyn_leademailextensions
- POST /msdyn_leademailextensions — createMsdyn_leademailextension: Create a msdyn_leademailextension
- GET /msdyn_leademailextensions({msdyn_leademailextensionid}) — getMsdyn_leademailextension: Retrieve a msdyn_leademailextension
- PATCH /msdyn_leademailextensions({msdyn_leademailextensionid}) — updateMsdyn_leademailextension: Update (or upsert) a msdyn_leademailextension
- DELETE /msdyn_leademailextensions({msdyn_leademailextensionid}) — deleteMsdyn_leademailextension: Delete a msdyn_leademailextension

## msdyn_leadhygienesetting
- GET /msdyn_leadhygienesettings — listMsdyn_leadhygienesettings: List msdyn_leadhygienesettings
- POST /msdyn_leadhygienesettings — createMsdyn_leadhygienesetting: Create a msdyn_leadhygienesetting
- GET /msdyn_leadhygienesettings({msdyn_leadhygienesettingid}) — getMsdyn_leadhygienesetting: Retrieve a msdyn_leadhygienesetting
- PATCH /msdyn_leadhygienesettings({msdyn_leadhygienesettingid}) — updateMsdyn_leadhygienesetting: Update (or upsert) a msdyn_leadhygienesetting
- DELETE /msdyn_leadhygienesettings({msdyn_leadhygienesettingid}) — deleteMsdyn_leadhygienesetting: Delete a msdyn_leadhygienesetting

## msdyn_leadintelligenceinsight
- GET /msdyn_leadintelligenceinsights — listMsdyn_leadintelligenceinsights: List msdyn_leadintelligenceinsights
- POST /msdyn_leadintelligenceinsights — createMsdyn_leadintelligenceinsight: Create a msdyn_leadintelligenceinsight
- GET /msdyn_leadintelligenceinsights({msdyn_leadintelligenceinsightid}) — getMsdyn_leadintelligenceinsight: Retrieve a msdyn_leadintelligenceinsight
- PATCH /msdyn_leadintelligenceinsights({msdyn_leadintelligenceinsightid}) — updateMsdyn_leadintelligenceinsight: Update (or upsert) a msdyn_leadintelligenceinsight
- DELETE /msdyn_leadintelligenceinsights({msdyn_leadintelligenceinsightid}) — deleteMsdyn_leadintelligenceinsight: Delete a msdyn_leadintelligenceinsight

## msdyn_leadintelligenceinsightentitylink
- GET /msdyn_leadintelligenceinsightentitylinks — listMsdyn_leadintelligenceinsightentitylinks: List msdyn_leadintelligenceinsightentitylinks
- POST /msdyn_leadintelligenceinsightentitylinks — createMsdyn_leadintelligenceinsightentitylink: Create a msdyn_leadintelligenceinsightentitylink
- GET /msdyn_leadintelligenceinsightentitylinks({msdyn_leadintelligenceinsightentitylinkid}) — getMsdyn_leadintelligenceinsightentitylink: Retrieve a msdyn_leadintelligenceinsightentitylink
- PATCH /msdyn_leadintelligenceinsightentitylinks({msdyn_leadintelligenceinsightentitylinkid}) — updateMsdyn_leadintelligenceinsightentitylink: Update (or upsert) a msdyn_leadintelligenceinsightentitylink
- DELETE /msdyn_leadintelligenceinsightentitylinks({msdyn_leadintelligenceinsightentitylinkid}) — deleteMsdyn_leadintelligenceinsightentitylink: Delete a msdyn_leadintelligenceinsightentitylink

## msdyn_leadkpiitem
- GET /msdyn_leadkpiitems — listMsdyn_leadkpiitems: List msdyn_leadkpiitems
- POST /msdyn_leadkpiitems — createMsdyn_leadkpiitem: Create a msdyn_leadkpiitem
- GET /msdyn_leadkpiitems({msdyn_leadkpiitemid}) — getMsdyn_leadkpiitem: Retrieve a msdyn_leadkpiitem
- PATCH /msdyn_leadkpiitems({msdyn_leadkpiitemid}) — updateMsdyn_leadkpiitem: Update (or upsert) a msdyn_leadkpiitem
- DELETE /msdyn_leadkpiitems({msdyn_leadkpiitemid}) — deleteMsdyn_leadkpiitem: Delete a msdyn_leadkpiitem

## msdyn_leadmodelconfig
- GET /msdyn_leadmodelconfigs — listMsdyn_leadmodelconfigs: List msdyn_leadmodelconfigs
- POST /msdyn_leadmodelconfigs — createMsdyn_leadmodelconfig: Create a msdyn_leadmodelconfig
- GET /msdyn_leadmodelconfigs({msdyn_leadmodelconfigid}) — getMsdyn_leadmodelconfig: Retrieve a msdyn_leadmodelconfig
- PATCH /msdyn_leadmodelconfigs({msdyn_leadmodelconfigid}) — updateMsdyn_leadmodelconfig: Update (or upsert) a msdyn_leadmodelconfig
- DELETE /msdyn_leadmodelconfigs({msdyn_leadmodelconfigid}) — deleteMsdyn_leadmodelconfig: Delete a msdyn_leadmodelconfig

## msdyn_linkedentityattributevalidity
- GET /msdyn_linkedentityattributevalidiations — listMsdyn_linkedentityattributevalidiations: List msdyn_linkedentityattributevalidiations
- POST /msdyn_linkedentityattributevalidiations — createMsdyn_linkedentityattributevalidity: Create a msdyn_linkedentityattributevalidity
- GET /msdyn_linkedentityattributevalidiations({msdyn_linkedentityattributevalidityid}) — getMsdyn_linkedentityattributevalidity: Retrieve a msdyn_linkedentityattributevalidity
- PATCH /msdyn_linkedentityattributevalidiations({msdyn_linkedentityattributevalidityid}) — updateMsdyn_linkedentityattributevalidity: Update (or upsert) a msdyn_linkedentityattributevalidity
- DELETE /msdyn_linkedentityattributevalidiations({msdyn_linkedentityattributevalidityid}) — deleteMsdyn_linkedentityattributevalidity: Delete a msdyn_linkedentityattributevalidity

## msdyn_liveconversationcountercondition
- GET /msdyn_liveconversationcounterconditions — listMsdyn_liveconversationcounterconditions: List msdyn_liveconversationcounterconditions
- POST /msdyn_liveconversationcounterconditions — createMsdyn_liveconversationcountercondition: Create a msdyn_liveconversationcountercondition
- GET /msdyn_liveconversationcounterconditions({msdyn_liveconversationcounterconditionid}) — getMsdyn_liveconversationcountercondition: Retrieve a msdyn_liveconversationcountercondition
- PATCH /msdyn_liveconversationcounterconditions({msdyn_liveconversationcounterconditionid}) — updateMsdyn_liveconversationcountercondition: Update (or upsert) a msdyn_liveconversationcountercondition
- DELETE /msdyn_liveconversationcounterconditions({msdyn_liveconversationcounterconditionid}) — deleteMsdyn_liveconversationcountercondition: Delete a msdyn_liveconversationcountercondition

## msdyn_liveworkitemevent
- GET /msdyn_liveworkitemevents — listMsdyn_liveworkitemevents: List msdyn_liveworkitemevents
- POST /msdyn_liveworkitemevents — createMsdyn_liveworkitemevent: Create a msdyn_liveworkitemevent
- GET /msdyn_liveworkitemevents({msdyn_liveworkitemeventid}) — getMsdyn_liveworkitemevent: Retrieve a msdyn_liveworkitemevent
- PATCH /msdyn_liveworkitemevents({msdyn_liveworkitemeventid}) — updateMsdyn_liveworkitemevent: Update (or upsert) a msdyn_liveworkitemevent
- DELETE /msdyn_liveworkitemevents({msdyn_liveworkitemeventid}) — deleteMsdyn_liveworkitemevent: Delete a msdyn_liveworkitemevent

## msdyn_liveworkstream
- GET /msdyn_liveworkstreams — listMsdyn_liveworkstreams: List msdyn_liveworkstreams
- POST /msdyn_liveworkstreams — createMsdyn_liveworkstream: Create a msdyn_liveworkstream
- GET /msdyn_liveworkstreams({msdyn_liveworkstreamid}) — getMsdyn_liveworkstream: Retrieve a msdyn_liveworkstream
- PATCH /msdyn_liveworkstreams({msdyn_liveworkstreamid}) — updateMsdyn_liveworkstream: Update (or upsert) a msdyn_liveworkstream
- DELETE /msdyn_liveworkstreams({msdyn_liveworkstreamid}) — deleteMsdyn_liveworkstream: Delete a msdyn_liveworkstream

## msdyn_liveworkstreamcapacityprofile
- GET /msdyn_liveworkstreamcapacityprofiles — listMsdyn_liveworkstreamcapacityprofiles: List msdyn_liveworkstreamcapacityprofiles
- POST /msdyn_liveworkstreamcapacityprofiles — createMsdyn_liveworkstreamcapacityprofile: Create a msdyn_liveworkstreamcapacityprofile
- GET /msdyn_liveworkstreamcapacityprofiles({msdyn_liveworkstreamcapacityprofileid}) — getMsdyn_liveworkstreamcapacityprofile: Retrieve a msdyn_liveworkstreamcapacityprofile
- PATCH /msdyn_liveworkstreamcapacityprofiles({msdyn_liveworkstreamcapacityprofileid}) — updateMsdyn_liveworkstreamcapacityprofile: Update (or upsert) a msdyn_liveworkstreamcapacityprofile
- DELETE /msdyn_liveworkstreamcapacityprofiles({msdyn_liveworkstreamcapacityprofileid}) — deleteMsdyn_liveworkstreamcapacityprofile: Delete a msdyn_liveworkstreamcapacityprofile

## msdyn_locationrecord
- GET /msdyn_locationrecords — listMsdyn_locationrecords: List msdyn_locationrecords
- POST /msdyn_locationrecords — createMsdyn_locationrecord: Create a msdyn_locationrecord
- GET /msdyn_locationrecords({msdyn_locationrecordid}) — getMsdyn_locationrecord: Retrieve a msdyn_locationrecord
- PATCH /msdyn_locationrecords({msdyn_locationrecordid}) — updateMsdyn_locationrecord: Update (or upsert) a msdyn_locationrecord
- DELETE /msdyn_locationrecords({msdyn_locationrecordid}) — deleteMsdyn_locationrecord: Delete a msdyn_locationrecord

## msdyn_locationtemplateassociation
- GET /msdyn_locationtemplateassociations — listMsdyn_locationtemplateassociations: List msdyn_locationtemplateassociations
- POST /msdyn_locationtemplateassociations — createMsdyn_locationtemplateassociation: Create a msdyn_locationtemplateassociation
- GET /msdyn_locationtemplateassociations({msdyn_locationtemplateassociationid}) — getMsdyn_locationtemplateassociation: Retrieve a msdyn_locationtemplateassociation
- PATCH /msdyn_locationtemplateassociations({msdyn_locationtemplateassociationid}) — updateMsdyn_locationtemplateassociation: Update (or upsert) a msdyn_locationtemplateassociation
- DELETE /msdyn_locationtemplateassociations({msdyn_locationtemplateassociationid}) — deleteMsdyn_locationtemplateassociation: Delete a msdyn_locationtemplateassociation

## msdyn_locationtypetemplateassociation
- GET /msdyn_locationtypetemplateassociations — listMsdyn_locationtypetemplateassociations: List msdyn_locationtypetemplateassociations
- POST /msdyn_locationtypetemplateassociations — createMsdyn_locationtypetemplateassociation: Create a msdyn_locationtypetemplateassociation
- GET /msdyn_locationtypetemplateassociations({msdyn_locationtypetemplateassociationid}) — getMsdyn_locationtypetemplateassociation: Retrieve a msdyn_locationtypetemplateassociation
- PATCH /msdyn_locationtypetemplateassociations({msdyn_locationtypetemplateassociationid}) — updateMsdyn_locationtypetemplateassociation: Update (or upsert) a msdyn_locationtypetemplateassociation
- DELETE /msdyn_locationtypetemplateassociations({msdyn_locationtypetemplateassociationid}) — deleteMsdyn_locationtypetemplateassociation: Delete a msdyn_locationtypetemplateassociation

## msdyn_lockstatus
- GET /msdyn_lockstatuses — listMsdyn_lockstatuses: List msdyn_lockstatuses
- POST /msdyn_lockstatuses — createMsdyn_lockstatus: Create a msdyn_lockstatus
- GET /msdyn_lockstatuses({msdyn_lockstatusid}) — getMsdyn_lockstatus: Retrieve a msdyn_lockstatus
- PATCH /msdyn_lockstatuses({msdyn_lockstatusid}) — updateMsdyn_lockstatus: Update (or upsert) a msdyn_lockstatus
- DELETE /msdyn_lockstatuses({msdyn_lockstatusid}) — deleteMsdyn_lockstatus: Delete a msdyn_lockstatus

## msdyn_macrosession
- GET /msdyn_macrosessions — listMsdyn_macrosessions: List msdyn_macrosessions
- POST /msdyn_macrosessions — createMsdyn_macrosession: Create a msdyn_macrosession
- GET /msdyn_macrosessions({msdyn_macrosessionid}) — getMsdyn_macrosession: Retrieve a msdyn_macrosession
- PATCH /msdyn_macrosessions({msdyn_macrosessionid}) — updateMsdyn_macrosession: Update (or upsert) a msdyn_macrosession
- DELETE /msdyn_macrosessions({msdyn_macrosessionid}) — deleteMsdyn_macrosession: Delete a msdyn_macrosession

## msdyn_maskingrule
- GET /msdyn_maskingrules — listMsdyn_maskingrules: List msdyn_maskingrules
- POST /msdyn_maskingrules — createMsdyn_maskingrule: Create a msdyn_maskingrule
- GET /msdyn_maskingrules({msdyn_maskingruleid}) — getMsdyn_maskingrule: Retrieve a msdyn_maskingrule
- PATCH /msdyn_maskingrules({msdyn_maskingruleid}) — updateMsdyn_maskingrule: Update (or upsert) a msdyn_maskingrule
- DELETE /msdyn_maskingrules({msdyn_maskingruleid}) — deleteMsdyn_maskingrule: Delete a msdyn_maskingrule

## msdyn_masterentityroutingconfiguration
- GET /msdyn_masterentityroutingconfigurations — listMsdyn_masterentityroutingconfigurations: List msdyn_masterentityroutingconfigurations
- POST /msdyn_masterentityroutingconfigurations — createMsdyn_masterentityroutingconfiguration: Create a msdyn_masterentityroutingconfiguration
- GET /msdyn_masterentityroutingconfigurations({msdyn_masterentityroutingconfigurationid}) — getMsdyn_masterentityroutingconfiguration: Retrieve a msdyn_masterentityroutingconfiguration
- PATCH /msdyn_masterentityroutingconfigurations({msdyn_masterentityroutingconfigurationid}) — updateMsdyn_masterentityroutingconfiguration: Update (or upsert) a msdyn_masterentityroutingconfiguration
- DELETE /msdyn_masterentityroutingconfigurations({msdyn_masterentityroutingconfigurationid}) — deleteMsdyn_masterentityroutingconfiguration: Delete a msdyn_masterentityroutingconfiguration

## msdyn_matchingcriteria
- GET /msdyn_matchingcriterias — listMsdyn_matchingcriterias: List msdyn_matchingcriterias
- POST /msdyn_matchingcriterias — createMsdyn_matchingcriteria: Create a msdyn_matchingcriteria
- GET /msdyn_matchingcriterias({msdyn_matchingcriteriaid}) — getMsdyn_matchingcriteria: Retrieve a msdyn_matchingcriteria
- PATCH /msdyn_matchingcriterias({msdyn_matchingcriteriaid}) — updateMsdyn_matchingcriteria: Update (or upsert) a msdyn_matchingcriteria
- DELETE /msdyn_matchingcriterias({msdyn_matchingcriteriaid}) — deleteMsdyn_matchingcriteria: Delete a msdyn_matchingcriteria

## msdyn_meetingprepinsight
- GET /msdyn_meetingprepinsights — listMsdyn_meetingprepinsights: List msdyn_meetingprepinsights
- POST /msdyn_meetingprepinsights — createMsdyn_meetingprepinsight: Create a msdyn_meetingprepinsight
- GET /msdyn_meetingprepinsights({msdyn_meetingprepinsightid}) — getMsdyn_meetingprepinsight: Retrieve a msdyn_meetingprepinsight
- PATCH /msdyn_meetingprepinsights({msdyn_meetingprepinsightid}) — updateMsdyn_meetingprepinsight: Update (or upsert) a msdyn_meetingprepinsight
- DELETE /msdyn_meetingprepinsights({msdyn_meetingprepinsightid}) — deleteMsdyn_meetingprepinsight: Delete a msdyn_meetingprepinsight

## msdyn_migrationtracker
- GET /msdyn_migrationtrackers — listMsdyn_migrationtrackers: List msdyn_migrationtrackers
- POST /msdyn_migrationtrackers — createMsdyn_migrationtracker: Create a msdyn_migrationtracker
- GET /msdyn_migrationtrackers({msdyn_migrationtrackerid}) — getMsdyn_migrationtracker: Retrieve a msdyn_migrationtracker
- PATCH /msdyn_migrationtrackers({msdyn_migrationtrackerid}) — updateMsdyn_migrationtracker: Update (or upsert) a msdyn_migrationtracker
- DELETE /msdyn_migrationtrackers({msdyn_migrationtrackerid}) — deleteMsdyn_migrationtracker: Delete a msdyn_migrationtracker

## msdyn_mobileapp
- GET /msdyn_mobileapps — listMsdyn_mobileapps: List msdyn_mobileapps
- POST /msdyn_mobileapps — createMsdyn_mobileapp: Create a msdyn_mobileapp
- GET /msdyn_mobileapps({msdyn_mobileappid}) — getMsdyn_mobileapp: Retrieve a msdyn_mobileapp
- PATCH /msdyn_mobileapps({msdyn_mobileappid}) — updateMsdyn_mobileapp: Update (or upsert) a msdyn_mobileapp
- DELETE /msdyn_mobileapps({msdyn_mobileappid}) — deleteMsdyn_mobileapp: Delete a msdyn_mobileapp

## msdyn_modelpreviewstatus
- GET /msdyn_modelpreviewstatuses — listMsdyn_modelpreviewstatuses: List msdyn_modelpreviewstatuses
- POST /msdyn_modelpreviewstatuses — createMsdyn_modelpreviewstatus: Create a msdyn_modelpreviewstatus
- GET /msdyn_modelpreviewstatuses({msdyn_modelpreviewstatusid}) — getMsdyn_modelpreviewstatus: Retrieve a msdyn_modelpreviewstatus
- PATCH /msdyn_modelpreviewstatuses({msdyn_modelpreviewstatusid}) — updateMsdyn_modelpreviewstatus: Update (or upsert) a msdyn_modelpreviewstatus
- DELETE /msdyn_modelpreviewstatuses({msdyn_modelpreviewstatusid}) — deleteMsdyn_modelpreviewstatus: Delete a msdyn_modelpreviewstatus

## msdyn_modulerundetail
- GET /msdyn_modulerundetails — listMsdyn_modulerundetails: List msdyn_modulerundetails
- POST /msdyn_modulerundetails — createMsdyn_modulerundetail: Create a msdyn_modulerundetail
- GET /msdyn_modulerundetails({msdyn_modulerundetailid}) — getMsdyn_modulerundetail: Retrieve a msdyn_modulerundetail
- PATCH /msdyn_modulerundetails({msdyn_modulerundetailid}) — updateMsdyn_modulerundetail: Update (or upsert) a msdyn_modulerundetail
- DELETE /msdyn_modulerundetails({msdyn_modulerundetailid}) — deleteMsdyn_modulerundetail: Delete a msdyn_modulerundetail

## msdyn_monitor
- GET /msdyn_monitors — listMsdyn_monitors: List msdyn_monitors
- POST /msdyn_monitors — createMsdyn_monitor: Create a msdyn_monitor
- GET /msdyn_monitors({msdyn_monitorid}) — getMsdyn_monitor: Retrieve a msdyn_monitor
- PATCH /msdyn_monitors({msdyn_monitorid}) — updateMsdyn_monitor: Update (or upsert) a msdyn_monitor
- DELETE /msdyn_monitors({msdyn_monitorid}) — deleteMsdyn_monitor: Delete a msdyn_monitor

## msdyn_monitoraction
- GET /msdyn_monitoractions — listMsdyn_monitoractions: List msdyn_monitoractions
- POST /msdyn_monitoractions — createMsdyn_monitoraction: Create a msdyn_monitoraction
- GET /msdyn_monitoractions({msdyn_monitoractionid}) — getMsdyn_monitoraction: Retrieve a msdyn_monitoraction
- PATCH /msdyn_monitoractions({msdyn_monitoractionid}) — updateMsdyn_monitoraction: Update (or upsert) a msdyn_monitoraction
- DELETE /msdyn_monitoractions({msdyn_monitoractionid}) — deleteMsdyn_monitoraction: Delete a msdyn_monitoraction

## msdyn_monitornotificationconfig
- GET /msdyn_monitornotificationconfigs — listMsdyn_monitornotificationconfigs: List msdyn_monitornotificationconfigs
- POST /msdyn_monitornotificationconfigs — createMsdyn_monitornotificationconfig: Create a msdyn_monitornotificationconfig
- GET /msdyn_monitornotificationconfigs({msdyn_monitornotificationconfigid}) — getMsdyn_monitornotificationconfig: Retrieve a msdyn_monitornotificationconfig
- PATCH /msdyn_monitornotificationconfigs({msdyn_monitornotificationconfigid}) — updateMsdyn_monitornotificationconfig: Update (or upsert) a msdyn_monitornotificationconfig
- DELETE /msdyn_monitornotificationconfigs({msdyn_monitornotificationconfigid}) — deleteMsdyn_monitornotificationconfig: Delete a msdyn_monitornotificationconfig

## msdyn_mostcontacted
- GET /msdyn_mostcontacteds — listMsdyn_mostcontacteds: List msdyn_mostcontacteds
- POST /msdyn_mostcontacteds — createMsdyn_mostcontacted: Create a msdyn_mostcontacted
- GET /msdyn_mostcontacteds({msdyn_mostcontactedid}) — getMsdyn_mostcontacted: Retrieve a msdyn_mostcontacted
- PATCH /msdyn_mostcontacteds({msdyn_mostcontactedid}) — updateMsdyn_mostcontacted: Update (or upsert) a msdyn_mostcontacted
- DELETE /msdyn_mostcontacteds({msdyn_mostcontactedid}) — deleteMsdyn_mostcontacted: Delete a msdyn_mostcontacted

## msdyn_mostcontactedby
- GET /msdyn_mostcontactedbies — listMsdyn_mostcontactedbies: List msdyn_mostcontactedbies
- POST /msdyn_mostcontactedbies — createMsdyn_mostcontactedby: Create a msdyn_mostcontactedby
- GET /msdyn_mostcontactedbies({msdyn_mostcontactedbyid}) — getMsdyn_mostcontactedby: Retrieve a msdyn_mostcontactedby
- PATCH /msdyn_mostcontactedbies({msdyn_mostcontactedbyid}) — updateMsdyn_mostcontactedby: Update (or upsert) a msdyn_mostcontactedby
- DELETE /msdyn_mostcontactedbies({msdyn_mostcontactedbyid}) — deleteMsdyn_mostcontactedby: Delete a msdyn_mostcontactedby

## msdyn_nativeextension
- GET /msdyn_nativeextensions — listMsdyn_nativeextensions: List msdyn_nativeextensions
- POST /msdyn_nativeextensions — createMsdyn_nativeextension: Create a msdyn_nativeextension
- GET /msdyn_nativeextensions({msdyn_nativeextensionid}) — getMsdyn_nativeextension: Retrieve a msdyn_nativeextension
- PATCH /msdyn_nativeextensions({msdyn_nativeextensionid}) — updateMsdyn_nativeextension: Update (or upsert) a msdyn_nativeextension
- DELETE /msdyn_nativeextensions({msdyn_nativeextensionid}) — deleteMsdyn_nativeextension: Delete a msdyn_nativeextension

## msdyn_nextaction
- GET /msdyn_nextactions — listMsdyn_nextactions: List msdyn_nextactions
- POST /msdyn_nextactions — createMsdyn_nextaction: Create a msdyn_nextaction
- GET /msdyn_nextactions({msdyn_nextactionid}) — getMsdyn_nextaction: Retrieve a msdyn_nextaction
- PATCH /msdyn_nextactions({msdyn_nextactionid}) — updateMsdyn_nextaction: Update (or upsert) a msdyn_nextaction
- DELETE /msdyn_nextactions({msdyn_nextactionid}) — deleteMsdyn_nextaction: Delete a msdyn_nextaction

## msdyn_nextbestactionsconfig
- GET /msdyn_nextbestactionsconfigs — listMsdyn_nextbestactionsconfigs: List msdyn_nextbestactionsconfigs
- POST /msdyn_nextbestactionsconfigs — createMsdyn_nextbestactionsconfig: Create a msdyn_nextbestactionsconfig
- GET /msdyn_nextbestactionsconfigs({msdyn_nextbestactionsconfigid}) — getMsdyn_nextbestactionsconfig: Retrieve a msdyn_nextbestactionsconfig
- PATCH /msdyn_nextbestactionsconfigs({msdyn_nextbestactionsconfigid}) — updateMsdyn_nextbestactionsconfig: Update (or upsert) a msdyn_nextbestactionsconfig
- DELETE /msdyn_nextbestactionsconfigs({msdyn_nextbestactionsconfigid}) — deleteMsdyn_nextbestactionsconfig: Delete a msdyn_nextbestactionsconfig

## msdyn_nonrelationalds
- GET /msdyn_nonrelationaldses — listMsdyn_nonrelationaldses: List msdyn_nonrelationaldses
- POST /msdyn_nonrelationaldses — createMsdyn_nonrelationalds: Create a msdyn_nonrelationalds
- GET /msdyn_nonrelationaldses({msdyn_nonrelationaldsid}) — getMsdyn_nonrelationalds: Retrieve a msdyn_nonrelationalds
- PATCH /msdyn_nonrelationaldses({msdyn_nonrelationaldsid}) — updateMsdyn_nonrelationalds: Update (or upsert) a msdyn_nonrelationalds
- DELETE /msdyn_nonrelationaldses({msdyn_nonrelationaldsid}) — deleteMsdyn_nonrelationalds: Delete a msdyn_nonrelationalds

## msdyn_notesanalysisconfig
- GET /msdyn_notesanalysisconfigs — listMsdyn_notesanalysisconfigs: List msdyn_notesanalysisconfigs
- POST /msdyn_notesanalysisconfigs — createMsdyn_notesanalysisconfig: Create a msdyn_notesanalysisconfig
- GET /msdyn_notesanalysisconfigs({msdyn_notesanalysisconfigid}) — getMsdyn_notesanalysisconfig: Retrieve a msdyn_notesanalysisconfig
- PATCH /msdyn_notesanalysisconfigs({msdyn_notesanalysisconfigid}) — updateMsdyn_notesanalysisconfig: Update (or upsert) a msdyn_notesanalysisconfig
- DELETE /msdyn_notesanalysisconfigs({msdyn_notesanalysisconfigid}) — deleteMsdyn_notesanalysisconfig: Delete a msdyn_notesanalysisconfig

## msdyn_notificationfield
- GET /msdyn_notificationfields — listMsdyn_notificationfields: List msdyn_notificationfields
- POST /msdyn_notificationfields — createMsdyn_notificationfield: Create a msdyn_notificationfield
- GET /msdyn_notificationfields({msdyn_notificationfieldid}) — getMsdyn_notificationfield: Retrieve a msdyn_notificationfield
- PATCH /msdyn_notificationfields({msdyn_notificationfieldid}) — updateMsdyn_notificationfield: Update (or upsert) a msdyn_notificationfield
- DELETE /msdyn_notificationfields({msdyn_notificationfieldid}) — deleteMsdyn_notificationfield: Delete a msdyn_notificationfield

## msdyn_notificationtemplate
- GET /msdyn_notificationtemplates — listMsdyn_notificationtemplates: List msdyn_notificationtemplates
- POST /msdyn_notificationtemplates — createMsdyn_notificationtemplate: Create a msdyn_notificationtemplate
- GET /msdyn_notificationtemplates({msdyn_notificationtemplateid}) — getMsdyn_notificationtemplate: Retrieve a msdyn_notificationtemplate
- PATCH /msdyn_notificationtemplates({msdyn_notificationtemplateid}) — updateMsdyn_notificationtemplate: Update (or upsert) a msdyn_notificationtemplate
- DELETE /msdyn_notificationtemplates({msdyn_notificationtemplateid}) — deleteMsdyn_notificationtemplate: Delete a msdyn_notificationtemplate

## msdyn_notifyagentbulkactionapiprivilege
- GET /msdyn_notifyagentbulkactionapiprivileges — listMsdyn_notifyagentbulkactionapiprivileges: List msdyn_notifyagentbulkactionapiprivileges
- POST /msdyn_notifyagentbulkactionapiprivileges — createMsdyn_notifyagentbulkactionapiprivilege: Create a msdyn_notifyagentbulkactionapiprivilege
- GET /msdyn_notifyagentbulkactionapiprivileges({msdyn_notifyagentbulkactionapiprivilegeid}) — getMsdyn_notifyagentbulkactionapiprivilege: Retrieve a msdyn_notifyagentbulkactionapiprivilege
- PATCH /msdyn_notifyagentbulkactionapiprivileges({msdyn_notifyagentbulkactionapiprivilegeid}) — updateMsdyn_notifyagentbulkactionapiprivilege: Update (or upsert) a msdyn_notifyagentbulkactionapiprivilege
- DELETE /msdyn_notifyagentbulkactionapiprivileges({msdyn_notifyagentbulkactionapiprivilegeid}) — deleteMsdyn_notifyagentbulkactionapiprivilege: Delete a msdyn_notifyagentbulkactionapiprivilege

## msdyn_oc_geolocationprovider
- GET /msdyn_oc_geolocationproviders — listMsdyn_oc_geolocationproviders: List msdyn_oc_geolocationproviders
- POST /msdyn_oc_geolocationproviders — createMsdyn_oc_geolocationprovider: Create a msdyn_oc_geolocationprovider
- GET /msdyn_oc_geolocationproviders({msdyn_oc_geolocationproviderid}) — getMsdyn_oc_geolocationprovider: Retrieve a msdyn_oc_geolocationprovider
- PATCH /msdyn_oc_geolocationproviders({msdyn_oc_geolocationproviderid}) — updateMsdyn_oc_geolocationprovider: Update (or upsert) a msdyn_oc_geolocationprovider
- DELETE /msdyn_oc_geolocationproviders({msdyn_oc_geolocationproviderid}) — deleteMsdyn_oc_geolocationprovider: Delete a msdyn_oc_geolocationprovider

## msdyn_ocagentassignedcustomapiprivilege
- GET /msdyn_ocagentassignedcustomapiprivileges — listMsdyn_ocagentassignedcustomapiprivileges: List msdyn_ocagentassignedcustomapiprivileges
- POST /msdyn_ocagentassignedcustomapiprivileges — createMsdyn_ocagentassignedcustomapiprivilege: Create a msdyn_ocagentassignedcustomapiprivilege
- GET /msdyn_ocagentassignedcustomapiprivileges({msdyn_ocagentassignedcustomapiprivilegeid}) — getMsdyn_ocagentassignedcustomapiprivilege: Retrieve a msdyn_ocagentassignedcustomapiprivilege
- PATCH /msdyn_ocagentassignedcustomapiprivileges({msdyn_ocagentassignedcustomapiprivilegeid}) — updateMsdyn_ocagentassignedcustomapiprivilege: Update (or upsert) a msdyn_ocagentassignedcustomapiprivilege
- DELETE /msdyn_ocagentassignedcustomapiprivileges({msdyn_ocagentassignedcustomapiprivilegeid}) — deleteMsdyn_ocagentassignedcustomapiprivilege: Delete a msdyn_ocagentassignedcustomapiprivilege

## msdyn_ocautoblockrule
- GET /msdyn_ocautoblockrules — listMsdyn_ocautoblockrules: List msdyn_ocautoblockrules
- POST /msdyn_ocautoblockrules — createMsdyn_ocautoblockrule: Create a msdyn_ocautoblockrule
- GET /msdyn_ocautoblockrules({msdyn_ocautoblockruleid}) — getMsdyn_ocautoblockrule: Retrieve a msdyn_ocautoblockrule
- PATCH /msdyn_ocautoblockrules({msdyn_ocautoblockruleid}) — updateMsdyn_ocautoblockrule: Update (or upsert) a msdyn_ocautoblockrule
- DELETE /msdyn_ocautoblockrules({msdyn_ocautoblockruleid}) — deleteMsdyn_ocautoblockrule: Delete a msdyn_ocautoblockrule

## msdyn_ocautomatedactionrule
- GET /msdyn_ocautomatedactionrules — listMsdyn_ocautomatedactionrules: List msdyn_ocautomatedactionrules
- POST /msdyn_ocautomatedactionrules — createMsdyn_ocautomatedactionrule: Create a msdyn_ocautomatedactionrule
- GET /msdyn_ocautomatedactionrules({msdyn_ocautomatedactionruleid}) — getMsdyn_ocautomatedactionrule: Retrieve a msdyn_ocautomatedactionrule
- PATCH /msdyn_ocautomatedactionrules({msdyn_ocautomatedactionruleid}) — updateMsdyn_ocautomatedactionrule: Update (or upsert) a msdyn_ocautomatedactionrule
- DELETE /msdyn_ocautomatedactionrules({msdyn_ocautomatedactionruleid}) — deleteMsdyn_ocautomatedactionrule: Delete a msdyn_ocautomatedactionrule

## msdyn_ocautomatedactionrulesmapping
- GET /msdyn_ocautomatedactionrulesmappings — listMsdyn_ocautomatedactionrulesmappings: List msdyn_ocautomatedactionrulesmappings
- POST /msdyn_ocautomatedactionrulesmappings — createMsdyn_ocautomatedactionrulesmapping: Create a msdyn_ocautomatedactionrulesmapping
- GET /msdyn_ocautomatedactionrulesmappings({msdyn_ocautomatedactionrulesmappingid}) — getMsdyn_ocautomatedactionrulesmapping: Retrieve a msdyn_ocautomatedactionrulesmapping
- PATCH /msdyn_ocautomatedactionrulesmappings({msdyn_ocautomatedactionrulesmappingid}) — updateMsdyn_ocautomatedactionrulesmapping: Update (or upsert) a msdyn_ocautomatedactionrulesmapping
- DELETE /msdyn_ocautomatedactionrulesmappings({msdyn_ocautomatedactionrulesmappingid}) — deleteMsdyn_ocautomatedactionrulesmapping: Delete a msdyn_ocautomatedactionrulesmapping

## msdyn_ocbotchannelregistration
- GET /msdyn_ocbotchannelregistrations — listMsdyn_ocbotchannelregistrations: List msdyn_ocbotchannelregistrations
- POST /msdyn_ocbotchannelregistrations — createMsdyn_ocbotchannelregistration: Create a msdyn_ocbotchannelregistration
- GET /msdyn_ocbotchannelregistrations({msdyn_ocbotchannelregistrationid}) — getMsdyn_ocbotchannelregistration: Retrieve a msdyn_ocbotchannelregistration
- PATCH /msdyn_ocbotchannelregistrations({msdyn_ocbotchannelregistrationid}) — updateMsdyn_ocbotchannelregistration: Update (or upsert) a msdyn_ocbotchannelregistration
- DELETE /msdyn_ocbotchannelregistrations({msdyn_ocbotchannelregistrationid}) — deleteMsdyn_ocbotchannelregistration: Delete a msdyn_ocbotchannelregistration

## msdyn_ocbotchannelregistrationsecret
- GET /msdyn_ocbotchannelregistrationsecrets — listMsdyn_ocbotchannelregistrationsecrets: List msdyn_ocbotchannelregistrationsecrets
- POST /msdyn_ocbotchannelregistrationsecrets — createMsdyn_ocbotchannelregistrationsecret: Create a msdyn_ocbotchannelregistrationsecret
- GET /msdyn_ocbotchannelregistrationsecrets({msdyn_ocbotchannelregistrationsecretid}) — getMsdyn_ocbotchannelregistrationsecret: Retrieve a msdyn_ocbotchannelregistrationsecret
- PATCH /msdyn_ocbotchannelregistrationsecrets({msdyn_ocbotchannelregistrationsecretid}) — updateMsdyn_ocbotchannelregistrationsecret: Update (or upsert) a msdyn_ocbotchannelregistrationsecret
- DELETE /msdyn_ocbotchannelregistrationsecrets({msdyn_ocbotchannelregistrationsecretid}) — deleteMsdyn_ocbotchannelregistrationsecret: Delete a msdyn_ocbotchannelregistrationsecret

## msdyn_ocbulkaction
- GET /msdyn_ocbulkactions — listMsdyn_ocbulkactions: List msdyn_ocbulkactions
- POST /msdyn_ocbulkactions — createMsdyn_ocbulkaction: Create a msdyn_ocbulkaction
- GET /msdyn_ocbulkactions({msdyn_ocbulkactionid}) — getMsdyn_ocbulkaction: Retrieve a msdyn_ocbulkaction
- PATCH /msdyn_ocbulkactions({msdyn_ocbulkactionid}) — updateMsdyn_ocbulkaction: Update (or upsert) a msdyn_ocbulkaction
- DELETE /msdyn_ocbulkactions({msdyn_ocbulkactionid}) — deleteMsdyn_ocbulkaction: Delete a msdyn_ocbulkaction

## msdyn_occhannelapiconversationprivilege
- GET /msdyn_occhannelapiconversationprivileges — listMsdyn_occhannelapiconversationprivileges: List msdyn_occhannelapiconversationprivileges
- POST /msdyn_occhannelapiconversationprivileges — createMsdyn_occhannelapiconversationprivilege: Create a msdyn_occhannelapiconversationprivilege
- GET /msdyn_occhannelapiconversationprivileges({msdyn_occhannelapiconversationprivilegeid}) — getMsdyn_occhannelapiconversationprivilege: Retrieve a msdyn_occhannelapiconversationprivilege
- PATCH /msdyn_occhannelapiconversationprivileges({msdyn_occhannelapiconversationprivilegeid}) — updateMsdyn_occhannelapiconversationprivilege: Update (or upsert) a msdyn_occhannelapiconversationprivilege
- DELETE /msdyn_occhannelapiconversationprivileges({msdyn_occhannelapiconversationprivilegeid}) — deleteMsdyn_occhannelapiconversationprivilege: Delete a msdyn_occhannelapiconversationprivilege

## msdyn_occhannelapimessageprivilege
- GET /msdyn_occhannelapimessageprivileges — listMsdyn_occhannelapimessageprivileges: List msdyn_occhannelapimessageprivileges
- POST /msdyn_occhannelapimessageprivileges — createMsdyn_occhannelapimessageprivilege: Create a msdyn_occhannelapimessageprivilege
- GET /msdyn_occhannelapimessageprivileges({msdyn_occhannelapimessageprivilegeid}) — getMsdyn_occhannelapimessageprivilege: Retrieve a msdyn_occhannelapimessageprivilege
- PATCH /msdyn_occhannelapimessageprivileges({msdyn_occhannelapimessageprivilegeid}) — updateMsdyn_occhannelapimessageprivilege: Update (or upsert) a msdyn_occhannelapimessageprivilege
- DELETE /msdyn_occhannelapimessageprivileges({msdyn_occhannelapimessageprivilegeid}) — deleteMsdyn_occhannelapimessageprivilege: Delete a msdyn_occhannelapimessageprivilege

## msdyn_occhannelapimethodmapping
- GET /msdyn_occhannelapimethodmappings — listMsdyn_occhannelapimethodmappings: List msdyn_occhannelapimethodmappings
- POST /msdyn_occhannelapimethodmappings — createMsdyn_occhannelapimethodmapping: Create a msdyn_occhannelapimethodmapping
- GET /msdyn_occhannelapimethodmappings({msdyn_occhannelapimethodmappingid}) — getMsdyn_occhannelapimethodmapping: Retrieve a msdyn_occhannelapimethodmapping
- PATCH /msdyn_occhannelapimethodmappings({msdyn_occhannelapimethodmappingid}) — updateMsdyn_occhannelapimethodmapping: Update (or upsert) a msdyn_occhannelapimethodmapping
- DELETE /msdyn_occhannelapimethodmappings({msdyn_occhannelapimethodmappingid}) — deleteMsdyn_occhannelapimethodmapping: Delete a msdyn_occhannelapimethodmapping

## msdyn_occhannelconfiguration
- GET /msdyn_occhannelconfigurations — listMsdyn_occhannelconfigurations: List msdyn_occhannelconfigurations
- POST /msdyn_occhannelconfigurations — createMsdyn_occhannelconfiguration: Create a msdyn_occhannelconfiguration
- GET /msdyn_occhannelconfigurations({msdyn_occhannelconfigurationid}) — getMsdyn_occhannelconfiguration: Retrieve a msdyn_occhannelconfiguration
- PATCH /msdyn_occhannelconfigurations({msdyn_occhannelconfigurationid}) — updateMsdyn_occhannelconfiguration: Update (or upsert) a msdyn_occhannelconfiguration
- DELETE /msdyn_occhannelconfigurations({msdyn_occhannelconfigurationid}) — deleteMsdyn_occhannelconfiguration: Delete a msdyn_occhannelconfiguration

## msdyn_occhannelstateconfiguration
- GET /msdyn_occhannelstateconfigurations — listMsdyn_occhannelstateconfigurations: List msdyn_occhannelstateconfigurations
- POST /msdyn_occhannelstateconfigurations — createMsdyn_occhannelstateconfiguration: Create a msdyn_occhannelstateconfiguration
- GET /msdyn_occhannelstateconfigurations({msdyn_occhannelstateconfigurationid}) — getMsdyn_occhannelstateconfiguration: Retrieve a msdyn_occhannelstateconfiguration
- PATCH /msdyn_occhannelstateconfigurations({msdyn_occhannelstateconfigurationid}) — updateMsdyn_occhannelstateconfiguration: Update (or upsert) a msdyn_occhannelstateconfiguration
- DELETE /msdyn_occhannelstateconfigurations({msdyn_occhannelstateconfigurationid}) — deleteMsdyn_occhannelstateconfiguration: Delete a msdyn_occhannelstateconfiguration

## msdyn_ocdispositioncode
- GET /msdyn_ocdispositioncodes — listMsdyn_ocdispositioncodes: List msdyn_ocdispositioncodes
- POST /msdyn_ocdispositioncodes — createMsdyn_ocdispositioncode: Create a msdyn_ocdispositioncode
- GET /msdyn_ocdispositioncodes({msdyn_ocdispositioncodeid}) — getMsdyn_ocdispositioncode: Retrieve a msdyn_ocdispositioncode
- PATCH /msdyn_ocdispositioncodes({msdyn_ocdispositioncodeid}) — updateMsdyn_ocdispositioncode: Update (or upsert) a msdyn_ocdispositioncode
- DELETE /msdyn_ocdispositioncodes({msdyn_ocdispositioncodeid}) — deleteMsdyn_ocdispositioncode: Delete a msdyn_ocdispositioncode

## msdyn_ocdispositioncode_msdyn_liveworkstream
- GET /msdyn_ocdispositioncode_msdyn_liveworkstreamset — listMsdyn_ocdispositioncode_msdyn_liveworkstreamset: List msdyn_ocdispositioncode_msdyn_liveworkstreamset

## msdyn_ocencryptedmessagesetting
- GET /msdyn_ocencryptedmessagesettings — listMsdyn_ocencryptedmessagesettings: List msdyn_ocencryptedmessagesettings
- POST /msdyn_ocencryptedmessagesettings — createMsdyn_ocencryptedmessagesetting: Create a msdyn_ocencryptedmessagesetting
- GET /msdyn_ocencryptedmessagesettings({msdyn_ocencryptedmessagesettingid}) — getMsdyn_ocencryptedmessagesetting: Retrieve a msdyn_ocencryptedmessagesetting
- PATCH /msdyn_ocencryptedmessagesettings({msdyn_ocencryptedmessagesettingid}) — updateMsdyn_ocencryptedmessagesetting: Update (or upsert) a msdyn_ocencryptedmessagesetting
- DELETE /msdyn_ocencryptedmessagesettings({msdyn_ocencryptedmessagesettingid}) — deleteMsdyn_ocencryptedmessagesetting: Delete a msdyn_ocencryptedmessagesetting

## msdyn_ocexternalcontext
- GET /msdyn_ocexternalcontexts — listMsdyn_ocexternalcontexts: List msdyn_ocexternalcontexts
- POST /msdyn_ocexternalcontexts — createMsdyn_ocexternalcontext: Create a msdyn_ocexternalcontext
- GET /msdyn_ocexternalcontexts({msdyn_ocexternalcontextid}) — getMsdyn_ocexternalcontext: Retrieve a msdyn_ocexternalcontext
- PATCH /msdyn_ocexternalcontexts({msdyn_ocexternalcontextid}) — updateMsdyn_ocexternalcontext: Update (or upsert) a msdyn_ocexternalcontext
- DELETE /msdyn_ocexternalcontexts({msdyn_ocexternalcontextid}) — deleteMsdyn_ocexternalcontext: Delete a msdyn_ocexternalcontext

## msdyn_ocflaggedspam
- GET /msdyn_ocflaggedspams — listMsdyn_ocflaggedspams: List msdyn_ocflaggedspams
- POST /msdyn_ocflaggedspams — createMsdyn_ocflaggedspam: Create a msdyn_ocflaggedspam
- GET /msdyn_ocflaggedspams({msdyn_ocflaggedspamid}) — getMsdyn_ocflaggedspam: Retrieve a msdyn_ocflaggedspam
- PATCH /msdyn_ocflaggedspams({msdyn_ocflaggedspamid}) — updateMsdyn_ocflaggedspam: Update (or upsert) a msdyn_ocflaggedspam
- DELETE /msdyn_ocflaggedspams({msdyn_ocflaggedspamid}) — deleteMsdyn_ocflaggedspam: Delete a msdyn_ocflaggedspam

## msdyn_oclanguage
- GET /msdyn_oclanguages — listMsdyn_oclanguages: List msdyn_oclanguages
- POST /msdyn_oclanguages — createMsdyn_oclanguage: Create a msdyn_oclanguage
- GET /msdyn_oclanguages({msdyn_oclanguageid}) — getMsdyn_oclanguage: Retrieve a msdyn_oclanguage
- PATCH /msdyn_oclanguages({msdyn_oclanguageid}) — updateMsdyn_oclanguage: Update (or upsert) a msdyn_oclanguage
- DELETE /msdyn_oclanguages({msdyn_oclanguageid}) — deleteMsdyn_oclanguage: Delete a msdyn_oclanguage

## msdyn_ocliveworkitem
- GET /msdyn_ocliveworkitems — listMsdyn_ocliveworkitems: List msdyn_ocliveworkitems
- POST /msdyn_ocliveworkitems — createMsdyn_ocliveworkitem: Create a msdyn_ocliveworkitem
- GET /msdyn_ocliveworkitems({activityid}) — getMsdyn_ocliveworkitem: Retrieve a msdyn_ocliveworkitem
- PATCH /msdyn_ocliveworkitems({activityid}) — updateMsdyn_ocliveworkitem: Update (or upsert) a msdyn_ocliveworkitem
- DELETE /msdyn_ocliveworkitems({activityid}) — deleteMsdyn_ocliveworkitem: Delete a msdyn_ocliveworkitem

## msdyn_ocliveworkitemcapacityprofile
- GET /msdyn_ocliveworkitemcapacityprofiles — listMsdyn_ocliveworkitemcapacityprofiles: List msdyn_ocliveworkitemcapacityprofiles
- POST /msdyn_ocliveworkitemcapacityprofiles — createMsdyn_ocliveworkitemcapacityprofile: Create a msdyn_ocliveworkitemcapacityprofile
- GET /msdyn_ocliveworkitemcapacityprofiles({msdyn_ocliveworkitemcapacityprofileid}) — getMsdyn_ocliveworkitemcapacityprofile: Retrieve a msdyn_ocliveworkitemcapacityprofile
- PATCH /msdyn_ocliveworkitemcapacityprofiles({msdyn_ocliveworkitemcapacityprofileid}) — updateMsdyn_ocliveworkitemcapacityprofile: Update (or upsert) a msdyn_ocliveworkitemcapacityprofile
- DELETE /msdyn_ocliveworkitemcapacityprofiles({msdyn_ocliveworkitemcapacityprofileid}) — deleteMsdyn_ocliveworkitemcapacityprofile: Delete a msdyn_ocliveworkitemcapacityprofile

## msdyn_ocliveworkitemcharacteristic
- GET /msdyn_ocliveworkitemcharacteristics — listMsdyn_ocliveworkitemcharacteristics: List msdyn_ocliveworkitemcharacteristics
- POST /msdyn_ocliveworkitemcharacteristics — createMsdyn_ocliveworkitemcharacteristic: Create a msdyn_ocliveworkitemcharacteristic
- GET /msdyn_ocliveworkitemcharacteristics({msdyn_ocliveworkitemcharacteristicid}) — getMsdyn_ocliveworkitemcharacteristic: Retrieve a msdyn_ocliveworkitemcharacteristic
- PATCH /msdyn_ocliveworkitemcharacteristics({msdyn_ocliveworkitemcharacteristicid}) — updateMsdyn_ocliveworkitemcharacteristic: Update (or upsert) a msdyn_ocliveworkitemcharacteristic
- DELETE /msdyn_ocliveworkitemcharacteristics({msdyn_ocliveworkitemcharacteristicid}) — deleteMsdyn_ocliveworkitemcharacteristic: Delete a msdyn_ocliveworkitemcharacteristic

## msdyn_ocliveworkitemcontextitem
- GET /msdyn_ocliveworkitemcontextitems — listMsdyn_ocliveworkitemcontextitems: List msdyn_ocliveworkitemcontextitems
- POST /msdyn_ocliveworkitemcontextitems — createMsdyn_ocliveworkitemcontextitem: Create a msdyn_ocliveworkitemcontextitem
- GET /msdyn_ocliveworkitemcontextitems({msdyn_ocliveworkitemcontextitemid}) — getMsdyn_ocliveworkitemcontextitem: Retrieve a msdyn_ocliveworkitemcontextitem
- PATCH /msdyn_ocliveworkitemcontextitems({msdyn_ocliveworkitemcontextitemid}) — updateMsdyn_ocliveworkitemcontextitem: Update (or upsert) a msdyn_ocliveworkitemcontextitem
- DELETE /msdyn_ocliveworkitemcontextitems({msdyn_ocliveworkitemcontextitemid}) — deleteMsdyn_ocliveworkitemcontextitem: Delete a msdyn_ocliveworkitemcontextitem

## msdyn_ocliveworkitemcontextitemelastic
- GET /msdyn_ocliveworkitemcontextitemelastics — listMsdyn_ocliveworkitemcontextitemelastics: List msdyn_ocliveworkitemcontextitemelastics
- POST /msdyn_ocliveworkitemcontextitemelastics — createMsdyn_ocliveworkitemcontextitemelastic: Create a msdyn_ocliveworkitemcontextitemelastic
- GET /msdyn_ocliveworkitemcontextitemelastics({msdyn_ocliveworkitemcontextitemelasticid}) — getMsdyn_ocliveworkitemcontextitemelastic: Retrieve a msdyn_ocliveworkitemcontextitemelastic
- PATCH /msdyn_ocliveworkitemcontextitemelastics({msdyn_ocliveworkitemcontextitemelasticid}) — updateMsdyn_ocliveworkitemcontextitemelastic: Update (or upsert) a msdyn_ocliveworkitemcontextitemelastic
- DELETE /msdyn_ocliveworkitemcontextitemelastics({msdyn_ocliveworkitemcontextitemelasticid}) — deleteMsdyn_ocliveworkitemcontextitemelastic: Delete a msdyn_ocliveworkitemcontextitemelastic

## msdyn_ocliveworkitemextension
- GET /msdyn_ocliveworkitemextensions — listMsdyn_ocliveworkitemextensions: List msdyn_ocliveworkitemextensions
- POST /msdyn_ocliveworkitemextensions — createMsdyn_ocliveworkitemextension: Create a msdyn_ocliveworkitemextension
- GET /msdyn_ocliveworkitemextensions({msdyn_ocliveworkitemextensionid}) — getMsdyn_ocliveworkitemextension: Retrieve a msdyn_ocliveworkitemextension
- PATCH /msdyn_ocliveworkitemextensions({msdyn_ocliveworkitemextensionid}) — updateMsdyn_ocliveworkitemextension: Update (or upsert) a msdyn_ocliveworkitemextension
- DELETE /msdyn_ocliveworkitemextensions({msdyn_ocliveworkitemextensionid}) — deleteMsdyn_ocliveworkitemextension: Delete a msdyn_ocliveworkitemextension

## msdyn_ocliveworkitemmatchingcriteria
- GET /msdyn_ocliveworkitemmatchingcriterias — listMsdyn_ocliveworkitemmatchingcriterias: List msdyn_ocliveworkitemmatchingcriterias
- POST /msdyn_ocliveworkitemmatchingcriterias — createMsdyn_ocliveworkitemmatchingcriteria: Create a msdyn_ocliveworkitemmatchingcriteria
- GET /msdyn_ocliveworkitemmatchingcriterias({msdyn_ocliveworkitemmatchingcriteriaid}) — getMsdyn_ocliveworkitemmatchingcriteria: Retrieve a msdyn_ocliveworkitemmatchingcriteria
- PATCH /msdyn_ocliveworkitemmatchingcriterias({msdyn_ocliveworkitemmatchingcriteriaid}) — updateMsdyn_ocliveworkitemmatchingcriteria: Update (or upsert) a msdyn_ocliveworkitemmatchingcriteria
- DELETE /msdyn_ocliveworkitemmatchingcriterias({msdyn_ocliveworkitemmatchingcriteriaid}) — deleteMsdyn_ocliveworkitemmatchingcriteria: Delete a msdyn_ocliveworkitemmatchingcriteria

## msdyn_ocliveworkitemsentiment
- GET /msdyn_ocliveworkitemsentiments — listMsdyn_ocliveworkitemsentiments: List msdyn_ocliveworkitemsentiments
- POST /msdyn_ocliveworkitemsentiments — createMsdyn_ocliveworkitemsentiment: Create a msdyn_ocliveworkitemsentiment
- GET /msdyn_ocliveworkitemsentiments({msdyn_ocliveworkitemsentimentid}) — getMsdyn_ocliveworkitemsentiment: Retrieve a msdyn_ocliveworkitemsentiment
- PATCH /msdyn_ocliveworkitemsentiments({msdyn_ocliveworkitemsentimentid}) — updateMsdyn_ocliveworkitemsentiment: Update (or upsert) a msdyn_ocliveworkitemsentiment
- DELETE /msdyn_ocliveworkitemsentiments({msdyn_ocliveworkitemsentimentid}) — deleteMsdyn_ocliveworkitemsentiment: Delete a msdyn_ocliveworkitemsentiment

## msdyn_ocliveworkstreamcontextvariable
- GET /msdyn_ocliveworkstreamcontextvariables — listMsdyn_ocliveworkstreamcontextvariables: List msdyn_ocliveworkstreamcontextvariables
- POST /msdyn_ocliveworkstreamcontextvariables — createMsdyn_ocliveworkstreamcontextvariable: Create a msdyn_ocliveworkstreamcontextvariable
- GET /msdyn_ocliveworkstreamcontextvariables({msdyn_ocliveworkstreamcontextvariableid}) — getMsdyn_ocliveworkstreamcontextvariable: Retrieve a msdyn_ocliveworkstreamcontextvariable
- PATCH /msdyn_ocliveworkstreamcontextvariables({msdyn_ocliveworkstreamcontextvariableid}) — updateMsdyn_ocliveworkstreamcontextvariable: Update (or upsert) a msdyn_ocliveworkstreamcontextvariable
- DELETE /msdyn_ocliveworkstreamcontextvariables({msdyn_ocliveworkstreamcontextvariableid}) — deleteMsdyn_ocliveworkstreamcontextvariable: Delete a msdyn_ocliveworkstreamcontextvariable

## msdyn_oclocalizationdata
- GET /msdyn_oclocalizationdatas — listMsdyn_oclocalizationdatas: List msdyn_oclocalizationdatas
- POST /msdyn_oclocalizationdatas — createMsdyn_oclocalizationdata: Create a msdyn_oclocalizationdata
- GET /msdyn_oclocalizationdatas({msdyn_oclocalizationdataid}) — getMsdyn_oclocalizationdata: Retrieve a msdyn_oclocalizationdata
- PATCH /msdyn_oclocalizationdatas({msdyn_oclocalizationdataid}) — updateMsdyn_oclocalizationdata: Update (or upsert) a msdyn_oclocalizationdata
- DELETE /msdyn_oclocalizationdatas({msdyn_oclocalizationdataid}) — deleteMsdyn_oclocalizationdata: Delete a msdyn_oclocalizationdata

## msdyn_ocmessagemaskingrule
- GET /msdyn_ocmessagemaskingrules — listMsdyn_ocmessagemaskingrules: List msdyn_ocmessagemaskingrules
- POST /msdyn_ocmessagemaskingrules — createMsdyn_ocmessagemaskingrule: Create a msdyn_ocmessagemaskingrule
- GET /msdyn_ocmessagemaskingrules({msdyn_ocmessagemaskingruleid}) — getMsdyn_ocmessagemaskingrule: Retrieve a msdyn_ocmessagemaskingrule
- PATCH /msdyn_ocmessagemaskingrules({msdyn_ocmessagemaskingruleid}) — updateMsdyn_ocmessagemaskingrule: Update (or upsert) a msdyn_ocmessagemaskingrule
- DELETE /msdyn_ocmessagemaskingrules({msdyn_ocmessagemaskingruleid}) — deleteMsdyn_ocmessagemaskingrule: Delete a msdyn_ocmessagemaskingrule

## msdyn_ocmldatamaskingrule
- GET /msdyn_ocmldatamaskingrules — listMsdyn_ocmldatamaskingrules: List msdyn_ocmldatamaskingrules
- POST /msdyn_ocmldatamaskingrules — createMsdyn_ocmldatamaskingrule: Create a msdyn_ocmldatamaskingrule
- GET /msdyn_ocmldatamaskingrules({msdyn_ocmldatamaskingruleid}) — getMsdyn_ocmldatamaskingrule: Retrieve a msdyn_ocmldatamaskingrule
- PATCH /msdyn_ocmldatamaskingrules({msdyn_ocmldatamaskingruleid}) — updateMsdyn_ocmldatamaskingrule: Update (or upsert) a msdyn_ocmldatamaskingrule
- DELETE /msdyn_ocmldatamaskingrules({msdyn_ocmldatamaskingruleid}) — deleteMsdyn_ocmldatamaskingrule: Delete a msdyn_ocmldatamaskingrule

## msdyn_ocpaymentprofile
- GET /msdyn_ocpaymentprofiles — listMsdyn_ocpaymentprofiles: List msdyn_ocpaymentprofiles
- POST /msdyn_ocpaymentprofiles — createMsdyn_ocpaymentprofile: Create a msdyn_ocpaymentprofile
- GET /msdyn_ocpaymentprofiles({msdyn_ocpaymentprofileid}) — getMsdyn_ocpaymentprofile: Retrieve a msdyn_ocpaymentprofile
- PATCH /msdyn_ocpaymentprofiles({msdyn_ocpaymentprofileid}) — updateMsdyn_ocpaymentprofile: Update (or upsert) a msdyn_ocpaymentprofile
- DELETE /msdyn_ocpaymentprofiles({msdyn_ocpaymentprofileid}) — deleteMsdyn_ocpaymentprofile: Delete a msdyn_ocpaymentprofile

## msdyn_ocprovisioningstate
- GET /msdyn_ocprovisioningstates — listMsdyn_ocprovisioningstates: List msdyn_ocprovisioningstates
- POST /msdyn_ocprovisioningstates — createMsdyn_ocprovisioningstate: Create a msdyn_ocprovisioningstate
- GET /msdyn_ocprovisioningstates({msdyn_ocprovisioningstateid}) — getMsdyn_ocprovisioningstate: Retrieve a msdyn_ocprovisioningstate
- PATCH /msdyn_ocprovisioningstates({msdyn_ocprovisioningstateid}) — updateMsdyn_ocprovisioningstate: Update (or upsert) a msdyn_ocprovisioningstate
- DELETE /msdyn_ocprovisioningstates({msdyn_ocprovisioningstateid}) — deleteMsdyn_ocprovisioningstate: Delete a msdyn_ocprovisioningstate

## msdyn_ocrecording
- GET /msdyn_ocrecordings — listMsdyn_ocrecordings: List msdyn_ocrecordings
- POST /msdyn_ocrecordings — createMsdyn_ocrecording: Create a msdyn_ocrecording
- GET /msdyn_ocrecordings({msdyn_ocrecordingid}) — getMsdyn_ocrecording: Retrieve a msdyn_ocrecording
- PATCH /msdyn_ocrecordings({msdyn_ocrecordingid}) — updateMsdyn_ocrecording: Update (or upsert) a msdyn_ocrecording
- DELETE /msdyn_ocrecordings({msdyn_ocrecordingid}) — deleteMsdyn_ocrecording: Delete a msdyn_ocrecording

## msdyn_ocrequest
- GET /msdyn_ocrequests — listMsdyn_ocrequests: List msdyn_ocrequests
- POST /msdyn_ocrequests — createMsdyn_ocrequest: Create a msdyn_ocrequest
- GET /msdyn_ocrequests({msdyn_ocrequestid}) — getMsdyn_ocrequest: Retrieve a msdyn_ocrequest
- PATCH /msdyn_ocrequests({msdyn_ocrequestid}) — updateMsdyn_ocrequest: Update (or upsert) a msdyn_ocrequest
- DELETE /msdyn_ocrequests({msdyn_ocrequestid}) — deleteMsdyn_ocrequest: Delete a msdyn_ocrequest

## msdyn_ocrichobject
- GET /msdyn_ocrichobjects — listMsdyn_ocrichobjects: List msdyn_ocrichobjects
- POST /msdyn_ocrichobjects — createMsdyn_ocrichobject: Create a msdyn_ocrichobject
- GET /msdyn_ocrichobjects({msdyn_ocrichobjectid}) — getMsdyn_ocrichobject: Retrieve a msdyn_ocrichobject
- PATCH /msdyn_ocrichobjects({msdyn_ocrichobjectid}) — updateMsdyn_ocrichobject: Update (or upsert) a msdyn_ocrichobject
- DELETE /msdyn_ocrichobjects({msdyn_ocrichobjectid}) — deleteMsdyn_ocrichobject: Delete a msdyn_ocrichobject

## msdyn_ocrichobjectmap
- GET /msdyn_ocrichobjectmaps — listMsdyn_ocrichobjectmaps: List msdyn_ocrichobjectmaps
- POST /msdyn_ocrichobjectmaps — createMsdyn_ocrichobjectmap: Create a msdyn_ocrichobjectmap
- GET /msdyn_ocrichobjectmaps({msdyn_ocrichobjectmapid}) — getMsdyn_ocrichobjectmap: Retrieve a msdyn_ocrichobjectmap
- PATCH /msdyn_ocrichobjectmaps({msdyn_ocrichobjectmapid}) — updateMsdyn_ocrichobjectmap: Update (or upsert) a msdyn_ocrichobjectmap
- DELETE /msdyn_ocrichobjectmaps({msdyn_ocrichobjectmapid}) — deleteMsdyn_ocrichobjectmap: Delete a msdyn_ocrichobjectmap

## msdyn_ocruleitem
- GET /msdyn_ocruleitems — listMsdyn_ocruleitems: List msdyn_ocruleitems
- POST /msdyn_ocruleitems — createMsdyn_ocruleitem: Create a msdyn_ocruleitem
- GET /msdyn_ocruleitems({msdyn_ocruleitemid}) — getMsdyn_ocruleitem: Retrieve a msdyn_ocruleitem
- PATCH /msdyn_ocruleitems({msdyn_ocruleitemid}) — updateMsdyn_ocruleitem: Update (or upsert) a msdyn_ocruleitem
- DELETE /msdyn_ocruleitems({msdyn_ocruleitemid}) — deleteMsdyn_ocruleitem: Delete a msdyn_ocruleitem

## msdyn_ocsentimentdailytopic
- GET /msdyn_ocsentimentdailytopics — listMsdyn_ocsentimentdailytopics: List msdyn_ocsentimentdailytopics
- POST /msdyn_ocsentimentdailytopics — createMsdyn_ocsentimentdailytopic: Create a msdyn_ocsentimentdailytopic
- GET /msdyn_ocsentimentdailytopics({msdyn_ocsentimentdailytopicid}) — getMsdyn_ocsentimentdailytopic: Retrieve a msdyn_ocsentimentdailytopic
- PATCH /msdyn_ocsentimentdailytopics({msdyn_ocsentimentdailytopicid}) — updateMsdyn_ocsentimentdailytopic: Update (or upsert) a msdyn_ocsentimentdailytopic
- DELETE /msdyn_ocsentimentdailytopics({msdyn_ocsentimentdailytopicid}) — deleteMsdyn_ocsentimentdailytopic: Delete a msdyn_ocsentimentdailytopic

## msdyn_ocsentimentdailytopickeyword
- GET /msdyn_ocsentimentdailytopickeywords — listMsdyn_ocsentimentdailytopickeywords: List msdyn_ocsentimentdailytopickeywords
- POST /msdyn_ocsentimentdailytopickeywords — createMsdyn_ocsentimentdailytopickeyword: Create a msdyn_ocsentimentdailytopickeyword
- GET /msdyn_ocsentimentdailytopickeywords({msdyn_ocsentimentdailytopickeywordid}) — getMsdyn_ocsentimentdailytopickeyword: Retrieve a msdyn_ocsentimentdailytopickeyword
- PATCH /msdyn_ocsentimentdailytopickeywords({msdyn_ocsentimentdailytopickeywordid}) — updateMsdyn_ocsentimentdailytopickeyword: Update (or upsert) a msdyn_ocsentimentdailytopickeyword
- DELETE /msdyn_ocsentimentdailytopickeywords({msdyn_ocsentimentdailytopickeywordid}) — deleteMsdyn_ocsentimentdailytopickeyword: Delete a msdyn_ocsentimentdailytopickeyword

## msdyn_ocsentimentdailytopictrending
- GET /msdyn_ocsentimentdailytopictrendings — listMsdyn_ocsentimentdailytopictrendings: List msdyn_ocsentimentdailytopictrendings
- POST /msdyn_ocsentimentdailytopictrendings — createMsdyn_ocsentimentdailytopictrending: Create a msdyn_ocsentimentdailytopictrending
- GET /msdyn_ocsentimentdailytopictrendings({msdyn_ocsentimentdailytopictrendingid}) — getMsdyn_ocsentimentdailytopictrending: Retrieve a msdyn_ocsentimentdailytopictrending
- PATCH /msdyn_ocsentimentdailytopictrendings({msdyn_ocsentimentdailytopictrendingid}) — updateMsdyn_ocsentimentdailytopictrending: Update (or upsert) a msdyn_ocsentimentdailytopictrending
- DELETE /msdyn_ocsentimentdailytopictrendings({msdyn_ocsentimentdailytopictrendingid}) — deleteMsdyn_ocsentimentdailytopictrending: Delete a msdyn_ocsentimentdailytopictrending

## msdyn_ocsession
- GET /msdyn_ocsessions — listMsdyn_ocsessions: List msdyn_ocsessions
- POST /msdyn_ocsessions — createMsdyn_ocsession: Create a msdyn_ocsession
- GET /msdyn_ocsessions({activityid}) — getMsdyn_ocsession: Retrieve a msdyn_ocsession
- PATCH /msdyn_ocsessions({activityid}) — updateMsdyn_ocsession: Update (or upsert) a msdyn_ocsession
- DELETE /msdyn_ocsessions({activityid}) — deleteMsdyn_ocsession: Delete a msdyn_ocsession

## msdyn_ocsessioncharacteristic
- GET /msdyn_ocsessioncharacteristics — listMsdyn_ocsessioncharacteristics: List msdyn_ocsessioncharacteristics
- POST /msdyn_ocsessioncharacteristics — createMsdyn_ocsessioncharacteristic: Create a msdyn_ocsessioncharacteristic
- GET /msdyn_ocsessioncharacteristics({msdyn_ocsessioncharacteristicid}) — getMsdyn_ocsessioncharacteristic: Retrieve a msdyn_ocsessioncharacteristic
- PATCH /msdyn_ocsessioncharacteristics({msdyn_ocsessioncharacteristicid}) — updateMsdyn_ocsessioncharacteristic: Update (or upsert) a msdyn_ocsessioncharacteristic
- DELETE /msdyn_ocsessioncharacteristics({msdyn_ocsessioncharacteristicid}) — deleteMsdyn_ocsessioncharacteristic: Delete a msdyn_ocsessioncharacteristic

## msdyn_ocsessionparticipantevent
- GET /msdyn_ocsessionparticipantevents — listMsdyn_ocsessionparticipantevents: List msdyn_ocsessionparticipantevents
- POST /msdyn_ocsessionparticipantevents — createMsdyn_ocsessionparticipantevent: Create a msdyn_ocsessionparticipantevent
- GET /msdyn_ocsessionparticipantevents({msdyn_ocsessionparticipanteventid}) — getMsdyn_ocsessionparticipantevent: Retrieve a msdyn_ocsessionparticipantevent
- PATCH /msdyn_ocsessionparticipantevents({msdyn_ocsessionparticipanteventid}) — updateMsdyn_ocsessionparticipantevent: Update (or upsert) a msdyn_ocsessionparticipantevent
- DELETE /msdyn_ocsessionparticipantevents({msdyn_ocsessionparticipanteventid}) — deleteMsdyn_ocsessionparticipantevent: Delete a msdyn_ocsessionparticipantevent

## msdyn_ocsessionsentiment
- GET /msdyn_ocsessionsentiments — listMsdyn_ocsessionsentiments: List msdyn_ocsessionsentiments
- POST /msdyn_ocsessionsentiments — createMsdyn_ocsessionsentiment: Create a msdyn_ocsessionsentiment
- GET /msdyn_ocsessionsentiments({msdyn_ocsessionsentimentid}) — getMsdyn_ocsessionsentiment: Retrieve a msdyn_ocsessionsentiment
- PATCH /msdyn_ocsessionsentiments({msdyn_ocsessionsentimentid}) — updateMsdyn_ocsessionsentiment: Update (or upsert) a msdyn_ocsessionsentiment
- DELETE /msdyn_ocsessionsentiments({msdyn_ocsessionsentimentid}) — deleteMsdyn_ocsessionsentiment: Delete a msdyn_ocsessionsentiment

## msdyn_ocsimltraining
- GET /msdyn_ocsimltrainings — listMsdyn_ocsimltrainings: List msdyn_ocsimltrainings
- POST /msdyn_ocsimltrainings — createMsdyn_ocsimltraining: Create a msdyn_ocsimltraining
- GET /msdyn_ocsimltrainings({msdyn_ocsimltrainingid}) — getMsdyn_ocsimltraining: Retrieve a msdyn_ocsimltraining
- PATCH /msdyn_ocsimltrainings({msdyn_ocsimltrainingid}) — updateMsdyn_ocsimltraining: Update (or upsert) a msdyn_ocsimltraining
- DELETE /msdyn_ocsimltrainings({msdyn_ocsimltrainingid}) — deleteMsdyn_ocsimltraining: Delete a msdyn_ocsimltraining

## msdyn_ocsitdimportconfig
- GET /msdyn_ocsitdimportconfigs — listMsdyn_ocsitdimportconfigs: List msdyn_ocsitdimportconfigs
- POST /msdyn_ocsitdimportconfigs — createMsdyn_ocsitdimportconfig: Create a msdyn_ocsitdimportconfig
- GET /msdyn_ocsitdimportconfigs({msdyn_ocsitdimportconfigid}) — getMsdyn_ocsitdimportconfig: Retrieve a msdyn_ocsitdimportconfig
- PATCH /msdyn_ocsitdimportconfigs({msdyn_ocsitdimportconfigid}) — updateMsdyn_ocsitdimportconfig: Update (or upsert) a msdyn_ocsitdimportconfig
- DELETE /msdyn_ocsitdimportconfigs({msdyn_ocsitdimportconfigid}) — deleteMsdyn_ocsitdimportconfig: Delete a msdyn_ocsitdimportconfig

## msdyn_ocsitdskill
- GET /msdyn_ocsitdskills — listMsdyn_ocsitdskills: List msdyn_ocsitdskills
- POST /msdyn_ocsitdskills — createMsdyn_ocsitdskill: Create a msdyn_ocsitdskill
- GET /msdyn_ocsitdskills({msdyn_ocsitdskillid}) — getMsdyn_ocsitdskill: Retrieve a msdyn_ocsitdskill
- PATCH /msdyn_ocsitdskills({msdyn_ocsitdskillid}) — updateMsdyn_ocsitdskill: Update (or upsert) a msdyn_ocsitdskill
- DELETE /msdyn_ocsitdskills({msdyn_ocsitdskillid}) — deleteMsdyn_ocsitdskill: Delete a msdyn_ocsitdskill

## msdyn_ocsitrainingdata
- GET /msdyn_ocsitrainingdatas — listMsdyn_ocsitrainingdatas: List msdyn_ocsitrainingdatas
- POST /msdyn_ocsitrainingdatas — createMsdyn_ocsitrainingdata: Create a msdyn_ocsitrainingdata
- GET /msdyn_ocsitrainingdatas({msdyn_ocsitrainingdataid}) — getMsdyn_ocsitrainingdata: Retrieve a msdyn_ocsitrainingdata
- PATCH /msdyn_ocsitrainingdatas({msdyn_ocsitrainingdataid}) — updateMsdyn_ocsitrainingdata: Update (or upsert) a msdyn_ocsitrainingdata
- DELETE /msdyn_ocsitrainingdatas({msdyn_ocsitrainingdataid}) — deleteMsdyn_ocsitrainingdata: Delete a msdyn_ocsitrainingdata

## msdyn_ocskillidentmlmodel
- GET /msdyn_ocskillidentmlmodels — listMsdyn_ocskillidentmlmodels: List msdyn_ocskillidentmlmodels
- POST /msdyn_ocskillidentmlmodels — createMsdyn_ocskillidentmlmodel: Create a msdyn_ocskillidentmlmodel
- GET /msdyn_ocskillidentmlmodels({msdyn_ocskillidentmlmodelid}) — getMsdyn_ocskillidentmlmodel: Retrieve a msdyn_ocskillidentmlmodel
- PATCH /msdyn_ocskillidentmlmodels({msdyn_ocskillidentmlmodelid}) — updateMsdyn_ocskillidentmlmodel: Update (or upsert) a msdyn_ocskillidentmlmodel
- DELETE /msdyn_ocskillidentmlmodels({msdyn_ocskillidentmlmodelid}) — deleteMsdyn_ocskillidentmlmodel: Delete a msdyn_ocskillidentmlmodel

## msdyn_ocsystemmessage
- GET /msdyn_ocsystemmessages — listMsdyn_ocsystemmessages: List msdyn_ocsystemmessages
- POST /msdyn_ocsystemmessages — createMsdyn_ocsystemmessage: Create a msdyn_ocsystemmessage
- GET /msdyn_ocsystemmessages({msdyn_ocsystemmessageid}) — getMsdyn_ocsystemmessage: Retrieve a msdyn_ocsystemmessage
- PATCH /msdyn_ocsystemmessages({msdyn_ocsystemmessageid}) — updateMsdyn_ocsystemmessage: Update (or upsert) a msdyn_ocsystemmessage
- DELETE /msdyn_ocsystemmessages({msdyn_ocsystemmessageid}) — deleteMsdyn_ocsystemmessage: Delete a msdyn_ocsystemmessage

## msdyn_octag
- GET /msdyn_octags — listMsdyn_octags: List msdyn_octags
- POST /msdyn_octags — createMsdyn_octag: Create a msdyn_octag
- GET /msdyn_octags({msdyn_octagid}) — getMsdyn_octag: Retrieve a msdyn_octag
- PATCH /msdyn_octags({msdyn_octagid}) — updateMsdyn_octag: Update (or upsert) a msdyn_octag
- DELETE /msdyn_octags({msdyn_octagid}) — deleteMsdyn_octag: Delete a msdyn_octag

## msdyn_ocunredactedannotation
- GET /msdyn_ocunredactedannotations — listMsdyn_ocunredactedannotations: List msdyn_ocunredactedannotations
- POST /msdyn_ocunredactedannotations — createMsdyn_ocunredactedannotation: Create a msdyn_ocunredactedannotation
- GET /msdyn_ocunredactedannotations({msdyn_ocunredactedannotationid}) — getMsdyn_ocunredactedannotation: Retrieve a msdyn_ocunredactedannotation
- PATCH /msdyn_ocunredactedannotations({msdyn_ocunredactedannotationid}) — updateMsdyn_ocunredactedannotation: Update (or upsert) a msdyn_ocunredactedannotation
- DELETE /msdyn_ocunredactedannotations({msdyn_ocunredactedannotationid}) — deleteMsdyn_ocunredactedannotation: Delete a msdyn_ocunredactedannotation

## msdyn_odatav4ds
- GET /msdyn_odatav4ds — listMsdyn_odatav4ds: List msdyn_odatav4ds
- POST /msdyn_odatav4ds — createMsdyn_odatav4ds: Create a msdyn_odatav4ds
- GET /msdyn_odatav4ds({msdyn_odatav4dsid}) — getMsdyn_odatav4ds: Retrieve a msdyn_odatav4ds
- PATCH /msdyn_odatav4ds({msdyn_odatav4dsid}) — updateMsdyn_odatav4ds: Update (or upsert) a msdyn_odatav4ds
- DELETE /msdyn_odatav4ds({msdyn_odatav4dsid}) — deleteMsdyn_odatav4ds: Delete a msdyn_odatav4ds

## msdyn_odosfeaturemetadata
- GET /msdyn_odosfeaturemetadatas — listMsdyn_odosfeaturemetadatas: List msdyn_odosfeaturemetadatas
- POST /msdyn_odosfeaturemetadatas — createMsdyn_odosfeaturemetadata: Create a msdyn_odosfeaturemetadata
- GET /msdyn_odosfeaturemetadatas({msdyn_odosfeaturemetadataid}) — getMsdyn_odosfeaturemetadata: Retrieve a msdyn_odosfeaturemetadata
- PATCH /msdyn_odosfeaturemetadatas({msdyn_odosfeaturemetadataid}) — updateMsdyn_odosfeaturemetadata: Update (or upsert) a msdyn_odosfeaturemetadata
- DELETE /msdyn_odosfeaturemetadatas({msdyn_odosfeaturemetadataid}) — deleteMsdyn_odosfeaturemetadata: Delete a msdyn_odosfeaturemetadata

## msdyn_odosmetadata
- GET /msdyn_odosmetadatas — listMsdyn_odosmetadatas: List msdyn_odosmetadatas
- POST /msdyn_odosmetadatas — createMsdyn_odosmetadata: Create a msdyn_odosmetadata
- GET /msdyn_odosmetadatas({msdyn_odosmetadataid}) — getMsdyn_odosmetadata: Retrieve a msdyn_odosmetadata
- PATCH /msdyn_odosmetadatas({msdyn_odosmetadataid}) — updateMsdyn_odosmetadata: Update (or upsert) a msdyn_odosmetadata
- DELETE /msdyn_odosmetadatas({msdyn_odosmetadataid}) — deleteMsdyn_odosmetadata: Delete a msdyn_odosmetadata

## msdyn_omnichannelconfiguration
- GET /msdyn_omnichannelconfigurations — listMsdyn_omnichannelconfigurations: List msdyn_omnichannelconfigurations
- POST /msdyn_omnichannelconfigurations — createMsdyn_omnichannelconfiguration: Create a msdyn_omnichannelconfiguration
- GET /msdyn_omnichannelconfigurations({msdyn_omnichannelconfigurationid}) — getMsdyn_omnichannelconfiguration: Retrieve a msdyn_omnichannelconfiguration
- PATCH /msdyn_omnichannelconfigurations({msdyn_omnichannelconfigurationid}) — updateMsdyn_omnichannelconfiguration: Update (or upsert) a msdyn_omnichannelconfiguration
- DELETE /msdyn_omnichannelconfigurations({msdyn_omnichannelconfigurationid}) — deleteMsdyn_omnichannelconfiguration: Delete a msdyn_omnichannelconfiguration

## msdyn_omnichannelpersonalization
- GET /msdyn_omnichannelpersonalizations — listMsdyn_omnichannelpersonalizations: List msdyn_omnichannelpersonalizations
- POST /msdyn_omnichannelpersonalizations — createMsdyn_omnichannelpersonalization: Create a msdyn_omnichannelpersonalization
- GET /msdyn_omnichannelpersonalizations({msdyn_omnichannelpersonalizationid}) — getMsdyn_omnichannelpersonalization: Retrieve a msdyn_omnichannelpersonalization
- PATCH /msdyn_omnichannelpersonalizations({msdyn_omnichannelpersonalizationid}) — updateMsdyn_omnichannelpersonalization: Update (or upsert) a msdyn_omnichannelpersonalization
- DELETE /msdyn_omnichannelpersonalizations({msdyn_omnichannelpersonalizationid}) — deleteMsdyn_omnichannelpersonalization: Delete a msdyn_omnichannelpersonalization

## msdyn_omnichannelsyncconfig
- GET /msdyn_omnichannelsyncconfigs — listMsdyn_omnichannelsyncconfigs: List msdyn_omnichannelsyncconfigs
- POST /msdyn_omnichannelsyncconfigs — createMsdyn_omnichannelsyncconfig: Create a msdyn_omnichannelsyncconfig
- GET /msdyn_omnichannelsyncconfigs({msdyn_omnichannelsyncconfigid}) — getMsdyn_omnichannelsyncconfig: Retrieve a msdyn_omnichannelsyncconfig
- PATCH /msdyn_omnichannelsyncconfigs({msdyn_omnichannelsyncconfigid}) — updateMsdyn_omnichannelsyncconfig: Update (or upsert) a msdyn_omnichannelsyncconfig
- DELETE /msdyn_omnichannelsyncconfigs({msdyn_omnichannelsyncconfigid}) — deleteMsdyn_omnichannelsyncconfig: Delete a msdyn_omnichannelsyncconfig

## msdyn_oobaccountresearchresult
- GET /msdyn_oobaccountresearchresults — listMsdyn_oobaccountresearchresults: List msdyn_oobaccountresearchresults
- POST /msdyn_oobaccountresearchresults — createMsdyn_oobaccountresearchresult: Create a msdyn_oobaccountresearchresult
- GET /msdyn_oobaccountresearchresults({msdyn_oobaccountresearchresultid}) — getMsdyn_oobaccountresearchresult: Retrieve a msdyn_oobaccountresearchresult
- PATCH /msdyn_oobaccountresearchresults({msdyn_oobaccountresearchresultid}) — updateMsdyn_oobaccountresearchresult: Update (or upsert) a msdyn_oobaccountresearchresult
- DELETE /msdyn_oobaccountresearchresults({msdyn_oobaccountresearchresultid}) — deleteMsdyn_oobaccountresearchresult: Delete a msdyn_oobaccountresearchresult

## msdyn_operatinghour
- GET /msdyn_operatinghours — listMsdyn_operatinghours: List msdyn_operatinghours
- POST /msdyn_operatinghours — createMsdyn_operatinghour: Create a msdyn_operatinghour
- GET /msdyn_operatinghours({msdyn_operatinghourid}) — getMsdyn_operatinghour: Retrieve a msdyn_operatinghour
- PATCH /msdyn_operatinghours({msdyn_operatinghourid}) — updateMsdyn_operatinghour: Update (or upsert) a msdyn_operatinghour
- DELETE /msdyn_operatinghours({msdyn_operatinghourid}) — deleteMsdyn_operatinghour: Delete a msdyn_operatinghour

## msdyn_opportunityaccountresearchresult
- GET /msdyn_opportunityaccountresearchresults — listMsdyn_opportunityaccountresearchresults: List msdyn_opportunityaccountresearchresults
- POST /msdyn_opportunityaccountresearchresults — createMsdyn_opportunityaccountresearchresult: Create a msdyn_opportunityaccountresearchresult
- GET /msdyn_opportunityaccountresearchresults({msdyn_opportunityaccountresearchresultid}) — getMsdyn_opportunityaccountresearchresult: Retrieve a msdyn_opportunityaccountresearchresult
- PATCH /msdyn_opportunityaccountresearchresults({msdyn_opportunityaccountresearchresultid}) — updateMsdyn_opportunityaccountresearchresult: Update (or upsert) a msdyn_opportunityaccountresearchresult
- DELETE /msdyn_opportunityaccountresearchresults({msdyn_opportunityaccountresearchresultid}) — deleteMsdyn_opportunityaccountresearchresult: Delete a msdyn_opportunityaccountresearchresult

## msdyn_opportunitycompetitorresearchresultcache
- GET /msdyn_opportunitycompetitorresearchresultcaches — listMsdyn_opportunitycompetitorresearchresultcaches: List msdyn_opportunitycompetitorresearchresultcaches
- POST /msdyn_opportunitycompetitorresearchresultcaches — createMsdyn_opportunitycompetitorresearchresultcache: Create a msdyn_opportunitycompetitorresearchresultcache
- GET /msdyn_opportunitycompetitorresearchresultcaches({msdyn_opportunitycompetitorresearchresultcacheid}) — getMsdyn_opportunitycompetitorresearchresultcache: Retrieve a msdyn_opportunitycompetitorresearchresultcache
- PATCH /msdyn_opportunitycompetitorresearchresultcaches({msdyn_opportunitycompetitorresearchresultcacheid}) — updateMsdyn_opportunitycompetitorresearchresultcache: Update (or upsert) a msdyn_opportunitycompetitorresearchresultcache
- DELETE /msdyn_opportunitycompetitorresearchresultcaches({msdyn_opportunitycompetitorresearchresultcacheid}) — deleteMsdyn_opportunitycompetitorresearchresultcache: Delete a msdyn_opportunitycompetitorresearchresultcache

## msdyn_opportunitykpiitem
- GET /msdyn_opportunitykpiitems — listMsdyn_opportunitykpiitems: List msdyn_opportunitykpiitems
- POST /msdyn_opportunitykpiitems — createMsdyn_opportunitykpiitem: Create a msdyn_opportunitykpiitem
- GET /msdyn_opportunitykpiitems({msdyn_opportunitykpiitemid}) — getMsdyn_opportunitykpiitem: Retrieve a msdyn_opportunitykpiitem
- PATCH /msdyn_opportunitykpiitems({msdyn_opportunitykpiitemid}) — updateMsdyn_opportunitykpiitem: Update (or upsert) a msdyn_opportunitykpiitem
- DELETE /msdyn_opportunitykpiitems({msdyn_opportunitykpiitemid}) — deleteMsdyn_opportunitykpiitem: Delete a msdyn_opportunitykpiitem

## msdyn_opportunitymodelconfig
- GET /msdyn_opportunitymodelconfigs — listMsdyn_opportunitymodelconfigs: List msdyn_opportunitymodelconfigs
- POST /msdyn_opportunitymodelconfigs — createMsdyn_opportunitymodelconfig: Create a msdyn_opportunitymodelconfig
- GET /msdyn_opportunitymodelconfigs({msdyn_opportunitymodelconfigid}) — getMsdyn_opportunitymodelconfig: Retrieve a msdyn_opportunitymodelconfig
- PATCH /msdyn_opportunitymodelconfigs({msdyn_opportunitymodelconfigid}) — updateMsdyn_opportunitymodelconfig: Update (or upsert) a msdyn_opportunitymodelconfig
- DELETE /msdyn_opportunitymodelconfigs({msdyn_opportunitymodelconfigid}) — deleteMsdyn_opportunitymodelconfig: Delete a msdyn_opportunitymodelconfig

## msdyn_opportunityrankermapping
- GET /msdyn_opportunityrankermappings — listMsdyn_opportunityrankermappings: List msdyn_opportunityrankermappings
- POST /msdyn_opportunityrankermappings — createMsdyn_opportunityrankermapping: Create a msdyn_opportunityrankermapping
- GET /msdyn_opportunityrankermappings({msdyn_opportunityrankermappingid}) — getMsdyn_opportunityrankermapping: Retrieve a msdyn_opportunityrankermapping
- PATCH /msdyn_opportunityrankermappings({msdyn_opportunityrankermappingid}) — updateMsdyn_opportunityrankermapping: Update (or upsert) a msdyn_opportunityrankermapping
- DELETE /msdyn_opportunityrankermappings({msdyn_opportunityrankermappingid}) — deleteMsdyn_opportunityrankermapping: Delete a msdyn_opportunityrankermapping

## msdyn_opportunityresearchagenttrigger
- GET /msdyn_opportunityresearchagenttriggers — listMsdyn_opportunityresearchagenttriggers: List msdyn_opportunityresearchagenttriggers
- POST /msdyn_opportunityresearchagenttriggers — createMsdyn_opportunityresearchagenttrigger: Create a msdyn_opportunityresearchagenttrigger
- GET /msdyn_opportunityresearchagenttriggers({msdyn_opportunityresearchagenttriggerid}) — getMsdyn_opportunityresearchagenttrigger: Retrieve a msdyn_opportunityresearchagenttrigger
- PATCH /msdyn_opportunityresearchagenttriggers({msdyn_opportunityresearchagenttriggerid}) — updateMsdyn_opportunityresearchagenttrigger: Update (or upsert) a msdyn_opportunityresearchagenttrigger
- DELETE /msdyn_opportunityresearchagenttriggers({msdyn_opportunityresearchagenttriggerid}) — deleteMsdyn_opportunityresearchagenttrigger: Delete a msdyn_opportunityresearchagenttrigger

## msdyn_opportunityresearchindicator
- GET /msdyn_opportunityresearchindicators — listMsdyn_opportunityresearchindicators: List msdyn_opportunityresearchindicators
- POST /msdyn_opportunityresearchindicators — createMsdyn_opportunityresearchindicator: Create a msdyn_opportunityresearchindicator
- GET /msdyn_opportunityresearchindicators({msdyn_opportunityresearchindicatorid}) — getMsdyn_opportunityresearchindicator: Retrieve a msdyn_opportunityresearchindicator
- PATCH /msdyn_opportunityresearchindicators({msdyn_opportunityresearchindicatorid}) — updateMsdyn_opportunityresearchindicator: Update (or upsert) a msdyn_opportunityresearchindicator
- DELETE /msdyn_opportunityresearchindicators({msdyn_opportunityresearchindicatorid}) — deleteMsdyn_opportunityresearchindicator: Delete a msdyn_opportunityresearchindicator

## msdyn_opportunityresearchresult
- GET /msdyn_opportunityresearchresults — listMsdyn_opportunityresearchresults: List msdyn_opportunityresearchresults
- POST /msdyn_opportunityresearchresults — createMsdyn_opportunityresearchresult: Create a msdyn_opportunityresearchresult
- GET /msdyn_opportunityresearchresults({msdyn_opportunityresearchresultid}) — getMsdyn_opportunityresearchresult: Retrieve a msdyn_opportunityresearchresult
- PATCH /msdyn_opportunityresearchresults({msdyn_opportunityresearchresultid}) — updateMsdyn_opportunityresearchresult: Update (or upsert) a msdyn_opportunityresearchresult
- DELETE /msdyn_opportunityresearchresults({msdyn_opportunityresearchresultid}) — deleteMsdyn_opportunityresearchresult: Delete a msdyn_opportunityresearchresult

## msdyn_opportunityresearchuserinteractions
- GET /msdyn_opportunityresearchuserinteractionses — listMsdyn_opportunityresearchuserinteractionses: List msdyn_opportunityresearchuserinteractionses
- POST /msdyn_opportunityresearchuserinteractionses — createMsdyn_opportunityresearchuserinteractions: Create a msdyn_opportunityresearchuserinteractions
- GET /msdyn_opportunityresearchuserinteractionses({msdyn_opportunityresearchuserinteractionsid}) — getMsdyn_opportunityresearchuserinteractions: Retrieve a msdyn_opportunityresearchuserinteractions
- PATCH /msdyn_opportunityresearchuserinteractionses({msdyn_opportunityresearchuserinteractionsid}) — updateMsdyn_opportunityresearchuserinteractions: Update (or upsert) a msdyn_opportunityresearchuserinteractions
- DELETE /msdyn_opportunityresearchuserinteractionses({msdyn_opportunityresearchuserinteractionsid}) — deleteMsdyn_opportunityresearchuserinteractions: Delete a msdyn_opportunityresearchuserinteractions

## msdyn_organizationprompt
- GET /msdyn_organizationprompts — listMsdyn_organizationprompts: List msdyn_organizationprompts
- POST /msdyn_organizationprompts — createMsdyn_organizationprompt: Create a msdyn_organizationprompt
- GET /msdyn_organizationprompts({msdyn_organizationpromptid}) — getMsdyn_organizationprompt: Retrieve a msdyn_organizationprompt
- PATCH /msdyn_organizationprompts({msdyn_organizationpromptid}) — updateMsdyn_organizationprompt: Update (or upsert) a msdyn_organizationprompt
- DELETE /msdyn_organizationprompts({msdyn_organizationpromptid}) — deleteMsdyn_organizationprompt: Delete a msdyn_organizationprompt

## msdyn_organizationsolutionmap
- GET /msdyn_organizationsolutionmaps — listMsdyn_organizationsolutionmaps: List msdyn_organizationsolutionmaps
- POST /msdyn_organizationsolutionmaps — createMsdyn_organizationsolutionmap: Create a msdyn_organizationsolutionmap
- GET /msdyn_organizationsolutionmaps({msdyn_organizationsolutionmapid}) — getMsdyn_organizationsolutionmap: Retrieve a msdyn_organizationsolutionmap
- PATCH /msdyn_organizationsolutionmaps({msdyn_organizationsolutionmapid}) — updateMsdyn_organizationsolutionmap: Update (or upsert) a msdyn_organizationsolutionmap
- DELETE /msdyn_organizationsolutionmaps({msdyn_organizationsolutionmapid}) — deleteMsdyn_organizationsolutionmap: Delete a msdyn_organizationsolutionmap

## msdyn_orgchartnode
- GET /msdyn_orgchartnodes — listMsdyn_orgchartnodes: List msdyn_orgchartnodes
- POST /msdyn_orgchartnodes — createMsdyn_orgchartnode: Create a msdyn_orgchartnode
- GET /msdyn_orgchartnodes({msdyn_orgchartnodeid}) — getMsdyn_orgchartnode: Retrieve a msdyn_orgchartnode
- PATCH /msdyn_orgchartnodes({msdyn_orgchartnodeid}) — updateMsdyn_orgchartnode: Update (or upsert) a msdyn_orgchartnode
- DELETE /msdyn_orgchartnodes({msdyn_orgchartnodeid}) — deleteMsdyn_orgchartnode: Delete a msdyn_orgchartnode

## msdyn_originatingqueue
- GET /msdyn_originatingqueues — listMsdyn_originatingqueues: List msdyn_originatingqueues
- POST /msdyn_originatingqueues — createMsdyn_originatingqueue: Create a msdyn_originatingqueue
- GET /msdyn_originatingqueues({msdyn_originatingqueueid}) — getMsdyn_originatingqueue: Retrieve a msdyn_originatingqueue
- PATCH /msdyn_originatingqueues({msdyn_originatingqueueid}) — updateMsdyn_originatingqueue: Update (or upsert) a msdyn_originatingqueue
- DELETE /msdyn_originatingqueues({msdyn_originatingqueueid}) — deleteMsdyn_originatingqueue: Delete a msdyn_originatingqueue

## msdyn_outreachagentresult
- GET /msdyn_outreachagentresults — listMsdyn_outreachagentresults: List msdyn_outreachagentresults
- POST /msdyn_outreachagentresults — createMsdyn_outreachagentresult: Create a msdyn_outreachagentresult
- GET /msdyn_outreachagentresults({msdyn_outreachagentresultid}) — getMsdyn_outreachagentresult: Retrieve a msdyn_outreachagentresult
- PATCH /msdyn_outreachagentresults({msdyn_outreachagentresultid}) — updateMsdyn_outreachagentresult: Update (or upsert) a msdyn_outreachagentresult
- DELETE /msdyn_outreachagentresults({msdyn_outreachagentresultid}) — deleteMsdyn_outreachagentresult: Delete a msdyn_outreachagentresult

## msdyn_outreachtriggeragent
- GET /msdyn_outreachtriggeragents — listMsdyn_outreachtriggeragents: List msdyn_outreachtriggeragents
- POST /msdyn_outreachtriggeragents — createMsdyn_outreachtriggeragent: Create a msdyn_outreachtriggeragent
- GET /msdyn_outreachtriggeragents({msdyn_outreachtriggeragentid}) — getMsdyn_outreachtriggeragent: Retrieve a msdyn_outreachtriggeragent
- PATCH /msdyn_outreachtriggeragents({msdyn_outreachtriggeragentid}) — updateMsdyn_outreachtriggeragent: Update (or upsert) a msdyn_outreachtriggeragent
- DELETE /msdyn_outreachtriggeragents({msdyn_outreachtriggeragentid}) — deleteMsdyn_outreachtriggeragent: Delete a msdyn_outreachtriggeragent

## msdyn_overflowactionconfig
- GET /msdyn_overflowactionconfigs — listMsdyn_overflowactionconfigs: List msdyn_overflowactionconfigs
- POST /msdyn_overflowactionconfigs — createMsdyn_overflowactionconfig: Create a msdyn_overflowactionconfig
- GET /msdyn_overflowactionconfigs({msdyn_overflowactionconfigid}) — getMsdyn_overflowactionconfig: Retrieve a msdyn_overflowactionconfig
- PATCH /msdyn_overflowactionconfigs({msdyn_overflowactionconfigid}) — updateMsdyn_overflowactionconfig: Update (or upsert) a msdyn_overflowactionconfig
- DELETE /msdyn_overflowactionconfigs({msdyn_overflowactionconfigid}) — deleteMsdyn_overflowactionconfig: Delete a msdyn_overflowactionconfig

## msdyn_paflowruntracker
- GET /msdyn_paflowruntrackers — listMsdyn_paflowruntrackers: List msdyn_paflowruntrackers
- POST /msdyn_paflowruntrackers — createMsdyn_paflowruntracker: Create a msdyn_paflowruntracker
- GET /msdyn_paflowruntrackers({msdyn_paflowruntrackerid}) — getMsdyn_paflowruntracker: Retrieve a msdyn_paflowruntracker
- PATCH /msdyn_paflowruntrackers({msdyn_paflowruntrackerid}) — updateMsdyn_paflowruntracker: Update (or upsert) a msdyn_paflowruntracker
- DELETE /msdyn_paflowruntrackers({msdyn_paflowruntrackerid}) — deleteMsdyn_paflowruntracker: Delete a msdyn_paflowruntracker

## msdyn_paneconfiguration
- GET /msdyn_paneconfigurations — listMsdyn_paneconfigurations: List msdyn_paneconfigurations
- POST /msdyn_paneconfigurations — createMsdyn_paneconfiguration: Create a msdyn_paneconfiguration
- GET /msdyn_paneconfigurations({msdyn_paneconfigurationid}) — getMsdyn_paneconfiguration: Retrieve a msdyn_paneconfiguration
- PATCH /msdyn_paneconfigurations({msdyn_paneconfigurationid}) — updateMsdyn_paneconfiguration: Update (or upsert) a msdyn_paneconfiguration
- DELETE /msdyn_paneconfigurations({msdyn_paneconfigurationid}) — deleteMsdyn_paneconfiguration: Delete a msdyn_paneconfiguration

## msdyn_panetabconfiguration
- GET /msdyn_panetabconfigurations — listMsdyn_panetabconfigurations: List msdyn_panetabconfigurations
- POST /msdyn_panetabconfigurations — createMsdyn_panetabconfiguration: Create a msdyn_panetabconfiguration
- GET /msdyn_panetabconfigurations({msdyn_panetabconfigurationid}) — getMsdyn_panetabconfiguration: Retrieve a msdyn_panetabconfiguration
- PATCH /msdyn_panetabconfigurations({msdyn_panetabconfigurationid}) — updateMsdyn_panetabconfiguration: Update (or upsert) a msdyn_panetabconfiguration
- DELETE /msdyn_panetabconfigurations({msdyn_panetabconfigurationid}) — deleteMsdyn_panetabconfiguration: Delete a msdyn_panetabconfiguration

## msdyn_panetoolconfiguration
- GET /msdyn_panetoolconfigurations — listMsdyn_panetoolconfigurations: List msdyn_panetoolconfigurations
- POST /msdyn_panetoolconfigurations — createMsdyn_panetoolconfiguration: Create a msdyn_panetoolconfiguration
- GET /msdyn_panetoolconfigurations({msdyn_panetoolconfigurationid}) — getMsdyn_panetoolconfiguration: Retrieve a msdyn_panetoolconfiguration
- PATCH /msdyn_panetoolconfigurations({msdyn_panetoolconfigurationid}) — updateMsdyn_panetoolconfiguration: Update (or upsert) a msdyn_panetoolconfiguration
- DELETE /msdyn_panetoolconfigurations({msdyn_panetoolconfigurationid}) — deleteMsdyn_panetoolconfiguration: Delete a msdyn_panetoolconfiguration

## msdyn_personal_pin
- GET /msdyn_personal_pins — listMsdyn_personal_pins: List msdyn_personal_pins
- POST /msdyn_personal_pins — createMsdyn_personal_pin: Create a msdyn_personal_pin
- GET /msdyn_personal_pins({msdyn_personal_pinid}) — getMsdyn_personal_pin: Retrieve a msdyn_personal_pin
- PATCH /msdyn_personal_pins({msdyn_personal_pinid}) — updateMsdyn_personal_pin: Update (or upsert) a msdyn_personal_pin
- DELETE /msdyn_personal_pins({msdyn_personal_pinid}) — deleteMsdyn_personal_pin: Delete a msdyn_personal_pin

## msdyn_personalmessage
- GET /msdyn_personalmessages — listMsdyn_personalmessages: List msdyn_personalmessages
- POST /msdyn_personalmessages — createMsdyn_personalmessage: Create a msdyn_personalmessage
- GET /msdyn_personalmessages({msdyn_personalmessageid}) — getMsdyn_personalmessage: Retrieve a msdyn_personalmessage
- PATCH /msdyn_personalmessages({msdyn_personalmessageid}) — updateMsdyn_personalmessage: Update (or upsert) a msdyn_personalmessage
- DELETE /msdyn_personalmessages({msdyn_personalmessageid}) — deleteMsdyn_personalmessage: Delete a msdyn_personalmessage

## msdyn_personalsoundsetting
- GET /msdyn_personalsoundsettings — listMsdyn_personalsoundsettings: List msdyn_personalsoundsettings
- POST /msdyn_personalsoundsettings — createMsdyn_personalsoundsetting: Create a msdyn_personalsoundsetting
- GET /msdyn_personalsoundsettings({msdyn_personalsoundsettingid}) — getMsdyn_personalsoundsetting: Retrieve a msdyn_personalsoundsetting
- PATCH /msdyn_personalsoundsettings({msdyn_personalsoundsettingid}) — updateMsdyn_personalsoundsetting: Update (or upsert) a msdyn_personalsoundsetting
- DELETE /msdyn_personalsoundsettings({msdyn_personalsoundsettingid}) — deleteMsdyn_personalsoundsetting: Delete a msdyn_personalsoundsetting

## msdyn_personasecurityrolemapping
- GET /msdyn_personasecurityrolemappings — listMsdyn_personasecurityrolemappings: List msdyn_personasecurityrolemappings
- POST /msdyn_personasecurityrolemappings — createMsdyn_personasecurityrolemapping: Create a msdyn_personasecurityrolemapping
- GET /msdyn_personasecurityrolemappings({msdyn_personasecurityrolemappingid}) — getMsdyn_personasecurityrolemapping: Retrieve a msdyn_personasecurityrolemapping
- PATCH /msdyn_personasecurityrolemappings({msdyn_personasecurityrolemappingid}) — updateMsdyn_personasecurityrolemapping: Update (or upsert) a msdyn_personasecurityrolemapping
- DELETE /msdyn_personasecurityrolemappings({msdyn_personasecurityrolemappingid}) — deleteMsdyn_personasecurityrolemapping: Delete a msdyn_personasecurityrolemapping

## msdyn_pmanalysishistory
- GET /msdyn_pmanalysishistories — listMsdyn_pmanalysishistories: List msdyn_pmanalysishistories
- POST /msdyn_pmanalysishistories — createMsdyn_pmanalysishistory: Create a msdyn_pmanalysishistory
- GET /msdyn_pmanalysishistories({msdyn_pmanalysishistoryid}) — getMsdyn_pmanalysishistory: Retrieve a msdyn_pmanalysishistory
- PATCH /msdyn_pmanalysishistories({msdyn_pmanalysishistoryid}) — updateMsdyn_pmanalysishistory: Update (or upsert) a msdyn_pmanalysishistory
- DELETE /msdyn_pmanalysishistories({msdyn_pmanalysishistoryid}) — deleteMsdyn_pmanalysishistory: Delete a msdyn_pmanalysishistory

## msdyn_pmbusinessruleautomationconfig
- GET /msdyn_pmbusinessruleautomationconfigs — listMsdyn_pmbusinessruleautomationconfigs: List msdyn_pmbusinessruleautomationconfigs
- POST /msdyn_pmbusinessruleautomationconfigs — createMsdyn_pmbusinessruleautomationconfig: Create a msdyn_pmbusinessruleautomationconfig
- GET /msdyn_pmbusinessruleautomationconfigs({msdyn_pmbusinessruleautomationconfigid}) — getMsdyn_pmbusinessruleautomationconfig: Retrieve a msdyn_pmbusinessruleautomationconfig
- PATCH /msdyn_pmbusinessruleautomationconfigs({msdyn_pmbusinessruleautomationconfigid}) — updateMsdyn_pmbusinessruleautomationconfig: Update (or upsert) a msdyn_pmbusinessruleautomationconfig
- DELETE /msdyn_pmbusinessruleautomationconfigs({msdyn_pmbusinessruleautomationconfigid}) — deleteMsdyn_pmbusinessruleautomationconfig: Delete a msdyn_pmbusinessruleautomationconfig

## msdyn_pmcalendar
- GET /msdyn_pmcalendars — listMsdyn_pmcalendars: List msdyn_pmcalendars
- POST /msdyn_pmcalendars — createMsdyn_pmcalendar: Create a msdyn_pmcalendar
- GET /msdyn_pmcalendars({msdyn_pmcalendarid}) — getMsdyn_pmcalendar: Retrieve a msdyn_pmcalendar
- PATCH /msdyn_pmcalendars({msdyn_pmcalendarid}) — updateMsdyn_pmcalendar: Update (or upsert) a msdyn_pmcalendar
- DELETE /msdyn_pmcalendars({msdyn_pmcalendarid}) — deleteMsdyn_pmcalendar: Delete a msdyn_pmcalendar

## msdyn_pmcalendarversion
- GET /msdyn_pmcalendarversions — listMsdyn_pmcalendarversions: List msdyn_pmcalendarversions
- POST /msdyn_pmcalendarversions — createMsdyn_pmcalendarversion: Create a msdyn_pmcalendarversion
- GET /msdyn_pmcalendarversions({msdyn_pmcalendarversionid}) — getMsdyn_pmcalendarversion: Retrieve a msdyn_pmcalendarversion
- PATCH /msdyn_pmcalendarversions({msdyn_pmcalendarversionid}) — updateMsdyn_pmcalendarversion: Update (or upsert) a msdyn_pmcalendarversion
- DELETE /msdyn_pmcalendarversions({msdyn_pmcalendarversionid}) — deleteMsdyn_pmcalendarversion: Delete a msdyn_pmcalendarversion

## msdyn_pminferredtask
- GET /msdyn_pminferredtasks — listMsdyn_pminferredtasks: List msdyn_pminferredtasks
- POST /msdyn_pminferredtasks — createMsdyn_pminferredtask: Create a msdyn_pminferredtask
- GET /msdyn_pminferredtasks({msdyn_pminferredtaskid}) — getMsdyn_pminferredtask: Retrieve a msdyn_pminferredtask
- PATCH /msdyn_pminferredtasks({msdyn_pminferredtaskid}) — updateMsdyn_pminferredtask: Update (or upsert) a msdyn_pminferredtask
- DELETE /msdyn_pminferredtasks({msdyn_pminferredtaskid}) — deleteMsdyn_pminferredtask: Delete a msdyn_pminferredtask
- POST /msdyn_pminferredtasks({msdyn_pminferredtaskid})/Microsoft.Dynamics.CRM.Analyze — analyzeOnMsdyn_pminferredtask: Analyze action
- POST /msdyn_pminferredtasks({msdyn_pminferredtaskid})/Microsoft.Dynamics.CRM.Share — shareOnMsdyn_pminferredtask: Share action

## msdyn_pmprocessextendedmetadataversion
- GET /msdyn_pmprocessextendedmetadataversions — listMsdyn_pmprocessextendedmetadataversions: List msdyn_pmprocessextendedmetadataversions
- POST /msdyn_pmprocessextendedmetadataversions — createMsdyn_pmprocessextendedmetadataversion: Create a msdyn_pmprocessextendedmetadataversion
- GET /msdyn_pmprocessextendedmetadataversions({msdyn_pmprocessextendedmetadataversionid}) — getMsdyn_pmprocessextendedmetadataversion: Retrieve a msdyn_pmprocessextendedmetadataversion
- PATCH /msdyn_pmprocessextendedmetadataversions({msdyn_pmprocessextendedmetadataversionid}) — updateMsdyn_pmprocessextendedmetadataversion: Update (or upsert) a msdyn_pmprocessextendedmetadataversion
- DELETE /msdyn_pmprocessextendedmetadataversions({msdyn_pmprocessextendedmetadataversionid}) — deleteMsdyn_pmprocessextendedmetadataversion: Delete a msdyn_pmprocessextendedmetadataversion

## msdyn_pmprocesstemplate
- GET /msdyn_pmprocesstemplates — listMsdyn_pmprocesstemplates: List msdyn_pmprocesstemplates
- POST /msdyn_pmprocesstemplates — createMsdyn_pmprocesstemplate: Create a msdyn_pmprocesstemplate
- GET /msdyn_pmprocesstemplates({msdyn_pmprocesstemplateid}) — getMsdyn_pmprocesstemplate: Retrieve a msdyn_pmprocesstemplate
- PATCH /msdyn_pmprocesstemplates({msdyn_pmprocesstemplateid}) — updateMsdyn_pmprocesstemplate: Update (or upsert) a msdyn_pmprocesstemplate
- DELETE /msdyn_pmprocesstemplates({msdyn_pmprocesstemplateid}) — deleteMsdyn_pmprocesstemplate: Delete a msdyn_pmprocesstemplate

## msdyn_pmprocessusersettings
- GET /msdyn_pmprocessusersettings — listMsdyn_pmprocessusersettings: List msdyn_pmprocessusersettings
- POST /msdyn_pmprocessusersettings — createMsdyn_pmprocessusersettings: Create a msdyn_pmprocessusersettings
- GET /msdyn_pmprocessusersettings({msdyn_pmprocessusersettingsid}) — getMsdyn_pmprocessusersettings: Retrieve a msdyn_pmprocessusersettings
- PATCH /msdyn_pmprocessusersettings({msdyn_pmprocessusersettingsid}) — updateMsdyn_pmprocessusersettings: Update (or upsert) a msdyn_pmprocessusersettings
- DELETE /msdyn_pmprocessusersettings({msdyn_pmprocessusersettingsid}) — deleteMsdyn_pmprocessusersettings: Delete a msdyn_pmprocessusersettings

## msdyn_pmprocessversion
- GET /msdyn_pmprocessversions — listMsdyn_pmprocessversions: List msdyn_pmprocessversions
- POST /msdyn_pmprocessversions — createMsdyn_pmprocessversion: Create a msdyn_pmprocessversion
- GET /msdyn_pmprocessversions({msdyn_pmprocessversionid}) — getMsdyn_pmprocessversion: Retrieve a msdyn_pmprocessversion
- PATCH /msdyn_pmprocessversions({msdyn_pmprocessversionid}) — updateMsdyn_pmprocessversion: Update (or upsert) a msdyn_pmprocessversion
- DELETE /msdyn_pmprocessversions({msdyn_pmprocessversionid}) — deleteMsdyn_pmprocessversion: Delete a msdyn_pmprocessversion

## msdyn_pmrecording
- GET /msdyn_pmrecordings — listMsdyn_pmrecordings: List msdyn_pmrecordings
- POST /msdyn_pmrecordings — createMsdyn_pmrecording: Create a msdyn_pmrecording
- GET /msdyn_pmrecordings({msdyn_pmrecordingid}) — getMsdyn_pmrecording: Retrieve a msdyn_pmrecording
- PATCH /msdyn_pmrecordings({msdyn_pmrecordingid}) — updateMsdyn_pmrecording: Update (or upsert) a msdyn_pmrecording
- DELETE /msdyn_pmrecordings({msdyn_pmrecordingid}) — deleteMsdyn_pmrecording: Delete a msdyn_pmrecording
- POST /msdyn_pmrecordings({msdyn_pmrecordingid})/Microsoft.Dynamics.CRM.Ingest — ingestOnMsdyn_pmrecording: Ingest action

## msdyn_pmsimulation
- GET /msdyn_pmsimulations — listMsdyn_pmsimulations: List msdyn_pmsimulations
- POST /msdyn_pmsimulations — createMsdyn_pmsimulation: Create a msdyn_pmsimulation
- GET /msdyn_pmsimulations({msdyn_pmsimulationid}) — getMsdyn_pmsimulation: Retrieve a msdyn_pmsimulation
- PATCH /msdyn_pmsimulations({msdyn_pmsimulationid}) — updateMsdyn_pmsimulation: Update (or upsert) a msdyn_pmsimulation
- DELETE /msdyn_pmsimulations({msdyn_pmsimulationid}) — deleteMsdyn_pmsimulation: Delete a msdyn_pmsimulation

## msdyn_pmtab
- GET /msdyn_pmtabs — listMsdyn_pmtabs: List msdyn_pmtabs
- POST /msdyn_pmtabs — createMsdyn_pmtab: Create a msdyn_pmtab
- GET /msdyn_pmtabs({msdyn_pmtabid}) — getMsdyn_pmtab: Retrieve a msdyn_pmtab
- PATCH /msdyn_pmtabs({msdyn_pmtabid}) — updateMsdyn_pmtab: Update (or upsert) a msdyn_pmtab
- DELETE /msdyn_pmtabs({msdyn_pmtabid}) — deleteMsdyn_pmtab: Delete a msdyn_pmtab

## msdyn_pmtemplate
- GET /msdyn_pmtemplates — listMsdyn_pmtemplates: List msdyn_pmtemplates
- POST /msdyn_pmtemplates — createMsdyn_pmtemplate: Create a msdyn_pmtemplate
- GET /msdyn_pmtemplates({msdyn_pmtemplateid}) — getMsdyn_pmtemplate: Retrieve a msdyn_pmtemplate
- PATCH /msdyn_pmtemplates({msdyn_pmtemplateid}) — updateMsdyn_pmtemplate: Update (or upsert) a msdyn_pmtemplate
- DELETE /msdyn_pmtemplates({msdyn_pmtemplateid}) — deleteMsdyn_pmtemplate: Delete a msdyn_pmtemplate

## msdyn_pmview
- GET /msdyn_pmviews — listMsdyn_pmviews: List msdyn_pmviews
- POST /msdyn_pmviews — createMsdyn_pmview: Create a msdyn_pmview
- GET /msdyn_pmviews({msdyn_pmviewid}) — getMsdyn_pmview: Retrieve a msdyn_pmview
- PATCH /msdyn_pmviews({msdyn_pmviewid}) — updateMsdyn_pmview: Update (or upsert) a msdyn_pmview
- DELETE /msdyn_pmviews({msdyn_pmviewid}) — deleteMsdyn_pmview: Delete a msdyn_pmview

## msdyn_postalbum
- GET /msdyn_postalbums — listMsdyn_postalbums: List msdyn_postalbums
- POST /msdyn_postalbums — createMsdyn_postalbum: Create a msdyn_postalbum
- GET /msdyn_postalbums({msdyn_postalbumid}) — getMsdyn_postalbum: Retrieve a msdyn_postalbum
- PATCH /msdyn_postalbums({msdyn_postalbumid}) — updateMsdyn_postalbum: Update (or upsert) a msdyn_postalbum
- DELETE /msdyn_postalbums({msdyn_postalbumid}) — deleteMsdyn_postalbum: Delete a msdyn_postalbum

## msdyn_postconfig
- GET /msdyn_postconfigs — listMsdyn_postconfigs: List msdyn_postconfigs
- POST /msdyn_postconfigs — createMsdyn_postconfig: Create a msdyn_postconfig
- GET /msdyn_postconfigs({msdyn_postconfigid}) — getMsdyn_postconfig: Retrieve a msdyn_postconfig
- PATCH /msdyn_postconfigs({msdyn_postconfigid}) — updateMsdyn_postconfig: Update (or upsert) a msdyn_postconfig
- DELETE /msdyn_postconfigs({msdyn_postconfigid}) — deleteMsdyn_postconfig: Delete a msdyn_postconfig

## msdyn_postruleconfig
- GET /msdyn_postruleconfigs — listMsdyn_postruleconfigs: List msdyn_postruleconfigs
- POST /msdyn_postruleconfigs — createMsdyn_postruleconfig: Create a msdyn_postruleconfig
- GET /msdyn_postruleconfigs({msdyn_postruleconfigid}) — getMsdyn_postruleconfig: Retrieve a msdyn_postruleconfig
- PATCH /msdyn_postruleconfigs({msdyn_postruleconfigid}) — updateMsdyn_postruleconfig: Update (or upsert) a msdyn_postruleconfig
- DELETE /msdyn_postruleconfigs({msdyn_postruleconfigid}) — deleteMsdyn_postruleconfig: Delete a msdyn_postruleconfig

## msdyn_powerappswrapbuild
- GET /msdyn_powerappswrapbuilds — listMsdyn_powerappswrapbuilds: List msdyn_powerappswrapbuilds
- POST /msdyn_powerappswrapbuilds — createMsdyn_powerappswrapbuild: Create a msdyn_powerappswrapbuild
- GET /msdyn_powerappswrapbuilds({msdyn_powerappswrapbuildid}) — getMsdyn_powerappswrapbuild: Retrieve a msdyn_powerappswrapbuild
- PATCH /msdyn_powerappswrapbuilds({msdyn_powerappswrapbuildid}) — updateMsdyn_powerappswrapbuild: Update (or upsert) a msdyn_powerappswrapbuild
- DELETE /msdyn_powerappswrapbuilds({msdyn_powerappswrapbuildid}) — deleteMsdyn_powerappswrapbuild: Delete a msdyn_powerappswrapbuild

## msdyn_predictioncomputationoperation
- GET /msdyn_predictioncomputationoperations — listMsdyn_predictioncomputationoperations: List msdyn_predictioncomputationoperations
- POST /msdyn_predictioncomputationoperations — createMsdyn_predictioncomputationoperation: Create a msdyn_predictioncomputationoperation
- GET /msdyn_predictioncomputationoperations({msdyn_predictioncomputationoperationid}) — getMsdyn_predictioncomputationoperation: Retrieve a msdyn_predictioncomputationoperation
- PATCH /msdyn_predictioncomputationoperations({msdyn_predictioncomputationoperationid}) — updateMsdyn_predictioncomputationoperation: Update (or upsert) a msdyn_predictioncomputationoperation
- DELETE /msdyn_predictioncomputationoperations({msdyn_predictioncomputationoperationid}) — deleteMsdyn_predictioncomputationoperation: Delete a msdyn_predictioncomputationoperation

## msdyn_predictionmodelstatus
- GET /msdyn_predictionmodelstatuses — listMsdyn_predictionmodelstatuses: List msdyn_predictionmodelstatuses
- POST /msdyn_predictionmodelstatuses — createMsdyn_predictionmodelstatus: Create a msdyn_predictionmodelstatus
- GET /msdyn_predictionmodelstatuses({msdyn_predictionmodelstatusid}) — getMsdyn_predictionmodelstatus: Retrieve a msdyn_predictionmodelstatus
- PATCH /msdyn_predictionmodelstatuses({msdyn_predictionmodelstatusid}) — updateMsdyn_predictionmodelstatus: Update (or upsert) a msdyn_predictionmodelstatus
- DELETE /msdyn_predictionmodelstatuses({msdyn_predictionmodelstatusid}) — deleteMsdyn_predictionmodelstatus: Delete a msdyn_predictionmodelstatus

## msdyn_predictionscheduledoperation
- GET /msdyn_predictionscheduledoperations — listMsdyn_predictionscheduledoperations: List msdyn_predictionscheduledoperations
- POST /msdyn_predictionscheduledoperations — createMsdyn_predictionscheduledoperation: Create a msdyn_predictionscheduledoperation
- GET /msdyn_predictionscheduledoperations({msdyn_predictionscheduledoperationid}) — getMsdyn_predictionscheduledoperation: Retrieve a msdyn_predictionscheduledoperation
- PATCH /msdyn_predictionscheduledoperations({msdyn_predictionscheduledoperationid}) — updateMsdyn_predictionscheduledoperation: Update (or upsert) a msdyn_predictionscheduledoperation
- DELETE /msdyn_predictionscheduledoperations({msdyn_predictionscheduledoperationid}) — deleteMsdyn_predictionscheduledoperation: Delete a msdyn_predictionscheduledoperation

## msdyn_predictivemodelscore
- GET /msdyn_predictivemodelscores — listMsdyn_predictivemodelscores: List msdyn_predictivemodelscores
- POST /msdyn_predictivemodelscores — createMsdyn_predictivemodelscore: Create a msdyn_predictivemodelscore
- GET /msdyn_predictivemodelscores({msdyn_predictivemodelscoreid}) — getMsdyn_predictivemodelscore: Retrieve a msdyn_predictivemodelscore
- PATCH /msdyn_predictivemodelscores({msdyn_predictivemodelscoreid}) — updateMsdyn_predictivemodelscore: Update (or upsert) a msdyn_predictivemodelscore
- DELETE /msdyn_predictivemodelscores({msdyn_predictivemodelscoreid}) — deleteMsdyn_predictivemodelscore: Delete a msdyn_predictivemodelscore

## msdyn_predictivescore
- GET /msdyn_predictivescores — listMsdyn_predictivescores: List msdyn_predictivescores
- POST /msdyn_predictivescores — createMsdyn_predictivescore: Create a msdyn_predictivescore
- GET /msdyn_predictivescores({msdyn_predictivescoreid}) — getMsdyn_predictivescore: Retrieve a msdyn_predictivescore
- PATCH /msdyn_predictivescores({msdyn_predictivescoreid}) — updateMsdyn_predictivescore: Update (or upsert) a msdyn_predictivescore
- DELETE /msdyn_predictivescores({msdyn_predictivescoreid}) — deleteMsdyn_predictivescore: Delete a msdyn_predictivescore

## msdyn_predictivescoringsyncstatus
- GET /msdyn_predictivescoringsyncstatuses — listMsdyn_predictivescoringsyncstatuses: List msdyn_predictivescoringsyncstatuses
- POST /msdyn_predictivescoringsyncstatuses — createMsdyn_predictivescoringsyncstatus: Create a msdyn_predictivescoringsyncstatus
- GET /msdyn_predictivescoringsyncstatuses({msdyn_predictivescoringsyncstatusid}) — getMsdyn_predictivescoringsyncstatus: Retrieve a msdyn_predictivescoringsyncstatus
- PATCH /msdyn_predictivescoringsyncstatuses({msdyn_predictivescoringsyncstatusid}) — updateMsdyn_predictivescoringsyncstatus: Update (or upsert) a msdyn_predictivescoringsyncstatus
- DELETE /msdyn_predictivescoringsyncstatuses({msdyn_predictivescoringsyncstatusid}) — deleteMsdyn_predictivescoringsyncstatus: Delete a msdyn_predictivescoringsyncstatus

## msdyn_preferredagent
- GET /msdyn_preferredagents — listMsdyn_preferredagents: List msdyn_preferredagents
- POST /msdyn_preferredagents — createMsdyn_preferredagent: Create a msdyn_preferredagent
- GET /msdyn_preferredagents({msdyn_preferredagentid}) — getMsdyn_preferredagent: Retrieve a msdyn_preferredagent
- PATCH /msdyn_preferredagents({msdyn_preferredagentid}) — updateMsdyn_preferredagent: Update (or upsert) a msdyn_preferredagent
- DELETE /msdyn_preferredagents({msdyn_preferredagentid}) — deleteMsdyn_preferredagent: Delete a msdyn_preferredagent

## msdyn_preferredagentcustomeridentity
- GET /msdyn_preferredagentcustomeridentities — listMsdyn_preferredagentcustomeridentities: List msdyn_preferredagentcustomeridentities
- POST /msdyn_preferredagentcustomeridentities — createMsdyn_preferredagentcustomeridentity: Create a msdyn_preferredagentcustomeridentity
- GET /msdyn_preferredagentcustomeridentities({msdyn_preferredagentcustomeridentityid}) — getMsdyn_preferredagentcustomeridentity: Retrieve a msdyn_preferredagentcustomeridentity
- PATCH /msdyn_preferredagentcustomeridentities({msdyn_preferredagentcustomeridentityid}) — updateMsdyn_preferredagentcustomeridentity: Update (or upsert) a msdyn_preferredagentcustomeridentity
- DELETE /msdyn_preferredagentcustomeridentities({msdyn_preferredagentcustomeridentityid}) — deleteMsdyn_preferredagentcustomeridentity: Delete a msdyn_preferredagentcustomeridentity

## msdyn_preferredagentroutedentity
- GET /msdyn_preferredagentroutedentities — listMsdyn_preferredagentroutedentities: List msdyn_preferredagentroutedentities
- POST /msdyn_preferredagentroutedentities — createMsdyn_preferredagentroutedentity: Create a msdyn_preferredagentroutedentity
- GET /msdyn_preferredagentroutedentities({msdyn_preferredagentroutedentityid}) — getMsdyn_preferredagentroutedentity: Retrieve a msdyn_preferredagentroutedentity
- PATCH /msdyn_preferredagentroutedentities({msdyn_preferredagentroutedentityid}) — updateMsdyn_preferredagentroutedentity: Update (or upsert) a msdyn_preferredagentroutedentity
- DELETE /msdyn_preferredagentroutedentities({msdyn_preferredagentroutedentityid}) — deleteMsdyn_preferredagentroutedentity: Delete a msdyn_preferredagentroutedentity

## msdyn_presence
- GET /msdyn_presences — listMsdyn_presences: List msdyn_presences
- POST /msdyn_presences — createMsdyn_presence: Create a msdyn_presence
- GET /msdyn_presences({msdyn_presenceid}) — getMsdyn_presence: Retrieve a msdyn_presence
- PATCH /msdyn_presences({msdyn_presenceid}) — updateMsdyn_presence: Update (or upsert) a msdyn_presence
- DELETE /msdyn_presences({msdyn_presenceid}) — deleteMsdyn_presence: Delete a msdyn_presence

## msdyn_prioritizedactioncatalogue
- GET /msdyn_prioritizedactioncatalogues — listMsdyn_prioritizedactioncatalogues: List msdyn_prioritizedactioncatalogues
- POST /msdyn_prioritizedactioncatalogues — createMsdyn_prioritizedactioncatalogue: Create a msdyn_prioritizedactioncatalogue
- GET /msdyn_prioritizedactioncatalogues({msdyn_prioritizedactioncatalogueid}) — getMsdyn_prioritizedactioncatalogue: Retrieve a msdyn_prioritizedactioncatalogue
- PATCH /msdyn_prioritizedactioncatalogues({msdyn_prioritizedactioncatalogueid}) — updateMsdyn_prioritizedactioncatalogue: Update (or upsert) a msdyn_prioritizedactioncatalogue
- DELETE /msdyn_prioritizedactioncatalogues({msdyn_prioritizedactioncatalogueid}) — deleteMsdyn_prioritizedactioncatalogue: Delete a msdyn_prioritizedactioncatalogue

## msdyn_productivityactioninputparameter
- GET /msdyn_productivityactioninputparameters — listMsdyn_productivityactioninputparameters: List msdyn_productivityactioninputparameters
- POST /msdyn_productivityactioninputparameters — createMsdyn_productivityactioninputparameter: Create a msdyn_productivityactioninputparameter
- GET /msdyn_productivityactioninputparameters({msdyn_productivityactioninputparameterid}) — getMsdyn_productivityactioninputparameter: Retrieve a msdyn_productivityactioninputparameter
- PATCH /msdyn_productivityactioninputparameters({msdyn_productivityactioninputparameterid}) — updateMsdyn_productivityactioninputparameter: Update (or upsert) a msdyn_productivityactioninputparameter
- DELETE /msdyn_productivityactioninputparameters({msdyn_productivityactioninputparameterid}) — deleteMsdyn_productivityactioninputparameter: Delete a msdyn_productivityactioninputparameter

## msdyn_productivityactionoutputparameter
- GET /msdyn_productivityactionoutputparameters — listMsdyn_productivityactionoutputparameters: List msdyn_productivityactionoutputparameters
- POST /msdyn_productivityactionoutputparameters — createMsdyn_productivityactionoutputparameter: Create a msdyn_productivityactionoutputparameter
- GET /msdyn_productivityactionoutputparameters({msdyn_productivityactionoutputparameterid}) — getMsdyn_productivityactionoutputparameter: Retrieve a msdyn_productivityactionoutputparameter
- PATCH /msdyn_productivityactionoutputparameters({msdyn_productivityactionoutputparameterid}) — updateMsdyn_productivityactionoutputparameter: Update (or upsert) a msdyn_productivityactionoutputparameter
- DELETE /msdyn_productivityactionoutputparameters({msdyn_productivityactionoutputparameterid}) — deleteMsdyn_productivityactionoutputparameter: Delete a msdyn_productivityactionoutputparameter

## msdyn_productivityagentscript
- GET /msdyn_productivityagentscripts — listMsdyn_productivityagentscripts: List msdyn_productivityagentscripts
- POST /msdyn_productivityagentscripts — createMsdyn_productivityagentscript: Create a msdyn_productivityagentscript
- GET /msdyn_productivityagentscripts({msdyn_productivityagentscriptid}) — getMsdyn_productivityagentscript: Retrieve a msdyn_productivityagentscript
- PATCH /msdyn_productivityagentscripts({msdyn_productivityagentscriptid}) — updateMsdyn_productivityagentscript: Update (or upsert) a msdyn_productivityagentscript
- DELETE /msdyn_productivityagentscripts({msdyn_productivityagentscriptid}) — deleteMsdyn_productivityagentscript: Delete a msdyn_productivityagentscript

## msdyn_productivityagentscriptstep
- GET /msdyn_productivityagentscriptsteps — listMsdyn_productivityagentscriptsteps: List msdyn_productivityagentscriptsteps
- POST /msdyn_productivityagentscriptsteps — createMsdyn_productivityagentscriptstep: Create a msdyn_productivityagentscriptstep
- GET /msdyn_productivityagentscriptsteps({msdyn_productivityagentscriptstepid}) — getMsdyn_productivityagentscriptstep: Retrieve a msdyn_productivityagentscriptstep
- PATCH /msdyn_productivityagentscriptsteps({msdyn_productivityagentscriptstepid}) — updateMsdyn_productivityagentscriptstep: Update (or upsert) a msdyn_productivityagentscriptstep
- DELETE /msdyn_productivityagentscriptsteps({msdyn_productivityagentscriptstepid}) — deleteMsdyn_productivityagentscriptstep: Delete a msdyn_productivityagentscriptstep

## msdyn_productivitymacroactiontemplate
- GET /msdyn_productivitymacroactiontemplates — listMsdyn_productivitymacroactiontemplates: List msdyn_productivitymacroactiontemplates
- POST /msdyn_productivitymacroactiontemplates — createMsdyn_productivitymacroactiontemplate: Create a msdyn_productivitymacroactiontemplate
- GET /msdyn_productivitymacroactiontemplates({msdyn_productivitymacroactiontemplateid}) — getMsdyn_productivitymacroactiontemplate: Retrieve a msdyn_productivitymacroactiontemplate
- PATCH /msdyn_productivitymacroactiontemplates({msdyn_productivitymacroactiontemplateid}) — updateMsdyn_productivitymacroactiontemplate: Update (or upsert) a msdyn_productivitymacroactiontemplate
- DELETE /msdyn_productivitymacroactiontemplates({msdyn_productivitymacroactiontemplateid}) — deleteMsdyn_productivitymacroactiontemplate: Delete a msdyn_productivitymacroactiontemplate

## msdyn_productivitymacroconnector
- GET /msdyn_productivitymacroconnectors — listMsdyn_productivitymacroconnectors: List msdyn_productivitymacroconnectors
- POST /msdyn_productivitymacroconnectors — createMsdyn_productivitymacroconnector: Create a msdyn_productivitymacroconnector
- GET /msdyn_productivitymacroconnectors({msdyn_productivitymacroconnectorid}) — getMsdyn_productivitymacroconnector: Retrieve a msdyn_productivitymacroconnector
- PATCH /msdyn_productivitymacroconnectors({msdyn_productivitymacroconnectorid}) — updateMsdyn_productivitymacroconnector: Update (or upsert) a msdyn_productivitymacroconnector
- DELETE /msdyn_productivitymacroconnectors({msdyn_productivitymacroconnectorid}) — deleteMsdyn_productivitymacroconnector: Delete a msdyn_productivitymacroconnector

## msdyn_productivitymacrosolutionconfiguration
- GET /msdyn_productivitymacrosolutionconfigurations — listMsdyn_productivitymacrosolutionconfigurations: List msdyn_productivitymacrosolutionconfigurations
- POST /msdyn_productivitymacrosolutionconfigurations — createMsdyn_productivitymacrosolutionconfiguration: Create a msdyn_productivitymacrosolutionconfiguration
- GET /msdyn_productivitymacrosolutionconfigurations({msdyn_productivitymacrosolutionconfigurationid}) — getMsdyn_productivitymacrosolutionconfiguration: Retrieve a msdyn_productivitymacrosolutionconfiguration
- PATCH /msdyn_productivitymacrosolutionconfigurations({msdyn_productivitymacrosolutionconfigurationid}) — updateMsdyn_productivitymacrosolutionconfiguration: Update (or upsert) a msdyn_productivitymacrosolutionconfiguration
- DELETE /msdyn_productivitymacrosolutionconfigurations({msdyn_productivitymacrosolutionconfigurationid}) — deleteMsdyn_productivitymacrosolutionconfiguration: Delete a msdyn_productivitymacrosolutionconfiguration

## msdyn_productivityparameterdefinition
- GET /msdyn_productivityparameterdefinitions — listMsdyn_productivityparameterdefinitions: List msdyn_productivityparameterdefinitions
- POST /msdyn_productivityparameterdefinitions — createMsdyn_productivityparameterdefinition: Create a msdyn_productivityparameterdefinition
- GET /msdyn_productivityparameterdefinitions({msdyn_productivityparameterdefinitionid}) — getMsdyn_productivityparameterdefinition: Retrieve a msdyn_productivityparameterdefinition
- PATCH /msdyn_productivityparameterdefinitions({msdyn_productivityparameterdefinitionid}) — updateMsdyn_productivityparameterdefinition: Update (or upsert) a msdyn_productivityparameterdefinition
- DELETE /msdyn_productivityparameterdefinitions({msdyn_productivityparameterdefinitionid}) — deleteMsdyn_productivityparameterdefinition: Delete a msdyn_productivityparameterdefinition

## msdyn_productmap
- GET /msdyn_productmaps — listMsdyn_productmaps: List msdyn_productmaps
- POST /msdyn_productmaps — createMsdyn_productmap: Create a msdyn_productmap
- GET /msdyn_productmaps({msdyn_productmapid}) — getMsdyn_productmap: Retrieve a msdyn_productmap
- PATCH /msdyn_productmaps({msdyn_productmapid}) — updateMsdyn_productmap: Update (or upsert) a msdyn_productmap
- DELETE /msdyn_productmaps({msdyn_productmapid}) — deleteMsdyn_productmap: Delete a msdyn_productmap

## msdyn_profilepicker
- GET /msdyn_profilepickers — listMsdyn_profilepickers: List msdyn_profilepickers
- POST /msdyn_profilepickers — createMsdyn_profilepicker: Create a msdyn_profilepicker
- GET /msdyn_profilepickers({msdyn_profilepickerid}) — getMsdyn_profilepicker: Retrieve a msdyn_profilepicker
- PATCH /msdyn_profilepickers({msdyn_profilepickerid}) — updateMsdyn_profilepicker: Update (or upsert) a msdyn_profilepicker
- DELETE /msdyn_profilepickers({msdyn_profilepickerid}) — deleteMsdyn_profilepicker: Delete a msdyn_profilepicker

## msdyn_promptmessagelocale
- GET /msdyn_promptmessagelocales — listMsdyn_promptmessagelocales: List msdyn_promptmessagelocales
- POST /msdyn_promptmessagelocales — createMsdyn_promptmessagelocale: Create a msdyn_promptmessagelocale
- GET /msdyn_promptmessagelocales({msdyn_promptmessagelocaleid}) — getMsdyn_promptmessagelocale: Retrieve a msdyn_promptmessagelocale
- PATCH /msdyn_promptmessagelocales({msdyn_promptmessagelocaleid}) — updateMsdyn_promptmessagelocale: Update (or upsert) a msdyn_promptmessagelocale
- DELETE /msdyn_promptmessagelocales({msdyn_promptmessagelocaleid}) — deleteMsdyn_promptmessagelocale: Delete a msdyn_promptmessagelocale

## msdyn_promptmessagetemplate
- GET /msdyn_promptmessagetemplates — listMsdyn_promptmessagetemplates: List msdyn_promptmessagetemplates
- POST /msdyn_promptmessagetemplates — createMsdyn_promptmessagetemplate: Create a msdyn_promptmessagetemplate
- GET /msdyn_promptmessagetemplates({msdyn_promptmessagetemplateid}) — getMsdyn_promptmessagetemplate: Retrieve a msdyn_promptmessagetemplate
- PATCH /msdyn_promptmessagetemplates({msdyn_promptmessagetemplateid}) — updateMsdyn_promptmessagetemplate: Update (or upsert) a msdyn_promptmessagetemplate
- DELETE /msdyn_promptmessagetemplates({msdyn_promptmessagetemplateid}) — deleteMsdyn_promptmessagetemplate: Delete a msdyn_promptmessagetemplate

## msdyn_property
- GET /msdyn_properties — listMsdyn_properties: List msdyn_properties
- POST /msdyn_properties — createMsdyn_property: Create a msdyn_property
- GET /msdyn_properties({msdyn_propertyid}) — getMsdyn_property: Retrieve a msdyn_property
- PATCH /msdyn_properties({msdyn_propertyid}) — updateMsdyn_property: Update (or upsert) a msdyn_property
- DELETE /msdyn_properties({msdyn_propertyid}) — deleteMsdyn_property: Delete a msdyn_property

## msdyn_propertyassetassociation
- GET /msdyn_propertyassetassociations — listMsdyn_propertyassetassociations: List msdyn_propertyassetassociations
- POST /msdyn_propertyassetassociations — createMsdyn_propertyassetassociation: Create a msdyn_propertyassetassociation
- GET /msdyn_propertyassetassociations({msdyn_propertyassetassociationid}) — getMsdyn_propertyassetassociation: Retrieve a msdyn_propertyassetassociation
- PATCH /msdyn_propertyassetassociations({msdyn_propertyassetassociationid}) — updateMsdyn_propertyassetassociation: Update (or upsert) a msdyn_propertyassetassociation
- DELETE /msdyn_propertyassetassociations({msdyn_propertyassetassociationid}) — deleteMsdyn_propertyassetassociation: Delete a msdyn_propertyassetassociation

## msdyn_propertylocationassociation
- GET /msdyn_propertylocationassociations — listMsdyn_propertylocationassociations: List msdyn_propertylocationassociations
- POST /msdyn_propertylocationassociations — createMsdyn_propertylocationassociation: Create a msdyn_propertylocationassociation
- GET /msdyn_propertylocationassociations({msdyn_propertylocationassociationid}) — getMsdyn_propertylocationassociation: Retrieve a msdyn_propertylocationassociation
- PATCH /msdyn_propertylocationassociations({msdyn_propertylocationassociationid}) — updateMsdyn_propertylocationassociation: Update (or upsert) a msdyn_propertylocationassociation
- DELETE /msdyn_propertylocationassociations({msdyn_propertylocationassociationid}) — deleteMsdyn_propertylocationassociation: Delete a msdyn_propertylocationassociation

## msdyn_propertylog
- GET /msdyn_propertylogs — listMsdyn_propertylogs: List msdyn_propertylogs
- POST /msdyn_propertylogs — createMsdyn_propertylog: Create a msdyn_propertylog
- GET /msdyn_propertylogs({msdyn_propertylogid}) — getMsdyn_propertylog: Retrieve a msdyn_propertylog
- PATCH /msdyn_propertylogs({msdyn_propertylogid}) — updateMsdyn_propertylog: Update (or upsert) a msdyn_propertylog
- DELETE /msdyn_propertylogs({msdyn_propertylogid}) — deleteMsdyn_propertylog: Delete a msdyn_propertylog

## msdyn_propertytemplateassociation
- GET /msdyn_propertytemplateassociations — listMsdyn_propertytemplateassociations: List msdyn_propertytemplateassociations
- POST /msdyn_propertytemplateassociations — createMsdyn_propertytemplateassociation: Create a msdyn_propertytemplateassociation
- GET /msdyn_propertytemplateassociations({msdyn_propertytemplateassociationid}) — getMsdyn_propertytemplateassociation: Retrieve a msdyn_propertytemplateassociation
- PATCH /msdyn_propertytemplateassociations({msdyn_propertytemplateassociationid}) — updateMsdyn_propertytemplateassociation: Update (or upsert) a msdyn_propertytemplateassociation
- DELETE /msdyn_propertytemplateassociations({msdyn_propertytemplateassociationid}) — deleteMsdyn_propertytemplateassociation: Delete a msdyn_propertytemplateassociation

## msdyn_provider
- GET /msdyn_providers — listMsdyn_providers: List msdyn_providers
- POST /msdyn_providers — createMsdyn_provider: Create a msdyn_provider
- GET /msdyn_providers({msdyn_providerid}) — getMsdyn_provider: Retrieve a msdyn_provider
- PATCH /msdyn_providers({msdyn_providerid}) — updateMsdyn_provider: Update (or upsert) a msdyn_provider
- DELETE /msdyn_providers({msdyn_providerid}) — deleteMsdyn_provider: Delete a msdyn_provider

## msdyn_qinotificationconfig
- GET /msdyn_qinotificationconfigs — listMsdyn_qinotificationconfigs: List msdyn_qinotificationconfigs
- POST /msdyn_qinotificationconfigs — createMsdyn_qinotificationconfig: Create a msdyn_qinotificationconfig
- GET /msdyn_qinotificationconfigs({msdyn_qinotificationconfigid}) — getMsdyn_qinotificationconfig: Retrieve a msdyn_qinotificationconfig
- PATCH /msdyn_qinotificationconfigs({msdyn_qinotificationconfigid}) — updateMsdyn_qinotificationconfig: Update (or upsert) a msdyn_qinotificationconfig
- DELETE /msdyn_qinotificationconfigs({msdyn_qinotificationconfigid}) — deleteMsdyn_qinotificationconfig: Delete a msdyn_qinotificationconfig

## msdyn_qinotificationconfigitem
- GET /msdyn_qinotificationconfigitems — listMsdyn_qinotificationconfigitems: List msdyn_qinotificationconfigitems
- POST /msdyn_qinotificationconfigitems — createMsdyn_qinotificationconfigitem: Create a msdyn_qinotificationconfigitem
- GET /msdyn_qinotificationconfigitems({msdyn_qinotificationconfigitemid}) — getMsdyn_qinotificationconfigitem: Retrieve a msdyn_qinotificationconfigitem
- PATCH /msdyn_qinotificationconfigitems({msdyn_qinotificationconfigitemid}) — updateMsdyn_qinotificationconfigitem: Update (or upsert) a msdyn_qinotificationconfigitem
- DELETE /msdyn_qinotificationconfigitems({msdyn_qinotificationconfigitemid}) — deleteMsdyn_qinotificationconfigitem: Delete a msdyn_qinotificationconfigitem

## msdyn_qna
- GET /msdyn_qnas — listMsdyn_qnas: List msdyn_qnas
- POST /msdyn_qnas — createMsdyn_qna: Create a msdyn_qna
- GET /msdyn_qnas({msdyn_qnaid}) — getMsdyn_qna: Retrieve a msdyn_qna
- PATCH /msdyn_qnas({msdyn_qnaid}) — updateMsdyn_qna: Update (or upsert) a msdyn_qna
- DELETE /msdyn_qnas({msdyn_qnaid}) — deleteMsdyn_qna: Delete a msdyn_qna

## msdyn_qualificationagenttrigger
- GET /msdyn_qualificationagenttriggers — listMsdyn_qualificationagenttriggers: List msdyn_qualificationagenttriggers
- POST /msdyn_qualificationagenttriggers — createMsdyn_qualificationagenttrigger: Create a msdyn_qualificationagenttrigger
- GET /msdyn_qualificationagenttriggers({msdyn_qualificationagenttriggerid}) — getMsdyn_qualificationagenttrigger: Retrieve a msdyn_qualificationagenttrigger
- PATCH /msdyn_qualificationagenttriggers({msdyn_qualificationagenttriggerid}) — updateMsdyn_qualificationagenttrigger: Update (or upsert) a msdyn_qualificationagenttrigger
- DELETE /msdyn_qualificationagenttriggers({msdyn_qualificationagenttriggerid}) — deleteMsdyn_qualificationagenttrigger: Delete a msdyn_qualificationagenttrigger

## msdyn_qualityindicator
- GET /msdyn_qualityindicators — listMsdyn_qualityindicators: List msdyn_qualityindicators
- POST /msdyn_qualityindicators — createMsdyn_qualityindicator: Create a msdyn_qualityindicator
- GET /msdyn_qualityindicators({msdyn_qualityindicatorid}) — getMsdyn_qualityindicator: Retrieve a msdyn_qualityindicator
- PATCH /msdyn_qualityindicators({msdyn_qualityindicatorid}) — updateMsdyn_qualityindicator: Update (or upsert) a msdyn_qualityindicator
- DELETE /msdyn_qualityindicators({msdyn_qualityindicatorid}) — deleteMsdyn_qualityindicator: Delete a msdyn_qualityindicator

## msdyn_qualityindicatorversion
- GET /msdyn_qualityindicatorversions — listMsdyn_qualityindicatorversions: List msdyn_qualityindicatorversions
- POST /msdyn_qualityindicatorversions — createMsdyn_qualityindicatorversion: Create a msdyn_qualityindicatorversion
- GET /msdyn_qualityindicatorversions({msdyn_qualityindicatorversionid}) — getMsdyn_qualityindicatorversion: Retrieve a msdyn_qualityindicatorversion
- PATCH /msdyn_qualityindicatorversions({msdyn_qualityindicatorversionid}) — updateMsdyn_qualityindicatorversion: Update (or upsert) a msdyn_qualityindicatorversion
- DELETE /msdyn_qualityindicatorversions({msdyn_qualityindicatorversionid}) — deleteMsdyn_qualityindicatorversion: Delete a msdyn_qualityindicatorversion

## msdyn_queueextension
- GET /msdyn_queueextensions — listMsdyn_queueextensions: List msdyn_queueextensions
- POST /msdyn_queueextensions — createMsdyn_queueextension: Create a msdyn_queueextension
- GET /msdyn_queueextensions({msdyn_queueextensionid}) — getMsdyn_queueextension: Retrieve a msdyn_queueextension
- PATCH /msdyn_queueextensions({msdyn_queueextensionid}) — updateMsdyn_queueextension: Update (or upsert) a msdyn_queueextension
- DELETE /msdyn_queueextensions({msdyn_queueextensionid}) — deleteMsdyn_queueextension: Delete a msdyn_queueextension

## msdyn_queueusergroupmembership
- GET /msdyn_queueusergroupmemberships — listMsdyn_queueusergroupmemberships: List msdyn_queueusergroupmemberships
- POST /msdyn_queueusergroupmemberships — createMsdyn_queueusergroupmembership: Create a msdyn_queueusergroupmembership
- GET /msdyn_queueusergroupmemberships({msdyn_queueusergroupmembershipid}) — getMsdyn_queueusergroupmembership: Retrieve a msdyn_queueusergroupmembership
- PATCH /msdyn_queueusergroupmemberships({msdyn_queueusergroupmembershipid}) — updateMsdyn_queueusergroupmembership: Update (or upsert) a msdyn_queueusergroupmembership
- DELETE /msdyn_queueusergroupmemberships({msdyn_queueusergroupmembershipid}) — deleteMsdyn_queueusergroupmembership: Delete a msdyn_queueusergroupmembership

## msdyn_rawactioncatalogue
- GET /msdyn_rawactioncatalogues — listMsdyn_rawactioncatalogues: List msdyn_rawactioncatalogues
- POST /msdyn_rawactioncatalogues — createMsdyn_rawactioncatalogue: Create a msdyn_rawactioncatalogue
- GET /msdyn_rawactioncatalogues({msdyn_rawactioncatalogueid}) — getMsdyn_rawactioncatalogue: Retrieve a msdyn_rawactioncatalogue
- PATCH /msdyn_rawactioncatalogues({msdyn_rawactioncatalogueid}) — updateMsdyn_rawactioncatalogue: Update (or upsert) a msdyn_rawactioncatalogue
- DELETE /msdyn_rawactioncatalogues({msdyn_rawactioncatalogueid}) — deleteMsdyn_rawactioncatalogue: Delete a msdyn_rawactioncatalogue

## msdyn_rawinsight
- GET /msdyn_rawinsights — listMsdyn_rawinsights: List msdyn_rawinsights
- POST /msdyn_rawinsights — createMsdyn_rawinsight: Create a msdyn_rawinsight
- GET /msdyn_rawinsights({msdyn_rawinsightid}) — getMsdyn_rawinsight: Retrieve a msdyn_rawinsight
- PATCH /msdyn_rawinsights({msdyn_rawinsightid}) — updateMsdyn_rawinsight: Update (or upsert) a msdyn_rawinsight
- DELETE /msdyn_rawinsights({msdyn_rawinsightid}) — deleteMsdyn_rawinsight: Delete a msdyn_rawinsight

## msdyn_rawinsightentitylink
- GET /msdyn_rawinsightentitylinks — listMsdyn_rawinsightentitylinks: List msdyn_rawinsightentitylinks
- POST /msdyn_rawinsightentitylinks — createMsdyn_rawinsightentitylink: Create a msdyn_rawinsightentitylink
- GET /msdyn_rawinsightentitylinks({msdyn_rawinsightentitylinkid}) — getMsdyn_rawinsightentitylink: Retrieve a msdyn_rawinsightentitylink
- PATCH /msdyn_rawinsightentitylinks({msdyn_rawinsightentitylinkid}) — updateMsdyn_rawinsightentitylink: Update (or upsert) a msdyn_rawinsightentitylink
- DELETE /msdyn_rawinsightentitylinks({msdyn_rawinsightentitylinkid}) — deleteMsdyn_rawinsightentitylink: Delete a msdyn_rawinsightentitylink

## msdyn_rcswatermark
- GET /msdyn_rcswatermarks — listMsdyn_rcswatermarks: List msdyn_rcswatermarks
- POST /msdyn_rcswatermarks — createMsdyn_rcswatermark: Create a msdyn_rcswatermark
- GET /msdyn_rcswatermarks({msdyn_rcswatermarkid}) — getMsdyn_rcswatermark: Retrieve a msdyn_rcswatermark
- PATCH /msdyn_rcswatermarks({msdyn_rcswatermarkid}) — updateMsdyn_rcswatermark: Update (or upsert) a msdyn_rcswatermark
- DELETE /msdyn_rcswatermarks({msdyn_rcswatermarkid}) — deleteMsdyn_rcswatermark: Delete a msdyn_rcswatermark

## msdyn_readtracker
- GET /msdyn_readtrackers — listMsdyn_readtrackers: List msdyn_readtrackers
- POST /msdyn_readtrackers — createMsdyn_readtracker: Create a msdyn_readtracker
- GET /msdyn_readtrackers({msdyn_readtrackerid}) — getMsdyn_readtracker: Retrieve a msdyn_readtracker
- PATCH /msdyn_readtrackers({msdyn_readtrackerid}) — updateMsdyn_readtracker: Update (or upsert) a msdyn_readtracker
- DELETE /msdyn_readtrackers({msdyn_readtrackerid}) — deleteMsdyn_readtracker: Delete a msdyn_readtracker

## msdyn_readtrackingenabledinfo
- GET /msdyn_readtrackingenabledinfos — listMsdyn_readtrackingenabledinfos: List msdyn_readtrackingenabledinfos
- POST /msdyn_readtrackingenabledinfos — createMsdyn_readtrackingenabledinfo: Create a msdyn_readtrackingenabledinfo
- GET /msdyn_readtrackingenabledinfos({msdyn_readtrackingenabledinfoid}) — getMsdyn_readtrackingenabledinfo: Retrieve a msdyn_readtrackingenabledinfo
- PATCH /msdyn_readtrackingenabledinfos({msdyn_readtrackingenabledinfoid}) — updateMsdyn_readtrackingenabledinfo: Update (or upsert) a msdyn_readtrackingenabledinfo
- DELETE /msdyn_readtrackingenabledinfos({msdyn_readtrackingenabledinfoid}) — deleteMsdyn_readtrackingenabledinfo: Delete a msdyn_readtrackingenabledinfo

## msdyn_realtimescoring
- GET /msdyn_realtimescorings — listMsdyn_realtimescorings: List msdyn_realtimescorings
- POST /msdyn_realtimescorings — createMsdyn_realtimescoring: Create a msdyn_realtimescoring
- GET /msdyn_realtimescorings({msdyn_realtimescoringid}) — getMsdyn_realtimescoring: Retrieve a msdyn_realtimescoring
- PATCH /msdyn_realtimescorings({msdyn_realtimescoringid}) — updateMsdyn_realtimescoring: Update (or upsert) a msdyn_realtimescoring
- DELETE /msdyn_realtimescorings({msdyn_realtimescoringid}) — deleteMsdyn_realtimescoring: Delete a msdyn_realtimescoring

## msdyn_realtimescoringoperation
- GET /msdyn_realtimescoringoperations — listMsdyn_realtimescoringoperations: List msdyn_realtimescoringoperations
- POST /msdyn_realtimescoringoperations — createMsdyn_realtimescoringoperation: Create a msdyn_realtimescoringoperation
- GET /msdyn_realtimescoringoperations({msdyn_realtimescoringoperationid}) — getMsdyn_realtimescoringoperation: Retrieve a msdyn_realtimescoringoperation
- PATCH /msdyn_realtimescoringoperations({msdyn_realtimescoringoperationid}) — updateMsdyn_realtimescoringoperation: Update (or upsert) a msdyn_realtimescoringoperation
- DELETE /msdyn_realtimescoringoperations({msdyn_realtimescoringoperationid}) — deleteMsdyn_realtimescoringoperation: Delete a msdyn_realtimescoringoperation

## msdyn_recommendedactionderivedinsight
- GET /msdyn_recommendedactionderivedinsights — listMsdyn_recommendedactionderivedinsights: List msdyn_recommendedactionderivedinsights
- POST /msdyn_recommendedactionderivedinsights — createMsdyn_recommendedactionderivedinsight: Create a msdyn_recommendedactionderivedinsight
- GET /msdyn_recommendedactionderivedinsights({msdyn_recommendedactionderivedinsightid}) — getMsdyn_recommendedactionderivedinsight: Retrieve a msdyn_recommendedactionderivedinsight
- PATCH /msdyn_recommendedactionderivedinsights({msdyn_recommendedactionderivedinsightid}) — updateMsdyn_recommendedactionderivedinsight: Update (or upsert) a msdyn_recommendedactionderivedinsight
- DELETE /msdyn_recommendedactionderivedinsights({msdyn_recommendedactionderivedinsightid}) — deleteMsdyn_recommendedactionderivedinsight: Delete a msdyn_recommendedactionderivedinsight

## msdyn_recommendedactionpullwatermark
- GET /msdyn_recommendedactionpullwatermarks — listMsdyn_recommendedactionpullwatermarks: List msdyn_recommendedactionpullwatermarks
- POST /msdyn_recommendedactionpullwatermarks — createMsdyn_recommendedactionpullwatermark: Create a msdyn_recommendedactionpullwatermark
- GET /msdyn_recommendedactionpullwatermarks({msdyn_recommendedactionpullwatermarkid}) — getMsdyn_recommendedactionpullwatermark: Retrieve a msdyn_recommendedactionpullwatermark
- PATCH /msdyn_recommendedactionpullwatermarks({msdyn_recommendedactionpullwatermarkid}) — updateMsdyn_recommendedactionpullwatermark: Update (or upsert) a msdyn_recommendedactionpullwatermark
- DELETE /msdyn_recommendedactionpullwatermarks({msdyn_recommendedactionpullwatermarkid}) — deleteMsdyn_recommendedactionpullwatermark: Delete a msdyn_recommendedactionpullwatermark

## msdyn_recommendedactionrundetails
- GET /msdyn_recommendedactionrundetailses — listMsdyn_recommendedactionrundetailses: List msdyn_recommendedactionrundetailses
- POST /msdyn_recommendedactionrundetailses — createMsdyn_recommendedactionrundetails: Create a msdyn_recommendedactionrundetails
- GET /msdyn_recommendedactionrundetailses({msdyn_recommendedactionrundetailsid}) — getMsdyn_recommendedactionrundetails: Retrieve a msdyn_recommendedactionrundetails
- PATCH /msdyn_recommendedactionrundetailses({msdyn_recommendedactionrundetailsid}) — updateMsdyn_recommendedactionrundetails: Update (or upsert) a msdyn_recommendedactionrundetails
- DELETE /msdyn_recommendedactionrundetailses({msdyn_recommendedactionrundetailsid}) — deleteMsdyn_recommendedactionrundetails: Delete a msdyn_recommendedactionrundetails

## msdyn_recommendedactionsourceagentconfig
- GET /msdyn_recommendedactionsourceagentconfigs — listMsdyn_recommendedactionsourceagentconfigs: List msdyn_recommendedactionsourceagentconfigs
- POST /msdyn_recommendedactionsourceagentconfigs — createMsdyn_recommendedactionsourceagentconfig: Create a msdyn_recommendedactionsourceagentconfig
- GET /msdyn_recommendedactionsourceagentconfigs({msdyn_recommendedactionsourceagentconfigid}) — getMsdyn_recommendedactionsourceagentconfig: Retrieve a msdyn_recommendedactionsourceagentconfig
- PATCH /msdyn_recommendedactionsourceagentconfigs({msdyn_recommendedactionsourceagentconfigid}) — updateMsdyn_recommendedactionsourceagentconfig: Update (or upsert) a msdyn_recommendedactionsourceagentconfig
- DELETE /msdyn_recommendedactionsourceagentconfigs({msdyn_recommendedactionsourceagentconfigid}) — deleteMsdyn_recommendedactionsourceagentconfig: Delete a msdyn_recommendedactionsourceagentconfig

## msdyn_recomputetracker
- GET /msdyn_recomputetrackers — listMsdyn_recomputetrackers: List msdyn_recomputetrackers
- POST /msdyn_recomputetrackers — createMsdyn_recomputetracker: Create a msdyn_recomputetracker
- GET /msdyn_recomputetrackers({msdyn_recomputetrackerid}) — getMsdyn_recomputetracker: Retrieve a msdyn_recomputetracker
- PATCH /msdyn_recomputetrackers({msdyn_recomputetrackerid}) — updateMsdyn_recomputetracker: Update (or upsert) a msdyn_recomputetracker
- DELETE /msdyn_recomputetrackers({msdyn_recomputetrackerid}) — deleteMsdyn_recomputetracker: Delete a msdyn_recomputetracker

## msdyn_recurrence
- GET /msdyn_recurrences — listMsdyn_recurrences: List msdyn_recurrences
- POST /msdyn_recurrences — createMsdyn_recurrence: Create a msdyn_recurrence
- GET /msdyn_recurrences({msdyn_recurrenceid}) — getMsdyn_recurrence: Retrieve a msdyn_recurrence
- PATCH /msdyn_recurrences({msdyn_recurrenceid}) — updateMsdyn_recurrence: Update (or upsert) a msdyn_recurrence
- DELETE /msdyn_recurrences({msdyn_recurrenceid}) — deleteMsdyn_recurrence: Delete a msdyn_recurrence

## msdyn_recurringsalesaction
- GET /msdyn_recurringsalesactions — listMsdyn_recurringsalesactions: List msdyn_recurringsalesactions
- POST /msdyn_recurringsalesactions — createMsdyn_recurringsalesaction: Create a msdyn_recurringsalesaction
- GET /msdyn_recurringsalesactions({msdyn_recurringsalesactionid}) — getMsdyn_recurringsalesaction: Retrieve a msdyn_recurringsalesaction
- PATCH /msdyn_recurringsalesactions({msdyn_recurringsalesactionid}) — updateMsdyn_recurringsalesaction: Update (or upsert) a msdyn_recurringsalesaction
- DELETE /msdyn_recurringsalesactions({msdyn_recurringsalesactionid}) — deleteMsdyn_recurringsalesaction: Delete a msdyn_recurringsalesaction

## msdyn_recurringsalesactionv2
- GET /msdyn_recurringsalesactionsv2 — listMsdyn_recurringsalesactionsv2: List msdyn_recurringsalesactionsv2
- POST /msdyn_recurringsalesactionsv2 — createMsdyn_recurringsalesactionv2: Create a msdyn_recurringsalesactionv2
- GET /msdyn_recurringsalesactionsv2({msdyn_recurringsalesactionv2id}) — getMsdyn_recurringsalesactionv2: Retrieve a msdyn_recurringsalesactionv2
- PATCH /msdyn_recurringsalesactionsv2({msdyn_recurringsalesactionv2id}) — updateMsdyn_recurringsalesactionv2: Update (or upsert) a msdyn_recurringsalesactionv2
- DELETE /msdyn_recurringsalesactionsv2({msdyn_recurringsalesactionv2id}) — deleteMsdyn_recurringsalesactionv2: Delete a msdyn_recurringsalesactionv2

## msdyn_region
- GET /msdyn_regions — listMsdyn_regions: List msdyn_regions
- POST /msdyn_regions — createMsdyn_region: Create a msdyn_region
- GET /msdyn_regions({msdyn_regionid}) — getMsdyn_region: Retrieve a msdyn_region
- PATCH /msdyn_regions({msdyn_regionid}) — updateMsdyn_region: Update (or upsert) a msdyn_region
- DELETE /msdyn_regions({msdyn_regionid}) — deleteMsdyn_region: Delete a msdyn_region

## msdyn_relatedconversationtriggertable
- GET /msdyn_relatedconversationtriggertables — listMsdyn_relatedconversationtriggertables: List msdyn_relatedconversationtriggertables
- POST /msdyn_relatedconversationtriggertables — createMsdyn_relatedconversationtriggertable: Create a msdyn_relatedconversationtriggertable
- GET /msdyn_relatedconversationtriggertables({msdyn_relatedconversationtriggertableid}) — getMsdyn_relatedconversationtriggertable: Retrieve a msdyn_relatedconversationtriggertable
- PATCH /msdyn_relatedconversationtriggertables({msdyn_relatedconversationtriggertableid}) — updateMsdyn_relatedconversationtriggertable: Update (or upsert) a msdyn_relatedconversationtriggertable
- DELETE /msdyn_relatedconversationtriggertables({msdyn_relatedconversationtriggertableid}) — deleteMsdyn_relatedconversationtriggertable: Delete a msdyn_relatedconversationtriggertable

## msdyn_relationshipanalyticsmetadata
- GET /msdyn_relationshipanalyticsmetadatas — listMsdyn_relationshipanalyticsmetadatas: List msdyn_relationshipanalyticsmetadatas
- POST /msdyn_relationshipanalyticsmetadatas — createMsdyn_relationshipanalyticsmetadata: Create a msdyn_relationshipanalyticsmetadata
- GET /msdyn_relationshipanalyticsmetadatas({msdyn_relationshipanalyticsmetadataid}) — getMsdyn_relationshipanalyticsmetadata: Retrieve a msdyn_relationshipanalyticsmetadata
- PATCH /msdyn_relationshipanalyticsmetadatas({msdyn_relationshipanalyticsmetadataid}) — updateMsdyn_relationshipanalyticsmetadata: Update (or upsert) a msdyn_relationshipanalyticsmetadata
- DELETE /msdyn_relationshipanalyticsmetadatas({msdyn_relationshipanalyticsmetadataid}) — deleteMsdyn_relationshipanalyticsmetadata: Delete a msdyn_relationshipanalyticsmetadata

## msdyn_reportbookmark
- GET /msdyn_reportbookmarks — listMsdyn_reportbookmarks: List msdyn_reportbookmarks
- POST /msdyn_reportbookmarks — createMsdyn_reportbookmark: Create a msdyn_reportbookmark
- GET /msdyn_reportbookmarks({msdyn_reportbookmarkid}) — getMsdyn_reportbookmark: Retrieve a msdyn_reportbookmark
- PATCH /msdyn_reportbookmarks({msdyn_reportbookmarkid}) — updateMsdyn_reportbookmark: Update (or upsert) a msdyn_reportbookmark
- DELETE /msdyn_reportbookmarks({msdyn_reportbookmarkid}) — deleteMsdyn_reportbookmark: Delete a msdyn_reportbookmark

## msdyn_richtextfile
- GET /msdyn_richtextfiles — listMsdyn_richtextfiles: List msdyn_richtextfiles
- POST /msdyn_richtextfiles — createMsdyn_richtextfile: Create a msdyn_richtextfile
- GET /msdyn_richtextfiles({msdyn_richtextfileid}) — getMsdyn_richtextfile: Retrieve a msdyn_richtextfile
- PATCH /msdyn_richtextfiles({msdyn_richtextfileid}) — updateMsdyn_richtextfile: Update (or upsert) a msdyn_richtextfile
- DELETE /msdyn_richtextfiles({msdyn_richtextfileid}) — deleteMsdyn_richtextfile: Delete a msdyn_richtextfile

## msdyn_rolloutplan
- GET /msdyn_rolloutplans — listMsdyn_rolloutplans: List msdyn_rolloutplans
- POST /msdyn_rolloutplans — createMsdyn_rolloutplan: Create a msdyn_rolloutplan
- GET /msdyn_rolloutplans({msdyn_rolloutplanid}) — getMsdyn_rolloutplan: Retrieve a msdyn_rolloutplan
- PATCH /msdyn_rolloutplans({msdyn_rolloutplanid}) — updateMsdyn_rolloutplan: Update (or upsert) a msdyn_rolloutplan
- DELETE /msdyn_rolloutplans({msdyn_rolloutplanid}) — deleteMsdyn_rolloutplan: Delete a msdyn_rolloutplan

## msdyn_routingconfiguration
- GET /msdyn_routingconfigurations — listMsdyn_routingconfigurations: List msdyn_routingconfigurations
- POST /msdyn_routingconfigurations — createMsdyn_routingconfiguration: Create a msdyn_routingconfiguration
- GET /msdyn_routingconfigurations({msdyn_routingconfigurationid}) — getMsdyn_routingconfiguration: Retrieve a msdyn_routingconfiguration
- PATCH /msdyn_routingconfigurations({msdyn_routingconfigurationid}) — updateMsdyn_routingconfiguration: Update (or upsert) a msdyn_routingconfiguration
- DELETE /msdyn_routingconfigurations({msdyn_routingconfigurationid}) — deleteMsdyn_routingconfiguration: Delete a msdyn_routingconfiguration

## msdyn_routingconfigurationstep
- GET /msdyn_routingconfigurationsteps — listMsdyn_routingconfigurationsteps: List msdyn_routingconfigurationsteps
- POST /msdyn_routingconfigurationsteps — createMsdyn_routingconfigurationstep: Create a msdyn_routingconfigurationstep
- GET /msdyn_routingconfigurationsteps({msdyn_routingconfigurationstepid}) — getMsdyn_routingconfigurationstep: Retrieve a msdyn_routingconfigurationstep
- PATCH /msdyn_routingconfigurationsteps({msdyn_routingconfigurationstepid}) — updateMsdyn_routingconfigurationstep: Update (or upsert) a msdyn_routingconfigurationstep
- DELETE /msdyn_routingconfigurationsteps({msdyn_routingconfigurationstepid}) — deleteMsdyn_routingconfigurationstep: Delete a msdyn_routingconfigurationstep

## msdyn_routingrequest
- GET /msdyn_routingrequests — listMsdyn_routingrequests: List msdyn_routingrequests
- POST /msdyn_routingrequests — createMsdyn_routingrequest: Create a msdyn_routingrequest
- GET /msdyn_routingrequests({msdyn_routingrequestid}) — getMsdyn_routingrequest: Retrieve a msdyn_routingrequest
- PATCH /msdyn_routingrequests({msdyn_routingrequestid}) — updateMsdyn_routingrequest: Update (or upsert) a msdyn_routingrequest
- DELETE /msdyn_routingrequests({msdyn_routingrequestid}) — deleteMsdyn_routingrequest: Delete a msdyn_routingrequest

## msdyn_routingrulesetsetting
- GET /msdyn_routingrulesetsettings — listMsdyn_routingrulesetsettings: List msdyn_routingrulesetsettings
- POST /msdyn_routingrulesetsettings — createMsdyn_routingrulesetsetting: Create a msdyn_routingrulesetsetting
- GET /msdyn_routingrulesetsettings({msdyn_routingrulesetsettingid}) — getMsdyn_routingrulesetsetting: Retrieve a msdyn_routingrulesetsetting
- PATCH /msdyn_routingrulesetsettings({msdyn_routingrulesetsettingid}) — updateMsdyn_routingrulesetsetting: Update (or upsert) a msdyn_routingrulesetsetting
- DELETE /msdyn_routingrulesetsettings({msdyn_routingrulesetsettingid}) — deleteMsdyn_routingrulesetsetting: Delete a msdyn_routingrulesetsetting

## msdyn_rtestructuredtemplate
- GET /msdyn_rtestructuredtemplates — listMsdyn_rtestructuredtemplates: List msdyn_rtestructuredtemplates
- POST /msdyn_rtestructuredtemplates — createMsdyn_rtestructuredtemplate: Create a msdyn_rtestructuredtemplate
- GET /msdyn_rtestructuredtemplates({msdyn_rtestructuredtemplateid}) — getMsdyn_rtestructuredtemplate: Retrieve a msdyn_rtestructuredtemplate
- PATCH /msdyn_rtestructuredtemplates({msdyn_rtestructuredtemplateid}) — updateMsdyn_rtestructuredtemplate: Update (or upsert) a msdyn_rtestructuredtemplate
- DELETE /msdyn_rtestructuredtemplates({msdyn_rtestructuredtemplateid}) — deleteMsdyn_rtestructuredtemplate: Delete a msdyn_rtestructuredtemplate

## msdyn_rtestructuredtemplateconfig
- GET /msdyn_rtestructuredtemplateconfigs — listMsdyn_rtestructuredtemplateconfigs: List msdyn_rtestructuredtemplateconfigs
- POST /msdyn_rtestructuredtemplateconfigs — createMsdyn_rtestructuredtemplateconfig: Create a msdyn_rtestructuredtemplateconfig
- GET /msdyn_rtestructuredtemplateconfigs({msdyn_rtestructuredtemplateconfigid}) — getMsdyn_rtestructuredtemplateconfig: Retrieve a msdyn_rtestructuredtemplateconfig
- PATCH /msdyn_rtestructuredtemplateconfigs({msdyn_rtestructuredtemplateconfigid}) — updateMsdyn_rtestructuredtemplateconfig: Update (or upsert) a msdyn_rtestructuredtemplateconfig
- DELETE /msdyn_rtestructuredtemplateconfigs({msdyn_rtestructuredtemplateconfigid}) — deleteMsdyn_rtestructuredtemplateconfig: Delete a msdyn_rtestructuredtemplateconfig

## msdyn_rtetemplatemapping
- GET /msdyn_rtetemplatemappings — listMsdyn_rtetemplatemappings: List msdyn_rtetemplatemappings
- POST /msdyn_rtetemplatemappings — createMsdyn_rtetemplatemapping: Create a msdyn_rtetemplatemapping
- GET /msdyn_rtetemplatemappings({msdyn_rtetemplatemappingid}) — getMsdyn_rtetemplatemapping: Retrieve a msdyn_rtetemplatemapping
- PATCH /msdyn_rtetemplatemappings({msdyn_rtetemplatemappingid}) — updateMsdyn_rtetemplatemapping: Update (or upsert) a msdyn_rtetemplatemapping
- DELETE /msdyn_rtetemplatemappings({msdyn_rtetemplatemappingid}) — deleteMsdyn_rtetemplatemapping: Delete a msdyn_rtetemplatemapping

## msdyn_sabackupdiagnostic
- GET /msdyn_sabackupdiagnostics — listMsdyn_sabackupdiagnostics: List msdyn_sabackupdiagnostics
- POST /msdyn_sabackupdiagnostics — createMsdyn_sabackupdiagnostic: Create a msdyn_sabackupdiagnostic
- GET /msdyn_sabackupdiagnostics({msdyn_sabackupdiagnosticid}) — getMsdyn_sabackupdiagnostic: Retrieve a msdyn_sabackupdiagnostic
- PATCH /msdyn_sabackupdiagnostics({msdyn_sabackupdiagnosticid}) — updateMsdyn_sabackupdiagnostic: Update (or upsert) a msdyn_sabackupdiagnostic
- DELETE /msdyn_sabackupdiagnostics({msdyn_sabackupdiagnosticid}) — deleteMsdyn_sabackupdiagnostic: Delete a msdyn_sabackupdiagnostic

## msdyn_sabatchruninstance
- GET /msdyn_sabatchruninstances — listMsdyn_sabatchruninstances: List msdyn_sabatchruninstances
- POST /msdyn_sabatchruninstances — createMsdyn_sabatchruninstance: Create a msdyn_sabatchruninstance
- GET /msdyn_sabatchruninstances({msdyn_sabatchruninstanceid}) — getMsdyn_sabatchruninstance: Retrieve a msdyn_sabatchruninstance
- PATCH /msdyn_sabatchruninstances({msdyn_sabatchruninstanceid}) — updateMsdyn_sabatchruninstance: Update (or upsert) a msdyn_sabatchruninstance
- DELETE /msdyn_sabatchruninstances({msdyn_sabatchruninstanceid}) — deleteMsdyn_sabatchruninstance: Delete a msdyn_sabatchruninstance

## msdyn_salesaccelerationinsight
- GET /msdyn_salesaccelerationinsights — listMsdyn_salesaccelerationinsights: List msdyn_salesaccelerationinsights
- POST /msdyn_salesaccelerationinsights — createMsdyn_salesaccelerationinsight: Create a msdyn_salesaccelerationinsight
- GET /msdyn_salesaccelerationinsights({msdyn_salesaccelerationinsightid}) — getMsdyn_salesaccelerationinsight: Retrieve a msdyn_salesaccelerationinsight
- PATCH /msdyn_salesaccelerationinsights({msdyn_salesaccelerationinsightid}) — updateMsdyn_salesaccelerationinsight: Update (or upsert) a msdyn_salesaccelerationinsight
- DELETE /msdyn_salesaccelerationinsights({msdyn_salesaccelerationinsightid}) — deleteMsdyn_salesaccelerationinsight: Delete a msdyn_salesaccelerationinsight

## msdyn_salesaccelerationsettings
- GET /msdyn_salesaccelerationsettingset — listMsdyn_salesaccelerationsettingset: List msdyn_salesaccelerationsettingset
- POST /msdyn_salesaccelerationsettingset — createMsdyn_salesaccelerationsettings: Create a msdyn_salesaccelerationsettings
- GET /msdyn_salesaccelerationsettingset({msdyn_salesaccelerationsettingsid}) — getMsdyn_salesaccelerationsettings: Retrieve a msdyn_salesaccelerationsettings
- PATCH /msdyn_salesaccelerationsettingset({msdyn_salesaccelerationsettingsid}) — updateMsdyn_salesaccelerationsettings: Update (or upsert) a msdyn_salesaccelerationsettings
- DELETE /msdyn_salesaccelerationsettingset({msdyn_salesaccelerationsettingsid}) — deleteMsdyn_salesaccelerationsettings: Delete a msdyn_salesaccelerationsettings

## msdyn_salesagentconfiguration
- GET /msdyn_salesagentconfigurations — listMsdyn_salesagentconfigurations: List msdyn_salesagentconfigurations
- POST /msdyn_salesagentconfigurations — createMsdyn_salesagentconfiguration: Create a msdyn_salesagentconfiguration
- GET /msdyn_salesagentconfigurations({msdyn_salesagentconfigurationid}) — getMsdyn_salesagentconfiguration: Retrieve a msdyn_salesagentconfiguration
- PATCH /msdyn_salesagentconfigurations({msdyn_salesagentconfigurationid}) — updateMsdyn_salesagentconfiguration: Update (or upsert) a msdyn_salesagentconfiguration
- DELETE /msdyn_salesagentconfigurations({msdyn_salesagentconfigurationid}) — deleteMsdyn_salesagentconfiguration: Delete a msdyn_salesagentconfiguration

## msdyn_salesagentconfigurationv2
- GET /msdyn_salesagentconfigurationsv2 — listMsdyn_salesagentconfigurationsv2: List msdyn_salesagentconfigurationsv2
- POST /msdyn_salesagentconfigurationsv2 — createMsdyn_salesagentconfigurationv2: Create a msdyn_salesagentconfigurationv2
- GET /msdyn_salesagentconfigurationsv2({msdyn_salesagentconfigurationv2id}) — getMsdyn_salesagentconfigurationv2: Retrieve a msdyn_salesagentconfigurationv2
- PATCH /msdyn_salesagentconfigurationsv2({msdyn_salesagentconfigurationv2id}) — updateMsdyn_salesagentconfigurationv2: Update (or upsert) a msdyn_salesagentconfigurationv2
- DELETE /msdyn_salesagentconfigurationsv2({msdyn_salesagentconfigurationv2id}) — deleteMsdyn_salesagentconfigurationv2: Delete a msdyn_salesagentconfigurationv2

## msdyn_salesagentexecutionconfig
- GET /msdyn_salesagentexecutionconfigs — listMsdyn_salesagentexecutionconfigs: List msdyn_salesagentexecutionconfigs
- POST /msdyn_salesagentexecutionconfigs — createMsdyn_salesagentexecutionconfig: Create a msdyn_salesagentexecutionconfig
- GET /msdyn_salesagentexecutionconfigs({msdyn_salesagentexecutionconfigid}) — getMsdyn_salesagentexecutionconfig: Retrieve a msdyn_salesagentexecutionconfig
- PATCH /msdyn_salesagentexecutionconfigs({msdyn_salesagentexecutionconfigid}) — updateMsdyn_salesagentexecutionconfig: Update (or upsert) a msdyn_salesagentexecutionconfig
- DELETE /msdyn_salesagentexecutionconfigs({msdyn_salesagentexecutionconfigid}) — deleteMsdyn_salesagentexecutionconfig: Delete a msdyn_salesagentexecutionconfig

## msdyn_salesagenthandover
- GET /msdyn_salesagenthandovers — listMsdyn_salesagenthandovers: List msdyn_salesagenthandovers
- POST /msdyn_salesagenthandovers — createMsdyn_salesagenthandover: Create a msdyn_salesagenthandover
- GET /msdyn_salesagenthandovers({msdyn_salesagenthandoverid}) — getMsdyn_salesagenthandover: Retrieve a msdyn_salesagenthandover
- PATCH /msdyn_salesagenthandovers({msdyn_salesagenthandoverid}) — updateMsdyn_salesagenthandover: Update (or upsert) a msdyn_salesagenthandover
- DELETE /msdyn_salesagenthandovers({msdyn_salesagenthandoverid}) — deleteMsdyn_salesagenthandover: Delete a msdyn_salesagenthandover

## msdyn_salesagentprocessingstate
- GET /msdyn_salesagentprocessingstates — listMsdyn_salesagentprocessingstates: List msdyn_salesagentprocessingstates
- POST /msdyn_salesagentprocessingstates — createMsdyn_salesagentprocessingstate: Create a msdyn_salesagentprocessingstate
- GET /msdyn_salesagentprocessingstates({msdyn_salesagentprocessingstateid}) — getMsdyn_salesagentprocessingstate: Retrieve a msdyn_salesagentprocessingstate
- PATCH /msdyn_salesagentprocessingstates({msdyn_salesagentprocessingstateid}) — updateMsdyn_salesagentprocessingstate: Update (or upsert) a msdyn_salesagentprocessingstate
- DELETE /msdyn_salesagentprocessingstates({msdyn_salesagentprocessingstateid}) — deleteMsdyn_salesagentprocessingstate: Delete a msdyn_salesagentprocessingstate

## msdyn_salesagentprofile
- GET /msdyn_salesagentprofiles — listMsdyn_salesagentprofiles: List msdyn_salesagentprofiles
- POST /msdyn_salesagentprofiles — createMsdyn_salesagentprofile: Create a msdyn_salesagentprofile
- GET /msdyn_salesagentprofiles({msdyn_salesagentprofileid}) — getMsdyn_salesagentprofile: Retrieve a msdyn_salesagentprofile
- PATCH /msdyn_salesagentprofiles({msdyn_salesagentprofileid}) — updateMsdyn_salesagentprofile: Update (or upsert) a msdyn_salesagentprofile
- DELETE /msdyn_salesagentprofiles({msdyn_salesagentprofileid}) — deleteMsdyn_salesagentprofile: Delete a msdyn_salesagentprofile

## msdyn_salesagentrun
- GET /msdyn_salesagentruns — listMsdyn_salesagentruns: List msdyn_salesagentruns
- POST /msdyn_salesagentruns — createMsdyn_salesagentrun: Create a msdyn_salesagentrun
- GET /msdyn_salesagentruns({msdyn_salesagentrunid}) — getMsdyn_salesagentrun: Retrieve a msdyn_salesagentrun
- PATCH /msdyn_salesagentruns({msdyn_salesagentrunid}) — updateMsdyn_salesagentrun: Update (or upsert) a msdyn_salesagentrun
- DELETE /msdyn_salesagentruns({msdyn_salesagentrunid}) — deleteMsdyn_salesagentrun: Delete a msdyn_salesagentrun

## msdyn_salesagentusage
- GET /msdyn_salesagentusages — listMsdyn_salesagentusages: List msdyn_salesagentusages
- POST /msdyn_salesagentusages — createMsdyn_salesagentusage: Create a msdyn_salesagentusage
- GET /msdyn_salesagentusages({msdyn_salesagentusageid}) — getMsdyn_salesagentusage: Retrieve a msdyn_salesagentusage
- PATCH /msdyn_salesagentusages({msdyn_salesagentusageid}) — updateMsdyn_salesagentusage: Update (or upsert) a msdyn_salesagentusage
- DELETE /msdyn_salesagentusages({msdyn_salesagentusageid}) — deleteMsdyn_salesagentusage: Delete a msdyn_salesagentusage

## msdyn_salesassignmentsetting
- GET /msdyn_salesassignmentsettings — listMsdyn_salesassignmentsettings: List msdyn_salesassignmentsettings
- POST /msdyn_salesassignmentsettings — createMsdyn_salesassignmentsetting: Create a msdyn_salesassignmentsetting
- GET /msdyn_salesassignmentsettings({msdyn_salesassignmentsettingid}) — getMsdyn_salesassignmentsetting: Retrieve a msdyn_salesassignmentsetting
- PATCH /msdyn_salesassignmentsettings({msdyn_salesassignmentsettingid}) — updateMsdyn_salesassignmentsetting: Update (or upsert) a msdyn_salesassignmentsetting
- DELETE /msdyn_salesassignmentsettings({msdyn_salesassignmentsettingid}) — deleteMsdyn_salesassignmentsetting: Delete a msdyn_salesassignmentsetting

## msdyn_salescompanyresolverleadtrigger
- GET /msdyn_salescompanyresolverleadtriggers — listMsdyn_salescompanyresolverleadtriggers: List msdyn_salescompanyresolverleadtriggers
- POST /msdyn_salescompanyresolverleadtriggers — createMsdyn_salescompanyresolverleadtrigger: Create a msdyn_salescompanyresolverleadtrigger
- GET /msdyn_salescompanyresolverleadtriggers({msdyn_salescompanyresolverleadtriggerid}) — getMsdyn_salescompanyresolverleadtrigger: Retrieve a msdyn_salescompanyresolverleadtrigger
- PATCH /msdyn_salescompanyresolverleadtriggers({msdyn_salescompanyresolverleadtriggerid}) — updateMsdyn_salescompanyresolverleadtrigger: Update (or upsert) a msdyn_salescompanyresolverleadtrigger
- DELETE /msdyn_salescompanyresolverleadtriggers({msdyn_salescompanyresolverleadtriggerid}) — deleteMsdyn_salescompanyresolverleadtrigger: Delete a msdyn_salescompanyresolverleadtrigger

## msdyn_salescopilotemailinsight
- GET /msdyn_salescopilotemailinsights — listMsdyn_salescopilotemailinsights: List msdyn_salescopilotemailinsights
- POST /msdyn_salescopilotemailinsights — createMsdyn_salescopilotemailinsight: Create a msdyn_salescopilotemailinsight
- GET /msdyn_salescopilotemailinsights({msdyn_salescopilotemailinsightid}) — getMsdyn_salescopilotemailinsight: Retrieve a msdyn_salescopilotemailinsight
- PATCH /msdyn_salescopilotemailinsights({msdyn_salescopilotemailinsightid}) — updateMsdyn_salescopilotemailinsight: Update (or upsert) a msdyn_salescopilotemailinsight
- DELETE /msdyn_salescopilotemailinsights({msdyn_salescopilotemailinsightid}) — deleteMsdyn_salescopilotemailinsight: Delete a msdyn_salescopilotemailinsight

## msdyn_salescopilotinsight
- GET /msdyn_salescopilotinsights — listMsdyn_salescopilotinsights: List msdyn_salescopilotinsights
- POST /msdyn_salescopilotinsights — createMsdyn_salescopilotinsight: Create a msdyn_salescopilotinsight
- GET /msdyn_salescopilotinsights({msdyn_salescopilotinsightid}) — getMsdyn_salescopilotinsight: Retrieve a msdyn_salescopilotinsight
- PATCH /msdyn_salescopilotinsights({msdyn_salescopilotinsightid}) — updateMsdyn_salescopilotinsight: Update (or upsert) a msdyn_salescopilotinsight
- DELETE /msdyn_salescopilotinsights({msdyn_salescopilotinsightid}) — deleteMsdyn_salescopilotinsight: Delete a msdyn_salescopilotinsight

## msdyn_salescopilotinsightcardstate
- GET /msdyn_salescopilotinsightcardstates — listMsdyn_salescopilotinsightcardstates: List msdyn_salescopilotinsightcardstates
- POST /msdyn_salescopilotinsightcardstates — createMsdyn_salescopilotinsightcardstate: Create a msdyn_salescopilotinsightcardstate
- GET /msdyn_salescopilotinsightcardstates({msdyn_salescopilotinsightcardstateid}) — getMsdyn_salescopilotinsightcardstate: Retrieve a msdyn_salescopilotinsightcardstate
- PATCH /msdyn_salescopilotinsightcardstates({msdyn_salescopilotinsightcardstateid}) — updateMsdyn_salescopilotinsightcardstate: Update (or upsert) a msdyn_salescopilotinsightcardstate
- DELETE /msdyn_salescopilotinsightcardstates({msdyn_salescopilotinsightcardstateid}) — deleteMsdyn_salescopilotinsightcardstate: Delete a msdyn_salescopilotinsightcardstate

## msdyn_salescopilotjobstatus
- GET /msdyn_salescopilotjobstatuses — listMsdyn_salescopilotjobstatuses: List msdyn_salescopilotjobstatuses
- POST /msdyn_salescopilotjobstatuses — createMsdyn_salescopilotjobstatus: Create a msdyn_salescopilotjobstatus
- GET /msdyn_salescopilotjobstatuses({msdyn_salescopilotjobstatusid}) — getMsdyn_salescopilotjobstatus: Retrieve a msdyn_salescopilotjobstatus
- PATCH /msdyn_salescopilotjobstatuses({msdyn_salescopilotjobstatusid}) — updateMsdyn_salescopilotjobstatus: Update (or upsert) a msdyn_salescopilotjobstatus
- DELETE /msdyn_salescopilotjobstatuses({msdyn_salescopilotjobstatusid}) — deleteMsdyn_salescopilotjobstatus: Delete a msdyn_salescopilotjobstatus

## msdyn_salescopilotknowledgebase
- GET /msdyn_salescopilotknowledgebases — listMsdyn_salescopilotknowledgebases: List msdyn_salescopilotknowledgebases
- POST /msdyn_salescopilotknowledgebases — createMsdyn_salescopilotknowledgebase: Create a msdyn_salescopilotknowledgebase
- GET /msdyn_salescopilotknowledgebases({msdyn_salescopilotknowledgebaseid}) — getMsdyn_salescopilotknowledgebase: Retrieve a msdyn_salescopilotknowledgebase
- PATCH /msdyn_salescopilotknowledgebases({msdyn_salescopilotknowledgebaseid}) — updateMsdyn_salescopilotknowledgebase: Update (or upsert) a msdyn_salescopilotknowledgebase
- DELETE /msdyn_salescopilotknowledgebases({msdyn_salescopilotknowledgebaseid}) — deleteMsdyn_salescopilotknowledgebase: Delete a msdyn_salescopilotknowledgebase

## msdyn_salescopilotorgsettings
- GET /msdyn_salescopilotorgsettingsset — listMsdyn_salescopilotorgsettingsset: List msdyn_salescopilotorgsettingsset
- POST /msdyn_salescopilotorgsettingsset — createMsdyn_salescopilotorgsettings: Create a msdyn_salescopilotorgsettings
- GET /msdyn_salescopilotorgsettingsset({msdyn_salescopilotorgsettingsid}) — getMsdyn_salescopilotorgsettings: Retrieve a msdyn_salescopilotorgsettings
- PATCH /msdyn_salescopilotorgsettingsset({msdyn_salescopilotorgsettingsid}) — updateMsdyn_salescopilotorgsettings: Update (or upsert) a msdyn_salescopilotorgsettings
- DELETE /msdyn_salescopilotorgsettingsset({msdyn_salescopilotorgsettingsid}) — deleteMsdyn_salescopilotorgsettings: Delete a msdyn_salescopilotorgsettings

## msdyn_salescopilotusersetting
- GET /msdyn_salescopilotusersettings — listMsdyn_salescopilotusersettings: List msdyn_salescopilotusersettings
- POST /msdyn_salescopilotusersettings — createMsdyn_salescopilotusersetting: Create a msdyn_salescopilotusersetting
- GET /msdyn_salescopilotusersettings({msdyn_salescopilotusersettingid}) — getMsdyn_salescopilotusersetting: Retrieve a msdyn_salescopilotusersetting
- PATCH /msdyn_salescopilotusersettings({msdyn_salescopilotusersettingid}) — updateMsdyn_salescopilotusersetting: Update (or upsert) a msdyn_salescopilotusersetting
- DELETE /msdyn_salescopilotusersettings({msdyn_salescopilotusersettingid}) — deleteMsdyn_salescopilotusersetting: Delete a msdyn_salescopilotusersetting

## msdyn_salesforcestructuredobject
- GET /msdyn_salesforcestructuredobjects — listMsdyn_salesforcestructuredobjects: List msdyn_salesforcestructuredobjects
- POST /msdyn_salesforcestructuredobjects — createMsdyn_salesforcestructuredobject: Create a msdyn_salesforcestructuredobject
- GET /msdyn_salesforcestructuredobjects({msdyn_salesforcestructuredobjectid}) — getMsdyn_salesforcestructuredobject: Retrieve a msdyn_salesforcestructuredobject
- PATCH /msdyn_salesforcestructuredobjects({msdyn_salesforcestructuredobjectid}) — updateMsdyn_salesforcestructuredobject: Update (or upsert) a msdyn_salesforcestructuredobject
- DELETE /msdyn_salesforcestructuredobjects({msdyn_salesforcestructuredobjectid}) — deleteMsdyn_salesforcestructuredobject: Delete a msdyn_salesforcestructuredobject

## msdyn_salesforcestructuredqnaconfig
- GET /msdyn_salesforcestructuredqnaconfigs — listMsdyn_salesforcestructuredqnaconfigs: List msdyn_salesforcestructuredqnaconfigs
- POST /msdyn_salesforcestructuredqnaconfigs — createMsdyn_salesforcestructuredqnaconfig: Create a msdyn_salesforcestructuredqnaconfig
- GET /msdyn_salesforcestructuredqnaconfigs({msdyn_salesforcestructuredqnaconfigid}) — getMsdyn_salesforcestructuredqnaconfig: Retrieve a msdyn_salesforcestructuredqnaconfig
- PATCH /msdyn_salesforcestructuredqnaconfigs({msdyn_salesforcestructuredqnaconfigid}) — updateMsdyn_salesforcestructuredqnaconfig: Update (or upsert) a msdyn_salesforcestructuredqnaconfig
- DELETE /msdyn_salesforcestructuredqnaconfigs({msdyn_salesforcestructuredqnaconfigid}) — deleteMsdyn_salesforcestructuredqnaconfig: Delete a msdyn_salesforcestructuredqnaconfig

## msdyn_salesinsightssettings
- GET /msdyn_salesinsightssettings — listMsdyn_salesinsightssettings: List msdyn_salesinsightssettings
- POST /msdyn_salesinsightssettings — createMsdyn_salesinsightssettings: Create a msdyn_salesinsightssettings
- GET /msdyn_salesinsightssettings({msdyn_salesinsightssettingsid}) — getMsdyn_salesinsightssettings: Retrieve a msdyn_salesinsightssettings
- PATCH /msdyn_salesinsightssettings({msdyn_salesinsightssettingsid}) — updateMsdyn_salesinsightssettings: Update (or upsert) a msdyn_salesinsightssettings
- DELETE /msdyn_salesinsightssettings({msdyn_salesinsightssettingsid}) — deleteMsdyn_salesinsightssettings: Delete a msdyn_salesinsightssettings

## msdyn_salesocmessage
- GET /msdyn_salesocmessages — listMsdyn_salesocmessages: List msdyn_salesocmessages
- POST /msdyn_salesocmessages — createMsdyn_salesocmessage: Create a msdyn_salesocmessage
- GET /msdyn_salesocmessages({msdyn_salesocmessageid}) — getMsdyn_salesocmessage: Retrieve a msdyn_salesocmessage
- PATCH /msdyn_salesocmessages({msdyn_salesocmessageid}) — updateMsdyn_salesocmessage: Update (or upsert) a msdyn_salesocmessage
- DELETE /msdyn_salesocmessages({msdyn_salesocmessageid}) — deleteMsdyn_salesocmessage: Delete a msdyn_salesocmessage

## msdyn_salesocsmstemplate
- GET /msdyn_salesocsmstemplates — listMsdyn_salesocsmstemplates: List msdyn_salesocsmstemplates
- POST /msdyn_salesocsmstemplates — createMsdyn_salesocsmstemplate: Create a msdyn_salesocsmstemplate
- GET /msdyn_salesocsmstemplates({msdyn_salesocsmstemplateid}) — getMsdyn_salesocsmstemplate: Retrieve a msdyn_salesocsmstemplate
- PATCH /msdyn_salesocsmstemplates({msdyn_salesocsmstemplateid}) — updateMsdyn_salesocsmstemplate: Update (or upsert) a msdyn_salesocsmstemplate
- DELETE /msdyn_salesocsmstemplates({msdyn_salesocsmstemplateid}) — deleteMsdyn_salesocsmstemplate: Delete a msdyn_salesocsmstemplate

## msdyn_salesresearchmanager
- GET /msdyn_salesresearchmanagers — listMsdyn_salesresearchmanagers: List msdyn_salesresearchmanagers
- POST /msdyn_salesresearchmanagers — createMsdyn_salesresearchmanager: Create a msdyn_salesresearchmanager
- GET /msdyn_salesresearchmanagers({msdyn_salesresearchmanagerid}) — getMsdyn_salesresearchmanager: Retrieve a msdyn_salesresearchmanager
- PATCH /msdyn_salesresearchmanagers({msdyn_salesresearchmanagerid}) — updateMsdyn_salesresearchmanager: Update (or upsert) a msdyn_salesresearchmanager
- DELETE /msdyn_salesresearchmanagers({msdyn_salesresearchmanagerid}) — deleteMsdyn_salesresearchmanager: Delete a msdyn_salesresearchmanager

## msdyn_salesroutingdiagnostic
- GET /msdyn_salesroutingdiagnostics — listMsdyn_salesroutingdiagnostics: List msdyn_salesroutingdiagnostics
- POST /msdyn_salesroutingdiagnostics — createMsdyn_salesroutingdiagnostic: Create a msdyn_salesroutingdiagnostic
- GET /msdyn_salesroutingdiagnostics({msdyn_salesroutingdiagnosticid}) — getMsdyn_salesroutingdiagnostic: Retrieve a msdyn_salesroutingdiagnostic
- PATCH /msdyn_salesroutingdiagnostics({msdyn_salesroutingdiagnosticid}) — updateMsdyn_salesroutingdiagnostic: Update (or upsert) a msdyn_salesroutingdiagnostic
- DELETE /msdyn_salesroutingdiagnostics({msdyn_salesroutingdiagnosticid}) — deleteMsdyn_salesroutingdiagnostic: Delete a msdyn_salesroutingdiagnostic

## msdyn_salesroutingrun
- GET /msdyn_salesroutingruns — listMsdyn_salesroutingruns: List msdyn_salesroutingruns
- POST /msdyn_salesroutingruns — createMsdyn_salesroutingrun: Create a msdyn_salesroutingrun
- GET /msdyn_salesroutingruns({msdyn_salesroutingrunid}) — getMsdyn_salesroutingrun: Retrieve a msdyn_salesroutingrun
- PATCH /msdyn_salesroutingruns({msdyn_salesroutingrunid}) — updateMsdyn_salesroutingrun: Update (or upsert) a msdyn_salesroutingrun
- DELETE /msdyn_salesroutingruns({msdyn_salesroutingrunid}) — deleteMsdyn_salesroutingrun: Delete a msdyn_salesroutingrun

## msdyn_salessuggestion
- GET /msdyn_salessuggestions — listMsdyn_salessuggestions: List msdyn_salessuggestions
- POST /msdyn_salessuggestions — createMsdyn_salessuggestion: Create a msdyn_salessuggestion
- GET /msdyn_salessuggestions({msdyn_salessuggestionid}) — getMsdyn_salessuggestion: Retrieve a msdyn_salessuggestion
- PATCH /msdyn_salessuggestions({msdyn_salessuggestionid}) — updateMsdyn_salessuggestion: Update (or upsert) a msdyn_salessuggestion
- DELETE /msdyn_salessuggestions({msdyn_salessuggestionid}) — deleteMsdyn_salessuggestion: Delete a msdyn_salessuggestion

## msdyn_salestag
- GET /msdyn_salestags — listMsdyn_salestags: List msdyn_salestags
- POST /msdyn_salestags — createMsdyn_salestag: Create a msdyn_salestag
- GET /msdyn_salestags({msdyn_salestagid}) — getMsdyn_salestag: Retrieve a msdyn_salestag
- PATCH /msdyn_salestags({msdyn_salestagid}) — updateMsdyn_salestag: Update (or upsert) a msdyn_salestag
- DELETE /msdyn_salestags({msdyn_salestagid}) — deleteMsdyn_salestag: Delete a msdyn_salestag

## msdyn_saruninstance
- GET /msdyn_saruninstances — listMsdyn_saruninstances: List msdyn_saruninstances
- POST /msdyn_saruninstances — createMsdyn_saruninstance: Create a msdyn_saruninstance
- GET /msdyn_saruninstances({msdyn_saruninstanceid}) — getMsdyn_saruninstance: Retrieve a msdyn_saruninstance
- PATCH /msdyn_saruninstances({msdyn_saruninstanceid}) — updateMsdyn_saruninstance: Update (or upsert) a msdyn_saruninstance
- DELETE /msdyn_saruninstances({msdyn_saruninstanceid}) — deleteMsdyn_saruninstance: Delete a msdyn_saruninstance

## msdyn_schedule
- GET /msdyn_schedules — listMsdyn_schedules: List msdyn_schedules
- POST /msdyn_schedules — createMsdyn_schedule: Create a msdyn_schedule
- GET /msdyn_schedules({msdyn_scheduleid}) — getMsdyn_schedule: Retrieve a msdyn_schedule
- PATCH /msdyn_schedules({msdyn_scheduleid}) — updateMsdyn_schedule: Update (or upsert) a msdyn_schedule
- DELETE /msdyn_schedules({msdyn_scheduleid}) — deleteMsdyn_schedule: Delete a msdyn_schedule

## msdyn_sciconversation
- GET /msdyn_sciconversations — listMsdyn_sciconversations: List msdyn_sciconversations
- POST /msdyn_sciconversations — createMsdyn_sciconversation: Create a msdyn_sciconversation
- GET /msdyn_sciconversations({msdyn_sciconversationid}) — getMsdyn_sciconversation: Retrieve a msdyn_sciconversation
- PATCH /msdyn_sciconversations({msdyn_sciconversationid}) — updateMsdyn_sciconversation: Update (or upsert) a msdyn_sciconversation
- DELETE /msdyn_sciconversations({msdyn_sciconversationid}) — deleteMsdyn_sciconversation: Delete a msdyn_sciconversation

## msdyn_scicustomemailhighlight
- GET /msdyn_scicustomemailhighlights — listMsdyn_scicustomemailhighlights: List msdyn_scicustomemailhighlights
- POST /msdyn_scicustomemailhighlights — createMsdyn_scicustomemailhighlight: Create a msdyn_scicustomemailhighlight
- GET /msdyn_scicustomemailhighlights({msdyn_scicustomemailhighlightid}) — getMsdyn_scicustomemailhighlight: Retrieve a msdyn_scicustomemailhighlight
- PATCH /msdyn_scicustomemailhighlights({msdyn_scicustomemailhighlightid}) — updateMsdyn_scicustomemailhighlight: Update (or upsert) a msdyn_scicustomemailhighlight
- DELETE /msdyn_scicustomemailhighlights({msdyn_scicustomemailhighlightid}) — deleteMsdyn_scicustomemailhighlight: Delete a msdyn_scicustomemailhighlight

## msdyn_scicustomhighlight
- GET /msdyn_scicustomhighlights — listMsdyn_scicustomhighlights: List msdyn_scicustomhighlights
- POST /msdyn_scicustomhighlights — createMsdyn_scicustomhighlight: Create a msdyn_scicustomhighlight
- GET /msdyn_scicustomhighlights({msdyn_scicustomhighlightid}) — getMsdyn_scicustomhighlight: Retrieve a msdyn_scicustomhighlight
- PATCH /msdyn_scicustomhighlights({msdyn_scicustomhighlightid}) — updateMsdyn_scicustomhighlight: Update (or upsert) a msdyn_scicustomhighlight
- DELETE /msdyn_scicustomhighlights({msdyn_scicustomhighlightid}) — deleteMsdyn_scicustomhighlight: Delete a msdyn_scicustomhighlight

## msdyn_scicustompublisher
- GET /msdyn_scicustompublishers — listMsdyn_scicustompublishers: List msdyn_scicustompublishers
- POST /msdyn_scicustompublishers — createMsdyn_scicustompublisher: Create a msdyn_scicustompublisher
- GET /msdyn_scicustompublishers({msdyn_scicustompublisherid}) — getMsdyn_scicustompublisher: Retrieve a msdyn_scicustompublisher
- PATCH /msdyn_scicustompublishers({msdyn_scicustompublisherid}) — updateMsdyn_scicustompublisher: Update (or upsert) a msdyn_scicustompublisher
- DELETE /msdyn_scicustompublishers({msdyn_scicustompublisherid}) — deleteMsdyn_scicustompublisher: Delete a msdyn_scicustompublisher

## msdyn_scienvironmentsettings
- GET /msdyn_scienvironmentsettings — listMsdyn_scienvironmentsettings: List msdyn_scienvironmentsettings
- POST /msdyn_scienvironmentsettings — createMsdyn_scienvironmentsettings: Create a msdyn_scienvironmentsettings
- GET /msdyn_scienvironmentsettings({msdyn_scienvironmentsettingsid}) — getMsdyn_scienvironmentsettings: Retrieve a msdyn_scienvironmentsettings
- PATCH /msdyn_scienvironmentsettings({msdyn_scienvironmentsettingsid}) — updateMsdyn_scienvironmentsettings: Update (or upsert) a msdyn_scienvironmentsettings
- DELETE /msdyn_scienvironmentsettings({msdyn_scienvironmentsettingsid}) — deleteMsdyn_scienvironmentsettings: Delete a msdyn_scienvironmentsettings

## msdyn_sciusersettings
- GET /msdyn_sciusersettings — listMsdyn_sciusersettings: List msdyn_sciusersettings
- POST /msdyn_sciusersettings — createMsdyn_sciusersettings: Create a msdyn_sciusersettings
- GET /msdyn_sciusersettings({msdyn_sciusersettingsid}) — getMsdyn_sciusersettings: Retrieve a msdyn_sciusersettings
- PATCH /msdyn_sciusersettings({msdyn_sciusersettingsid}) — updateMsdyn_sciusersettings: Update (or upsert) a msdyn_sciusersettings
- DELETE /msdyn_sciusersettings({msdyn_sciusersettingsid}) — deleteMsdyn_sciusersettings: Delete a msdyn_sciusersettings

## msdyn_screenrecording
- GET /msdyn_screenrecordings — listMsdyn_screenrecordings: List msdyn_screenrecordings
- POST /msdyn_screenrecordings — createMsdyn_screenrecording: Create a msdyn_screenrecording
- GET /msdyn_screenrecordings({msdyn_screenrecordingid}) — getMsdyn_screenrecording: Retrieve a msdyn_screenrecording
- PATCH /msdyn_screenrecordings({msdyn_screenrecordingid}) — updateMsdyn_screenrecording: Update (or upsert) a msdyn_screenrecording
- DELETE /msdyn_screenrecordings({msdyn_screenrecordingid}) — deleteMsdyn_screenrecording: Delete a msdyn_screenrecording

## msdyn_screenrecordingconfig
- GET /msdyn_screenrecordingconfigs — listMsdyn_screenrecordingconfigs: List msdyn_screenrecordingconfigs
- POST /msdyn_screenrecordingconfigs — createMsdyn_screenrecordingconfig: Create a msdyn_screenrecordingconfig
- GET /msdyn_screenrecordingconfigs({msdyn_screenrecordingconfigid}) — getMsdyn_screenrecordingconfig: Retrieve a msdyn_screenrecordingconfig
- PATCH /msdyn_screenrecordingconfigs({msdyn_screenrecordingconfigid}) — updateMsdyn_screenrecordingconfig: Update (or upsert) a msdyn_screenrecordingconfig
- DELETE /msdyn_screenrecordingconfigs({msdyn_screenrecordingconfigid}) — deleteMsdyn_screenrecordingconfig: Delete a msdyn_screenrecordingconfig

## msdyn_screenrecordinglink
- GET /msdyn_screenrecordinglinks — listMsdyn_screenrecordinglinks: List msdyn_screenrecordinglinks
- POST /msdyn_screenrecordinglinks — createMsdyn_screenrecordinglink: Create a msdyn_screenrecordinglink
- GET /msdyn_screenrecordinglinks({msdyn_screenrecordinglinkid}) — getMsdyn_screenrecordinglink: Retrieve a msdyn_screenrecordinglink
- PATCH /msdyn_screenrecordinglinks({msdyn_screenrecordinglinkid}) — updateMsdyn_screenrecordinglink: Update (or upsert) a msdyn_screenrecordinglink
- DELETE /msdyn_screenrecordinglinks({msdyn_screenrecordinglinkid}) — deleteMsdyn_screenrecordinglink: Delete a msdyn_screenrecordinglink

## msdyn_searchconfiguration
- GET /msdyn_searchconfigurations — listMsdyn_searchconfigurations: List msdyn_searchconfigurations
- POST /msdyn_searchconfigurations — createMsdyn_searchconfiguration: Create a msdyn_searchconfiguration
- GET /msdyn_searchconfigurations({msdyn_searchconfigurationid}) — getMsdyn_searchconfiguration: Retrieve a msdyn_searchconfiguration
- PATCH /msdyn_searchconfigurations({msdyn_searchconfigurationid}) — updateMsdyn_searchconfiguration: Update (or upsert) a msdyn_searchconfiguration
- DELETE /msdyn_searchconfigurations({msdyn_searchconfigurationid}) — deleteMsdyn_searchconfiguration: Delete a msdyn_searchconfiguration

## msdyn_segment
- GET /msdyn_segments — listMsdyn_segments: List msdyn_segments
- POST /msdyn_segments — createMsdyn_segment: Create a msdyn_segment
- GET /msdyn_segments({msdyn_segmentid}) — getMsdyn_segment: Retrieve a msdyn_segment
- PATCH /msdyn_segments({msdyn_segmentid}) — updateMsdyn_segment: Update (or upsert) a msdyn_segment
- DELETE /msdyn_segments({msdyn_segmentid}) — deleteMsdyn_segment: Delete a msdyn_segment

## msdyn_segmentationsetting
- GET /msdyn_segmentationsettings — listMsdyn_segmentationsettings: List msdyn_segmentationsettings
- POST /msdyn_segmentationsettings — createMsdyn_segmentationsetting: Create a msdyn_segmentationsetting
- GET /msdyn_segmentationsettings({msdyn_segmentationsettingid}) — getMsdyn_segmentationsetting: Retrieve a msdyn_segmentationsetting
- PATCH /msdyn_segmentationsettings({msdyn_segmentationsettingid}) — updateMsdyn_segmentationsetting: Update (or upsert) a msdyn_segmentationsetting
- DELETE /msdyn_segmentationsettings({msdyn_segmentationsettingid}) — deleteMsdyn_segmentationsetting: Delete a msdyn_segmentationsetting

## msdyn_segmentattribute
- GET /msdyn_segmentattributes — listMsdyn_segmentattributes: List msdyn_segmentattributes
- POST /msdyn_segmentattributes — createMsdyn_segmentattribute: Create a msdyn_segmentattribute
- GET /msdyn_segmentattributes({msdyn_segmentattributeid}) — getMsdyn_segmentattribute: Retrieve a msdyn_segmentattribute
- PATCH /msdyn_segmentattributes({msdyn_segmentattributeid}) — updateMsdyn_segmentattribute: Update (or upsert) a msdyn_segmentattribute
- DELETE /msdyn_segmentattributes({msdyn_segmentattributeid}) — deleteMsdyn_segmentattribute: Delete a msdyn_segmentattribute

## msdyn_segmentcatalogue
- GET /msdyn_segmentcatalogues — listMsdyn_segmentcatalogues: List msdyn_segmentcatalogues
- POST /msdyn_segmentcatalogues — createMsdyn_segmentcatalogue: Create a msdyn_segmentcatalogue
- GET /msdyn_segmentcatalogues({msdyn_segmentcatalogueid}) — getMsdyn_segmentcatalogue: Retrieve a msdyn_segmentcatalogue
- PATCH /msdyn_segmentcatalogues({msdyn_segmentcatalogueid}) — updateMsdyn_segmentcatalogue: Update (or upsert) a msdyn_segmentcatalogue
- DELETE /msdyn_segmentcatalogues({msdyn_segmentcatalogueid}) — deleteMsdyn_segmentcatalogue: Delete a msdyn_segmentcatalogue

## msdyn_sentimentanalysis
- GET /msdyn_sentimentanalysises — listMsdyn_sentimentanalysises: List msdyn_sentimentanalysises
- POST /msdyn_sentimentanalysises — createMsdyn_sentimentanalysis: Create a msdyn_sentimentanalysis
- GET /msdyn_sentimentanalysises({msdyn_sentimentanalysisid}) — getMsdyn_sentimentanalysis: Retrieve a msdyn_sentimentanalysis
- PATCH /msdyn_sentimentanalysises({msdyn_sentimentanalysisid}) — updateMsdyn_sentimentanalysis: Update (or upsert) a msdyn_sentimentanalysis
- DELETE /msdyn_sentimentanalysises({msdyn_sentimentanalysisid}) — deleteMsdyn_sentimentanalysis: Delete a msdyn_sentimentanalysis

## msdyn_sequence
- GET /msdyn_sequences — listMsdyn_sequences: List msdyn_sequences
- POST /msdyn_sequences — createMsdyn_sequence: Create a msdyn_sequence
- GET /msdyn_sequences({msdyn_sequenceid}) — getMsdyn_sequence: Retrieve a msdyn_sequence
- PATCH /msdyn_sequences({msdyn_sequenceid}) — updateMsdyn_sequence: Update (or upsert) a msdyn_sequence
- DELETE /msdyn_sequences({msdyn_sequenceid}) — deleteMsdyn_sequence: Delete a msdyn_sequence

## msdyn_sequencestat
- GET /msdyn_sequencestats — listMsdyn_sequencestats: List msdyn_sequencestats
- POST /msdyn_sequencestats — createMsdyn_sequencestat: Create a msdyn_sequencestat
- GET /msdyn_sequencestats({msdyn_sequencestatid}) — getMsdyn_sequencestat: Retrieve a msdyn_sequencestat
- PATCH /msdyn_sequencestats({msdyn_sequencestatid}) — updateMsdyn_sequencestat: Update (or upsert) a msdyn_sequencestat
- DELETE /msdyn_sequencestats({msdyn_sequencestatid}) — deleteMsdyn_sequencestat: Delete a msdyn_sequencestat

## msdyn_sequencetarget
- GET /msdyn_sequencetargets — listMsdyn_sequencetargets: List msdyn_sequencetargets
- POST /msdyn_sequencetargets — createMsdyn_sequencetarget: Create a msdyn_sequencetarget
- GET /msdyn_sequencetargets({msdyn_sequencetargetid}) — getMsdyn_sequencetarget: Retrieve a msdyn_sequencetarget
- PATCH /msdyn_sequencetargets({msdyn_sequencetargetid}) — updateMsdyn_sequencetarget: Update (or upsert) a msdyn_sequencetarget
- DELETE /msdyn_sequencetargets({msdyn_sequencetargetid}) — deleteMsdyn_sequencetarget: Delete a msdyn_sequencetarget

## msdyn_sequencetargetstep
- GET /msdyn_sequencetargetsteps — listMsdyn_sequencetargetsteps: List msdyn_sequencetargetsteps
- POST /msdyn_sequencetargetsteps — createMsdyn_sequencetargetstep: Create a msdyn_sequencetargetstep
- GET /msdyn_sequencetargetsteps({msdyn_sequencetargetstepid}) — getMsdyn_sequencetargetstep: Retrieve a msdyn_sequencetargetstep
- PATCH /msdyn_sequencetargetsteps({msdyn_sequencetargetstepid}) — updateMsdyn_sequencetargetstep: Update (or upsert) a msdyn_sequencetargetstep
- DELETE /msdyn_sequencetargetsteps({msdyn_sequencetargetstepid}) — deleteMsdyn_sequencetargetstep: Delete a msdyn_sequencetargetstep

## msdyn_sequencetemplate
- GET /msdyn_sequencetemplates — listMsdyn_sequencetemplates: List msdyn_sequencetemplates
- POST /msdyn_sequencetemplates — createMsdyn_sequencetemplate: Create a msdyn_sequencetemplate
- GET /msdyn_sequencetemplates({msdyn_sequencetemplateid}) — getMsdyn_sequencetemplate: Retrieve a msdyn_sequencetemplate
- PATCH /msdyn_sequencetemplates({msdyn_sequencetemplateid}) — updateMsdyn_sequencetemplate: Update (or upsert) a msdyn_sequencetemplate
- DELETE /msdyn_sequencetemplates({msdyn_sequencetemplateid}) — deleteMsdyn_sequencetemplate: Delete a msdyn_sequencetemplate

## msdyn_serviceconfiguration
- GET /msdyn_serviceconfigurations — listMsdyn_serviceconfigurations: List msdyn_serviceconfigurations
- POST /msdyn_serviceconfigurations — createMsdyn_serviceconfiguration: Create a msdyn_serviceconfiguration
- GET /msdyn_serviceconfigurations({msdyn_serviceconfigurationid}) — getMsdyn_serviceconfiguration: Retrieve a msdyn_serviceconfiguration
- PATCH /msdyn_serviceconfigurations({msdyn_serviceconfigurationid}) — updateMsdyn_serviceconfiguration: Update (or upsert) a msdyn_serviceconfiguration
- DELETE /msdyn_serviceconfigurations({msdyn_serviceconfigurationid}) — deleteMsdyn_serviceconfiguration: Delete a msdyn_serviceconfiguration

## msdyn_servicecopilotplugin
- GET /msdyn_servicecopilotplugins — listMsdyn_servicecopilotplugins: List msdyn_servicecopilotplugins
- POST /msdyn_servicecopilotplugins — createMsdyn_servicecopilotplugin: Create a msdyn_servicecopilotplugin
- GET /msdyn_servicecopilotplugins({msdyn_servicecopilotpluginid}) — getMsdyn_servicecopilotplugin: Retrieve a msdyn_servicecopilotplugin
- PATCH /msdyn_servicecopilotplugins({msdyn_servicecopilotpluginid}) — updateMsdyn_servicecopilotplugin: Update (or upsert) a msdyn_servicecopilotplugin
- DELETE /msdyn_servicecopilotplugins({msdyn_servicecopilotpluginid}) — deleteMsdyn_servicecopilotplugin: Delete a msdyn_servicecopilotplugin

## msdyn_servicecopilotpluginaction
- GET /msdyn_servicecopilotpluginactions — listMsdyn_servicecopilotpluginactions: List msdyn_servicecopilotpluginactions
- POST /msdyn_servicecopilotpluginactions — createMsdyn_servicecopilotpluginaction: Create a msdyn_servicecopilotpluginaction
- GET /msdyn_servicecopilotpluginactions({msdyn_servicecopilotpluginactionid}) — getMsdyn_servicecopilotpluginaction: Retrieve a msdyn_servicecopilotpluginaction
- PATCH /msdyn_servicecopilotpluginactions({msdyn_servicecopilotpluginactionid}) — updateMsdyn_servicecopilotpluginaction: Update (or upsert) a msdyn_servicecopilotpluginaction
- DELETE /msdyn_servicecopilotpluginactions({msdyn_servicecopilotpluginactionid}) — deleteMsdyn_servicecopilotpluginaction: Delete a msdyn_servicecopilotpluginaction

## msdyn_servicecopilotpluginrole
- GET /msdyn_servicecopilotpluginroles — listMsdyn_servicecopilotpluginroles: List msdyn_servicecopilotpluginroles
- POST /msdyn_servicecopilotpluginroles — createMsdyn_servicecopilotpluginrole: Create a msdyn_servicecopilotpluginrole
- GET /msdyn_servicecopilotpluginroles({msdyn_servicecopilotpluginroleid}) — getMsdyn_servicecopilotpluginrole: Retrieve a msdyn_servicecopilotpluginrole
- PATCH /msdyn_servicecopilotpluginroles({msdyn_servicecopilotpluginroleid}) — updateMsdyn_servicecopilotpluginrole: Update (or upsert) a msdyn_servicecopilotpluginrole
- DELETE /msdyn_servicecopilotpluginroles({msdyn_servicecopilotpluginroleid}) — deleteMsdyn_servicecopilotpluginrole: Delete a msdyn_servicecopilotpluginrole

## msdyn_serviceoneprovisioningrequest
- GET /msdyn_serviceoneprovisioningrequests — listMsdyn_serviceoneprovisioningrequests: List msdyn_serviceoneprovisioningrequests
- POST /msdyn_serviceoneprovisioningrequests — createMsdyn_serviceoneprovisioningrequest: Create a msdyn_serviceoneprovisioningrequest
- GET /msdyn_serviceoneprovisioningrequests({msdyn_serviceoneprovisioningrequestid}) — getMsdyn_serviceoneprovisioningrequest: Retrieve a msdyn_serviceoneprovisioningrequest
- PATCH /msdyn_serviceoneprovisioningrequests({msdyn_serviceoneprovisioningrequestid}) — updateMsdyn_serviceoneprovisioningrequest: Update (or upsert) a msdyn_serviceoneprovisioningrequest
- DELETE /msdyn_serviceoneprovisioningrequests({msdyn_serviceoneprovisioningrequestid}) — deleteMsdyn_serviceoneprovisioningrequest: Delete a msdyn_serviceoneprovisioningrequest

## msdyn_sessionevent
- GET /msdyn_sessionevents — listMsdyn_sessionevents: List msdyn_sessionevents
- POST /msdyn_sessionevents — createMsdyn_sessionevent: Create a msdyn_sessionevent
- GET /msdyn_sessionevents({msdyn_sessioneventid}) — getMsdyn_sessionevent: Retrieve a msdyn_sessionevent
- PATCH /msdyn_sessionevents({msdyn_sessioneventid}) — updateMsdyn_sessionevent: Update (or upsert) a msdyn_sessionevent
- DELETE /msdyn_sessionevents({msdyn_sessioneventid}) — deleteMsdyn_sessionevent: Delete a msdyn_sessionevent

## msdyn_sessionextension
- GET /msdyn_sessionextensions — listMsdyn_sessionextensions: List msdyn_sessionextensions
- POST /msdyn_sessionextensions — createMsdyn_sessionextension: Create a msdyn_sessionextension
- GET /msdyn_sessionextensions({msdyn_sessionextensionid}) — getMsdyn_sessionextension: Retrieve a msdyn_sessionextension
- PATCH /msdyn_sessionextensions({msdyn_sessionextensionid}) — updateMsdyn_sessionextension: Update (or upsert) a msdyn_sessionextension
- DELETE /msdyn_sessionextensions({msdyn_sessionextensionid}) — deleteMsdyn_sessionextension: Delete a msdyn_sessionextension

## msdyn_sessionparticipant
- GET /msdyn_sessionparticipants — listMsdyn_sessionparticipants: List msdyn_sessionparticipants
- POST /msdyn_sessionparticipants — createMsdyn_sessionparticipant: Create a msdyn_sessionparticipant
- GET /msdyn_sessionparticipants({msdyn_sessionparticipantid}) — getMsdyn_sessionparticipant: Retrieve a msdyn_sessionparticipant
- PATCH /msdyn_sessionparticipants({msdyn_sessionparticipantid}) — updateMsdyn_sessionparticipant: Update (or upsert) a msdyn_sessionparticipant
- DELETE /msdyn_sessionparticipants({msdyn_sessionparticipantid}) — deleteMsdyn_sessionparticipant: Delete a msdyn_sessionparticipant

## msdyn_sessionparticipantextension
- GET /msdyn_sessionparticipantextensions — listMsdyn_sessionparticipantextensions: List msdyn_sessionparticipantextensions
- POST /msdyn_sessionparticipantextensions — createMsdyn_sessionparticipantextension: Create a msdyn_sessionparticipantextension
- GET /msdyn_sessionparticipantextensions({msdyn_sessionparticipantextensionid}) — getMsdyn_sessionparticipantextension: Retrieve a msdyn_sessionparticipantextension
- PATCH /msdyn_sessionparticipantextensions({msdyn_sessionparticipantextensionid}) — updateMsdyn_sessionparticipantextension: Update (or upsert) a msdyn_sessionparticipantextension
- DELETE /msdyn_sessionparticipantextensions({msdyn_sessionparticipantextensionid}) — deleteMsdyn_sessionparticipantextension: Delete a msdyn_sessionparticipantextension

## msdyn_sessiontemplate
- GET /msdyn_sessiontemplates — listMsdyn_sessiontemplates: List msdyn_sessiontemplates
- POST /msdyn_sessiontemplates — createMsdyn_sessiontemplate: Create a msdyn_sessiontemplate
- GET /msdyn_sessiontemplates({msdyn_sessiontemplateid}) — getMsdyn_sessiontemplate: Retrieve a msdyn_sessiontemplate
- PATCH /msdyn_sessiontemplates({msdyn_sessiontemplateid}) — updateMsdyn_sessiontemplate: Update (or upsert) a msdyn_sessiontemplate
- DELETE /msdyn_sessiontemplates({msdyn_sessiontemplateid}) — deleteMsdyn_sessiontemplate: Delete a msdyn_sessiontemplate

## msdyn_shareasconfiguration
- GET /msdyn_shareasconfigurations — listMsdyn_shareasconfigurations: List msdyn_shareasconfigurations
- POST /msdyn_shareasconfigurations — createMsdyn_shareasconfiguration: Create a msdyn_shareasconfiguration
- GET /msdyn_shareasconfigurations({msdyn_shareasconfigurationid}) — getMsdyn_shareasconfiguration: Retrieve a msdyn_shareasconfiguration
- PATCH /msdyn_shareasconfigurations({msdyn_shareasconfigurationid}) — updateMsdyn_shareasconfiguration: Update (or upsert) a msdyn_shareasconfiguration
- DELETE /msdyn_shareasconfigurations({msdyn_shareasconfigurationid}) — deleteMsdyn_shareasconfiguration: Delete a msdyn_shareasconfiguration

## msdyn_siconfig
- GET /msdyn_siconfigs — listMsdyn_siconfigs: List msdyn_siconfigs
- POST /msdyn_siconfigs — createMsdyn_siconfig: Create a msdyn_siconfig
- GET /msdyn_siconfigs({msdyn_siconfigid}) — getMsdyn_siconfig: Retrieve a msdyn_siconfig
- PATCH /msdyn_siconfigs({msdyn_siconfigid}) — updateMsdyn_siconfig: Update (or upsert) a msdyn_siconfig
- DELETE /msdyn_siconfigs({msdyn_siconfigid}) — deleteMsdyn_siconfig: Delete a msdyn_siconfig

## msdyn_sikeyvalueconfig
- GET /msdyn_sikeyvalueconfigs — listMsdyn_sikeyvalueconfigs: List msdyn_sikeyvalueconfigs
- POST /msdyn_sikeyvalueconfigs — createMsdyn_sikeyvalueconfig: Create a msdyn_sikeyvalueconfig
- GET /msdyn_sikeyvalueconfigs({msdyn_sikeyvalueconfigid}) — getMsdyn_sikeyvalueconfig: Retrieve a msdyn_sikeyvalueconfig
- PATCH /msdyn_sikeyvalueconfigs({msdyn_sikeyvalueconfigid}) — updateMsdyn_sikeyvalueconfig: Update (or upsert) a msdyn_sikeyvalueconfig
- DELETE /msdyn_sikeyvalueconfigs({msdyn_sikeyvalueconfigid}) — deleteMsdyn_sikeyvalueconfig: Delete a msdyn_sikeyvalueconfig

## msdyn_similarentitiesfeatureimportance
- GET /msdyn_similarentitiesfeatureimportances — listMsdyn_similarentitiesfeatureimportances: List msdyn_similarentitiesfeatureimportances
- POST /msdyn_similarentitiesfeatureimportances — createMsdyn_similarentitiesfeatureimportance: Create a msdyn_similarentitiesfeatureimportance
- GET /msdyn_similarentitiesfeatureimportances({msdyn_similarentitiesfeatureimportanceid}) — getMsdyn_similarentitiesfeatureimportance: Retrieve a msdyn_similarentitiesfeatureimportance
- PATCH /msdyn_similarentitiesfeatureimportances({msdyn_similarentitiesfeatureimportanceid}) — updateMsdyn_similarentitiesfeatureimportance: Update (or upsert) a msdyn_similarentitiesfeatureimportance
- DELETE /msdyn_similarentitiesfeatureimportances({msdyn_similarentitiesfeatureimportanceid}) — deleteMsdyn_similarentitiesfeatureimportance: Delete a msdyn_similarentitiesfeatureimportance

## msdyn_simulatedconversation
- GET /msdyn_simulatedconversations — listMsdyn_simulatedconversations: List msdyn_simulatedconversations
- POST /msdyn_simulatedconversations — createMsdyn_simulatedconversation: Create a msdyn_simulatedconversation
- GET /msdyn_simulatedconversations({msdyn_simulatedconversationid}) — getMsdyn_simulatedconversation: Retrieve a msdyn_simulatedconversation
- PATCH /msdyn_simulatedconversations({msdyn_simulatedconversationid}) — updateMsdyn_simulatedconversation: Update (or upsert) a msdyn_simulatedconversation
- DELETE /msdyn_simulatedconversations({msdyn_simulatedconversationid}) — deleteMsdyn_simulatedconversation: Delete a msdyn_simulatedconversation

## msdyn_simulationrun
- GET /msdyn_simulationruns — listMsdyn_simulationruns: List msdyn_simulationruns
- POST /msdyn_simulationruns — createMsdyn_simulationrun: Create a msdyn_simulationrun
- GET /msdyn_simulationruns({msdyn_simulationrunid}) — getMsdyn_simulationrun: Retrieve a msdyn_simulationrun
- PATCH /msdyn_simulationruns({msdyn_simulationrunid}) — updateMsdyn_simulationrun: Update (or upsert) a msdyn_simulationrun
- DELETE /msdyn_simulationruns({msdyn_simulationrunid}) — deleteMsdyn_simulationrun: Delete a msdyn_simulationrun

## msdyn_simulationtracker
- GET /msdyn_simulationtrackers — listMsdyn_simulationtrackers: List msdyn_simulationtrackers
- POST /msdyn_simulationtrackers — createMsdyn_simulationtracker: Create a msdyn_simulationtracker
- GET /msdyn_simulationtrackers({msdyn_simulationtrackerid}) — getMsdyn_simulationtracker: Retrieve a msdyn_simulationtracker
- PATCH /msdyn_simulationtrackers({msdyn_simulationtrackerid}) — updateMsdyn_simulationtracker: Update (or upsert) a msdyn_simulationtracker
- DELETE /msdyn_simulationtrackers({msdyn_simulationtrackerid}) — deleteMsdyn_simulationtracker: Delete a msdyn_simulationtracker

## msdyn_skillattachmentruleitem
- GET /msdyn_skillattachmentruleitems — listMsdyn_skillattachmentruleitems: List msdyn_skillattachmentruleitems
- POST /msdyn_skillattachmentruleitems — createMsdyn_skillattachmentruleitem: Create a msdyn_skillattachmentruleitem
- GET /msdyn_skillattachmentruleitems({msdyn_skillattachmentruleitemid}) — getMsdyn_skillattachmentruleitem: Retrieve a msdyn_skillattachmentruleitem
- PATCH /msdyn_skillattachmentruleitems({msdyn_skillattachmentruleitemid}) — updateMsdyn_skillattachmentruleitem: Update (or upsert) a msdyn_skillattachmentruleitem
- DELETE /msdyn_skillattachmentruleitems({msdyn_skillattachmentruleitemid}) — deleteMsdyn_skillattachmentruleitem: Delete a msdyn_skillattachmentruleitem

## msdyn_skillattachmenttarget
- GET /msdyn_skillattachmenttargets — listMsdyn_skillattachmenttargets: List msdyn_skillattachmenttargets
- POST /msdyn_skillattachmenttargets — createMsdyn_skillattachmenttarget: Create a msdyn_skillattachmenttarget
- GET /msdyn_skillattachmenttargets({msdyn_skillattachmenttargetid}) — getMsdyn_skillattachmenttarget: Retrieve a msdyn_skillattachmenttarget
- PATCH /msdyn_skillattachmenttargets({msdyn_skillattachmenttargetid}) — updateMsdyn_skillattachmenttarget: Update (or upsert) a msdyn_skillattachmenttarget
- DELETE /msdyn_skillattachmenttargets({msdyn_skillattachmenttargetid}) — deleteMsdyn_skillattachmenttarget: Delete a msdyn_skillattachmenttarget

## msdyn_slakpi
- GET /msdyn_slakpis — listMsdyn_slakpis: List msdyn_slakpis
- POST /msdyn_slakpis — createMsdyn_slakpi: Create a msdyn_slakpi
- GET /msdyn_slakpis({msdyn_slakpiid}) — getMsdyn_slakpi: Retrieve a msdyn_slakpi
- PATCH /msdyn_slakpis({msdyn_slakpiid}) — updateMsdyn_slakpi: Update (or upsert) a msdyn_slakpi
- DELETE /msdyn_slakpis({msdyn_slakpiid}) — deleteMsdyn_slakpi: Delete a msdyn_slakpi

## msdyn_smartassistconfig
- GET /msdyn_smartassistconfigs — listMsdyn_smartassistconfigs: List msdyn_smartassistconfigs
- POST /msdyn_smartassistconfigs — createMsdyn_smartassistconfig: Create a msdyn_smartassistconfig
- GET /msdyn_smartassistconfigs({msdyn_smartassistconfigid}) — getMsdyn_smartassistconfig: Retrieve a msdyn_smartassistconfig
- PATCH /msdyn_smartassistconfigs({msdyn_smartassistconfigid}) — updateMsdyn_smartassistconfig: Update (or upsert) a msdyn_smartassistconfig
- DELETE /msdyn_smartassistconfigs({msdyn_smartassistconfigid}) — deleteMsdyn_smartassistconfig: Delete a msdyn_smartassistconfig

## msdyn_soa_similaropportunities
- GET /msdyn_soa_similaropportunitieses — listMsdyn_soa_similaropportunitieses: List msdyn_soa_similaropportunitieses
- POST /msdyn_soa_similaropportunitieses — createMsdyn_soa_similaropportunities: Create a msdyn_soa_similaropportunities
- GET /msdyn_soa_similaropportunitieses({msdyn_soa_similaropportunitiesid}) — getMsdyn_soa_similaropportunities: Retrieve a msdyn_soa_similaropportunities
- PATCH /msdyn_soa_similaropportunitieses({msdyn_soa_similaropportunitiesid}) — updateMsdyn_soa_similaropportunities: Update (or upsert) a msdyn_soa_similaropportunities
- DELETE /msdyn_soa_similaropportunitieses({msdyn_soa_similaropportunitiesid}) — deleteMsdyn_soa_similaropportunities: Delete a msdyn_soa_similaropportunities

## msdyn_solutionhealthrule
- GET /msdyn_solutionhealthrules — listMsdyn_solutionhealthrules: List msdyn_solutionhealthrules
- POST /msdyn_solutionhealthrules — createMsdyn_solutionhealthrule: Create a msdyn_solutionhealthrule
- GET /msdyn_solutionhealthrules({msdyn_solutionhealthruleid}) — getMsdyn_solutionhealthrule: Retrieve a msdyn_solutionhealthrule
- PATCH /msdyn_solutionhealthrules({msdyn_solutionhealthruleid}) — updateMsdyn_solutionhealthrule: Update (or upsert) a msdyn_solutionhealthrule
- DELETE /msdyn_solutionhealthrules({msdyn_solutionhealthruleid}) — deleteMsdyn_solutionhealthrule: Delete a msdyn_solutionhealthrule

## msdyn_solutionhealthruleargument
- GET /msdyn_solutionhealthrulearguments — listMsdyn_solutionhealthrulearguments: List msdyn_solutionhealthrulearguments
- POST /msdyn_solutionhealthrulearguments — createMsdyn_solutionhealthruleargument: Create a msdyn_solutionhealthruleargument
- GET /msdyn_solutionhealthrulearguments({msdyn_solutionhealthruleargumentid}) — getMsdyn_solutionhealthruleargument: Retrieve a msdyn_solutionhealthruleargument
- PATCH /msdyn_solutionhealthrulearguments({msdyn_solutionhealthruleargumentid}) — updateMsdyn_solutionhealthruleargument: Update (or upsert) a msdyn_solutionhealthruleargument
- DELETE /msdyn_solutionhealthrulearguments({msdyn_solutionhealthruleargumentid}) — deleteMsdyn_solutionhealthruleargument: Delete a msdyn_solutionhealthruleargument

## msdyn_solutionhealthruleset
- GET /msdyn_solutionhealthrulesets — listMsdyn_solutionhealthrulesets: List msdyn_solutionhealthrulesets
- POST /msdyn_solutionhealthrulesets — createMsdyn_solutionhealthruleset: Create a msdyn_solutionhealthruleset
- GET /msdyn_solutionhealthrulesets({msdyn_solutionhealthrulesetid}) — getMsdyn_solutionhealthruleset: Retrieve a msdyn_solutionhealthruleset
- PATCH /msdyn_solutionhealthrulesets({msdyn_solutionhealthrulesetid}) — updateMsdyn_solutionhealthruleset: Update (or upsert) a msdyn_solutionhealthruleset
- DELETE /msdyn_solutionhealthrulesets({msdyn_solutionhealthrulesetid}) — deleteMsdyn_solutionhealthruleset: Delete a msdyn_solutionhealthruleset

## msdyn_solutionhistory
- GET /msdyn_solutionhistories — listMsdyn_solutionhistories: List msdyn_solutionhistories
- POST /msdyn_solutionhistories — createMsdyn_solutionhistory: Create a msdyn_solutionhistory
- GET /msdyn_solutionhistories({msdyn_solutionhistoryid}) — getMsdyn_solutionhistory: Retrieve a msdyn_solutionhistory
- PATCH /msdyn_solutionhistories({msdyn_solutionhistoryid}) — updateMsdyn_solutionhistory: Update (or upsert) a msdyn_solutionhistory
- DELETE /msdyn_solutionhistories({msdyn_solutionhistoryid}) — deleteMsdyn_solutionhistory: Delete a msdyn_solutionhistory

## msdyn_solutionhistorydatasource
- GET /msdyn_solutionhistorydatasources — listMsdyn_solutionhistorydatasources: List msdyn_solutionhistorydatasources
- POST /msdyn_solutionhistorydatasources — createMsdyn_solutionhistorydatasource: Create a msdyn_solutionhistorydatasource
- GET /msdyn_solutionhistorydatasources({msdyn_solutionhistorydatasourceid}) — getMsdyn_solutionhistorydatasource: Retrieve a msdyn_solutionhistorydatasource
- PATCH /msdyn_solutionhistorydatasources({msdyn_solutionhistorydatasourceid}) — updateMsdyn_solutionhistorydatasource: Update (or upsert) a msdyn_solutionhistorydatasource
- DELETE /msdyn_solutionhistorydatasources({msdyn_solutionhistorydatasourceid}) — deleteMsdyn_solutionhistorydatasource: Delete a msdyn_solutionhistorydatasource

## msdyn_soundfile
- GET /msdyn_soundfiles — listMsdyn_soundfiles: List msdyn_soundfiles
- POST /msdyn_soundfiles — createMsdyn_soundfile: Create a msdyn_soundfile
- GET /msdyn_soundfiles({msdyn_soundfileid}) — getMsdyn_soundfile: Retrieve a msdyn_soundfile
- PATCH /msdyn_soundfiles({msdyn_soundfileid}) — updateMsdyn_soundfile: Update (or upsert) a msdyn_soundfile
- DELETE /msdyn_soundfiles({msdyn_soundfileid}) — deleteMsdyn_soundfile: Delete a msdyn_soundfile

## msdyn_soundnotificationsetting
- GET /msdyn_soundnotificationsettings — listMsdyn_soundnotificationsettings: List msdyn_soundnotificationsettings
- POST /msdyn_soundnotificationsettings — createMsdyn_soundnotificationsetting: Create a msdyn_soundnotificationsetting
- GET /msdyn_soundnotificationsettings({msdyn_soundnotificationsettingid}) — getMsdyn_soundnotificationsetting: Retrieve a msdyn_soundnotificationsetting
- PATCH /msdyn_soundnotificationsettings({msdyn_soundnotificationsettingid}) — updateMsdyn_soundnotificationsetting: Update (or upsert) a msdyn_soundnotificationsetting
- DELETE /msdyn_soundnotificationsettings({msdyn_soundnotificationsettingid}) — deleteMsdyn_soundnotificationsetting: Delete a msdyn_soundnotificationsetting

## msdyn_stakeholderresearchoutput
- GET /msdyn_stakeholderresearchoutputs — listMsdyn_stakeholderresearchoutputs: List msdyn_stakeholderresearchoutputs
- POST /msdyn_stakeholderresearchoutputs — createMsdyn_stakeholderresearchoutput: Create a msdyn_stakeholderresearchoutput
- GET /msdyn_stakeholderresearchoutputs({msdyn_stakeholderresearchoutputid}) — getMsdyn_stakeholderresearchoutput: Retrieve a msdyn_stakeholderresearchoutput
- PATCH /msdyn_stakeholderresearchoutputs({msdyn_stakeholderresearchoutputid}) — updateMsdyn_stakeholderresearchoutput: Update (or upsert) a msdyn_stakeholderresearchoutput
- DELETE /msdyn_stakeholderresearchoutputs({msdyn_stakeholderresearchoutputid}) — deleteMsdyn_stakeholderresearchoutput: Delete a msdyn_stakeholderresearchoutput

## msdyn_submodeldefinition
- GET /msdyn_submodeldefinitions — listMsdyn_submodeldefinitions: List msdyn_submodeldefinitions
- POST /msdyn_submodeldefinitions — createMsdyn_submodeldefinition: Create a msdyn_submodeldefinition
- GET /msdyn_submodeldefinitions({msdyn_submodeldefinitionid}) — getMsdyn_submodeldefinition: Retrieve a msdyn_submodeldefinition
- PATCH /msdyn_submodeldefinitions({msdyn_submodeldefinitionid}) — updateMsdyn_submodeldefinition: Update (or upsert) a msdyn_submodeldefinition
- DELETE /msdyn_submodeldefinitions({msdyn_submodeldefinitionid}) — deleteMsdyn_submodeldefinition: Delete a msdyn_submodeldefinition

## msdyn_suggestedactivity
- GET /msdyn_suggestedactivities — listMsdyn_suggestedactivities: List msdyn_suggestedactivities
- POST /msdyn_suggestedactivities — createMsdyn_suggestedactivity: Create a msdyn_suggestedactivity
- GET /msdyn_suggestedactivities({msdyn_suggestedactivityid}) — getMsdyn_suggestedactivity: Retrieve a msdyn_suggestedactivity
- PATCH /msdyn_suggestedactivities({msdyn_suggestedactivityid}) — updateMsdyn_suggestedactivity: Update (or upsert) a msdyn_suggestedactivity
- DELETE /msdyn_suggestedactivities({msdyn_suggestedactivityid}) — deleteMsdyn_suggestedactivity: Delete a msdyn_suggestedactivity

## msdyn_suggestedactivitydatasource
- GET /msdyn_suggestedactivitydatasources — listMsdyn_suggestedactivitydatasources: List msdyn_suggestedactivitydatasources
- POST /msdyn_suggestedactivitydatasources — createMsdyn_suggestedactivitydatasource: Create a msdyn_suggestedactivitydatasource
- GET /msdyn_suggestedactivitydatasources({msdyn_suggestedactivitydatasourceid}) — getMsdyn_suggestedactivitydatasource: Retrieve a msdyn_suggestedactivitydatasource
- PATCH /msdyn_suggestedactivitydatasources({msdyn_suggestedactivitydatasourceid}) — updateMsdyn_suggestedactivitydatasource: Update (or upsert) a msdyn_suggestedactivitydatasource
- DELETE /msdyn_suggestedactivitydatasources({msdyn_suggestedactivitydatasourceid}) — deleteMsdyn_suggestedactivitydatasource: Delete a msdyn_suggestedactivitydatasource

## msdyn_suggestedcontact
- GET /msdyn_suggestedcontacts — listMsdyn_suggestedcontacts: List msdyn_suggestedcontacts
- POST /msdyn_suggestedcontacts — createMsdyn_suggestedcontact: Create a msdyn_suggestedcontact
- GET /msdyn_suggestedcontacts({msdyn_suggestedcontactid}) — getMsdyn_suggestedcontact: Retrieve a msdyn_suggestedcontact
- PATCH /msdyn_suggestedcontacts({msdyn_suggestedcontactid}) — updateMsdyn_suggestedcontact: Update (or upsert) a msdyn_suggestedcontact
- DELETE /msdyn_suggestedcontacts({msdyn_suggestedcontactid}) — deleteMsdyn_suggestedcontact: Delete a msdyn_suggestedcontact

## msdyn_suggestedcontactsdatasource
- GET /msdyn_suggestedcontactsdatasources — listMsdyn_suggestedcontactsdatasources: List msdyn_suggestedcontactsdatasources
- POST /msdyn_suggestedcontactsdatasources — createMsdyn_suggestedcontactsdatasource: Create a msdyn_suggestedcontactsdatasource
- GET /msdyn_suggestedcontactsdatasources({msdyn_suggestedcontactsdatasourceid}) — getMsdyn_suggestedcontactsdatasource: Retrieve a msdyn_suggestedcontactsdatasource
- PATCH /msdyn_suggestedcontactsdatasources({msdyn_suggestedcontactsdatasourceid}) — updateMsdyn_suggestedcontactsdatasource: Update (or upsert) a msdyn_suggestedcontactsdatasource
- DELETE /msdyn_suggestedcontactsdatasources({msdyn_suggestedcontactsdatasourceid}) — deleteMsdyn_suggestedcontactsdatasource: Delete a msdyn_suggestedcontactsdatasource

## msdyn_suggestionassignmentrule
- GET /msdyn_suggestionassignmentrules — listMsdyn_suggestionassignmentrules: List msdyn_suggestionassignmentrules
- POST /msdyn_suggestionassignmentrules — createMsdyn_suggestionassignmentrule: Create a msdyn_suggestionassignmentrule
- GET /msdyn_suggestionassignmentrules({msdyn_suggestionassignmentruleid}) — getMsdyn_suggestionassignmentrule: Retrieve a msdyn_suggestionassignmentrule
- PATCH /msdyn_suggestionassignmentrules({msdyn_suggestionassignmentruleid}) — updateMsdyn_suggestionassignmentrule: Update (or upsert) a msdyn_suggestionassignmentrule
- DELETE /msdyn_suggestionassignmentrules({msdyn_suggestionassignmentruleid}) — deleteMsdyn_suggestionassignmentrule: Delete a msdyn_suggestionassignmentrule

## msdyn_suggestioninteraction
- GET /msdyn_suggestioninteractions — listMsdyn_suggestioninteractions: List msdyn_suggestioninteractions
- POST /msdyn_suggestioninteractions — createMsdyn_suggestioninteraction: Create a msdyn_suggestioninteraction
- GET /msdyn_suggestioninteractions({msdyn_suggestioninteractionid}) — getMsdyn_suggestioninteraction: Retrieve a msdyn_suggestioninteraction
- PATCH /msdyn_suggestioninteractions({msdyn_suggestioninteractionid}) — updateMsdyn_suggestioninteraction: Update (or upsert) a msdyn_suggestioninteraction
- DELETE /msdyn_suggestioninteractions({msdyn_suggestioninteractionid}) — deleteMsdyn_suggestioninteraction: Delete a msdyn_suggestioninteraction

## msdyn_suggestionprincipalobjectaccess
- GET /msdyn_suggestionprincipalobjectaccesses — listMsdyn_suggestionprincipalobjectaccesses: List msdyn_suggestionprincipalobjectaccesses
- POST /msdyn_suggestionprincipalobjectaccesses — createMsdyn_suggestionprincipalobjectaccess: Create a msdyn_suggestionprincipalobjectaccess
- GET /msdyn_suggestionprincipalobjectaccesses({msdyn_suggestionprincipalobjectaccessid}) — getMsdyn_suggestionprincipalobjectaccess: Retrieve a msdyn_suggestionprincipalobjectaccess
- PATCH /msdyn_suggestionprincipalobjectaccesses({msdyn_suggestionprincipalobjectaccessid}) — updateMsdyn_suggestionprincipalobjectaccess: Update (or upsert) a msdyn_suggestionprincipalobjectaccess
- DELETE /msdyn_suggestionprincipalobjectaccesses({msdyn_suggestionprincipalobjectaccessid}) — deleteMsdyn_suggestionprincipalobjectaccess: Delete a msdyn_suggestionprincipalobjectaccess

## msdyn_suggestionrequestpayload
- GET /msdyn_suggestionrequestpayloads — listMsdyn_suggestionrequestpayloads: List msdyn_suggestionrequestpayloads
- POST /msdyn_suggestionrequestpayloads — createMsdyn_suggestionrequestpayload: Create a msdyn_suggestionrequestpayload
- GET /msdyn_suggestionrequestpayloads({msdyn_suggestionrequestpayloadid}) — getMsdyn_suggestionrequestpayload: Retrieve a msdyn_suggestionrequestpayload
- PATCH /msdyn_suggestionrequestpayloads({msdyn_suggestionrequestpayloadid}) — updateMsdyn_suggestionrequestpayload: Update (or upsert) a msdyn_suggestionrequestpayload
- DELETE /msdyn_suggestionrequestpayloads({msdyn_suggestionrequestpayloadid}) — deleteMsdyn_suggestionrequestpayload: Delete a msdyn_suggestionrequestpayload

## msdyn_suggestionsellerpriority
- GET /msdyn_suggestionsellerpriorities — listMsdyn_suggestionsellerpriorities: List msdyn_suggestionsellerpriorities
- POST /msdyn_suggestionsellerpriorities — createMsdyn_suggestionsellerpriority: Create a msdyn_suggestionsellerpriority
- GET /msdyn_suggestionsellerpriorities({msdyn_suggestionsellerpriorityid}) — getMsdyn_suggestionsellerpriority: Retrieve a msdyn_suggestionsellerpriority
- PATCH /msdyn_suggestionsellerpriorities({msdyn_suggestionsellerpriorityid}) — updateMsdyn_suggestionsellerpriority: Update (or upsert) a msdyn_suggestionsellerpriority
- DELETE /msdyn_suggestionsellerpriorities({msdyn_suggestionsellerpriorityid}) — deleteMsdyn_suggestionsellerpriority: Delete a msdyn_suggestionsellerpriority

## msdyn_suggestionsmodelsummary
- GET /msdyn_suggestionsmodelsummaries — listMsdyn_suggestionsmodelsummaries: List msdyn_suggestionsmodelsummaries
- POST /msdyn_suggestionsmodelsummaries — createMsdyn_suggestionsmodelsummary: Create a msdyn_suggestionsmodelsummary
- GET /msdyn_suggestionsmodelsummaries({msdyn_suggestionsmodelsummaryid}) — getMsdyn_suggestionsmodelsummary: Retrieve a msdyn_suggestionsmodelsummary
- PATCH /msdyn_suggestionsmodelsummaries({msdyn_suggestionsmodelsummaryid}) — updateMsdyn_suggestionsmodelsummary: Update (or upsert) a msdyn_suggestionsmodelsummary
- DELETE /msdyn_suggestionsmodelsummaries({msdyn_suggestionsmodelsummaryid}) — deleteMsdyn_suggestionsmodelsummary: Delete a msdyn_suggestionsmodelsummary

## msdyn_suggestionssetting
- GET /msdyn_suggestionssettings — listMsdyn_suggestionssettings: List msdyn_suggestionssettings
- POST /msdyn_suggestionssettings — createMsdyn_suggestionssetting: Create a msdyn_suggestionssetting
- GET /msdyn_suggestionssettings({msdyn_suggestionssettingid}) — getMsdyn_suggestionssetting: Retrieve a msdyn_suggestionssetting
- PATCH /msdyn_suggestionssettings({msdyn_suggestionssettingid}) — updateMsdyn_suggestionssetting: Update (or upsert) a msdyn_suggestionssetting
- DELETE /msdyn_suggestionssettings({msdyn_suggestionssettingid}) — deleteMsdyn_suggestionssetting: Delete a msdyn_suggestionssetting

## msdyn_summarysynthesizerinput
- GET /msdyn_summarysynthesizerinputs — listMsdyn_summarysynthesizerinputs: List msdyn_summarysynthesizerinputs
- POST /msdyn_summarysynthesizerinputs — createMsdyn_summarysynthesizerinput: Create a msdyn_summarysynthesizerinput
- GET /msdyn_summarysynthesizerinputs({msdyn_summarysynthesizerinputid}) — getMsdyn_summarysynthesizerinput: Retrieve a msdyn_summarysynthesizerinput
- PATCH /msdyn_summarysynthesizerinputs({msdyn_summarysynthesizerinputid}) — updateMsdyn_summarysynthesizerinput: Update (or upsert) a msdyn_summarysynthesizerinput
- DELETE /msdyn_summarysynthesizerinputs({msdyn_summarysynthesizerinputid}) — deleteMsdyn_summarysynthesizerinput: Delete a msdyn_summarysynthesizerinput

## msdyn_summarysynthesizeroutput
- GET /msdyn_summarysynthesizeroutputs — listMsdyn_summarysynthesizeroutputs: List msdyn_summarysynthesizeroutputs
- POST /msdyn_summarysynthesizeroutputs — createMsdyn_summarysynthesizeroutput: Create a msdyn_summarysynthesizeroutput
- GET /msdyn_summarysynthesizeroutputs({msdyn_summarysynthesizeroutputid}) — getMsdyn_summarysynthesizeroutput: Retrieve a msdyn_summarysynthesizeroutput
- PATCH /msdyn_summarysynthesizeroutputs({msdyn_summarysynthesizeroutputid}) — updateMsdyn_summarysynthesizeroutput: Update (or upsert) a msdyn_summarysynthesizeroutput
- DELETE /msdyn_summarysynthesizeroutputs({msdyn_summarysynthesizeroutputid}) — deleteMsdyn_summarysynthesizeroutput: Delete a msdyn_summarysynthesizeroutput

## msdyn_summarysynthesizertrigger
- GET /msdyn_summarysynthesizertriggers — listMsdyn_summarysynthesizertriggers: List msdyn_summarysynthesizertriggers
- POST /msdyn_summarysynthesizertriggers — createMsdyn_summarysynthesizertrigger: Create a msdyn_summarysynthesizertrigger
- GET /msdyn_summarysynthesizertriggers({msdyn_summarysynthesizertriggerid}) — getMsdyn_summarysynthesizertrigger: Retrieve a msdyn_summarysynthesizertrigger
- PATCH /msdyn_summarysynthesizertriggers({msdyn_summarysynthesizertriggerid}) — updateMsdyn_summarysynthesizertrigger: Update (or upsert) a msdyn_summarysynthesizertrigger
- DELETE /msdyn_summarysynthesizertriggers({msdyn_summarysynthesizertriggerid}) — deleteMsdyn_summarysynthesizertrigger: Delete a msdyn_summarysynthesizertrigger

## msdyn_surveysetting
- GET /msdyn_surveysettings — listMsdyn_surveysettings: List msdyn_surveysettings
- POST /msdyn_surveysettings — createMsdyn_surveysetting: Create a msdyn_surveysetting
- GET /msdyn_surveysettings({msdyn_surveysettingid}) — getMsdyn_surveysetting: Retrieve a msdyn_surveysetting
- PATCH /msdyn_surveysettings({msdyn_surveysettingid}) — updateMsdyn_surveysetting: Update (or upsert) a msdyn_surveysetting
- DELETE /msdyn_surveysettings({msdyn_surveysettingid}) — deleteMsdyn_surveysetting: Delete a msdyn_surveysetting

## msdyn_swarm
- GET /msdyn_swarms — listMsdyn_swarms: List msdyn_swarms
- POST /msdyn_swarms — createMsdyn_swarm: Create a msdyn_swarm
- GET /msdyn_swarms({msdyn_swarmid}) — getMsdyn_swarm: Retrieve a msdyn_swarm
- PATCH /msdyn_swarms({msdyn_swarmid}) — updateMsdyn_swarm: Update (or upsert) a msdyn_swarm
- DELETE /msdyn_swarms({msdyn_swarmid}) — deleteMsdyn_swarm: Delete a msdyn_swarm

## msdyn_swarmparticipant
- GET /msdyn_swarmparticipants — listMsdyn_swarmparticipants: List msdyn_swarmparticipants
- POST /msdyn_swarmparticipants — createMsdyn_swarmparticipant: Create a msdyn_swarmparticipant
- GET /msdyn_swarmparticipants({msdyn_swarmparticipantid}) — getMsdyn_swarmparticipant: Retrieve a msdyn_swarmparticipant
- PATCH /msdyn_swarmparticipants({msdyn_swarmparticipantid}) — updateMsdyn_swarmparticipant: Update (or upsert) a msdyn_swarmparticipant
- DELETE /msdyn_swarmparticipants({msdyn_swarmparticipantid}) — deleteMsdyn_swarmparticipant: Delete a msdyn_swarmparticipant

## msdyn_swarmparticipantrule
- GET /msdyn_swarmparticipantrules — listMsdyn_swarmparticipantrules: List msdyn_swarmparticipantrules
- POST /msdyn_swarmparticipantrules — createMsdyn_swarmparticipantrule: Create a msdyn_swarmparticipantrule
- GET /msdyn_swarmparticipantrules({msdyn_swarmparticipantruleid}) — getMsdyn_swarmparticipantrule: Retrieve a msdyn_swarmparticipantrule
- PATCH /msdyn_swarmparticipantrules({msdyn_swarmparticipantruleid}) — updateMsdyn_swarmparticipantrule: Update (or upsert) a msdyn_swarmparticipantrule
- DELETE /msdyn_swarmparticipantrules({msdyn_swarmparticipantruleid}) — deleteMsdyn_swarmparticipantrule: Delete a msdyn_swarmparticipantrule

## msdyn_swarmrole
- GET /msdyn_swarmroles — listMsdyn_swarmroles: List msdyn_swarmroles
- POST /msdyn_swarmroles — createMsdyn_swarmrole: Create a msdyn_swarmrole
- GET /msdyn_swarmroles({msdyn_swarmroleid}) — getMsdyn_swarmrole: Retrieve a msdyn_swarmrole
- PATCH /msdyn_swarmroles({msdyn_swarmroleid}) — updateMsdyn_swarmrole: Update (or upsert) a msdyn_swarmrole
- DELETE /msdyn_swarmroles({msdyn_swarmroleid}) — deleteMsdyn_swarmrole: Delete a msdyn_swarmrole

## msdyn_swarmskill
- GET /msdyn_swarmskills — listMsdyn_swarmskills: List msdyn_swarmskills
- POST /msdyn_swarmskills — createMsdyn_swarmskill: Create a msdyn_swarmskill
- GET /msdyn_swarmskills({msdyn_swarmskillid}) — getMsdyn_swarmskill: Retrieve a msdyn_swarmskill
- PATCH /msdyn_swarmskills({msdyn_swarmskillid}) — updateMsdyn_swarmskill: Update (or upsert) a msdyn_swarmskill
- DELETE /msdyn_swarmskills({msdyn_swarmskillid}) — deleteMsdyn_swarmskill: Delete a msdyn_swarmskill

## msdyn_swarmtemplate
- GET /msdyn_swarmtemplates — listMsdyn_swarmtemplates: List msdyn_swarmtemplates
- POST /msdyn_swarmtemplates — createMsdyn_swarmtemplate: Create a msdyn_swarmtemplate
- GET /msdyn_swarmtemplates({msdyn_swarmtemplateid}) — getMsdyn_swarmtemplate: Retrieve a msdyn_swarmtemplate
- PATCH /msdyn_swarmtemplates({msdyn_swarmtemplateid}) — updateMsdyn_swarmtemplate: Update (or upsert) a msdyn_swarmtemplate
- DELETE /msdyn_swarmtemplates({msdyn_swarmtemplateid}) — deleteMsdyn_swarmtemplate: Delete a msdyn_swarmtemplate

## msdyn_synthesizeroutput
- GET /msdyn_synthesizeroutputs — listMsdyn_synthesizeroutputs: List msdyn_synthesizeroutputs
- POST /msdyn_synthesizeroutputs — createMsdyn_synthesizeroutput: Create a msdyn_synthesizeroutput
- GET /msdyn_synthesizeroutputs({msdyn_synthesizeroutputid}) — getMsdyn_synthesizeroutput: Retrieve a msdyn_synthesizeroutput
- PATCH /msdyn_synthesizeroutputs({msdyn_synthesizeroutputid}) — updateMsdyn_synthesizeroutput: Update (or upsert) a msdyn_synthesizeroutput
- DELETE /msdyn_synthesizeroutputs({msdyn_synthesizeroutputid}) — deleteMsdyn_synthesizeroutput: Delete a msdyn_synthesizeroutput

## msdyn_taggedrecord
- GET /msdyn_taggedrecords — listMsdyn_taggedrecords: List msdyn_taggedrecords
- POST /msdyn_taggedrecords — createMsdyn_taggedrecord: Create a msdyn_taggedrecord
- GET /msdyn_taggedrecords({msdyn_taggedrecordid}) — getMsdyn_taggedrecord: Retrieve a msdyn_taggedrecord
- PATCH /msdyn_taggedrecords({msdyn_taggedrecordid}) — updateMsdyn_taggedrecord: Update (or upsert) a msdyn_taggedrecord
- DELETE /msdyn_taggedrecords({msdyn_taggedrecordid}) — deleteMsdyn_taggedrecord: Delete a msdyn_taggedrecord

## msdyn_targetcustomerprofileprefillagenttrigger
- GET /msdyn_targetcustomerprofileprefillagenttriggers — listMsdyn_targetcustomerprofileprefillagenttriggers: List msdyn_targetcustomerprofileprefillagenttriggers
- POST /msdyn_targetcustomerprofileprefillagenttriggers — createMsdyn_targetcustomerprofileprefillagenttrigger: Create a msdyn_targetcustomerprofileprefillagenttrigger
- GET /msdyn_targetcustomerprofileprefillagenttriggers({msdyn_targetcustomerprofileprefillagenttriggerid}) — getMsdyn_targetcustomerprofileprefillagenttrigger: Retrieve a msdyn_targetcustomerprofileprefillagenttrigger
- PATCH /msdyn_targetcustomerprofileprefillagenttriggers({msdyn_targetcustomerprofileprefillagenttriggerid}) — updateMsdyn_targetcustomerprofileprefillagenttrigger: Update (or upsert) a msdyn_targetcustomerprofileprefillagenttrigger
- DELETE /msdyn_targetcustomerprofileprefillagenttriggers({msdyn_targetcustomerprofileprefillagenttriggerid}) — deleteMsdyn_targetcustomerprofileprefillagenttrigger: Delete a msdyn_targetcustomerprofileprefillagenttrigger

## msdyn_tcpprefillagentresult
- GET /msdyn_tcpprefillagentresults — listMsdyn_tcpprefillagentresults: List msdyn_tcpprefillagentresults
- POST /msdyn_tcpprefillagentresults — createMsdyn_tcpprefillagentresult: Create a msdyn_tcpprefillagentresult
- GET /msdyn_tcpprefillagentresults({msdyn_tcpprefillagentresultid}) — getMsdyn_tcpprefillagentresult: Retrieve a msdyn_tcpprefillagentresult
- PATCH /msdyn_tcpprefillagentresults({msdyn_tcpprefillagentresultid}) — updateMsdyn_tcpprefillagentresult: Update (or upsert) a msdyn_tcpprefillagentresult
- DELETE /msdyn_tcpprefillagentresults({msdyn_tcpprefillagentresultid}) — deleteMsdyn_tcpprefillagentresult: Delete a msdyn_tcpprefillagentresult

## msdyn_teamschatassociation
- GET /msdyn_teamschatassociations — listMsdyn_teamschatassociations: List msdyn_teamschatassociations
- POST /msdyn_teamschatassociations — createMsdyn_teamschatassociation: Create a msdyn_teamschatassociation
- GET /msdyn_teamschatassociations({msdyn_teamschatassociationid}) — getMsdyn_teamschatassociation: Retrieve a msdyn_teamschatassociation
- PATCH /msdyn_teamschatassociations({msdyn_teamschatassociationid}) — updateMsdyn_teamschatassociation: Update (or upsert) a msdyn_teamschatassociation
- DELETE /msdyn_teamschatassociations({msdyn_teamschatassociationid}) — deleteMsdyn_teamschatassociation: Delete a msdyn_teamschatassociation

## msdyn_teamschatsuggestion
- GET /msdyn_teamschatsuggestions — listMsdyn_teamschatsuggestions: List msdyn_teamschatsuggestions
- POST /msdyn_teamschatsuggestions — createMsdyn_teamschatsuggestion: Create a msdyn_teamschatsuggestion
- GET /msdyn_teamschatsuggestions({msdyn_teamschatsuggestionid}) — getMsdyn_teamschatsuggestion: Retrieve a msdyn_teamschatsuggestion
- PATCH /msdyn_teamschatsuggestions({msdyn_teamschatsuggestionid}) — updateMsdyn_teamschatsuggestion: Update (or upsert) a msdyn_teamschatsuggestion
- DELETE /msdyn_teamschatsuggestions({msdyn_teamschatsuggestionid}) — deleteMsdyn_teamschatsuggestion: Delete a msdyn_teamschatsuggestion

## msdyn_teamscollaboration
- GET /msdyn_teamscollaborations — listMsdyn_teamscollaborations: List msdyn_teamscollaborations
- POST /msdyn_teamscollaborations — createMsdyn_teamscollaboration: Create a msdyn_teamscollaboration
- GET /msdyn_teamscollaborations({msdyn_teamscollaborationid}) — getMsdyn_teamscollaboration: Retrieve a msdyn_teamscollaboration
- PATCH /msdyn_teamscollaborations({msdyn_teamscollaborationid}) — updateMsdyn_teamscollaboration: Update (or upsert) a msdyn_teamscollaboration
- DELETE /msdyn_teamscollaborations({msdyn_teamscollaborationid}) — deleteMsdyn_teamscollaboration: Delete a msdyn_teamscollaboration

## msdyn_teamsdialeradminsettings
- GET /msdyn_teamsdialeradminsettingset — listMsdyn_teamsdialeradminsettingset: List msdyn_teamsdialeradminsettingset
- POST /msdyn_teamsdialeradminsettingset — createMsdyn_teamsdialeradminsettings: Create a msdyn_teamsdialeradminsettings
- GET /msdyn_teamsdialeradminsettingset({msdyn_teamsdialeradminsettingsid}) — getMsdyn_teamsdialeradminsettings: Retrieve a msdyn_teamsdialeradminsettings
- PATCH /msdyn_teamsdialeradminsettingset({msdyn_teamsdialeradminsettingsid}) — updateMsdyn_teamsdialeradminsettings: Update (or upsert) a msdyn_teamsdialeradminsettings
- DELETE /msdyn_teamsdialeradminsettingset({msdyn_teamsdialeradminsettingsid}) — deleteMsdyn_teamsdialeradminsettings: Delete a msdyn_teamsdialeradminsettings

## msdyn_templatecontextvariable
- GET /msdyn_templatecontextvariables — listMsdyn_templatecontextvariables: List msdyn_templatecontextvariables
- POST /msdyn_templatecontextvariables — createMsdyn_templatecontextvariable: Create a msdyn_templatecontextvariable
- GET /msdyn_templatecontextvariables({msdyn_templatecontextvariableid}) — getMsdyn_templatecontextvariable: Retrieve a msdyn_templatecontextvariable
- PATCH /msdyn_templatecontextvariables({msdyn_templatecontextvariableid}) — updateMsdyn_templatecontextvariable: Update (or upsert) a msdyn_templatecontextvariable
- DELETE /msdyn_templatecontextvariables({msdyn_templatecontextvariableid}) — deleteMsdyn_templatecontextvariable: Delete a msdyn_templatecontextvariable

## msdyn_templatecontextvariable_msdyn_template
- GET /msdyn_templatecontextvariable_msdyn_templateset — listMsdyn_templatecontextvariable_msdyn_templateset: List msdyn_templatecontextvariable_msdyn_templateset

## msdyn_templateforproperties
- GET /msdyn_templateforpropertieses — listMsdyn_templateforpropertieses: List msdyn_templateforpropertieses
- POST /msdyn_templateforpropertieses — createMsdyn_templateforproperties: Create a msdyn_templateforproperties
- GET /msdyn_templateforpropertieses({msdyn_templateforpropertiesid}) — getMsdyn_templateforproperties: Retrieve a msdyn_templateforproperties
- PATCH /msdyn_templateforpropertieses({msdyn_templateforpropertiesid}) — updateMsdyn_templateforproperties: Update (or upsert) a msdyn_templateforproperties
- DELETE /msdyn_templateforpropertieses({msdyn_templateforpropertiesid}) — deleteMsdyn_templateforproperties: Delete a msdyn_templateforproperties

## msdyn_templateparameter
- GET /msdyn_templateparameters — listMsdyn_templateparameters: List msdyn_templateparameters
- POST /msdyn_templateparameters — createMsdyn_templateparameter: Create a msdyn_templateparameter
- GET /msdyn_templateparameters({msdyn_templateparameterid}) — getMsdyn_templateparameter: Retrieve a msdyn_templateparameter
- PATCH /msdyn_templateparameters({msdyn_templateparameterid}) — updateMsdyn_templateparameter: Update (or upsert) a msdyn_templateparameter
- DELETE /msdyn_templateparameters({msdyn_templateparameterid}) — deleteMsdyn_templateparameter: Delete a msdyn_templateparameter

## msdyn_templateruleset
- GET /msdyn_templaterulesets — listMsdyn_templaterulesets: List msdyn_templaterulesets
- POST /msdyn_templaterulesets — createMsdyn_templateruleset: Create a msdyn_templateruleset
- GET /msdyn_templaterulesets({msdyn_templaterulesetid}) — getMsdyn_templateruleset: Retrieve a msdyn_templateruleset
- PATCH /msdyn_templaterulesets({msdyn_templaterulesetid}) — updateMsdyn_templateruleset: Update (or upsert) a msdyn_templateruleset
- DELETE /msdyn_templaterulesets({msdyn_templaterulesetid}) — deleteMsdyn_templateruleset: Delete a msdyn_templateruleset

## msdyn_templatevariablebatchoperation
- GET /msdyn_templatevariablebatchoperations — listMsdyn_templatevariablebatchoperations: List msdyn_templatevariablebatchoperations
- POST /msdyn_templatevariablebatchoperations — createMsdyn_templatevariablebatchoperation: Create a msdyn_templatevariablebatchoperation
- GET /msdyn_templatevariablebatchoperations({msdyn_templatevariablebatchoperationid}) — getMsdyn_templatevariablebatchoperation: Retrieve a msdyn_templatevariablebatchoperation
- PATCH /msdyn_templatevariablebatchoperations({msdyn_templatevariablebatchoperationid}) — updateMsdyn_templatevariablebatchoperation: Update (or upsert) a msdyn_templatevariablebatchoperation
- DELETE /msdyn_templatevariablebatchoperations({msdyn_templatevariablebatchoperationid}) — deleteMsdyn_templatevariablebatchoperation: Delete a msdyn_templatevariablebatchoperation

## msdyn_timelinepin
- GET /msdyn_timelinepins — listMsdyn_timelinepins: List msdyn_timelinepins
- POST /msdyn_timelinepins — createMsdyn_timelinepin: Create a msdyn_timelinepin
- GET /msdyn_timelinepins({msdyn_timelinepinid}) — getMsdyn_timelinepin: Retrieve a msdyn_timelinepin
- PATCH /msdyn_timelinepins({msdyn_timelinepinid}) — updateMsdyn_timelinepin: Update (or upsert) a msdyn_timelinepin
- DELETE /msdyn_timelinepins({msdyn_timelinepinid}) — deleteMsdyn_timelinepin: Delete a msdyn_timelinepin

## msdyn_timespent
- GET /msdyn_timespents — listMsdyn_timespents: List msdyn_timespents
- POST /msdyn_timespents — createMsdyn_timespent: Create a msdyn_timespent
- GET /msdyn_timespents({msdyn_timespentid}) — getMsdyn_timespent: Retrieve a msdyn_timespent
- PATCH /msdyn_timespents({msdyn_timespentid}) — updateMsdyn_timespent: Update (or upsert) a msdyn_timespent
- DELETE /msdyn_timespents({msdyn_timespentid}) — deleteMsdyn_timespent: Delete a msdyn_timespent

## msdyn_timetracker
- GET /msdyn_timetrackers — listMsdyn_timetrackers: List msdyn_timetrackers
- POST /msdyn_timetrackers — createMsdyn_timetracker: Create a msdyn_timetracker
- GET /msdyn_timetrackers({msdyn_timetrackerid}) — getMsdyn_timetracker: Retrieve a msdyn_timetracker
- PATCH /msdyn_timetrackers({msdyn_timetrackerid}) — updateMsdyn_timetracker: Update (or upsert) a msdyn_timetracker
- DELETE /msdyn_timetrackers({msdyn_timetrackerid}) — deleteMsdyn_timetracker: Delete a msdyn_timetracker

## msdyn_tour
- GET /msdyn_tours — listMsdyn_tours: List msdyn_tours
- POST /msdyn_tours — createMsdyn_tour: Create a msdyn_tour
- GET /msdyn_tours({msdyn_tourid}) — getMsdyn_tour: Retrieve a msdyn_tour
- PATCH /msdyn_tours({msdyn_tourid}) — updateMsdyn_tour: Update (or upsert) a msdyn_tour
- DELETE /msdyn_tours({msdyn_tourid}) — deleteMsdyn_tour: Delete a msdyn_tour

## msdyn_trainingresult
- GET /msdyn_trainingresults — listMsdyn_trainingresults: List msdyn_trainingresults
- POST /msdyn_trainingresults — createMsdyn_trainingresult: Create a msdyn_trainingresult
- GET /msdyn_trainingresults({msdyn_trainingresultid}) — getMsdyn_trainingresult: Retrieve a msdyn_trainingresult
- PATCH /msdyn_trainingresults({msdyn_trainingresultid}) — updateMsdyn_trainingresult: Update (or upsert) a msdyn_trainingresult
- DELETE /msdyn_trainingresults({msdyn_trainingresultid}) — deleteMsdyn_trainingresult: Delete a msdyn_trainingresult

## msdyn_transcript
- GET /msdyn_transcripts — listMsdyn_transcripts: List msdyn_transcripts
- POST /msdyn_transcripts — createMsdyn_transcript: Create a msdyn_transcript
- GET /msdyn_transcripts({msdyn_transcriptid}) — getMsdyn_transcript: Retrieve a msdyn_transcript
- PATCH /msdyn_transcripts({msdyn_transcriptid}) — updateMsdyn_transcript: Update (or upsert) a msdyn_transcript
- DELETE /msdyn_transcripts({msdyn_transcriptid}) — deleteMsdyn_transcript: Delete a msdyn_transcript

## msdyn_transformationjob
- GET /msdyn_transformationjobs — listMsdyn_transformationjobs: List msdyn_transformationjobs
- POST /msdyn_transformationjobs — createMsdyn_transformationjob: Create a msdyn_transformationjob
- GET /msdyn_transformationjobs({msdyn_transformationjobid}) — getMsdyn_transformationjob: Retrieve a msdyn_transformationjob
- PATCH /msdyn_transformationjobs({msdyn_transformationjobid}) — updateMsdyn_transformationjob: Update (or upsert) a msdyn_transformationjob
- DELETE /msdyn_transformationjobs({msdyn_transformationjobid}) — deleteMsdyn_transformationjob: Delete a msdyn_transformationjob

## msdyn_transformationjobdefinition
- GET /msdyn_transformationjobdefinitions — listMsdyn_transformationjobdefinitions: List msdyn_transformationjobdefinitions
- POST /msdyn_transformationjobdefinitions — createMsdyn_transformationjobdefinition: Create a msdyn_transformationjobdefinition
- GET /msdyn_transformationjobdefinitions({msdyn_transformationjobdefinitionid}) — getMsdyn_transformationjobdefinition: Retrieve a msdyn_transformationjobdefinition
- PATCH /msdyn_transformationjobdefinitions({msdyn_transformationjobdefinitionid}) — updateMsdyn_transformationjobdefinition: Update (or upsert) a msdyn_transformationjobdefinition
- DELETE /msdyn_transformationjobdefinitions({msdyn_transformationjobdefinitionid}) — deleteMsdyn_transformationjobdefinition: Delete a msdyn_transformationjobdefinition

## msdyn_transformationjobtracker
- GET /msdyn_transformationjobtrackers — listMsdyn_transformationjobtrackers: List msdyn_transformationjobtrackers
- POST /msdyn_transformationjobtrackers — createMsdyn_transformationjobtracker: Create a msdyn_transformationjobtracker
- GET /msdyn_transformationjobtrackers({msdyn_transformationjobtrackerid}) — getMsdyn_transformationjobtracker: Retrieve a msdyn_transformationjobtracker
- PATCH /msdyn_transformationjobtrackers({msdyn_transformationjobtrackerid}) — updateMsdyn_transformationjobtracker: Update (or upsert) a msdyn_transformationjobtracker
- DELETE /msdyn_transformationjobtrackers({msdyn_transformationjobtrackerid}) — deleteMsdyn_transformationjobtracker: Delete a msdyn_transformationjobtracker

## msdyn_transformationtranscript
- GET /msdyn_transformationtranscripts — listMsdyn_transformationtranscripts: List msdyn_transformationtranscripts
- POST /msdyn_transformationtranscripts — createMsdyn_transformationtranscript: Create a msdyn_transformationtranscript
- GET /msdyn_transformationtranscripts({msdyn_transformationtranscriptid}) — getMsdyn_transformationtranscript: Retrieve a msdyn_transformationtranscript
- PATCH /msdyn_transformationtranscripts({msdyn_transformationtranscriptid}) — updateMsdyn_transformationtranscript: Update (or upsert) a msdyn_transformationtranscript
- DELETE /msdyn_transformationtranscripts({msdyn_transformationtranscriptid}) — deleteMsdyn_transformationtranscript: Delete a msdyn_transformationtranscript

## msdyn_triggersalesagent
- GET /msdyn_triggersalesagents — listMsdyn_triggersalesagents: List msdyn_triggersalesagents
- POST /msdyn_triggersalesagents — createMsdyn_triggersalesagent: Create a msdyn_triggersalesagent
- GET /msdyn_triggersalesagents({msdyn_triggersalesagentid}) — getMsdyn_triggersalesagent: Retrieve a msdyn_triggersalesagent
- PATCH /msdyn_triggersalesagents({msdyn_triggersalesagentid}) — updateMsdyn_triggersalesagent: Update (or upsert) a msdyn_triggersalesagent
- DELETE /msdyn_triggersalesagents({msdyn_triggersalesagentid}) — deleteMsdyn_triggersalesagent: Delete a msdyn_triggersalesagent

## msdyn_unifiedroutingdiagnostic
- GET /msdyn_unifiedroutingdiagnostics — listMsdyn_unifiedroutingdiagnostics: List msdyn_unifiedroutingdiagnostics
- POST /msdyn_unifiedroutingdiagnostics — createMsdyn_unifiedroutingdiagnostic: Create a msdyn_unifiedroutingdiagnostic
- GET /msdyn_unifiedroutingdiagnostics({msdyn_unifiedroutingdiagnosticid}) — getMsdyn_unifiedroutingdiagnostic: Retrieve a msdyn_unifiedroutingdiagnostic
- PATCH /msdyn_unifiedroutingdiagnostics({msdyn_unifiedroutingdiagnosticid}) — updateMsdyn_unifiedroutingdiagnostic: Update (or upsert) a msdyn_unifiedroutingdiagnostic
- DELETE /msdyn_unifiedroutingdiagnostics({msdyn_unifiedroutingdiagnosticid}) — deleteMsdyn_unifiedroutingdiagnostic: Delete a msdyn_unifiedroutingdiagnostic

## msdyn_unifiedroutingrun
- GET /msdyn_unifiedroutingruns — listMsdyn_unifiedroutingruns: List msdyn_unifiedroutingruns
- POST /msdyn_unifiedroutingruns — createMsdyn_unifiedroutingrun: Create a msdyn_unifiedroutingrun
- GET /msdyn_unifiedroutingruns({msdyn_unifiedroutingrunid}) — getMsdyn_unifiedroutingrun: Retrieve a msdyn_unifiedroutingrun
- PATCH /msdyn_unifiedroutingruns({msdyn_unifiedroutingrunid}) — updateMsdyn_unifiedroutingrun: Update (or upsert) a msdyn_unifiedroutingrun
- DELETE /msdyn_unifiedroutingruns({msdyn_unifiedroutingrunid}) — deleteMsdyn_unifiedroutingrun: Delete a msdyn_unifiedroutingrun

## msdyn_unifiedroutingsetuptracker
- GET /msdyn_unifiedroutingsetuptrackers — listMsdyn_unifiedroutingsetuptrackers: List msdyn_unifiedroutingsetuptrackers
- POST /msdyn_unifiedroutingsetuptrackers — createMsdyn_unifiedroutingsetuptracker: Create a msdyn_unifiedroutingsetuptracker
- GET /msdyn_unifiedroutingsetuptrackers({msdyn_unifiedroutingsetuptrackerid}) — getMsdyn_unifiedroutingsetuptracker: Retrieve a msdyn_unifiedroutingsetuptracker
- PATCH /msdyn_unifiedroutingsetuptrackers({msdyn_unifiedroutingsetuptrackerid}) — updateMsdyn_unifiedroutingsetuptracker: Update (or upsert) a msdyn_unifiedroutingsetuptracker
- DELETE /msdyn_unifiedroutingsetuptrackers({msdyn_unifiedroutingsetuptrackerid}) — deleteMsdyn_unifiedroutingsetuptracker: Delete a msdyn_unifiedroutingsetuptracker

## msdyn_untrackedappointment
- GET /msdyn_untrackedappointments — listMsdyn_untrackedappointments: List msdyn_untrackedappointments
- POST /msdyn_untrackedappointments — createMsdyn_untrackedappointment: Create a msdyn_untrackedappointment
- GET /msdyn_untrackedappointments({msdyn_untrackedappointmentid}) — getMsdyn_untrackedappointment: Retrieve a msdyn_untrackedappointment
- PATCH /msdyn_untrackedappointments({msdyn_untrackedappointmentid}) — updateMsdyn_untrackedappointment: Update (or upsert) a msdyn_untrackedappointment
- DELETE /msdyn_untrackedappointments({msdyn_untrackedappointmentid}) — deleteMsdyn_untrackedappointment: Delete a msdyn_untrackedappointment

## msdyn_upgraderun
- GET /msdyn_upgraderuns — listMsdyn_upgraderuns: List msdyn_upgraderuns
- POST /msdyn_upgraderuns — createMsdyn_upgraderun: Create a msdyn_upgraderun
- GET /msdyn_upgraderuns({msdyn_upgraderunid}) — getMsdyn_upgraderun: Retrieve a msdyn_upgraderun
- PATCH /msdyn_upgraderuns({msdyn_upgraderunid}) — updateMsdyn_upgraderun: Update (or upsert) a msdyn_upgraderun
- DELETE /msdyn_upgraderuns({msdyn_upgraderunid}) — deleteMsdyn_upgraderun: Delete a msdyn_upgraderun

## msdyn_upgradestep
- GET /msdyn_upgradesteps — listMsdyn_upgradesteps: List msdyn_upgradesteps
- POST /msdyn_upgradesteps — createMsdyn_upgradestep: Create a msdyn_upgradestep
- GET /msdyn_upgradesteps({msdyn_upgradestepid}) — getMsdyn_upgradestep: Retrieve a msdyn_upgradestep
- PATCH /msdyn_upgradesteps({msdyn_upgradestepid}) — updateMsdyn_upgradestep: Update (or upsert) a msdyn_upgradestep
- DELETE /msdyn_upgradesteps({msdyn_upgradestepid}) — deleteMsdyn_upgradestep: Delete a msdyn_upgradestep

## msdyn_upgradeversion
- GET /msdyn_upgradeversions — listMsdyn_upgradeversions: List msdyn_upgradeversions
- POST /msdyn_upgradeversions — createMsdyn_upgradeversion: Create a msdyn_upgradeversion
- GET /msdyn_upgradeversions({msdyn_upgradeversionid}) — getMsdyn_upgradeversion: Retrieve a msdyn_upgradeversion
- PATCH /msdyn_upgradeversions({msdyn_upgradeversionid}) — updateMsdyn_upgradeversion: Update (or upsert) a msdyn_upgradeversion
- DELETE /msdyn_upgradeversions({msdyn_upgradeversionid}) — deleteMsdyn_upgradeversion: Delete a msdyn_upgradeversion

## msdyn_urnotificationtemplate
- GET /msdyn_urnotificationtemplates — listMsdyn_urnotificationtemplates: List msdyn_urnotificationtemplates
- POST /msdyn_urnotificationtemplates — createMsdyn_urnotificationtemplate: Create a msdyn_urnotificationtemplate
- GET /msdyn_urnotificationtemplates({msdyn_urnotificationtemplateid}) — getMsdyn_urnotificationtemplate: Retrieve a msdyn_urnotificationtemplate
- PATCH /msdyn_urnotificationtemplates({msdyn_urnotificationtemplateid}) — updateMsdyn_urnotificationtemplate: Update (or upsert) a msdyn_urnotificationtemplate
- DELETE /msdyn_urnotificationtemplates({msdyn_urnotificationtemplateid}) — deleteMsdyn_urnotificationtemplate: Delete a msdyn_urnotificationtemplate

## msdyn_urnotificationtemplatemapping
- GET /msdyn_urnotificationtemplatemappings — listMsdyn_urnotificationtemplatemappings: List msdyn_urnotificationtemplatemappings
- POST /msdyn_urnotificationtemplatemappings — createMsdyn_urnotificationtemplatemapping: Create a msdyn_urnotificationtemplatemapping
- GET /msdyn_urnotificationtemplatemappings({msdyn_urnotificationtemplatemappingid}) — getMsdyn_urnotificationtemplatemapping: Retrieve a msdyn_urnotificationtemplatemapping
- PATCH /msdyn_urnotificationtemplatemappings({msdyn_urnotificationtemplatemappingid}) — updateMsdyn_urnotificationtemplatemapping: Update (or upsert) a msdyn_urnotificationtemplatemapping
- DELETE /msdyn_urnotificationtemplatemappings({msdyn_urnotificationtemplatemappingid}) — deleteMsdyn_urnotificationtemplatemapping: Delete a msdyn_urnotificationtemplatemapping

## msdyn_usagemetric
- GET /msdyn_usagemetrics — listMsdyn_usagemetrics: List msdyn_usagemetrics
- POST /msdyn_usagemetrics — createMsdyn_usagemetric: Create a msdyn_usagemetric
- GET /msdyn_usagemetrics({msdyn_usagemetricid}) — getMsdyn_usagemetric: Retrieve a msdyn_usagemetric
- PATCH /msdyn_usagemetrics({msdyn_usagemetricid}) — updateMsdyn_usagemetric: Update (or upsert) a msdyn_usagemetric
- DELETE /msdyn_usagemetrics({msdyn_usagemetricid}) — deleteMsdyn_usagemetric: Delete a msdyn_usagemetric

## msdyn_usersetting
- GET /msdyn_usersettings — listMsdyn_usersettings: List msdyn_usersettings
- POST /msdyn_usersettings — createMsdyn_usersetting: Create a msdyn_usersetting
- GET /msdyn_usersettings({msdyn_usersettingid}) — getMsdyn_usersetting: Retrieve a msdyn_usersetting
- PATCH /msdyn_usersettings({msdyn_usersettingid}) — updateMsdyn_usersetting: Update (or upsert) a msdyn_usersetting
- DELETE /msdyn_usersettings({msdyn_usersettingid}) — deleteMsdyn_usersetting: Delete a msdyn_usersetting

## msdyn_virtualtablecolumncandidate
- GET /msdyn_virtualtablecolumncandidates — listMsdyn_virtualtablecolumncandidates: List msdyn_virtualtablecolumncandidates
- POST /msdyn_virtualtablecolumncandidates — createMsdyn_virtualtablecolumncandidate: Create a msdyn_virtualtablecolumncandidate
- GET /msdyn_virtualtablecolumncandidates({msdyn_virtualtablecolumncandidateid}) — getMsdyn_virtualtablecolumncandidate: Retrieve a msdyn_virtualtablecolumncandidate
- PATCH /msdyn_virtualtablecolumncandidates({msdyn_virtualtablecolumncandidateid}) — updateMsdyn_virtualtablecolumncandidate: Update (or upsert) a msdyn_virtualtablecolumncandidate
- DELETE /msdyn_virtualtablecolumncandidates({msdyn_virtualtablecolumncandidateid}) — deleteMsdyn_virtualtablecolumncandidate: Delete a msdyn_virtualtablecolumncandidate

## msdyn_visitorjourney
- GET /msdyn_visitorjourneies — listMsdyn_visitorjourneies: List msdyn_visitorjourneies
- POST /msdyn_visitorjourneies — createMsdyn_visitorjourney: Create a msdyn_visitorjourney
- GET /msdyn_visitorjourneies({msdyn_visitorjourneyid}) — getMsdyn_visitorjourney: Retrieve a msdyn_visitorjourney
- PATCH /msdyn_visitorjourneies({msdyn_visitorjourneyid}) — updateMsdyn_visitorjourney: Update (or upsert) a msdyn_visitorjourney
- DELETE /msdyn_visitorjourneies({msdyn_visitorjourneyid}) — deleteMsdyn_visitorjourney: Delete a msdyn_visitorjourney

## msdyn_vivacustomerlist
- GET /msdyn_vivacustomerlists — listMsdyn_vivacustomerlists: List msdyn_vivacustomerlists
- POST /msdyn_vivacustomerlists — createMsdyn_vivacustomerlist: Create a msdyn_vivacustomerlist
- GET /msdyn_vivacustomerlists({msdyn_vivacustomerlistid}) — getMsdyn_vivacustomerlist: Retrieve a msdyn_vivacustomerlist
- PATCH /msdyn_vivacustomerlists({msdyn_vivacustomerlistid}) — updateMsdyn_vivacustomerlist: Update (or upsert) a msdyn_vivacustomerlist
- DELETE /msdyn_vivacustomerlists({msdyn_vivacustomerlistid}) — deleteMsdyn_vivacustomerlist: Delete a msdyn_vivacustomerlist

## msdyn_wallsavedquery
- GET /msdyn_wallsavedqueries — listMsdyn_wallsavedqueries: List msdyn_wallsavedqueries
- POST /msdyn_wallsavedqueries — createMsdyn_wallsavedquery: Create a msdyn_wallsavedquery
- GET /msdyn_wallsavedqueries({msdyn_wallsavedqueryid}) — getMsdyn_wallsavedquery: Retrieve a msdyn_wallsavedquery
- PATCH /msdyn_wallsavedqueries({msdyn_wallsavedqueryid}) — updateMsdyn_wallsavedquery: Update (or upsert) a msdyn_wallsavedquery
- DELETE /msdyn_wallsavedqueries({msdyn_wallsavedqueryid}) — deleteMsdyn_wallsavedquery: Delete a msdyn_wallsavedquery

## msdyn_wallsavedqueryusersettings
- GET /msdyn_wallsavedqueryusersettingses — listMsdyn_wallsavedqueryusersettingses: List msdyn_wallsavedqueryusersettingses
- POST /msdyn_wallsavedqueryusersettingses — createMsdyn_wallsavedqueryusersettings: Create a msdyn_wallsavedqueryusersettings
- GET /msdyn_wallsavedqueryusersettingses({msdyn_wallsavedqueryusersettingsid}) — getMsdyn_wallsavedqueryusersettings: Retrieve a msdyn_wallsavedqueryusersettings
- PATCH /msdyn_wallsavedqueryusersettingses({msdyn_wallsavedqueryusersettingsid}) — updateMsdyn_wallsavedqueryusersettings: Update (or upsert) a msdyn_wallsavedqueryusersettings
- DELETE /msdyn_wallsavedqueryusersettingses({msdyn_wallsavedqueryusersettingsid}) — deleteMsdyn_wallsavedqueryusersettings: Delete a msdyn_wallsavedqueryusersettings

## msdyn_warranty
- GET /msdyn_warranties — listMsdyn_warranties: List msdyn_warranties
- POST /msdyn_warranties — createMsdyn_warranty: Create a msdyn_warranty
- GET /msdyn_warranties({msdyn_warrantyid}) — getMsdyn_warranty: Retrieve a msdyn_warranty
- PATCH /msdyn_warranties({msdyn_warrantyid}) — updateMsdyn_warranty: Update (or upsert) a msdyn_warranty
- DELETE /msdyn_warranties({msdyn_warrantyid}) — deleteMsdyn_warranty: Delete a msdyn_warranty

## msdyn_wkwcolleaguesforcompany
- GET /msdyn_wkwcolleaguesforcompanies — listMsdyn_wkwcolleaguesforcompanies: List msdyn_wkwcolleaguesforcompanies
- POST /msdyn_wkwcolleaguesforcompanies — createMsdyn_wkwcolleaguesforcompany: Create a msdyn_wkwcolleaguesforcompany
- GET /msdyn_wkwcolleaguesforcompanies({msdyn_wkwcolleaguesforcompanyid}) — getMsdyn_wkwcolleaguesforcompany: Retrieve a msdyn_wkwcolleaguesforcompany
- PATCH /msdyn_wkwcolleaguesforcompanies({msdyn_wkwcolleaguesforcompanyid}) — updateMsdyn_wkwcolleaguesforcompany: Update (or upsert) a msdyn_wkwcolleaguesforcompany
- DELETE /msdyn_wkwcolleaguesforcompanies({msdyn_wkwcolleaguesforcompanyid}) — deleteMsdyn_wkwcolleaguesforcompany: Delete a msdyn_wkwcolleaguesforcompany

## msdyn_wkwcolleaguesforcontact
- GET /msdyn_wkwcolleaguesforcontacts — listMsdyn_wkwcolleaguesforcontacts: List msdyn_wkwcolleaguesforcontacts
- POST /msdyn_wkwcolleaguesforcontacts — createMsdyn_wkwcolleaguesforcontact: Create a msdyn_wkwcolleaguesforcontact
- GET /msdyn_wkwcolleaguesforcontacts({msdyn_wkwcolleaguesforcontactid}) — getMsdyn_wkwcolleaguesforcontact: Retrieve a msdyn_wkwcolleaguesforcontact
- PATCH /msdyn_wkwcolleaguesforcontacts({msdyn_wkwcolleaguesforcontactid}) — updateMsdyn_wkwcolleaguesforcontact: Update (or upsert) a msdyn_wkwcolleaguesforcontact
- DELETE /msdyn_wkwcolleaguesforcontacts({msdyn_wkwcolleaguesforcontactid}) — deleteMsdyn_wkwcolleaguesforcontact: Delete a msdyn_wkwcolleaguesforcontact

## msdyn_wkwconfig
- GET /msdyn_wkwconfigs — listMsdyn_wkwconfigs: List msdyn_wkwconfigs
- POST /msdyn_wkwconfigs — createMsdyn_wkwconfig: Create a msdyn_wkwconfig
- GET /msdyn_wkwconfigs({msdyn_wkwconfigid}) — getMsdyn_wkwconfig: Retrieve a msdyn_wkwconfig
- PATCH /msdyn_wkwconfigs({msdyn_wkwconfigid}) — updateMsdyn_wkwconfig: Update (or upsert) a msdyn_wkwconfig
- DELETE /msdyn_wkwconfigs({msdyn_wkwconfigid}) — deleteMsdyn_wkwconfig: Delete a msdyn_wkwconfig

## msdyn_workflowactionstatus
- GET /msdyn_workflowactionstatuses — listMsdyn_workflowactionstatuses: List msdyn_workflowactionstatuses
- POST /msdyn_workflowactionstatuses — createMsdyn_workflowactionstatus: Create a msdyn_workflowactionstatus
- GET /msdyn_workflowactionstatuses({msdyn_workflowactionstatusid}) — getMsdyn_workflowactionstatus: Retrieve a msdyn_workflowactionstatus
- PATCH /msdyn_workflowactionstatuses({msdyn_workflowactionstatusid}) — updateMsdyn_workflowactionstatus: Update (or upsert) a msdyn_workflowactionstatus
- DELETE /msdyn_workflowactionstatuses({msdyn_workflowactionstatusid}) — deleteMsdyn_workflowactionstatus: Delete a msdyn_workflowactionstatus

## msdyn_worklistsuggestion
- GET /msdyn_worklistsuggestions — listMsdyn_worklistsuggestions: List msdyn_worklistsuggestions
- POST /msdyn_worklistsuggestions — createMsdyn_worklistsuggestion: Create a msdyn_worklistsuggestion
- GET /msdyn_worklistsuggestions({msdyn_worklistsuggestionid}) — getMsdyn_worklistsuggestion: Retrieve a msdyn_worklistsuggestion
- PATCH /msdyn_worklistsuggestions({msdyn_worklistsuggestionid}) — updateMsdyn_worklistsuggestion: Update (or upsert) a msdyn_worklistsuggestion
- DELETE /msdyn_worklistsuggestions({msdyn_worklistsuggestionid}) — deleteMsdyn_worklistsuggestion: Delete a msdyn_worklistsuggestion

## msdyn_worklistsuggestionsource
- GET /msdyn_worklistsuggestionsources — listMsdyn_worklistsuggestionsources: List msdyn_worklistsuggestionsources
- POST /msdyn_worklistsuggestionsources — createMsdyn_worklistsuggestionsource: Create a msdyn_worklistsuggestionsource
- GET /msdyn_worklistsuggestionsources({msdyn_worklistsuggestionsourceid}) — getMsdyn_worklistsuggestionsource: Retrieve a msdyn_worklistsuggestionsource
- PATCH /msdyn_worklistsuggestionsources({msdyn_worklistsuggestionsourceid}) — updateMsdyn_worklistsuggestionsource: Update (or upsert) a msdyn_worklistsuggestionsource
- DELETE /msdyn_worklistsuggestionsources({msdyn_worklistsuggestionsourceid}) — deleteMsdyn_worklistsuggestionsource: Delete a msdyn_worklistsuggestionsource

## msdyn_workqueuerecord
- GET /msdyn_workqueuerecords — listMsdyn_workqueuerecords: List msdyn_workqueuerecords
- POST /msdyn_workqueuerecords — createMsdyn_workqueuerecord: Create a msdyn_workqueuerecord
- GET /msdyn_workqueuerecords({msdyn_workqueuerecordid}) — getMsdyn_workqueuerecord: Retrieve a msdyn_workqueuerecord
- PATCH /msdyn_workqueuerecords({msdyn_workqueuerecordid}) — updateMsdyn_workqueuerecord: Update (or upsert) a msdyn_workqueuerecord
- DELETE /msdyn_workqueuerecords({msdyn_workqueuerecordid}) — deleteMsdyn_workqueuerecord: Delete a msdyn_workqueuerecord

## msdyn_workqueuestate
- GET /msdyn_workqueuestates — listMsdyn_workqueuestates: List msdyn_workqueuestates
- POST /msdyn_workqueuestates — createMsdyn_workqueuestate: Create a msdyn_workqueuestate
- GET /msdyn_workqueuestates({msdyn_workqueuestateid}) — getMsdyn_workqueuestate: Retrieve a msdyn_workqueuestate
- PATCH /msdyn_workqueuestates({msdyn_workqueuestateid}) — updateMsdyn_workqueuestate: Update (or upsert) a msdyn_workqueuestate
- DELETE /msdyn_workqueuestates({msdyn_workqueuestateid}) — deleteMsdyn_workqueuestate: Delete a msdyn_workqueuestate

## msdyn_workqueueusersetting
- GET /msdyn_workqueueusersettings — listMsdyn_workqueueusersettings: List msdyn_workqueueusersettings
- POST /msdyn_workqueueusersettings — createMsdyn_workqueueusersetting: Create a msdyn_workqueueusersetting
- GET /msdyn_workqueueusersettings({msdyn_workqueueusersettingid}) — getMsdyn_workqueueusersetting: Retrieve a msdyn_workqueueusersetting
- PATCH /msdyn_workqueueusersettings({msdyn_workqueueusersettingid}) — updateMsdyn_workqueueusersetting: Update (or upsert) a msdyn_workqueueusersetting
- DELETE /msdyn_workqueueusersettings({msdyn_workqueueusersettingid}) — deleteMsdyn_workqueueusersetting: Delete a msdyn_workqueueusersetting

## msdyn_workstream_bot_mapping
- GET /msdyn_workstream_bot_mappings — listMsdyn_workstream_bot_mappings: List msdyn_workstream_bot_mappings
- POST /msdyn_workstream_bot_mappings — createMsdyn_workstream_bot_mapping: Create a msdyn_workstream_bot_mapping
- GET /msdyn_workstream_bot_mappings({msdyn_workstream_bot_mappingid}) — getMsdyn_workstream_bot_mapping: Retrieve a msdyn_workstream_bot_mapping
- PATCH /msdyn_workstream_bot_mappings({msdyn_workstream_bot_mappingid}) — updateMsdyn_workstream_bot_mapping: Update (or upsert) a msdyn_workstream_bot_mapping
- DELETE /msdyn_workstream_bot_mappings({msdyn_workstream_bot_mappingid}) — deleteMsdyn_workstream_bot_mapping: Delete a msdyn_workstream_bot_mapping

## msdyn_wqdatasource
- GET /msdyn_wqdatasources — listMsdyn_wqdatasources: List msdyn_wqdatasources
- POST /msdyn_wqdatasources — createMsdyn_wqdatasource: Create a msdyn_wqdatasource
- GET /msdyn_wqdatasources({msdyn_wqdatasourceid}) — getMsdyn_wqdatasource: Retrieve a msdyn_wqdatasource
- PATCH /msdyn_wqdatasources({msdyn_wqdatasourceid}) — updateMsdyn_wqdatasource: Update (or upsert) a msdyn_wqdatasource
- DELETE /msdyn_wqdatasources({msdyn_wqdatasourceid}) — deleteMsdyn_wqdatasource: Delete a msdyn_wqdatasource

## msdynce_botcontent
- GET /msdynce_botcontents — listMsdynce_botcontents: List msdynce_botcontents
- POST /msdynce_botcontents — createMsdynce_botcontent: Create a msdynce_botcontent
- GET /msdynce_botcontents({msdynce_botcontentid}) — getMsdynce_botcontent: Retrieve a msdynce_botcontent
- PATCH /msdynce_botcontents({msdynce_botcontentid}) — updateMsdynce_botcontent: Update (or upsert) a msdynce_botcontent
- DELETE /msdynce_botcontents({msdynce_botcontentid}) — deleteMsdynce_botcontent: Delete a msdynce_botcontent

## msdyncrm_addtocalendarstyle
- GET /msdyncrm_addtocalendarstyles — listMsdyncrm_addtocalendarstyles: List msdyncrm_addtocalendarstyles
- POST /msdyncrm_addtocalendarstyles — createMsdyncrm_addtocalendarstyle: Create a msdyncrm_addtocalendarstyle
- GET /msdyncrm_addtocalendarstyles({msdyncrm_addtocalendarstyleid}) — getMsdyncrm_addtocalendarstyle: Retrieve a msdyncrm_addtocalendarstyle
- PATCH /msdyncrm_addtocalendarstyles({msdyncrm_addtocalendarstyleid}) — updateMsdyncrm_addtocalendarstyle: Update (or upsert) a msdyncrm_addtocalendarstyle
- DELETE /msdyncrm_addtocalendarstyles({msdyncrm_addtocalendarstyleid}) — deleteMsdyncrm_addtocalendarstyle: Delete a msdyncrm_addtocalendarstyle

## msdyncrm_basestyle
- GET /msdyncrm_basestyles — listMsdyncrm_basestyles: List msdyncrm_basestyles
- POST /msdyncrm_basestyles — createMsdyncrm_basestyle: Create a msdyncrm_basestyle
- GET /msdyncrm_basestyles({msdyncrm_basestyleid}) — getMsdyncrm_basestyle: Retrieve a msdyncrm_basestyle
- PATCH /msdyncrm_basestyles({msdyncrm_basestyleid}) — updateMsdyncrm_basestyle: Update (or upsert) a msdyncrm_basestyle
- DELETE /msdyncrm_basestyles({msdyncrm_basestyleid}) — deleteMsdyncrm_basestyle: Delete a msdyncrm_basestyle

## msdyncrm_buttonstyle
- GET /msdyncrm_buttonstyles — listMsdyncrm_buttonstyles: List msdyncrm_buttonstyles
- POST /msdyncrm_buttonstyles — createMsdyncrm_buttonstyle: Create a msdyncrm_buttonstyle
- GET /msdyncrm_buttonstyles({msdyncrm_buttonstyleid}) — getMsdyncrm_buttonstyle: Retrieve a msdyncrm_buttonstyle
- PATCH /msdyncrm_buttonstyles({msdyncrm_buttonstyleid}) — updateMsdyncrm_buttonstyle: Update (or upsert) a msdyncrm_buttonstyle
- DELETE /msdyncrm_buttonstyles({msdyncrm_buttonstyleid}) — deleteMsdyncrm_buttonstyle: Delete a msdyncrm_buttonstyle

## msdyncrm_codestyle
- GET /msdyncrm_codestyles — listMsdyncrm_codestyles: List msdyncrm_codestyles
- POST /msdyncrm_codestyles — createMsdyncrm_codestyle: Create a msdyncrm_codestyle
- GET /msdyncrm_codestyles({msdyncrm_codestyleid}) — getMsdyncrm_codestyle: Retrieve a msdyncrm_codestyle
- PATCH /msdyncrm_codestyles({msdyncrm_codestyleid}) — updateMsdyncrm_codestyle: Update (or upsert) a msdyncrm_codestyle
- DELETE /msdyncrm_codestyles({msdyncrm_codestyleid}) — deleteMsdyncrm_codestyle: Delete a msdyncrm_codestyle

## msdyncrm_columnstyle
- GET /msdyncrm_columnstyles — listMsdyncrm_columnstyles: List msdyncrm_columnstyles
- POST /msdyncrm_columnstyles — createMsdyncrm_columnstyle: Create a msdyncrm_columnstyle
- GET /msdyncrm_columnstyles({msdyncrm_columnstyleid}) — getMsdyncrm_columnstyle: Retrieve a msdyncrm_columnstyle
- PATCH /msdyncrm_columnstyles({msdyncrm_columnstyleid}) — updateMsdyncrm_columnstyle: Update (or upsert) a msdyncrm_columnstyle
- DELETE /msdyncrm_columnstyles({msdyncrm_columnstyleid}) — deleteMsdyncrm_columnstyle: Delete a msdyncrm_columnstyle

## msdyncrm_contentblockstyle
- GET /msdyncrm_contentblockstyles — listMsdyncrm_contentblockstyles: List msdyncrm_contentblockstyles
- POST /msdyncrm_contentblockstyles — createMsdyncrm_contentblockstyle: Create a msdyncrm_contentblockstyle
- GET /msdyncrm_contentblockstyles({msdyncrm_contentblockstyleid}) — getMsdyncrm_contentblockstyle: Retrieve a msdyncrm_contentblockstyle
- PATCH /msdyncrm_contentblockstyles({msdyncrm_contentblockstyleid}) — updateMsdyncrm_contentblockstyle: Update (or upsert) a msdyncrm_contentblockstyle
- DELETE /msdyncrm_contentblockstyles({msdyncrm_contentblockstyleid}) — deleteMsdyncrm_contentblockstyle: Delete a msdyncrm_contentblockstyle

## msdyncrm_digitalassetsconfiguration
- GET /msdyncrm_digitalassetsconfigurations — listMsdyncrm_digitalassetsconfigurations: List msdyncrm_digitalassetsconfigurations
- POST /msdyncrm_digitalassetsconfigurations — createMsdyncrm_digitalassetsconfiguration: Create a msdyncrm_digitalassetsconfiguration
- GET /msdyncrm_digitalassetsconfigurations({msdyncrm_digitalassetsconfigurationid}) — getMsdyncrm_digitalassetsconfiguration: Retrieve a msdyncrm_digitalassetsconfiguration
- PATCH /msdyncrm_digitalassetsconfigurations({msdyncrm_digitalassetsconfigurationid}) — updateMsdyncrm_digitalassetsconfiguration: Update (or upsert) a msdyncrm_digitalassetsconfiguration
- DELETE /msdyncrm_digitalassetsconfigurations({msdyncrm_digitalassetsconfigurationid}) — deleteMsdyncrm_digitalassetsconfiguration: Delete a msdyncrm_digitalassetsconfiguration

## msdyncrm_dividerstyle
- GET /msdyncrm_dividerstyles — listMsdyncrm_dividerstyles: List msdyncrm_dividerstyles
- POST /msdyncrm_dividerstyles — createMsdyncrm_dividerstyle: Create a msdyncrm_dividerstyle
- GET /msdyncrm_dividerstyles({msdyncrm_dividerstyleid}) — getMsdyncrm_dividerstyle: Retrieve a msdyncrm_dividerstyle
- PATCH /msdyncrm_dividerstyles({msdyncrm_dividerstyleid}) — updateMsdyncrm_dividerstyle: Update (or upsert) a msdyncrm_dividerstyle
- DELETE /msdyncrm_dividerstyles({msdyncrm_dividerstyleid}) — deleteMsdyncrm_dividerstyle: Delete a msdyncrm_dividerstyle

## msdyncrm_file
- GET /msdyncrm_files — listMsdyncrm_files: List msdyncrm_files
- POST /msdyncrm_files — createMsdyncrm_file: Create a msdyncrm_file
- GET /msdyncrm_files({msdyncrm_fileid}) — getMsdyncrm_file: Retrieve a msdyncrm_file
- PATCH /msdyncrm_files({msdyncrm_fileid}) — updateMsdyncrm_file: Update (or upsert) a msdyncrm_file
- DELETE /msdyncrm_files({msdyncrm_fileid}) — deleteMsdyncrm_file: Delete a msdyncrm_file

## msdyncrm_generalstyles
- GET /msdyncrm_generalstyleses — listMsdyncrm_generalstyleses: List msdyncrm_generalstyleses
- POST /msdyncrm_generalstyleses — createMsdyncrm_generalstyles: Create a msdyncrm_generalstyles
- GET /msdyncrm_generalstyleses({msdyncrm_generalstylesid}) — getMsdyncrm_generalstyles: Retrieve a msdyncrm_generalstyles
- PATCH /msdyncrm_generalstyleses({msdyncrm_generalstylesid}) — updateMsdyncrm_generalstyles: Update (or upsert) a msdyncrm_generalstyles
- DELETE /msdyncrm_generalstyleses({msdyncrm_generalstylesid}) — deleteMsdyncrm_generalstyles: Delete a msdyncrm_generalstyles

## msdyncrm_imagestyle
- GET /msdyncrm_imagestyles — listMsdyncrm_imagestyles: List msdyncrm_imagestyles
- POST /msdyncrm_imagestyles — createMsdyncrm_imagestyle: Create a msdyncrm_imagestyle
- GET /msdyncrm_imagestyles({msdyncrm_imagestyleid}) — getMsdyncrm_imagestyle: Retrieve a msdyncrm_imagestyle
- PATCH /msdyncrm_imagestyles({msdyncrm_imagestyleid}) — updateMsdyncrm_imagestyle: Update (or upsert) a msdyncrm_imagestyle
- DELETE /msdyncrm_imagestyles({msdyncrm_imagestyleid}) — deleteMsdyncrm_imagestyle: Delete a msdyncrm_imagestyle

## msdyncrm_keyword
- GET /msdyncrm_keywords — listMsdyncrm_keywords: List msdyncrm_keywords
- POST /msdyncrm_keywords — createMsdyncrm_keyword: Create a msdyncrm_keyword
- GET /msdyncrm_keywords({msdyncrm_keywordid}) — getMsdyncrm_keyword: Retrieve a msdyncrm_keyword
- PATCH /msdyncrm_keywords({msdyncrm_keywordid}) — updateMsdyncrm_keyword: Update (or upsert) a msdyncrm_keyword
- DELETE /msdyncrm_keywords({msdyncrm_keywordid}) — deleteMsdyncrm_keyword: Delete a msdyncrm_keyword

## msdyncrm_layoutstyle
- GET /msdyncrm_layoutstyles — listMsdyncrm_layoutstyles: List msdyncrm_layoutstyles
- POST /msdyncrm_layoutstyles — createMsdyncrm_layoutstyle: Create a msdyncrm_layoutstyle
- GET /msdyncrm_layoutstyles({msdyncrm_layoutstyleid}) — getMsdyncrm_layoutstyle: Retrieve a msdyncrm_layoutstyle
- PATCH /msdyncrm_layoutstyles({msdyncrm_layoutstyleid}) — updateMsdyncrm_layoutstyle: Update (or upsert) a msdyncrm_layoutstyle
- DELETE /msdyncrm_layoutstyles({msdyncrm_layoutstyleid}) — deleteMsdyncrm_layoutstyle: Delete a msdyncrm_layoutstyle

## msdyncrm_qrcodestyle
- GET /msdyncrm_qrcodestyles — listMsdyncrm_qrcodestyles: List msdyncrm_qrcodestyles
- POST /msdyncrm_qrcodestyles — createMsdyncrm_qrcodestyle: Create a msdyncrm_qrcodestyle
- GET /msdyncrm_qrcodestyles({msdyncrm_qrcodestyleid}) — getMsdyncrm_qrcodestyle: Retrieve a msdyncrm_qrcodestyle
- PATCH /msdyncrm_qrcodestyles({msdyncrm_qrcodestyleid}) — updateMsdyncrm_qrcodestyle: Update (or upsert) a msdyncrm_qrcodestyle
- DELETE /msdyncrm_qrcodestyles({msdyncrm_qrcodestyleid}) — deleteMsdyncrm_qrcodestyle: Delete a msdyncrm_qrcodestyle

## msdyncrm_textstyle
- GET /msdyncrm_textstyles — listMsdyncrm_textstyles: List msdyncrm_textstyles
- POST /msdyncrm_textstyles — createMsdyncrm_textstyle: Create a msdyncrm_textstyle
- GET /msdyncrm_textstyles({msdyncrm_textstyleid}) — getMsdyncrm_textstyle: Retrieve a msdyncrm_textstyle
- PATCH /msdyncrm_textstyles({msdyncrm_textstyleid}) — updateMsdyncrm_textstyle: Update (or upsert) a msdyncrm_textstyle
- DELETE /msdyncrm_textstyles({msdyncrm_textstyleid}) — deleteMsdyncrm_textstyle: Delete a msdyncrm_textstyle

## msdyncrm_video
- GET /msdyncrm_videos — listMsdyncrm_videos: List msdyncrm_videos
- POST /msdyncrm_videos — createMsdyncrm_video: Create a msdyncrm_video
- GET /msdyncrm_videos({msdyncrm_videoid}) — getMsdyncrm_video: Retrieve a msdyncrm_video
- PATCH /msdyncrm_videos({msdyncrm_videoid}) — updateMsdyncrm_video: Update (or upsert) a msdyncrm_video
- DELETE /msdyncrm_videos({msdyncrm_videoid}) — deleteMsdyncrm_video: Delete a msdyncrm_video

## msdyncrm_videostyle
- GET /msdyncrm_videostyles — listMsdyncrm_videostyles: List msdyncrm_videostyles
- POST /msdyncrm_videostyles — createMsdyncrm_videostyle: Create a msdyncrm_videostyle
- GET /msdyncrm_videostyles({msdyncrm_videostyleid}) — getMsdyncrm_videostyle: Retrieve a msdyncrm_videostyle
- PATCH /msdyncrm_videostyles({msdyncrm_videostyleid}) — updateMsdyncrm_videostyle: Update (or upsert) a msdyncrm_videostyle
- DELETE /msdyncrm_videostyles({msdyncrm_videostyleid}) — deleteMsdyncrm_videostyle: Delete a msdyncrm_videostyle

## msdynmkt_byoacschannelinstance
- GET /msdynmkt_byoacschannelinstances — listMsdynmkt_byoacschannelinstances: List msdynmkt_byoacschannelinstances
- POST /msdynmkt_byoacschannelinstances — createMsdynmkt_byoacschannelinstance: Create a msdynmkt_byoacschannelinstance
- GET /msdynmkt_byoacschannelinstances({msdynmkt_byoacschannelinstanceid}) — getMsdynmkt_byoacschannelinstance: Retrieve a msdynmkt_byoacschannelinstance
- PATCH /msdynmkt_byoacschannelinstances({msdynmkt_byoacschannelinstanceid}) — updateMsdynmkt_byoacschannelinstance: Update (or upsert) a msdynmkt_byoacschannelinstance
- DELETE /msdynmkt_byoacschannelinstances({msdynmkt_byoacschannelinstanceid}) — deleteMsdynmkt_byoacschannelinstance: Delete a msdynmkt_byoacschannelinstance

## msdynmkt_byoacschannelinstanceaccount
- GET /msdynmkt_byoacschannelinstanceaccounts — listMsdynmkt_byoacschannelinstanceaccounts: List msdynmkt_byoacschannelinstanceaccounts
- POST /msdynmkt_byoacschannelinstanceaccounts — createMsdynmkt_byoacschannelinstanceaccount: Create a msdynmkt_byoacschannelinstanceaccount
- GET /msdynmkt_byoacschannelinstanceaccounts({msdynmkt_byoacschannelinstanceaccountid}) — getMsdynmkt_byoacschannelinstanceaccount: Retrieve a msdynmkt_byoacschannelinstanceaccount
- PATCH /msdynmkt_byoacschannelinstanceaccounts({msdynmkt_byoacschannelinstanceaccountid}) — updateMsdynmkt_byoacschannelinstanceaccount: Update (or upsert) a msdynmkt_byoacschannelinstanceaccount
- DELETE /msdynmkt_byoacschannelinstanceaccounts({msdynmkt_byoacschannelinstanceaccountid}) — deleteMsdynmkt_byoacschannelinstanceaccount: Delete a msdynmkt_byoacschannelinstanceaccount

## msdynmkt_catalogeventstatusconfiguration
- GET /msdynmkt_catalogeventstatusconfigurations — listMsdynmkt_catalogeventstatusconfigurations: List msdynmkt_catalogeventstatusconfigurations
- POST /msdynmkt_catalogeventstatusconfigurations — createMsdynmkt_catalogeventstatusconfiguration: Create a msdynmkt_catalogeventstatusconfiguration
- GET /msdynmkt_catalogeventstatusconfigurations({msdynmkt_catalogeventstatusconfigurationid}) — getMsdynmkt_catalogeventstatusconfiguration: Retrieve a msdynmkt_catalogeventstatusconfiguration
- PATCH /msdynmkt_catalogeventstatusconfigurations({msdynmkt_catalogeventstatusconfigurationid}) — updateMsdynmkt_catalogeventstatusconfiguration: Update (or upsert) a msdynmkt_catalogeventstatusconfiguration
- DELETE /msdynmkt_catalogeventstatusconfigurations({msdynmkt_catalogeventstatusconfigurationid}) — deleteMsdynmkt_catalogeventstatusconfiguration: Delete a msdynmkt_catalogeventstatusconfiguration

## msdynmkt_compliancesettings4
- GET /msdynmkt_compliancesettings4s — listMsdynmkt_compliancesettings4s: List msdynmkt_compliancesettings4s
- POST /msdynmkt_compliancesettings4s — createMsdynmkt_compliancesettings4: Create a msdynmkt_compliancesettings4
- GET /msdynmkt_compliancesettings4s({msdynmkt_compliancesettings4id}) — getMsdynmkt_compliancesettings4: Retrieve a msdynmkt_compliancesettings4
- PATCH /msdynmkt_compliancesettings4s({msdynmkt_compliancesettings4id}) — updateMsdynmkt_compliancesettings4: Update (or upsert) a msdynmkt_compliancesettings4
- DELETE /msdynmkt_compliancesettings4s({msdynmkt_compliancesettings4id}) — deleteMsdynmkt_compliancesettings4: Delete a msdynmkt_compliancesettings4

## msdynmkt_configuration
- GET /msdynmkt_configurations — listMsdynmkt_configurations: List msdynmkt_configurations
- POST /msdynmkt_configurations — createMsdynmkt_configuration: Create a msdynmkt_configuration
- GET /msdynmkt_configurations({msdynmkt_configurationid}) — getMsdynmkt_configuration: Retrieve a msdynmkt_configuration
- PATCH /msdynmkt_configurations({msdynmkt_configurationid}) — updateMsdynmkt_configuration: Update (or upsert) a msdynmkt_configuration
- DELETE /msdynmkt_configurations({msdynmkt_configurationid}) — deleteMsdynmkt_configuration: Delete a msdynmkt_configuration

## msdynmkt_consent
- GET /msdynmkt_consents — listMsdynmkt_consents: List msdynmkt_consents
- POST /msdynmkt_consents — createMsdynmkt_consent: Create a msdynmkt_consent
- GET /msdynmkt_consents({msdynmkt_consentid}) — getMsdynmkt_consent: Retrieve a msdynmkt_consent
- PATCH /msdynmkt_consents({msdynmkt_consentid}) — updateMsdynmkt_consent: Update (or upsert) a msdynmkt_consent
- DELETE /msdynmkt_consents({msdynmkt_consentid}) — deleteMsdynmkt_consent: Delete a msdynmkt_consent

## msdynmkt_consentcenterconfiguration
- GET /msdynmkt_consentcenterconfigurations — listMsdynmkt_consentcenterconfigurations: List msdynmkt_consentcenterconfigurations
- POST /msdynmkt_consentcenterconfigurations — createMsdynmkt_consentcenterconfiguration: Create a msdynmkt_consentcenterconfiguration
- GET /msdynmkt_consentcenterconfigurations({msdynmkt_consentcenterconfigurationid}) — getMsdynmkt_consentcenterconfiguration: Retrieve a msdynmkt_consentcenterconfiguration
- PATCH /msdynmkt_consentcenterconfigurations({msdynmkt_consentcenterconfigurationid}) — updateMsdynmkt_consentcenterconfiguration: Update (or upsert) a msdynmkt_consentcenterconfiguration
- DELETE /msdynmkt_consentcenterconfigurations({msdynmkt_consentcenterconfigurationid}) — deleteMsdynmkt_consentcenterconfiguration: Delete a msdynmkt_consentcenterconfiguration

## msdynmkt_consentprovider
- GET /msdynmkt_consentproviders — listMsdynmkt_consentproviders: List msdynmkt_consentproviders
- POST /msdynmkt_consentproviders — createMsdynmkt_consentprovider: Create a msdynmkt_consentprovider
- GET /msdynmkt_consentproviders({msdynmkt_consentproviderid}) — getMsdynmkt_consentprovider: Retrieve a msdynmkt_consentprovider
- PATCH /msdynmkt_consentproviders({msdynmkt_consentproviderid}) — updateMsdynmkt_consentprovider: Update (or upsert) a msdynmkt_consentprovider
- DELETE /msdynmkt_consentproviders({msdynmkt_consentproviderid}) — deleteMsdynmkt_consentprovider: Delete a msdynmkt_consentprovider

## msdynmkt_consentproviderdefaultconfiguration
- GET /msdynmkt_consentproviderdefaultconfigurations — listMsdynmkt_consentproviderdefaultconfigurations: List msdynmkt_consentproviderdefaultconfigurations
- POST /msdynmkt_consentproviderdefaultconfigurations — createMsdynmkt_consentproviderdefaultconfiguration: Create a msdynmkt_consentproviderdefaultconfiguration
- GET /msdynmkt_consentproviderdefaultconfigurations({msdynmkt_consentproviderdefaultconfigurationid}) — getMsdynmkt_consentproviderdefaultconfiguration: Retrieve a msdynmkt_consentproviderdefaultconfiguration
- PATCH /msdynmkt_consentproviderdefaultconfigurations({msdynmkt_consentproviderdefaultconfigurationid}) — updateMsdynmkt_consentproviderdefaultconfiguration: Update (or upsert) a msdynmkt_consentproviderdefaultconfiguration
- DELETE /msdynmkt_consentproviderdefaultconfigurations({msdynmkt_consentproviderdefaultconfigurationid}) — deleteMsdynmkt_consentproviderdefaultconfiguration: Delete a msdynmkt_consentproviderdefaultconfiguration

## msdynmkt_consentproviderdefaultpurpose
- GET /msdynmkt_consentproviderdefaultpurposes — listMsdynmkt_consentproviderdefaultpurposes: List msdynmkt_consentproviderdefaultpurposes
- POST /msdynmkt_consentproviderdefaultpurposes — createMsdynmkt_consentproviderdefaultpurpose: Create a msdynmkt_consentproviderdefaultpurpose
- GET /msdynmkt_consentproviderdefaultpurposes({msdynmkt_consentproviderdefaultpurposeid}) — getMsdynmkt_consentproviderdefaultpurpose: Retrieve a msdynmkt_consentproviderdefaultpurpose
- PATCH /msdynmkt_consentproviderdefaultpurposes({msdynmkt_consentproviderdefaultpurposeid}) — updateMsdynmkt_consentproviderdefaultpurpose: Update (or upsert) a msdynmkt_consentproviderdefaultpurpose
- DELETE /msdynmkt_consentproviderdefaultpurposes({msdynmkt_consentproviderdefaultpurposeid}) — deleteMsdynmkt_consentproviderdefaultpurpose: Delete a msdynmkt_consentproviderdefaultpurpose

## msdynmkt_consentproviderlocalization
- GET /msdynmkt_consentproviderlocalizations — listMsdynmkt_consentproviderlocalizations: List msdynmkt_consentproviderlocalizations
- POST /msdynmkt_consentproviderlocalizations — createMsdynmkt_consentproviderlocalization: Create a msdynmkt_consentproviderlocalization
- GET /msdynmkt_consentproviderlocalizations({msdynmkt_consentproviderlocalizationid}) — getMsdynmkt_consentproviderlocalization: Retrieve a msdynmkt_consentproviderlocalization
- PATCH /msdynmkt_consentproviderlocalizations({msdynmkt_consentproviderlocalizationid}) — updateMsdynmkt_consentproviderlocalization: Update (or upsert) a msdynmkt_consentproviderlocalization
- DELETE /msdynmkt_consentproviderlocalizations({msdynmkt_consentproviderlocalizationid}) — deleteMsdynmkt_consentproviderlocalization: Delete a msdynmkt_consentproviderlocalization

## msdynmkt_consentsubmitbutton
- GET /msdynmkt_consentsubmitbuttons — listMsdynmkt_consentsubmitbuttons: List msdynmkt_consentsubmitbuttons
- POST /msdynmkt_consentsubmitbuttons — createMsdynmkt_consentsubmitbutton: Create a msdynmkt_consentsubmitbutton
- GET /msdynmkt_consentsubmitbuttons({msdynmkt_consentsubmitbuttonid}) — getMsdynmkt_consentsubmitbutton: Retrieve a msdynmkt_consentsubmitbutton
- PATCH /msdynmkt_consentsubmitbuttons({msdynmkt_consentsubmitbuttonid}) — updateMsdynmkt_consentsubmitbutton: Update (or upsert) a msdynmkt_consentsubmitbutton
- DELETE /msdynmkt_consentsubmitbuttons({msdynmkt_consentsubmitbuttonid}) — deleteMsdynmkt_consentsubmitbutton: Delete a msdynmkt_consentsubmitbutton

## msdynmkt_consentsystemconfiguration
- GET /msdynmkt_consentsystemconfigurations — listMsdynmkt_consentsystemconfigurations: List msdynmkt_consentsystemconfigurations
- POST /msdynmkt_consentsystemconfigurations — createMsdynmkt_consentsystemconfiguration: Create a msdynmkt_consentsystemconfiguration
- GET /msdynmkt_consentsystemconfigurations({msdynmkt_consentsystemconfigurationid}) — getMsdynmkt_consentsystemconfiguration: Retrieve a msdynmkt_consentsystemconfiguration
- PATCH /msdynmkt_consentsystemconfigurations({msdynmkt_consentsystemconfigurationid}) — updateMsdynmkt_consentsystemconfiguration: Update (or upsert) a msdynmkt_consentsystemconfiguration
- DELETE /msdynmkt_consentsystemconfigurations({msdynmkt_consentsystemconfigurationid}) — deleteMsdynmkt_consentsystemconfiguration: Delete a msdynmkt_consentsystemconfiguration

## msdynmkt_contactpointconsent4
- GET /msdynmkt_contactpointconsent4s — listMsdynmkt_contactpointconsent4s: List msdynmkt_contactpointconsent4s
- POST /msdynmkt_contactpointconsent4s — createMsdynmkt_contactpointconsent4: Create a msdynmkt_contactpointconsent4
- GET /msdynmkt_contactpointconsent4s({msdynmkt_contactpointconsent4id}) — getMsdynmkt_contactpointconsent4: Retrieve a msdynmkt_contactpointconsent4
- PATCH /msdynmkt_contactpointconsent4s({msdynmkt_contactpointconsent4id}) — updateMsdynmkt_contactpointconsent4: Update (or upsert) a msdynmkt_contactpointconsent4
- DELETE /msdynmkt_contactpointconsent4s({msdynmkt_contactpointconsent4id}) — deleteMsdynmkt_contactpointconsent4: Delete a msdynmkt_contactpointconsent4

## msdynmkt_contactpointsettings
- GET /msdynmkt_contactpointsettingses — listMsdynmkt_contactpointsettingses: List msdynmkt_contactpointsettingses
- POST /msdynmkt_contactpointsettingses — createMsdynmkt_contactpointsettings: Create a msdynmkt_contactpointsettings
- GET /msdynmkt_contactpointsettingses({msdynmkt_contactpointsettingsid}) — getMsdynmkt_contactpointsettings: Retrieve a msdynmkt_contactpointsettings
- PATCH /msdynmkt_contactpointsettingses({msdynmkt_contactpointsettingsid}) — updateMsdynmkt_contactpointsettings: Update (or upsert) a msdynmkt_contactpointsettings
- DELETE /msdynmkt_contactpointsettingses({msdynmkt_contactpointsettingsid}) — deleteMsdynmkt_contactpointsettings: Delete a msdynmkt_contactpointsettings

## msdynmkt_customerdatamapping
- GET /msdynmkt_customerdatamappings — listMsdynmkt_customerdatamappings: List msdynmkt_customerdatamappings
- POST /msdynmkt_customerdatamappings — createMsdynmkt_customerdatamapping: Create a msdynmkt_customerdatamapping
- GET /msdynmkt_customerdatamappings({msdynmkt_customerdatamappingid}) — getMsdynmkt_customerdatamapping: Retrieve a msdynmkt_customerdatamapping
- PATCH /msdynmkt_customerdatamappings({msdynmkt_customerdatamappingid}) — updateMsdynmkt_customerdatamapping: Update (or upsert) a msdynmkt_customerdatamapping
- DELETE /msdynmkt_customerdatamappings({msdynmkt_customerdatamappingid}) — deleteMsdynmkt_customerdatamapping: Delete a msdynmkt_customerdatamapping

## msdynmkt_customerdataselection
- GET /msdynmkt_customerdataselections — listMsdynmkt_customerdataselections: List msdynmkt_customerdataselections
- POST /msdynmkt_customerdataselections — createMsdynmkt_customerdataselection: Create a msdynmkt_customerdataselection
- GET /msdynmkt_customerdataselections({msdynmkt_customerdataselectionid}) — getMsdynmkt_customerdataselection: Retrieve a msdynmkt_customerdataselection
- PATCH /msdynmkt_customerdataselections({msdynmkt_customerdataselectionid}) — updateMsdynmkt_customerdataselection: Update (or upsert) a msdynmkt_customerdataselection
- DELETE /msdynmkt_customerdataselections({msdynmkt_customerdataselectionid}) — deleteMsdynmkt_customerdataselection: Delete a msdynmkt_customerdataselection

## msdynmkt_eventmetadata
- GET /msdynmkt_eventmetadataset — listMsdynmkt_eventmetadataset: List msdynmkt_eventmetadataset
- POST /msdynmkt_eventmetadataset — createMsdynmkt_eventmetadata: Create a msdynmkt_eventmetadata
- GET /msdynmkt_eventmetadataset({msdynmkt_eventmetadataid}) — getMsdynmkt_eventmetadata: Retrieve a msdynmkt_eventmetadata
- PATCH /msdynmkt_eventmetadataset({msdynmkt_eventmetadataid}) — updateMsdynmkt_eventmetadata: Update (or upsert) a msdynmkt_eventmetadata
- DELETE /msdynmkt_eventmetadataset({msdynmkt_eventmetadataid}) — deleteMsdynmkt_eventmetadata: Delete a msdynmkt_eventmetadata

## msdynmkt_eventmetadata_sdkmessageprocessingstep
- GET /msdynmkt_eventmetadata_sdkmessageprocessingsteps — listMsdynmkt_eventmetadata_sdkmessageprocessingsteps: List msdynmkt_eventmetadata_sdkmessageprocessingsteps
- POST /msdynmkt_eventmetadata_sdkmessageprocessingsteps — createMsdynmkt_eventmetadata_sdkmessageprocessingstep: Create a msdynmkt_eventmetadata_sdkmessageprocessingstep
- GET /msdynmkt_eventmetadata_sdkmessageprocessingsteps({msdynmkt_eventmetadata_sdkmessageprocessingstepid}) — getMsdynmkt_eventmetadata_sdkmessageprocessingstep: Retrieve a msdynmkt_eventmetadata_sdkmessageprocessingstep
- PATCH /msdynmkt_eventmetadata_sdkmessageprocessingsteps({msdynmkt_eventmetadata_sdkmessageprocessingstepid}) — updateMsdynmkt_eventmetadata_sdkmessageprocessingstep: Update (or upsert) a msdynmkt_eventmetadata_sdkmessageprocessingstep
- DELETE /msdynmkt_eventmetadata_sdkmessageprocessingsteps({msdynmkt_eventmetadata_sdkmessageprocessingstepid}) — deleteMsdynmkt_eventmetadata_sdkmessageprocessingstep: Delete a msdynmkt_eventmetadata_sdkmessageprocessingstep

## msdynmkt_eventparametermetadata
- GET /msdynmkt_eventparametermetadataset — listMsdynmkt_eventparametermetadataset: List msdynmkt_eventparametermetadataset
- POST /msdynmkt_eventparametermetadataset — createMsdynmkt_eventparametermetadata: Create a msdynmkt_eventparametermetadata
- GET /msdynmkt_eventparametermetadataset({msdynmkt_eventparametermetadataid}) — getMsdynmkt_eventparametermetadata: Retrieve a msdynmkt_eventparametermetadata
- PATCH /msdynmkt_eventparametermetadataset({msdynmkt_eventparametermetadataid}) — updateMsdynmkt_eventparametermetadata: Update (or upsert) a msdynmkt_eventparametermetadata
- DELETE /msdynmkt_eventparametermetadataset({msdynmkt_eventparametermetadataid}) — deleteMsdynmkt_eventparametermetadata: Delete a msdynmkt_eventparametermetadata

## msdynmkt_featureconfiguration
- GET /msdynmkt_featureconfigurations — listMsdynmkt_featureconfigurations: List msdynmkt_featureconfigurations
- POST /msdynmkt_featureconfigurations — createMsdynmkt_featureconfiguration: Create a msdynmkt_featureconfiguration
- GET /msdynmkt_featureconfigurations({msdynmkt_featureconfigurationid}) — getMsdynmkt_featureconfiguration: Retrieve a msdynmkt_featureconfiguration
- PATCH /msdynmkt_featureconfigurations({msdynmkt_featureconfigurationid}) — updateMsdynmkt_featureconfiguration: Update (or upsert) a msdynmkt_featureconfiguration
- DELETE /msdynmkt_featureconfigurations({msdynmkt_featureconfigurationid}) — deleteMsdynmkt_featureconfiguration: Delete a msdynmkt_featureconfiguration

## msdynmkt_infobipchannelinstance
- GET /msdynmkt_infobipchannelinstances — listMsdynmkt_infobipchannelinstances: List msdynmkt_infobipchannelinstances
- POST /msdynmkt_infobipchannelinstances — createMsdynmkt_infobipchannelinstance: Create a msdynmkt_infobipchannelinstance
- GET /msdynmkt_infobipchannelinstances({msdynmkt_infobipchannelinstanceid}) — getMsdynmkt_infobipchannelinstance: Retrieve a msdynmkt_infobipchannelinstance
- PATCH /msdynmkt_infobipchannelinstances({msdynmkt_infobipchannelinstanceid}) — updateMsdynmkt_infobipchannelinstance: Update (or upsert) a msdynmkt_infobipchannelinstance
- DELETE /msdynmkt_infobipchannelinstances({msdynmkt_infobipchannelinstanceid}) — deleteMsdynmkt_infobipchannelinstance: Delete a msdynmkt_infobipchannelinstance

## msdynmkt_infobipchannelinstanceaccount
- GET /msdynmkt_infobipchannelinstanceaccounts — listMsdynmkt_infobipchannelinstanceaccounts: List msdynmkt_infobipchannelinstanceaccounts
- POST /msdynmkt_infobipchannelinstanceaccounts — createMsdynmkt_infobipchannelinstanceaccount: Create a msdynmkt_infobipchannelinstanceaccount
- GET /msdynmkt_infobipchannelinstanceaccounts({msdynmkt_infobipchannelinstanceaccountid}) — getMsdynmkt_infobipchannelinstanceaccount: Retrieve a msdynmkt_infobipchannelinstanceaccount
- PATCH /msdynmkt_infobipchannelinstanceaccounts({msdynmkt_infobipchannelinstanceaccountid}) — updateMsdynmkt_infobipchannelinstanceaccount: Update (or upsert) a msdynmkt_infobipchannelinstanceaccount
- DELETE /msdynmkt_infobipchannelinstanceaccounts({msdynmkt_infobipchannelinstanceaccountid}) — deleteMsdynmkt_infobipchannelinstanceaccount: Delete a msdynmkt_infobipchannelinstanceaccount

## msdynmkt_linkmobilitychannelinstance
- GET /msdynmkt_linkmobilitychannelinstances — listMsdynmkt_linkmobilitychannelinstances: List msdynmkt_linkmobilitychannelinstances
- POST /msdynmkt_linkmobilitychannelinstances — createMsdynmkt_linkmobilitychannelinstance: Create a msdynmkt_linkmobilitychannelinstance
- GET /msdynmkt_linkmobilitychannelinstances({msdynmkt_linkmobilitychannelinstanceid}) — getMsdynmkt_linkmobilitychannelinstance: Retrieve a msdynmkt_linkmobilitychannelinstance
- PATCH /msdynmkt_linkmobilitychannelinstances({msdynmkt_linkmobilitychannelinstanceid}) — updateMsdynmkt_linkmobilitychannelinstance: Update (or upsert) a msdynmkt_linkmobilitychannelinstance
- DELETE /msdynmkt_linkmobilitychannelinstances({msdynmkt_linkmobilitychannelinstanceid}) — deleteMsdynmkt_linkmobilitychannelinstance: Delete a msdynmkt_linkmobilitychannelinstance

## msdynmkt_linkmobilitychannelinstanceaccount
- GET /msdynmkt_linkmobilitychannelinstanceaccounts — listMsdynmkt_linkmobilitychannelinstanceaccounts: List msdynmkt_linkmobilitychannelinstanceaccounts
- POST /msdynmkt_linkmobilitychannelinstanceaccounts — createMsdynmkt_linkmobilitychannelinstanceaccount: Create a msdynmkt_linkmobilitychannelinstanceaccount
- GET /msdynmkt_linkmobilitychannelinstanceaccounts({msdynmkt_linkmobilitychannelinstanceaccountid}) — getMsdynmkt_linkmobilitychannelinstanceaccount: Retrieve a msdynmkt_linkmobilitychannelinstanceaccount
- PATCH /msdynmkt_linkmobilitychannelinstanceaccounts({msdynmkt_linkmobilitychannelinstanceaccountid}) — updateMsdynmkt_linkmobilitychannelinstanceaccount: Update (or upsert) a msdynmkt_linkmobilitychannelinstanceaccount
- DELETE /msdynmkt_linkmobilitychannelinstanceaccounts({msdynmkt_linkmobilitychannelinstanceaccountid}) — deleteMsdynmkt_linkmobilitychannelinstanceaccount: Delete a msdynmkt_linkmobilitychannelinstanceaccount

## msdynmkt_metadataentityrelationship
- GET /msdynmkt_metadataentityrelationships — listMsdynmkt_metadataentityrelationships: List msdynmkt_metadataentityrelationships
- POST /msdynmkt_metadataentityrelationships — createMsdynmkt_metadataentityrelationship: Create a msdynmkt_metadataentityrelationship
- GET /msdynmkt_metadataentityrelationships({msdynmkt_metadataentityrelationshipid}) — getMsdynmkt_metadataentityrelationship: Retrieve a msdynmkt_metadataentityrelationship
- PATCH /msdynmkt_metadataentityrelationships({msdynmkt_metadataentityrelationshipid}) — updateMsdynmkt_metadataentityrelationship: Update (or upsert) a msdynmkt_metadataentityrelationship
- DELETE /msdynmkt_metadataentityrelationships({msdynmkt_metadataentityrelationshipid}) — deleteMsdynmkt_metadataentityrelationship: Delete a msdynmkt_metadataentityrelationship

## msdynmkt_metadataitem
- GET /msdynmkt_metadataitems — listMsdynmkt_metadataitems: List msdynmkt_metadataitems
- POST /msdynmkt_metadataitems — createMsdynmkt_metadataitem: Create a msdynmkt_metadataitem
- GET /msdynmkt_metadataitems({msdynmkt_metadataitemid}) — getMsdynmkt_metadataitem: Retrieve a msdynmkt_metadataitem
- PATCH /msdynmkt_metadataitems({msdynmkt_metadataitemid}) — updateMsdynmkt_metadataitem: Update (or upsert) a msdynmkt_metadataitem
- DELETE /msdynmkt_metadataitems({msdynmkt_metadataitemid}) — deleteMsdynmkt_metadataitem: Delete a msdynmkt_metadataitem

## msdynmkt_metadatastorestate
- GET /msdynmkt_metadatastorestates — listMsdynmkt_metadatastorestates: List msdynmkt_metadatastorestates
- POST /msdynmkt_metadatastorestates — createMsdynmkt_metadatastorestate: Create a msdynmkt_metadatastorestate
- GET /msdynmkt_metadatastorestates({msdynmkt_metadatastorestateid}) — getMsdynmkt_metadatastorestate: Retrieve a msdynmkt_metadatastorestate
- PATCH /msdynmkt_metadatastorestates({msdynmkt_metadatastorestateid}) — updateMsdynmkt_metadatastorestate: Update (or upsert) a msdynmkt_metadatastorestate
- DELETE /msdynmkt_metadatastorestates({msdynmkt_metadatastorestateid}) — deleteMsdynmkt_metadatastorestate: Delete a msdynmkt_metadatastorestate

## msdynmkt_mocksmsproviderchannelinstance
- GET /msdynmkt_mocksmsproviderchannelinstances — listMsdynmkt_mocksmsproviderchannelinstances: List msdynmkt_mocksmsproviderchannelinstances
- POST /msdynmkt_mocksmsproviderchannelinstances — createMsdynmkt_mocksmsproviderchannelinstance: Create a msdynmkt_mocksmsproviderchannelinstance
- GET /msdynmkt_mocksmsproviderchannelinstances({msdynmkt_mocksmsproviderchannelinstanceid}) — getMsdynmkt_mocksmsproviderchannelinstance: Retrieve a msdynmkt_mocksmsproviderchannelinstance
- PATCH /msdynmkt_mocksmsproviderchannelinstances({msdynmkt_mocksmsproviderchannelinstanceid}) — updateMsdynmkt_mocksmsproviderchannelinstance: Update (or upsert) a msdynmkt_mocksmsproviderchannelinstance
- DELETE /msdynmkt_mocksmsproviderchannelinstances({msdynmkt_mocksmsproviderchannelinstanceid}) — deleteMsdynmkt_mocksmsproviderchannelinstance: Delete a msdynmkt_mocksmsproviderchannelinstance

## msdynmkt_mocksmsproviderchannelinstanceaccount
- GET /msdynmkt_mocksmsproviderchannelinstanceaccounts — listMsdynmkt_mocksmsproviderchannelinstanceaccounts: List msdynmkt_mocksmsproviderchannelinstanceaccounts
- POST /msdynmkt_mocksmsproviderchannelinstanceaccounts — createMsdynmkt_mocksmsproviderchannelinstanceaccount: Create a msdynmkt_mocksmsproviderchannelinstanceaccount
- GET /msdynmkt_mocksmsproviderchannelinstanceaccounts({msdynmkt_mocksmsproviderchannelinstanceaccountid}) — getMsdynmkt_mocksmsproviderchannelinstanceaccount: Retrieve a msdynmkt_mocksmsproviderchannelinstanceaccount
- PATCH /msdynmkt_mocksmsproviderchannelinstanceaccounts({msdynmkt_mocksmsproviderchannelinstanceaccountid}) — updateMsdynmkt_mocksmsproviderchannelinstanceaccount: Update (or upsert) a msdynmkt_mocksmsproviderchannelinstanceaccount
- DELETE /msdynmkt_mocksmsproviderchannelinstanceaccounts({msdynmkt_mocksmsproviderchannelinstanceaccountid}) — deleteMsdynmkt_mocksmsproviderchannelinstanceaccount: Delete a msdynmkt_mocksmsproviderchannelinstanceaccount

## msdynmkt_msdynmkt_purpose_msdynmkt_compliancev4
- GET /msdynmkt_msdynmkt_purpose_msdynmkt_compliancev4set — listMsdynmkt_msdynmkt_purpose_msdynmkt_compliancev4set: List msdynmkt_msdynmkt_purpose_msdynmkt_compliancev4set

## msdynmkt_predefinedplaceholder
- GET /msdynmkt_predefinedplaceholders — listMsdynmkt_predefinedplaceholders: List msdynmkt_predefinedplaceholders
- POST /msdynmkt_predefinedplaceholders — createMsdynmkt_predefinedplaceholder: Create a msdynmkt_predefinedplaceholder
- GET /msdynmkt_predefinedplaceholders({msdynmkt_predefinedplaceholderid}) — getMsdynmkt_predefinedplaceholder: Retrieve a msdynmkt_predefinedplaceholder
- PATCH /msdynmkt_predefinedplaceholders({msdynmkt_predefinedplaceholderid}) — updateMsdynmkt_predefinedplaceholder: Update (or upsert) a msdynmkt_predefinedplaceholder
- DELETE /msdynmkt_predefinedplaceholders({msdynmkt_predefinedplaceholderid}) — deleteMsdynmkt_predefinedplaceholder: Delete a msdynmkt_predefinedplaceholder

## msdynmkt_preferencecenter
- GET /msdynmkt_preferencecenters — listMsdynmkt_preferencecenters: List msdynmkt_preferencecenters
- POST /msdynmkt_preferencecenters — createMsdynmkt_preferencecenter: Create a msdynmkt_preferencecenter
- GET /msdynmkt_preferencecenters({msdynmkt_preferencecenterid}) — getMsdynmkt_preferencecenter: Retrieve a msdynmkt_preferencecenter
- PATCH /msdynmkt_preferencecenters({msdynmkt_preferencecenterid}) — updateMsdynmkt_preferencecenter: Update (or upsert) a msdynmkt_preferencecenter
- DELETE /msdynmkt_preferencecenters({msdynmkt_preferencecenterid}) — deleteMsdynmkt_preferencecenter: Delete a msdynmkt_preferencecenter

## msdynmkt_preferencecenterlink
- GET /msdynmkt_preferencecenterlinks — listMsdynmkt_preferencecenterlinks: List msdynmkt_preferencecenterlinks
- POST /msdynmkt_preferencecenterlinks — createMsdynmkt_preferencecenterlink: Create a msdynmkt_preferencecenterlink
- GET /msdynmkt_preferencecenterlinks({msdynmkt_preferencecenterlinkid}) — getMsdynmkt_preferencecenterlink: Retrieve a msdynmkt_preferencecenterlink
- PATCH /msdynmkt_preferencecenterlinks({msdynmkt_preferencecenterlinkid}) — updateMsdynmkt_preferencecenterlink: Update (or upsert) a msdynmkt_preferencecenterlink
- DELETE /msdynmkt_preferencecenterlinks({msdynmkt_preferencecenterlinkid}) — deleteMsdynmkt_preferencecenterlink: Delete a msdynmkt_preferencecenterlink

## msdynmkt_purpose
- GET /msdynmkt_purposes — listMsdynmkt_purposes: List msdynmkt_purposes
- POST /msdynmkt_purposes — createMsdynmkt_purpose: Create a msdynmkt_purpose
- GET /msdynmkt_purposes({msdynmkt_purposeid}) — getMsdynmkt_purpose: Retrieve a msdynmkt_purpose
- PATCH /msdynmkt_purposes({msdynmkt_purposeid}) — updateMsdynmkt_purpose: Update (or upsert) a msdynmkt_purpose
- DELETE /msdynmkt_purposes({msdynmkt_purposeid}) — deleteMsdynmkt_purpose: Delete a msdynmkt_purpose

## msdynmkt_telesignchannelinstance
- GET /msdynmkt_telesignchannelinstances — listMsdynmkt_telesignchannelinstances: List msdynmkt_telesignchannelinstances
- POST /msdynmkt_telesignchannelinstances — createMsdynmkt_telesignchannelinstance: Create a msdynmkt_telesignchannelinstance
- GET /msdynmkt_telesignchannelinstances({msdynmkt_telesignchannelinstanceid}) — getMsdynmkt_telesignchannelinstance: Retrieve a msdynmkt_telesignchannelinstance
- PATCH /msdynmkt_telesignchannelinstances({msdynmkt_telesignchannelinstanceid}) — updateMsdynmkt_telesignchannelinstance: Update (or upsert) a msdynmkt_telesignchannelinstance
- DELETE /msdynmkt_telesignchannelinstances({msdynmkt_telesignchannelinstanceid}) — deleteMsdynmkt_telesignchannelinstance: Delete a msdynmkt_telesignchannelinstance

## msdynmkt_telesignchannelinstanceaccount
- GET /msdynmkt_telesignchannelinstanceaccounts — listMsdynmkt_telesignchannelinstanceaccounts: List msdynmkt_telesignchannelinstanceaccounts
- POST /msdynmkt_telesignchannelinstanceaccounts — createMsdynmkt_telesignchannelinstanceaccount: Create a msdynmkt_telesignchannelinstanceaccount
- GET /msdynmkt_telesignchannelinstanceaccounts({msdynmkt_telesignchannelinstanceaccountid}) — getMsdynmkt_telesignchannelinstanceaccount: Retrieve a msdynmkt_telesignchannelinstanceaccount
- PATCH /msdynmkt_telesignchannelinstanceaccounts({msdynmkt_telesignchannelinstanceaccountid}) — updateMsdynmkt_telesignchannelinstanceaccount: Update (or upsert) a msdynmkt_telesignchannelinstanceaccount
- DELETE /msdynmkt_telesignchannelinstanceaccounts({msdynmkt_telesignchannelinstanceaccountid}) — deleteMsdynmkt_telesignchannelinstanceaccount: Delete a msdynmkt_telesignchannelinstanceaccount

## msdynmkt_topic
- GET /msdynmkt_topics — listMsdynmkt_topics: List msdynmkt_topics
- POST /msdynmkt_topics — createMsdynmkt_topic: Create a msdynmkt_topic
- GET /msdynmkt_topics({msdynmkt_topicid}) — getMsdynmkt_topic: Retrieve a msdynmkt_topic
- PATCH /msdynmkt_topics({msdynmkt_topicid}) — updateMsdynmkt_topic: Update (or upsert) a msdynmkt_topic
- DELETE /msdynmkt_topics({msdynmkt_topicid}) — deleteMsdynmkt_topic: Delete a msdynmkt_topic

## msdynmkt_trackingcontext
- GET /msdynmkt_trackingcontexts — listMsdynmkt_trackingcontexts: List msdynmkt_trackingcontexts
- POST /msdynmkt_trackingcontexts — createMsdynmkt_trackingcontext: Create a msdynmkt_trackingcontext
- GET /msdynmkt_trackingcontexts({msdynmkt_trackingcontextid}) — getMsdynmkt_trackingcontext: Retrieve a msdynmkt_trackingcontext
- PATCH /msdynmkt_trackingcontexts({msdynmkt_trackingcontextid}) — updateMsdynmkt_trackingcontext: Update (or upsert) a msdynmkt_trackingcontext
- DELETE /msdynmkt_trackingcontexts({msdynmkt_trackingcontextid}) — deleteMsdynmkt_trackingcontext: Delete a msdynmkt_trackingcontext

## msdynmkt_twiliochannelinstance
- GET /msdynmkt_twiliochannelinstances — listMsdynmkt_twiliochannelinstances: List msdynmkt_twiliochannelinstances
- POST /msdynmkt_twiliochannelinstances — createMsdynmkt_twiliochannelinstance: Create a msdynmkt_twiliochannelinstance
- GET /msdynmkt_twiliochannelinstances({msdynmkt_twiliochannelinstanceid}) — getMsdynmkt_twiliochannelinstance: Retrieve a msdynmkt_twiliochannelinstance
- PATCH /msdynmkt_twiliochannelinstances({msdynmkt_twiliochannelinstanceid}) — updateMsdynmkt_twiliochannelinstance: Update (or upsert) a msdynmkt_twiliochannelinstance
- DELETE /msdynmkt_twiliochannelinstances({msdynmkt_twiliochannelinstanceid}) — deleteMsdynmkt_twiliochannelinstance: Delete a msdynmkt_twiliochannelinstance

## msdynmkt_twiliochannelinstanceaccount
- GET /msdynmkt_twiliochannelinstanceaccounts — listMsdynmkt_twiliochannelinstanceaccounts: List msdynmkt_twiliochannelinstanceaccounts
- POST /msdynmkt_twiliochannelinstanceaccounts — createMsdynmkt_twiliochannelinstanceaccount: Create a msdynmkt_twiliochannelinstanceaccount
- GET /msdynmkt_twiliochannelinstanceaccounts({msdynmkt_twiliochannelinstanceaccountid}) — getMsdynmkt_twiliochannelinstanceaccount: Retrieve a msdynmkt_twiliochannelinstanceaccount
- PATCH /msdynmkt_twiliochannelinstanceaccounts({msdynmkt_twiliochannelinstanceaccountid}) — updateMsdynmkt_twiliochannelinstanceaccount: Update (or upsert) a msdynmkt_twiliochannelinstanceaccount
- DELETE /msdynmkt_twiliochannelinstanceaccounts({msdynmkt_twiliochannelinstanceaccountid}) — deleteMsdynmkt_twiliochannelinstanceaccount: Delete a msdynmkt_twiliochannelinstanceaccount

## msdynmkt_vibeschannelinstance
- GET /msdynmkt_vibeschannelinstances — listMsdynmkt_vibeschannelinstances: List msdynmkt_vibeschannelinstances
- POST /msdynmkt_vibeschannelinstances — createMsdynmkt_vibeschannelinstance: Create a msdynmkt_vibeschannelinstance
- GET /msdynmkt_vibeschannelinstances({msdynmkt_vibeschannelinstanceid}) — getMsdynmkt_vibeschannelinstance: Retrieve a msdynmkt_vibeschannelinstance
- PATCH /msdynmkt_vibeschannelinstances({msdynmkt_vibeschannelinstanceid}) — updateMsdynmkt_vibeschannelinstance: Update (or upsert) a msdynmkt_vibeschannelinstance
- DELETE /msdynmkt_vibeschannelinstances({msdynmkt_vibeschannelinstanceid}) — deleteMsdynmkt_vibeschannelinstance: Delete a msdynmkt_vibeschannelinstance

## msdynmkt_vibeschannelinstanceaccount
- GET /msdynmkt_vibeschannelinstanceaccounts — listMsdynmkt_vibeschannelinstanceaccounts: List msdynmkt_vibeschannelinstanceaccounts
- POST /msdynmkt_vibeschannelinstanceaccounts — createMsdynmkt_vibeschannelinstanceaccount: Create a msdynmkt_vibeschannelinstanceaccount
- GET /msdynmkt_vibeschannelinstanceaccounts({msdynmkt_vibeschannelinstanceaccountid}) — getMsdynmkt_vibeschannelinstanceaccount: Retrieve a msdynmkt_vibeschannelinstanceaccount
- PATCH /msdynmkt_vibeschannelinstanceaccounts({msdynmkt_vibeschannelinstanceaccountid}) — updateMsdynmkt_vibeschannelinstanceaccount: Update (or upsert) a msdynmkt_vibeschannelinstanceaccount
- DELETE /msdynmkt_vibeschannelinstanceaccounts({msdynmkt_vibeschannelinstanceaccountid}) — deleteMsdynmkt_vibeschannelinstanceaccount: Delete a msdynmkt_vibeschannelinstanceaccount

## msfp_alert
- GET /msfp_alerts — listMsfp_alerts: List msfp_alerts
- POST /msfp_alerts — createMsfp_alert: Create a msfp_alert
- GET /msfp_alerts({activityid}) — getMsfp_alert: Retrieve a msfp_alert
- PATCH /msfp_alerts({activityid}) — updateMsfp_alert: Update (or upsert) a msfp_alert
- DELETE /msfp_alerts({activityid}) — deleteMsfp_alert: Delete a msfp_alert

## msfp_alertrule
- GET /msfp_alertrules — listMsfp_alertrules: List msfp_alertrules
- POST /msfp_alertrules — createMsfp_alertrule: Create a msfp_alertrule
- GET /msfp_alertrules({msfp_alertruleid}) — getMsfp_alertrule: Retrieve a msfp_alertrule
- PATCH /msfp_alertrules({msfp_alertruleid}) — updateMsfp_alertrule: Update (or upsert) a msfp_alertrule
- DELETE /msfp_alertrules({msfp_alertruleid}) — deleteMsfp_alertrule: Delete a msfp_alertrule

## msfp_customervoiceuseractivity
- GET /msfp_customervoiceuseractivities — listMsfp_customervoiceuseractivities: List msfp_customervoiceuseractivities
- POST /msfp_customervoiceuseractivities — createMsfp_customervoiceuseractivity: Create a msfp_customervoiceuseractivity
- GET /msfp_customervoiceuseractivities({msfp_customervoiceuseractivityid}) — getMsfp_customervoiceuseractivity: Retrieve a msfp_customervoiceuseractivity
- PATCH /msfp_customervoiceuseractivities({msfp_customervoiceuseractivityid}) — updateMsfp_customervoiceuseractivity: Update (or upsert) a msfp_customervoiceuseractivity
- DELETE /msfp_customervoiceuseractivities({msfp_customervoiceuseractivityid}) — deleteMsfp_customervoiceuseractivity: Delete a msfp_customervoiceuseractivity

## msfp_emailtemplate
- GET /msfp_emailtemplates — listMsfp_emailtemplates: List msfp_emailtemplates
- POST /msfp_emailtemplates — createMsfp_emailtemplate: Create a msfp_emailtemplate
- GET /msfp_emailtemplates({msfp_emailtemplateid}) — getMsfp_emailtemplate: Retrieve a msfp_emailtemplate
- PATCH /msfp_emailtemplates({msfp_emailtemplateid}) — updateMsfp_emailtemplate: Update (or upsert) a msfp_emailtemplate
- DELETE /msfp_emailtemplates({msfp_emailtemplateid}) — deleteMsfp_emailtemplate: Delete a msfp_emailtemplate

## msfp_fileresponse
- GET /msfp_fileresponses — listMsfp_fileresponses: List msfp_fileresponses
- POST /msfp_fileresponses — createMsfp_fileresponse: Create a msfp_fileresponse
- GET /msfp_fileresponses({msfp_fileresponseid}) — getMsfp_fileresponse: Retrieve a msfp_fileresponse
- PATCH /msfp_fileresponses({msfp_fileresponseid}) — updateMsfp_fileresponse: Update (or upsert) a msfp_fileresponse
- DELETE /msfp_fileresponses({msfp_fileresponseid}) — deleteMsfp_fileresponse: Delete a msfp_fileresponse

## msfp_localizedemailtemplate
- GET /msfp_localizedemailtemplates — listMsfp_localizedemailtemplates: List msfp_localizedemailtemplates
- POST /msfp_localizedemailtemplates — createMsfp_localizedemailtemplate: Create a msfp_localizedemailtemplate
- GET /msfp_localizedemailtemplates({msfp_localizedemailtemplateid}) — getMsfp_localizedemailtemplate: Retrieve a msfp_localizedemailtemplate
- PATCH /msfp_localizedemailtemplates({msfp_localizedemailtemplateid}) — updateMsfp_localizedemailtemplate: Update (or upsert) a msfp_localizedemailtemplate
- DELETE /msfp_localizedemailtemplates({msfp_localizedemailtemplateid}) — deleteMsfp_localizedemailtemplate: Delete a msfp_localizedemailtemplate

## msfp_log
- GET /msfp_logs — listMsfp_logs: List msfp_logs
- POST /msfp_logs — createMsfp_log: Create a msfp_log
- GET /msfp_logs({msfp_logid}) — getMsfp_log: Retrieve a msfp_log
- PATCH /msfp_logs({msfp_logid}) — updateMsfp_log: Update (or upsert) a msfp_log
- DELETE /msfp_logs({msfp_logid}) — deleteMsfp_log: Delete a msfp_log

## msfp_project
- GET /msfp_projects — listMsfp_projects: List msfp_projects
- POST /msfp_projects — createMsfp_project: Create a msfp_project
- GET /msfp_projects({msfp_projectid}) — getMsfp_project: Retrieve a msfp_project
- PATCH /msfp_projects({msfp_projectid}) — updateMsfp_project: Update (or upsert) a msfp_project
- DELETE /msfp_projects({msfp_projectid}) — deleteMsfp_project: Delete a msfp_project

## msfp_question
- GET /msfp_questions — listMsfp_questions: List msfp_questions
- POST /msfp_questions — createMsfp_question: Create a msfp_question
- GET /msfp_questions({msfp_questionid}) — getMsfp_question: Retrieve a msfp_question
- PATCH /msfp_questions({msfp_questionid}) — updateMsfp_question: Update (or upsert) a msfp_question
- DELETE /msfp_questions({msfp_questionid}) — deleteMsfp_question: Delete a msfp_question

## msfp_questionresponse
- GET /msfp_questionresponses — listMsfp_questionresponses: List msfp_questionresponses
- POST /msfp_questionresponses — createMsfp_questionresponse: Create a msfp_questionresponse
- GET /msfp_questionresponses({msfp_questionresponseid}) — getMsfp_questionresponse: Retrieve a msfp_questionresponse
- PATCH /msfp_questionresponses({msfp_questionresponseid}) — updateMsfp_questionresponse: Update (or upsert) a msfp_questionresponse
- DELETE /msfp_questionresponses({msfp_questionresponseid}) — deleteMsfp_questionresponse: Delete a msfp_questionresponse

## msfp_satisfactionmetric
- GET /msfp_satisfactionmetrics — listMsfp_satisfactionmetrics: List msfp_satisfactionmetrics
- POST /msfp_satisfactionmetrics — createMsfp_satisfactionmetric: Create a msfp_satisfactionmetric
- GET /msfp_satisfactionmetrics({msfp_satisfactionmetricid}) — getMsfp_satisfactionmetric: Retrieve a msfp_satisfactionmetric
- PATCH /msfp_satisfactionmetrics({msfp_satisfactionmetricid}) — updateMsfp_satisfactionmetric: Update (or upsert) a msfp_satisfactionmetric
- DELETE /msfp_satisfactionmetrics({msfp_satisfactionmetricid}) — deleteMsfp_satisfactionmetric: Delete a msfp_satisfactionmetric

## msfp_satisfactionmetricaggregate
- GET /msfp_satisfactionmetricaggregates — listMsfp_satisfactionmetricaggregates: List msfp_satisfactionmetricaggregates
- POST /msfp_satisfactionmetricaggregates — createMsfp_satisfactionmetricaggregate: Create a msfp_satisfactionmetricaggregate
- GET /msfp_satisfactionmetricaggregates({msfp_satisfactionmetricaggregateid}) — getMsfp_satisfactionmetricaggregate: Retrieve a msfp_satisfactionmetricaggregate
- PATCH /msfp_satisfactionmetricaggregates({msfp_satisfactionmetricaggregateid}) — updateMsfp_satisfactionmetricaggregate: Update (or upsert) a msfp_satisfactionmetricaggregate
- DELETE /msfp_satisfactionmetricaggregates({msfp_satisfactionmetricaggregateid}) — deleteMsfp_satisfactionmetricaggregate: Delete a msfp_satisfactionmetricaggregate

## msfp_satisfactionmetricsurveymapping
- GET /msfp_satisfactionmetricsurveymappings — listMsfp_satisfactionmetricsurveymappings: List msfp_satisfactionmetricsurveymappings
- POST /msfp_satisfactionmetricsurveymappings — createMsfp_satisfactionmetricsurveymapping: Create a msfp_satisfactionmetricsurveymapping
- GET /msfp_satisfactionmetricsurveymappings({msfp_satisfactionmetricsurveymappingid}) — getMsfp_satisfactionmetricsurveymapping: Retrieve a msfp_satisfactionmetricsurveymapping
- PATCH /msfp_satisfactionmetricsurveymappings({msfp_satisfactionmetricsurveymappingid}) — updateMsfp_satisfactionmetricsurveymapping: Update (or upsert) a msfp_satisfactionmetricsurveymapping
- DELETE /msfp_satisfactionmetricsurveymappings({msfp_satisfactionmetricsurveymappingid}) — deleteMsfp_satisfactionmetricsurveymapping: Delete a msfp_satisfactionmetricsurveymapping

## msfp_shorturl
- GET /msfp_shorturls — listMsfp_shorturls: List msfp_shorturls
- POST /msfp_shorturls — createMsfp_shorturl: Create a msfp_shorturl
- GET /msfp_shorturls({msfp_shorturlid}) — getMsfp_shorturl: Retrieve a msfp_shorturl
- PATCH /msfp_shorturls({msfp_shorturlid}) — updateMsfp_shorturl: Update (or upsert) a msfp_shorturl
- DELETE /msfp_shorturls({msfp_shorturlid}) — deleteMsfp_shorturl: Delete a msfp_shorturl

## msfp_survey
- GET /msfp_surveies — listMsfp_surveies: List msfp_surveies
- POST /msfp_surveies — createMsfp_survey: Create a msfp_survey
- GET /msfp_surveies({msfp_surveyid}) — getMsfp_survey: Retrieve a msfp_survey
- PATCH /msfp_surveies({msfp_surveyid}) — updateMsfp_survey: Update (or upsert) a msfp_survey
- DELETE /msfp_surveies({msfp_surveyid}) — deleteMsfp_survey: Delete a msfp_survey

## msfp_surveyinvite
- GET /msfp_surveyinvites — listMsfp_surveyinvites: List msfp_surveyinvites
- POST /msfp_surveyinvites — createMsfp_surveyinvite: Create a msfp_surveyinvite
- GET /msfp_surveyinvites({activityid}) — getMsfp_surveyinvite: Retrieve a msfp_surveyinvite
- PATCH /msfp_surveyinvites({activityid}) — updateMsfp_surveyinvite: Update (or upsert) a msfp_surveyinvite
- DELETE /msfp_surveyinvites({activityid}) — deleteMsfp_surveyinvite: Delete a msfp_surveyinvite

## msfp_surveyinvitesummary
- GET /msfp_surveyinvitesummaries — listMsfp_surveyinvitesummaries: List msfp_surveyinvitesummaries
- POST /msfp_surveyinvitesummaries — createMsfp_surveyinvitesummary: Create a msfp_surveyinvitesummary
- GET /msfp_surveyinvitesummaries({msfp_surveyinvitesummaryid}) — getMsfp_surveyinvitesummary: Retrieve a msfp_surveyinvitesummary
- PATCH /msfp_surveyinvitesummaries({msfp_surveyinvitesummaryid}) — updateMsfp_surveyinvitesummary: Update (or upsert) a msfp_surveyinvitesummary
- DELETE /msfp_surveyinvitesummaries({msfp_surveyinvitesummaryid}) — deleteMsfp_surveyinvitesummary: Delete a msfp_surveyinvitesummary

## msfp_surveyreminder
- GET /msfp_surveyreminders — listMsfp_surveyreminders: List msfp_surveyreminders
- POST /msfp_surveyreminders — createMsfp_surveyreminder: Create a msfp_surveyreminder
- GET /msfp_surveyreminders({msfp_surveyreminderid}) — getMsfp_surveyreminder: Retrieve a msfp_surveyreminder
- PATCH /msfp_surveyreminders({msfp_surveyreminderid}) — updateMsfp_surveyreminder: Update (or upsert) a msfp_surveyreminder
- DELETE /msfp_surveyreminders({msfp_surveyreminderid}) — deleteMsfp_surveyreminder: Delete a msfp_surveyreminder

## msfp_surveyresponse
- GET /msfp_surveyresponses — listMsfp_surveyresponses: List msfp_surveyresponses
- POST /msfp_surveyresponses — createMsfp_surveyresponse: Create a msfp_surveyresponse
- GET /msfp_surveyresponses({activityid}) — getMsfp_surveyresponse: Retrieve a msfp_surveyresponse
- PATCH /msfp_surveyresponses({activityid}) — updateMsfp_surveyresponse: Update (or upsert) a msfp_surveyresponse
- DELETE /msfp_surveyresponses({activityid}) — deleteMsfp_surveyresponse: Delete a msfp_surveyresponse

## msfp_unsubscribedrecipient
- GET /msfp_unsubscribedrecipients — listMsfp_unsubscribedrecipients: List msfp_unsubscribedrecipients
- POST /msfp_unsubscribedrecipients — createMsfp_unsubscribedrecipient: Create a msfp_unsubscribedrecipient
- GET /msfp_unsubscribedrecipients({msfp_unsubscribedrecipientid}) — getMsfp_unsubscribedrecipient: Retrieve a msfp_unsubscribedrecipient
- PATCH /msfp_unsubscribedrecipients({msfp_unsubscribedrecipientid}) — updateMsfp_unsubscribedrecipient: Update (or upsert) a msfp_unsubscribedrecipient
- DELETE /msfp_unsubscribedrecipients({msfp_unsubscribedrecipientid}) — deleteMsfp_unsubscribedrecipient: Delete a msfp_unsubscribedrecipient

## msgraphresourcetosubscription
- GET /msgraphresourcetosubscriptions — listMsgraphresourcetosubscriptions: List msgraphresourcetosubscriptions
- POST /msgraphresourcetosubscriptions — createMsgraphresourcetosubscription: Create a msgraphresourcetosubscription
- GET /msgraphresourcetosubscriptions({msgraphresourcetosubscriptionid}) — getMsgraphresourcetosubscription: Retrieve a msgraphresourcetosubscription
- PATCH /msgraphresourcetosubscriptions({msgraphresourcetosubscriptionid}) — updateMsgraphresourcetosubscription: Update (or upsert) a msgraphresourcetosubscription
- DELETE /msgraphresourcetosubscriptions({msgraphresourcetosubscriptionid}) — deleteMsgraphresourcetosubscription: Delete a msgraphresourcetosubscription

## mspcat_catalogsubmissionfiles
- GET /mspcat_catalogsubmissionfileses — listMspcat_catalogsubmissionfileses: List mspcat_catalogsubmissionfileses
- POST /mspcat_catalogsubmissionfileses — createMspcat_catalogsubmissionfiles: Create a mspcat_catalogsubmissionfiles
- GET /mspcat_catalogsubmissionfileses({mspcat_catalogsubmissionfilesid}) — getMspcat_catalogsubmissionfiles: Retrieve a mspcat_catalogsubmissionfiles
- PATCH /mspcat_catalogsubmissionfileses({mspcat_catalogsubmissionfilesid}) — updateMspcat_catalogsubmissionfiles: Update (or upsert) a mspcat_catalogsubmissionfiles
- DELETE /mspcat_catalogsubmissionfileses({mspcat_catalogsubmissionfilesid}) — deleteMspcat_catalogsubmissionfiles: Delete a mspcat_catalogsubmissionfiles

## mspcat_packagestore
- GET /mspcat_packagestores — listMspcat_packagestores: List mspcat_packagestores
- POST /mspcat_packagestores — createMspcat_packagestore: Create a mspcat_packagestore
- GET /mspcat_packagestores({mspcat_packagestoreid}) — getMspcat_packagestore: Retrieve a mspcat_packagestore
- PATCH /mspcat_packagestores({mspcat_packagestoreid}) — updateMspcat_packagestore: Update (or upsert) a mspcat_packagestore
- DELETE /mspcat_packagestores({mspcat_packagestoreid}) — deleteMspcat_packagestore: Delete a mspcat_packagestore

## mspp_adplacement
- GET /mspp_adplacements — listMspp_adplacements: List mspp_adplacements
- POST /mspp_adplacements — createMspp_adplacement: Create a mspp_adplacement
- GET /mspp_adplacements({mspp_adplacementid}) — getMspp_adplacement: Retrieve a mspp_adplacement
- PATCH /mspp_adplacements({mspp_adplacementid}) — updateMspp_adplacement: Update (or upsert) a mspp_adplacement
- DELETE /mspp_adplacements({mspp_adplacementid}) — deleteMspp_adplacement: Delete a mspp_adplacement

## mspp_columnpermission
- GET /mspp_columnpermissions — listMspp_columnpermissions: List mspp_columnpermissions
- POST /mspp_columnpermissions — createMspp_columnpermission: Create a mspp_columnpermission
- GET /mspp_columnpermissions({mspp_columnpermissionid}) — getMspp_columnpermission: Retrieve a mspp_columnpermission
- PATCH /mspp_columnpermissions({mspp_columnpermissionid}) — updateMspp_columnpermission: Update (or upsert) a mspp_columnpermission
- DELETE /mspp_columnpermissions({mspp_columnpermissionid}) — deleteMspp_columnpermission: Delete a mspp_columnpermission

## mspp_columnpermissionprofile
- GET /mspp_columnpermissionprofiles — listMspp_columnpermissionprofiles: List mspp_columnpermissionprofiles
- POST /mspp_columnpermissionprofiles — createMspp_columnpermissionprofile: Create a mspp_columnpermissionprofile
- GET /mspp_columnpermissionprofiles({mspp_columnpermissionprofileid}) — getMspp_columnpermissionprofile: Retrieve a mspp_columnpermissionprofile
- PATCH /mspp_columnpermissionprofiles({mspp_columnpermissionprofileid}) — updateMspp_columnpermissionprofile: Update (or upsert) a mspp_columnpermissionprofile
- DELETE /mspp_columnpermissionprofiles({mspp_columnpermissionprofileid}) — deleteMspp_columnpermissionprofile: Delete a mspp_columnpermissionprofile

## mspp_contentsnippet
- GET /mspp_contentsnippets — listMspp_contentsnippets: List mspp_contentsnippets
- POST /mspp_contentsnippets — createMspp_contentsnippet: Create a mspp_contentsnippet
- GET /mspp_contentsnippets({mspp_contentsnippetid}) — getMspp_contentsnippet: Retrieve a mspp_contentsnippet
- PATCH /mspp_contentsnippets({mspp_contentsnippetid}) — updateMspp_contentsnippet: Update (or upsert) a mspp_contentsnippet
- DELETE /mspp_contentsnippets({mspp_contentsnippetid}) — deleteMspp_contentsnippet: Delete a mspp_contentsnippet

## mspp_entityform
- GET /mspp_entityforms — listMspp_entityforms: List mspp_entityforms
- POST /mspp_entityforms — createMspp_entityform: Create a mspp_entityform
- GET /mspp_entityforms({mspp_entityformid}) — getMspp_entityform: Retrieve a mspp_entityform
- PATCH /mspp_entityforms({mspp_entityformid}) — updateMspp_entityform: Update (or upsert) a mspp_entityform
- DELETE /mspp_entityforms({mspp_entityformid}) — deleteMspp_entityform: Delete a mspp_entityform

## mspp_entityformmetadata
- GET /mspp_entityformmetadatas — listMspp_entityformmetadatas: List mspp_entityformmetadatas
- POST /mspp_entityformmetadatas — createMspp_entityformmetadata: Create a mspp_entityformmetadata
- GET /mspp_entityformmetadatas({mspp_entityformmetadataid}) — getMspp_entityformmetadata: Retrieve a mspp_entityformmetadata
- PATCH /mspp_entityformmetadatas({mspp_entityformmetadataid}) — updateMspp_entityformmetadata: Update (or upsert) a mspp_entityformmetadata
- DELETE /mspp_entityformmetadatas({mspp_entityformmetadataid}) — deleteMspp_entityformmetadata: Delete a mspp_entityformmetadata

## mspp_entitylist
- GET /mspp_entitylists — listMspp_entitylists: List mspp_entitylists
- POST /mspp_entitylists — createMspp_entitylist: Create a mspp_entitylist
- GET /mspp_entitylists({mspp_entitylistid}) — getMspp_entitylist: Retrieve a mspp_entitylist
- PATCH /mspp_entitylists({mspp_entitylistid}) — updateMspp_entitylist: Update (or upsert) a mspp_entitylist
- DELETE /mspp_entitylists({mspp_entitylistid}) — deleteMspp_entitylist: Delete a mspp_entitylist

## mspp_entitypermission
- GET /mspp_entitypermissions — listMspp_entitypermissions: List mspp_entitypermissions
- POST /mspp_entitypermissions — createMspp_entitypermission: Create a mspp_entitypermission
- GET /mspp_entitypermissions({mspp_entitypermissionid}) — getMspp_entitypermission: Retrieve a mspp_entitypermission
- PATCH /mspp_entitypermissions({mspp_entitypermissionid}) — updateMspp_entitypermission: Update (or upsert) a mspp_entitypermission
- DELETE /mspp_entitypermissions({mspp_entitypermissionid}) — deleteMspp_entitypermission: Delete a mspp_entitypermission

## mspp_pagetemplate
- GET /mspp_pagetemplates — listMspp_pagetemplates: List mspp_pagetemplates
- POST /mspp_pagetemplates — createMspp_pagetemplate: Create a mspp_pagetemplate
- GET /mspp_pagetemplates({mspp_pagetemplateid}) — getMspp_pagetemplate: Retrieve a mspp_pagetemplate
- PATCH /mspp_pagetemplates({mspp_pagetemplateid}) — updateMspp_pagetemplate: Update (or upsert) a mspp_pagetemplate
- DELETE /mspp_pagetemplates({mspp_pagetemplateid}) — deleteMspp_pagetemplate: Delete a mspp_pagetemplate

## mspp_pollplacement
- GET /mspp_pollplacements — listMspp_pollplacements: List mspp_pollplacements
- POST /mspp_pollplacements — createMspp_pollplacement: Create a mspp_pollplacement
- GET /mspp_pollplacements({mspp_pollplacementid}) — getMspp_pollplacement: Retrieve a mspp_pollplacement
- PATCH /mspp_pollplacements({mspp_pollplacementid}) — updateMspp_pollplacement: Update (or upsert) a mspp_pollplacement
- DELETE /mspp_pollplacements({mspp_pollplacementid}) — deleteMspp_pollplacement: Delete a mspp_pollplacement

## mspp_powerpagescoreentityds
- GET /mspp_powerpagescoreentitydses — listMspp_powerpagescoreentitydses: List mspp_powerpagescoreentitydses
- POST /mspp_powerpagescoreentitydses — createMspp_powerpagescoreentityds: Create a mspp_powerpagescoreentityds
- GET /mspp_powerpagescoreentitydses({mspp_powerpagescoreentitydsid}) — getMspp_powerpagescoreentityds: Retrieve a mspp_powerpagescoreentityds
- PATCH /mspp_powerpagescoreentitydses({mspp_powerpagescoreentitydsid}) — updateMspp_powerpagescoreentityds: Update (or upsert) a mspp_powerpagescoreentityds
- DELETE /mspp_powerpagescoreentitydses({mspp_powerpagescoreentitydsid}) — deleteMspp_powerpagescoreentityds: Delete a mspp_powerpagescoreentityds

## mspp_publishingstate
- GET /mspp_publishingstates — listMspp_publishingstates: List mspp_publishingstates
- POST /mspp_publishingstates — createMspp_publishingstate: Create a mspp_publishingstate
- GET /mspp_publishingstates({mspp_publishingstateid}) — getMspp_publishingstate: Retrieve a mspp_publishingstate
- PATCH /mspp_publishingstates({mspp_publishingstateid}) — updateMspp_publishingstate: Update (or upsert) a mspp_publishingstate
- DELETE /mspp_publishingstates({mspp_publishingstateid}) — deleteMspp_publishingstate: Delete a mspp_publishingstate

## mspp_publishingstatetransitionrule
- GET /mspp_publishingstatetransitionrules — listMspp_publishingstatetransitionrules: List mspp_publishingstatetransitionrules
- POST /mspp_publishingstatetransitionrules — createMspp_publishingstatetransitionrule: Create a mspp_publishingstatetransitionrule
- GET /mspp_publishingstatetransitionrules({mspp_publishingstatetransitionruleid}) — getMspp_publishingstatetransitionrule: Retrieve a mspp_publishingstatetransitionrule
- PATCH /mspp_publishingstatetransitionrules({mspp_publishingstatetransitionruleid}) — updateMspp_publishingstatetransitionrule: Update (or upsert) a mspp_publishingstatetransitionrule
- DELETE /mspp_publishingstatetransitionrules({mspp_publishingstatetransitionruleid}) — deleteMspp_publishingstatetransitionrule: Delete a mspp_publishingstatetransitionrule

## mspp_redirect
- GET /mspp_redirects — listMspp_redirects: List mspp_redirects
- POST /mspp_redirects — createMspp_redirect: Create a mspp_redirect
- GET /mspp_redirects({mspp_redirectid}) — getMspp_redirect: Retrieve a mspp_redirect
- PATCH /mspp_redirects({mspp_redirectid}) — updateMspp_redirect: Update (or upsert) a mspp_redirect
- DELETE /mspp_redirects({mspp_redirectid}) — deleteMspp_redirect: Delete a mspp_redirect

## mspp_shortcut
- GET /mspp_shortcuts — listMspp_shortcuts: List mspp_shortcuts
- POST /mspp_shortcuts — createMspp_shortcut: Create a mspp_shortcut
- GET /mspp_shortcuts({mspp_shortcutid}) — getMspp_shortcut: Retrieve a mspp_shortcut
- PATCH /mspp_shortcuts({mspp_shortcutid}) — updateMspp_shortcut: Update (or upsert) a mspp_shortcut
- DELETE /mspp_shortcuts({mspp_shortcutid}) — deleteMspp_shortcut: Delete a mspp_shortcut

## mspp_sitemarker
- GET /mspp_sitemarkers — listMspp_sitemarkers: List mspp_sitemarkers
- POST /mspp_sitemarkers — createMspp_sitemarker: Create a mspp_sitemarker
- GET /mspp_sitemarkers({mspp_sitemarkerid}) — getMspp_sitemarker: Retrieve a mspp_sitemarker
- PATCH /mspp_sitemarkers({mspp_sitemarkerid}) — updateMspp_sitemarker: Update (or upsert) a mspp_sitemarker
- DELETE /mspp_sitemarkers({mspp_sitemarkerid}) — deleteMspp_sitemarker: Delete a mspp_sitemarker

## mspp_sitesetting
- GET /mspp_sitesettings — listMspp_sitesettings: List mspp_sitesettings
- POST /mspp_sitesettings — createMspp_sitesetting: Create a mspp_sitesetting
- GET /mspp_sitesettings({mspp_sitesettingid}) — getMspp_sitesetting: Retrieve a mspp_sitesetting
- PATCH /mspp_sitesettings({mspp_sitesettingid}) — updateMspp_sitesetting: Update (or upsert) a mspp_sitesetting
- DELETE /mspp_sitesettings({mspp_sitesettingid}) — deleteMspp_sitesetting: Delete a mspp_sitesetting

## mspp_webfile
- GET /mspp_webfiles — listMspp_webfiles: List mspp_webfiles
- POST /mspp_webfiles — createMspp_webfile: Create a mspp_webfile
- GET /mspp_webfiles({mspp_webfileid}) — getMspp_webfile: Retrieve a mspp_webfile
- PATCH /mspp_webfiles({mspp_webfileid}) — updateMspp_webfile: Update (or upsert) a mspp_webfile
- DELETE /mspp_webfiles({mspp_webfileid}) — deleteMspp_webfile: Delete a mspp_webfile

## mspp_webform
- GET /mspp_webforms — listMspp_webforms: List mspp_webforms
- POST /mspp_webforms — createMspp_webform: Create a mspp_webform
- GET /mspp_webforms({mspp_webformid}) — getMspp_webform: Retrieve a mspp_webform
- PATCH /mspp_webforms({mspp_webformid}) — updateMspp_webform: Update (or upsert) a mspp_webform
- DELETE /mspp_webforms({mspp_webformid}) — deleteMspp_webform: Delete a mspp_webform

## mspp_webformmetadata
- GET /mspp_webformmetadatas — listMspp_webformmetadatas: List mspp_webformmetadatas
- POST /mspp_webformmetadatas — createMspp_webformmetadata: Create a mspp_webformmetadata
- GET /mspp_webformmetadatas({mspp_webformmetadataid}) — getMspp_webformmetadata: Retrieve a mspp_webformmetadata
- PATCH /mspp_webformmetadatas({mspp_webformmetadataid}) — updateMspp_webformmetadata: Update (or upsert) a mspp_webformmetadata
- DELETE /mspp_webformmetadatas({mspp_webformmetadataid}) — deleteMspp_webformmetadata: Delete a mspp_webformmetadata

## mspp_webformstep
- GET /mspp_webformsteps — listMspp_webformsteps: List mspp_webformsteps
- POST /mspp_webformsteps — createMspp_webformstep: Create a mspp_webformstep
- GET /mspp_webformsteps({mspp_webformstepid}) — getMspp_webformstep: Retrieve a mspp_webformstep
- PATCH /mspp_webformsteps({mspp_webformstepid}) — updateMspp_webformstep: Update (or upsert) a mspp_webformstep
- DELETE /mspp_webformsteps({mspp_webformstepid}) — deleteMspp_webformstep: Delete a mspp_webformstep

## mspp_weblink
- GET /mspp_weblinks — listMspp_weblinks: List mspp_weblinks
- POST /mspp_weblinks — createMspp_weblink: Create a mspp_weblink
- GET /mspp_weblinks({mspp_weblinkid}) — getMspp_weblink: Retrieve a mspp_weblink
- PATCH /mspp_weblinks({mspp_weblinkid}) — updateMspp_weblink: Update (or upsert) a mspp_weblink
- DELETE /mspp_weblinks({mspp_weblinkid}) — deleteMspp_weblink: Delete a mspp_weblink

## mspp_weblinkset
- GET /mspp_weblinksets — listMspp_weblinksets: List mspp_weblinksets
- POST /mspp_weblinksets — createMspp_weblinkset: Create a mspp_weblinkset
- GET /mspp_weblinksets({mspp_weblinksetid}) — getMspp_weblinkset: Retrieve a mspp_weblinkset
- PATCH /mspp_weblinksets({mspp_weblinksetid}) — updateMspp_weblinkset: Update (or upsert) a mspp_weblinkset
- DELETE /mspp_weblinksets({mspp_weblinksetid}) — deleteMspp_weblinkset: Delete a mspp_weblinkset

## mspp_webpage
- GET /mspp_webpages — listMspp_webpages: List mspp_webpages
- POST /mspp_webpages — createMspp_webpage: Create a mspp_webpage
- GET /mspp_webpages({mspp_webpageid}) — getMspp_webpage: Retrieve a mspp_webpage
- PATCH /mspp_webpages({mspp_webpageid}) — updateMspp_webpage: Update (or upsert) a mspp_webpage
- DELETE /mspp_webpages({mspp_webpageid}) — deleteMspp_webpage: Delete a mspp_webpage

## mspp_webpageaccesscontrolrule
- GET /mspp_webpageaccesscontrolrules — listMspp_webpageaccesscontrolrules: List mspp_webpageaccesscontrolrules
- POST /mspp_webpageaccesscontrolrules — createMspp_webpageaccesscontrolrule: Create a mspp_webpageaccesscontrolrule
- GET /mspp_webpageaccesscontrolrules({mspp_webpageaccesscontrolruleid}) — getMspp_webpageaccesscontrolrule: Retrieve a mspp_webpageaccesscontrolrule
- PATCH /mspp_webpageaccesscontrolrules({mspp_webpageaccesscontrolruleid}) — updateMspp_webpageaccesscontrolrule: Update (or upsert) a mspp_webpageaccesscontrolrule
- DELETE /mspp_webpageaccesscontrolrules({mspp_webpageaccesscontrolruleid}) — deleteMspp_webpageaccesscontrolrule: Delete a mspp_webpageaccesscontrolrule

## mspp_webrole
- GET /mspp_webroles — listMspp_webroles: List mspp_webroles
- POST /mspp_webroles — createMspp_webrole: Create a mspp_webrole
- GET /mspp_webroles({mspp_webroleid}) — getMspp_webrole: Retrieve a mspp_webrole
- PATCH /mspp_webroles({mspp_webroleid}) — updateMspp_webrole: Update (or upsert) a mspp_webrole
- DELETE /mspp_webroles({mspp_webroleid}) — deleteMspp_webrole: Delete a mspp_webrole

## mspp_website
- GET /mspp_websites — listMspp_websites: List mspp_websites
- POST /mspp_websites — createMspp_website: Create a mspp_website
- GET /mspp_websites({mspp_websiteid}) — getMspp_website: Retrieve a mspp_website
- PATCH /mspp_websites({mspp_websiteid}) — updateMspp_website: Update (or upsert) a mspp_website
- DELETE /mspp_websites({mspp_websiteid}) — deleteMspp_website: Delete a mspp_website

## mspp_websiteaccess
- GET /mspp_websiteaccesses — listMspp_websiteaccesses: List mspp_websiteaccesses
- POST /mspp_websiteaccesses — createMspp_websiteaccess: Create a mspp_websiteaccess
- GET /mspp_websiteaccesses({mspp_websiteaccessid}) — getMspp_websiteaccess: Retrieve a mspp_websiteaccess
- PATCH /mspp_websiteaccesses({mspp_websiteaccessid}) — updateMspp_websiteaccess: Update (or upsert) a mspp_websiteaccess
- DELETE /mspp_websiteaccesses({mspp_websiteaccessid}) — deleteMspp_websiteaccess: Delete a mspp_websiteaccess

## mspp_websitelanguage
- GET /mspp_websitelanguages — listMspp_websitelanguages: List mspp_websitelanguages
- POST /mspp_websitelanguages — createMspp_websitelanguage: Create a mspp_websitelanguage
- GET /mspp_websitelanguages({mspp_websitelanguageid}) — getMspp_websitelanguage: Retrieve a mspp_websitelanguage
- PATCH /mspp_websitelanguages({mspp_websitelanguageid}) — updateMspp_websitelanguage: Update (or upsert) a mspp_websitelanguage
- DELETE /mspp_websitelanguages({mspp_websitelanguageid}) — deleteMspp_websitelanguage: Delete a mspp_websitelanguage

## mspp_webtemplate
- GET /mspp_webtemplates — listMspp_webtemplates: List mspp_webtemplates
- POST /mspp_webtemplates — createMspp_webtemplate: Create a mspp_webtemplate
- GET /mspp_webtemplates({mspp_webtemplateid}) — getMspp_webtemplate: Retrieve a mspp_webtemplate
- PATCH /mspp_webtemplates({mspp_webtemplateid}) — updateMspp_webtemplate: Update (or upsert) a mspp_webtemplate
- DELETE /mspp_webtemplates({mspp_webtemplateid}) — deleteMspp_webtemplate: Delete a mspp_webtemplate

## navigationsetting
- GET /navigationsettings — listNavigationsettings: List navigationsettings
- POST /navigationsettings — createNavigationsetting: Create a navigationsetting
- GET /navigationsettings({navigationsettingid}) — getNavigationsetting: Retrieve a navigationsetting
- PATCH /navigationsettings({navigationsettingid}) — updateNavigationsetting: Update (or upsert) a navigationsetting
- DELETE /navigationsettings({navigationsettingid}) — deleteNavigationsetting: Delete a navigationsetting
- GET /navigationsettings({navigationsettingid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnNavigationsetting: RetrieveUnpublished function
- GET /navigationsettings/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnNavigationsetting: RetrieveUnpublishedMultiple function

## newprocess
- GET /newprocesses — listNewprocesses: List newprocesses
- POST /newprocesses — createNewprocess: Create a newprocess
- GET /newprocesses({businessprocessflowinstanceid}) — getNewprocess: Retrieve a newprocess
- PATCH /newprocesses({businessprocessflowinstanceid}) — updateNewprocess: Update (or upsert) a newprocess
- DELETE /newprocesses({businessprocessflowinstanceid}) — deleteNewprocess: Delete a newprocess

## nlsqregistration
- GET /nlsqregistrations — listNlsqregistrations: List nlsqregistrations
- POST /nlsqregistrations — createNlsqregistration: Create a nlsqregistration
- GET /nlsqregistrations({nlsqregistrationid}) — getNlsqregistration: Retrieve a nlsqregistration
- PATCH /nlsqregistrations({nlsqregistrationid}) — updateNlsqregistration: Update (or upsert) a nlsqregistration
- DELETE /nlsqregistrations({nlsqregistrationid}) — deleteNlsqregistration: Delete a nlsqregistration

## officegraphdocument
- GET /officegraphdocuments — listOfficegraphdocuments: List officegraphdocuments

## opportunity
- GET /opportunities — listOpportunities: List opportunities
- POST /opportunities — createOpportunity: Create an opportunity
- GET /opportunities({opportunityid}) — getOpportunity: Retrieve an opportunity
- PATCH /opportunities({opportunityid}) — updateOpportunity: Update (or upsert) an opportunity
- DELETE /opportunities({opportunityid}) — deleteOpportunity: Delete an opportunity

## opportunityclose
- GET /opportunitycloses — listOpportunitycloses: List opportunitycloses
- POST /opportunitycloses — createOpportunityclose: Create an opportunityclose
- GET /opportunitycloses({activityid}) — getOpportunityclose: Retrieve an opportunityclose
- PATCH /opportunitycloses({activityid}) — updateOpportunityclose: Update (or upsert) an opportunityclose
- DELETE /opportunitycloses({activityid}) — deleteOpportunityclose: Delete an opportunityclose

## opportunitycompetitors
- GET /opportunitycompetitorscollection — listOpportunitycompetitorscollection: List opportunitycompetitorscollection

## opportunityproduct
- GET /opportunityproducts — listOpportunityproducts: List opportunityproducts
- POST /opportunityproducts — createOpportunityproduct: Create an opportunityproduct
- GET /opportunityproducts({opportunityproductid}) — getOpportunityproduct: Retrieve an opportunityproduct
- PATCH /opportunityproducts({opportunityproductid}) — updateOpportunityproduct: Update (or upsert) an opportunityproduct
- DELETE /opportunityproducts({opportunityproductid}) — deleteOpportunityproduct: Delete an opportunityproduct

## opportunitysalesprocess
- GET /opportunitysalesprocesses — listOpportunitysalesprocesses: List opportunitysalesprocesses
- POST /opportunitysalesprocesses — createOpportunitysalesprocess: Create an opportunitysalesprocess
- GET /opportunitysalesprocesses({businessprocessflowinstanceid}) — getOpportunitysalesprocess: Retrieve an opportunitysalesprocess
- PATCH /opportunitysalesprocesses({businessprocessflowinstanceid}) — updateOpportunitysalesprocess: Update (or upsert) an opportunitysalesprocess
- DELETE /opportunitysalesprocesses({businessprocessflowinstanceid}) — deleteOpportunitysalesprocess: Delete an opportunitysalesprocess

## orderclose
- GET /ordercloses — listOrdercloses: List ordercloses
- POST /ordercloses — createOrderclose: Create an orderclose
- GET /ordercloses({activityid}) — getOrderclose: Retrieve an orderclose
- PATCH /ordercloses({activityid}) — updateOrderclose: Update (or upsert) an orderclose
- DELETE /ordercloses({activityid}) — deleteOrderclose: Delete an orderclose

## organization
- GET /organizations — listOrganizations: List organizations
- GET /organizations({organizationid}) — getOrganization: Retrieve an organization
- PATCH /organizations({organizationid}) — updateOrganization: Update (or upsert) an organization
- GET /organizations({organizationid})/Microsoft.Dynamics.CRM.RetrievePrincipalAccess(Target=@Target) — retrievePrincipalAccessOnOrganization: RetrievePrincipalAccess function

## organizationdatasyncfnostate
- GET /organizationdatasyncfnostates — listOrganizationdatasyncfnostates: List organizationdatasyncfnostates
- POST /organizationdatasyncfnostates — createOrganizationdatasyncfnostate: Create an organizationdatasyncfnostate
- GET /organizationdatasyncfnostates({organizationdatasyncfnostateid}) — getOrganizationdatasyncfnostate: Retrieve an organizationdatasyncfnostate
- PATCH /organizationdatasyncfnostates({organizationdatasyncfnostateid}) — updateOrganizationdatasyncfnostate: Update (or upsert) an organizationdatasyncfnostate
- DELETE /organizationdatasyncfnostates({organizationdatasyncfnostateid}) — deleteOrganizationdatasyncfnostate: Delete an organizationdatasyncfnostate

## organizationdatasyncstate
- GET /organizationdatasyncstates — listOrganizationdatasyncstates: List organizationdatasyncstates
- POST /organizationdatasyncstates — createOrganizationdatasyncstate: Create an organizationdatasyncstate
- GET /organizationdatasyncstates({organizationdatasyncstateid}) — getOrganizationdatasyncstate: Retrieve an organizationdatasyncstate
- PATCH /organizationdatasyncstates({organizationdatasyncstateid}) — updateOrganizationdatasyncstate: Update (or upsert) an organizationdatasyncstate
- DELETE /organizationdatasyncstates({organizationdatasyncstateid}) — deleteOrganizationdatasyncstate: Delete an organizationdatasyncstate

## organizationdatasyncsubscription
- GET /organizationdatasyncsubscriptions — listOrganizationdatasyncsubscriptions: List organizationdatasyncsubscriptions
- POST /organizationdatasyncsubscriptions — createOrganizationdatasyncsubscription: Create an organizationdatasyncsubscription
- GET /organizationdatasyncsubscriptions({organizationdatasyncsubscriptionid}) — getOrganizationdatasyncsubscription: Retrieve an organizationdatasyncsubscription
- PATCH /organizationdatasyncsubscriptions({organizationdatasyncsubscriptionid}) — updateOrganizationdatasyncsubscription: Update (or upsert) an organizationdatasyncsubscription
- DELETE /organizationdatasyncsubscriptions({organizationdatasyncsubscriptionid}) — deleteOrganizationdatasyncsubscription: Delete an organizationdatasyncsubscription

## organizationdatasyncsubscriptionentity
- GET /organizationdatasyncsubscriptionentities — listOrganizationdatasyncsubscriptionentities: List organizationdatasyncsubscriptionentities
- POST /organizationdatasyncsubscriptionentities — createOrganizationdatasyncsubscriptionentity: Create an organizationdatasyncsubscriptionentity
- GET /organizationdatasyncsubscriptionentities({organizationdatasyncsubscriptionentityid}) — getOrganizationdatasyncsubscriptionentity: Retrieve an organizationdatasyncsubscriptionentity
- PATCH /organizationdatasyncsubscriptionentities({organizationdatasyncsubscriptionentityid}) — updateOrganizationdatasyncsubscriptionentity: Update (or upsert) an organizationdatasyncsubscriptionentity
- DELETE /organizationdatasyncsubscriptionentities({organizationdatasyncsubscriptionentityid}) — deleteOrganizationdatasyncsubscriptionentity: Delete an organizationdatasyncsubscriptionentity

## organizationdatasyncsubscriptionfnotable
- GET /organizationdatasyncsubscriptionfnotables — listOrganizationdatasyncsubscriptionfnotables: List organizationdatasyncsubscriptionfnotables
- POST /organizationdatasyncsubscriptionfnotables — createOrganizationdatasyncsubscriptionfnotable: Create an organizationdatasyncsubscriptionfnotable
- GET /organizationdatasyncsubscriptionfnotables({organizationdatasyncsubscriptionfnotableid}) — getOrganizationdatasyncsubscriptionfnotable: Retrieve an organizationdatasyncsubscriptionfnotable
- PATCH /organizationdatasyncsubscriptionfnotables({organizationdatasyncsubscriptionfnotableid}) — updateOrganizationdatasyncsubscriptionfnotable: Update (or upsert) an organizationdatasyncsubscriptionfnotable
- DELETE /organizationdatasyncsubscriptionfnotables({organizationdatasyncsubscriptionfnotableid}) — deleteOrganizationdatasyncsubscriptionfnotable: Delete an organizationdatasyncsubscriptionfnotable

## ownermapping
- GET /ownermappings — listOwnermappings: List ownermappings
- POST /ownermappings — createOwnermapping: Create an ownermapping
- GET /ownermappings({ownermappingid}) — getOwnermapping: Retrieve an ownermapping
- DELETE /ownermappings({ownermappingid}) — deleteOwnermapping: Delete an ownermapping

## package
- GET /packages — listPackages: List packages
- POST /packages — createPackage: Create a package
- GET /packages({packageid}) — getPackage: Retrieve a package
- PATCH /packages({packageid}) — updatePackage: Update (or upsert) a package
- DELETE /packages({packageid}) — deletePackage: Delete a package

## packagehistory
- GET /packagehistories — listPackagehistories: List packagehistories
- POST /packagehistories — createPackagehistory: Create a packagehistory
- GET /packagehistories({packagehistoryid}) — getPackagehistory: Retrieve a packagehistory
- PATCH /packagehistories({packagehistoryid}) — updatePackagehistory: Update (or upsert) a packagehistory
- DELETE /packagehistories({packagehistoryid}) — deletePackagehistory: Delete a packagehistory

## personaldocumenttemplate
- GET /personaldocumenttemplates — listPersonaldocumenttemplates: List personaldocumenttemplates
- POST /personaldocumenttemplates — createPersonaldocumenttemplate: Create a personaldocumenttemplate
- GET /personaldocumenttemplates({personaldocumenttemplateid}) — getPersonaldocumenttemplate: Retrieve a personaldocumenttemplate
- PATCH /personaldocumenttemplates({personaldocumenttemplateid}) — updatePersonaldocumenttemplate: Update (or upsert) a personaldocumenttemplate
- DELETE /personaldocumenttemplates({personaldocumenttemplateid}) — deletePersonaldocumenttemplate: Delete a personaldocumenttemplate

## phonecall
- GET /phonecalls — listPhonecalls: List phonecalls
- POST /phonecalls — createPhonecall: Create a phonecall
- GET /phonecalls({activityid}) — getPhonecall: Retrieve a phonecall
- PATCH /phonecalls({activityid}) — updatePhonecall: Update (or upsert) a phonecall
- DELETE /phonecalls({activityid}) — deletePhonecall: Delete a phonecall

## phonetocaseprocess
- GET /phonetocaseprocesses — listPhonetocaseprocesses: List phonetocaseprocesses
- POST /phonetocaseprocesses — createPhonetocaseprocess: Create a phonetocaseprocess
- GET /phonetocaseprocesses({businessprocessflowinstanceid}) — getPhonetocaseprocess: Retrieve a phonetocaseprocess
- PATCH /phonetocaseprocesses({businessprocessflowinstanceid}) — updatePhonetocaseprocess: Update (or upsert) a phonetocaseprocess
- DELETE /phonetocaseprocesses({businessprocessflowinstanceid}) — deletePhonetocaseprocess: Delete a phonetocaseprocess

## picklistmapping
- GET /picklistmappings — listPicklistmappings: List picklistmappings
- POST /picklistmappings — createPicklistmapping: Create a picklistmapping
- GET /picklistmappings({picklistmappingid}) — getPicklistmapping: Retrieve a picklistmapping
- DELETE /picklistmappings({picklistmappingid}) — deletePicklistmapping: Delete a picklistmapping

## plannerbusinessscenario
- GET /plannerbusinessscenarios — listPlannerbusinessscenarios: List plannerbusinessscenarios
- POST /plannerbusinessscenarios — createPlannerbusinessscenario: Create a plannerbusinessscenario
- GET /plannerbusinessscenarios({plannerbusinessscenarioid}) — getPlannerbusinessscenario: Retrieve a plannerbusinessscenario
- PATCH /plannerbusinessscenarios({plannerbusinessscenarioid}) — updatePlannerbusinessscenario: Update (or upsert) a plannerbusinessscenario
- DELETE /plannerbusinessscenarios({plannerbusinessscenarioid}) — deletePlannerbusinessscenario: Delete a plannerbusinessscenario

## plannersyncaction
- GET /plannersyncactions — listPlannersyncactions: List plannersyncactions
- POST /plannersyncactions — createPlannersyncaction: Create a plannersyncaction
- GET /plannersyncactions({plannersyncactionid}) — getPlannersyncaction: Retrieve a plannersyncaction
- PATCH /plannersyncactions({plannersyncactionid}) — updatePlannersyncaction: Update (or upsert) a plannersyncaction
- DELETE /plannersyncactions({plannersyncactionid}) — deletePlannersyncaction: Delete a plannersyncaction

## plugin
- GET /plugins — listPlugins: List plugins
- POST /plugins — createPlugin: Create a plugin
- GET /plugins({pluginid}) — getPlugin: Retrieve a plugin
- PATCH /plugins({pluginid}) — updatePlugin: Update (or upsert) a plugin
- DELETE /plugins({pluginid}) — deletePlugin: Delete a plugin

## pluginassembly
- GET /pluginassemblies — listPluginassemblies: List pluginassemblies
- POST /pluginassemblies — createPluginassembly: Create a pluginassembly
- GET /pluginassemblies({pluginassemblyid}) — getPluginassembly: Retrieve a pluginassembly
- PATCH /pluginassemblies({pluginassemblyid}) — updatePluginassembly: Update (or upsert) a pluginassembly
- DELETE /pluginassemblies({pluginassemblyid}) — deletePluginassembly: Delete a pluginassembly

## pluginpackage
- GET /pluginpackages — listPluginpackages: List pluginpackages
- POST /pluginpackages — createPluginpackage: Create a pluginpackage
- GET /pluginpackages({pluginpackageid}) — getPluginpackage: Retrieve a pluginpackage
- PATCH /pluginpackages({pluginpackageid}) — updatePluginpackage: Update (or upsert) a pluginpackage
- DELETE /pluginpackages({pluginpackageid}) — deletePluginpackage: Delete a pluginpackage

## plugintracelog
- GET /plugintracelogs — listPlugintracelogs: List plugintracelogs
- GET /plugintracelogs({plugintracelogid}) — getPlugintracelog: Retrieve a plugintracelog
- DELETE /plugintracelogs({plugintracelogid}) — deletePlugintracelog: Delete a plugintracelog

## plugintype
- GET /plugintypes — listPlugintypes: List plugintypes
- POST /plugintypes — createPlugintype: Create a plugintype
- GET /plugintypes({plugintypeid}) — getPlugintype: Retrieve a plugintype
- PATCH /plugintypes({plugintypeid}) — updatePlugintype: Update (or upsert) a plugintype
- DELETE /plugintypes({plugintypeid}) — deletePlugintype: Delete a plugintype

## plugintypestatistic
- GET /plugintypestatistics — listPlugintypestatistics: List plugintypestatistics
- GET /plugintypestatistics({plugintypestatisticid}) — getPlugintypestatistic: Retrieve a plugintypestatistic

## policycriterion
- GET /policycriteria — listPolicycriteria: List policycriteria
- POST /policycriteria — createPolicycriterion: Create a policycriterion
- GET /policycriteria({policycriterionid}) — getPolicycriterion: Retrieve a policycriterion
- PATCH /policycriteria({policycriterionid}) — updatePolicycriterion: Update (or upsert) a policycriterion
- DELETE /policycriteria({policycriterionid}) — deletePolicycriterion: Delete a policycriterion

## position
- GET /positions — listPositions: List positions
- POST /positions — createPosition: Create a position
- GET /positions({positionid}) — getPosition: Retrieve a position
- PATCH /positions({positionid}) — updatePosition: Update (or upsert) a position
- DELETE /positions({positionid}) — deletePosition: Delete a position

## post
- GET /posts — listPosts: List posts
- POST /posts — createPost: Create a post
- GET /posts({postid}) — getPost: Retrieve a post
- DELETE /posts({postid}) — deletePost: Delete a post
- GET /posts/Microsoft.Dynamics.CRM.RetrievePersonalWall(PageNumber=@PageNumber,PageSize=@PageSize,CommentsPerPost=@CommentsPerPost,StartDate=@StartDate,EndDate=@EndDate,Type=@Type,Source=@Source,SortDirection=@SortDirection,Keyword=@Keyword) — retrievePersonalWallOnPost: RetrievePersonalWall function
- GET /posts/Microsoft.Dynamics.CRM.RetrieveRecordWall(Entity=@Entity,PageNumber=@PageNumber,PageSize=@PageSize,CommentsPerPost=@CommentsPerPost,StartDate=@StartDate,EndDate=@EndDate,Type=@Type,Source=@Source,SortDirection=@SortDirection,Keyword=@Keyword) — retrieveRecordWallOnPost: RetrieveRecordWall function

## postcomment
- GET /postcomments — listPostcomments: List postcomments
- POST /postcomments — createPostcomment: Create a postcomment
- GET /postcomments({postcommentid}) — getPostcomment: Retrieve a postcomment
- DELETE /postcomments({postcommentid}) — deletePostcomment: Delete a postcomment

## postfollow
- GET /postfollows — listPostfollows: List postfollows
- POST /postfollows — createPostfollow: Create a postfollow
- GET /postfollows({postfollowid}) — getPostfollow: Retrieve a postfollow
- DELETE /postfollows({postfollowid}) — deletePostfollow: Delete a postfollow

## postlike
- GET /postlikes — listPostlikes: List postlikes
- POST /postlikes — createPostlike: Create a postlike
- GET /postlikes({postlikeid}) — getPostlike: Retrieve a postlike
- DELETE /postlikes({postlikeid}) — deletePostlike: Delete a postlike

## powerfxrule
- GET /powerfxrules — listPowerfxrules: List powerfxrules
- POST /powerfxrules — createPowerfxrule: Create a powerfxrule
- GET /powerfxrules({powerfxruleid}) — getPowerfxrule: Retrieve a powerfxrule
- PATCH /powerfxrules({powerfxruleid}) — updatePowerfxrule: Update (or upsert) a powerfxrule
- DELETE /powerfxrules({powerfxruleid}) — deletePowerfxrule: Delete a powerfxrule

## powerpagecomponent
- GET /powerpagecomponents — listPowerpagecomponents: List powerpagecomponents
- POST /powerpagecomponents — createPowerpagecomponent: Create a powerpagecomponent
- GET /powerpagecomponents({powerpagecomponentid}) — getPowerpagecomponent: Retrieve a powerpagecomponent
- PATCH /powerpagecomponents({powerpagecomponentid}) — updatePowerpagecomponent: Update (or upsert) a powerpagecomponent
- DELETE /powerpagecomponents({powerpagecomponentid}) — deletePowerpagecomponent: Delete a powerpagecomponent

## powerpagecomponent_powerpagecomponent
- GET /powerpagecomponent_powerpagecomponentset — listPowerpagecomponent_powerpagecomponentset: List powerpagecomponent_powerpagecomponentset

## powerpagesddosalert
- GET /powerpagesddosalerts — listPowerpagesddosalerts: List powerpagesddosalerts
- POST /powerpagesddosalerts — createPowerpagesddosalert: Create a powerpagesddosalert
- GET /powerpagesddosalerts({powerpagesddosalertid}) — getPowerpagesddosalert: Retrieve a powerpagesddosalert
- PATCH /powerpagesddosalerts({powerpagesddosalertid}) — updatePowerpagesddosalert: Update (or upsert) a powerpagesddosalert
- DELETE /powerpagesddosalerts({powerpagesddosalertid}) — deletePowerpagesddosalert: Delete a powerpagesddosalert

## powerpagesite
- GET /powerpagesites — listPowerpagesites: List powerpagesites
- POST /powerpagesites — createPowerpagesite: Create a powerpagesite
- GET /powerpagesites({powerpagesiteid}) — getPowerpagesite: Retrieve a powerpagesite
- PATCH /powerpagesites({powerpagesiteid}) — updatePowerpagesite: Update (or upsert) a powerpagesite
- DELETE /powerpagesites({powerpagesiteid}) — deletePowerpagesite: Delete a powerpagesite

## powerpagesite_dvfilesearch
- GET /powerpagesite_dvfilesearchset — listPowerpagesite_dvfilesearchset: List powerpagesite_dvfilesearchset

## powerpagesite_dvtablesearch
- GET /powerpagesite_dvtablesearchset — listPowerpagesite_dvtablesearchset: List powerpagesite_dvtablesearchset

## powerpagesitelanguage
- GET /powerpagesitelanguages — listPowerpagesitelanguages: List powerpagesitelanguages
- POST /powerpagesitelanguages — createPowerpagesitelanguage: Create a powerpagesitelanguage
- GET /powerpagesitelanguages({powerpagesitelanguageid}) — getPowerpagesitelanguage: Retrieve a powerpagesitelanguage
- PATCH /powerpagesitelanguages({powerpagesitelanguageid}) — updatePowerpagesitelanguage: Update (or upsert) a powerpagesitelanguage
- DELETE /powerpagesitelanguages({powerpagesitelanguageid}) — deletePowerpagesitelanguage: Delete a powerpagesitelanguage

## powerpagesitepublished
- GET /powerpagesitepublisheds — listPowerpagesitepublisheds: List powerpagesitepublisheds
- POST /powerpagesitepublisheds — createPowerpagesitepublished: Create a powerpagesitepublished
- GET /powerpagesitepublisheds({powerpagesitepublishedid}) — getPowerpagesitepublished: Retrieve a powerpagesitepublished
- PATCH /powerpagesitepublisheds({powerpagesitepublishedid}) — updatePowerpagesitepublished: Update (or upsert) a powerpagesitepublished
- DELETE /powerpagesitepublisheds({powerpagesitepublishedid}) — deletePowerpagesitepublished: Delete a powerpagesitepublished

## powerpageslog
- GET /powerpageslogs — listPowerpageslogs: List powerpageslogs
- POST /powerpageslogs — createPowerpageslog: Create a powerpageslog
- GET /powerpageslogs({powerpageslogid}) — getPowerpageslog: Retrieve a powerpageslog
- PATCH /powerpageslogs({powerpageslogid}) — updatePowerpageslog: Update (or upsert) a powerpageslog
- DELETE /powerpageslogs({powerpageslogid}) — deletePowerpageslog: Delete a powerpageslog

## powerpagesmanagedidentity
- GET /powerpagesmanagedidentities — listPowerpagesmanagedidentities: List powerpagesmanagedidentities
- POST /powerpagesmanagedidentities — createPowerpagesmanagedidentity: Create a powerpagesmanagedidentity
- GET /powerpagesmanagedidentities({powerpagesmanagedidentityid}) — getPowerpagesmanagedidentity: Retrieve a powerpagesmanagedidentity
- PATCH /powerpagesmanagedidentities({powerpagesmanagedidentityid}) — updatePowerpagesmanagedidentity: Update (or upsert) a powerpagesmanagedidentity
- DELETE /powerpagesmanagedidentities({powerpagesmanagedidentityid}) — deletePowerpagesmanagedidentity: Delete a powerpagesmanagedidentity

## powerpagesscanreport
- GET /powerpagesscanreports — listPowerpagesscanreports: List powerpagesscanreports
- POST /powerpagesscanreports — createPowerpagesscanreport: Create a powerpagesscanreport
- GET /powerpagesscanreports({powerpagesscanreportid}) — getPowerpagesscanreport: Retrieve a powerpagesscanreport
- PATCH /powerpagesscanreports({powerpagesscanreportid}) — updatePowerpagesscanreport: Update (or upsert) a powerpagesscanreport
- DELETE /powerpagesscanreports({powerpagesscanreportid}) — deletePowerpagesscanreport: Delete a powerpagesscanreport

## powerpagessiteaifeedback
- GET /powerpagessiteaifeedbacks — listPowerpagessiteaifeedbacks: List powerpagessiteaifeedbacks
- POST /powerpagessiteaifeedbacks — createPowerpagessiteaifeedback: Create a powerpagessiteaifeedback
- GET /powerpagessiteaifeedbacks({powerpagessiteaifeedbackid}) — getPowerpagessiteaifeedback: Retrieve a powerpagessiteaifeedback
- PATCH /powerpagessiteaifeedbacks({powerpagessiteaifeedbackid}) — updatePowerpagessiteaifeedback: Update (or upsert) a powerpagessiteaifeedback
- DELETE /powerpagessiteaifeedbacks({powerpagessiteaifeedbackid}) — deletePowerpagessiteaifeedback: Delete a powerpagessiteaifeedback

## powerpagessourcefile
- GET /powerpagessourcefiles — listPowerpagessourcefiles: List powerpagessourcefiles
- POST /powerpagessourcefiles — createPowerpagessourcefile: Create a powerpagessourcefile
- GET /powerpagessourcefiles({powerpagessourcefileid}) — getPowerpagessourcefile: Retrieve a powerpagessourcefile
- PATCH /powerpagessourcefiles({powerpagessourcefileid}) — updatePowerpagessourcefile: Update (or upsert) a powerpagessourcefile
- DELETE /powerpagessourcefiles({powerpagessourcefileid}) — deletePowerpagessourcefile: Delete a powerpagessourcefile

## powerpagesusermapping
- GET /powerpagesusermappings — listPowerpagesusermappings: List powerpagesusermappings
- POST /powerpagesusermappings — createPowerpagesusermapping: Create a powerpagesusermapping
- GET /powerpagesusermappings({powerpagesusermappingid}) — getPowerpagesusermapping: Retrieve a powerpagesusermapping
- PATCH /powerpagesusermappings({powerpagesusermappingid}) — updatePowerpagesusermapping: Update (or upsert) a powerpagesusermapping
- DELETE /powerpagesusermappings({powerpagesusermappingid}) — deletePowerpagesusermapping: Delete a powerpagesusermapping

## pricelevel
- GET /pricelevels — listPricelevels: List pricelevels
- POST /pricelevels — createPricelevel: Create a pricelevel
- GET /pricelevels({pricelevelid}) — getPricelevel: Retrieve a pricelevel
- PATCH /pricelevels({pricelevelid}) — updatePricelevel: Update (or upsert) a pricelevel
- DELETE /pricelevels({pricelevelid}) — deletePricelevel: Delete a pricelevel

## principalobjectattributeaccess
- GET /principalobjectattributeaccessset — listPrincipalobjectattributeaccessset: List principalobjectattributeaccessset
- POST /principalobjectattributeaccessset — createPrincipalobjectattributeaccess: Create a principalobjectattributeaccess
- GET /principalobjectattributeaccessset({principalobjectattributeaccessid}) — getPrincipalobjectattributeaccess: Retrieve a principalobjectattributeaccess
- PATCH /principalobjectattributeaccessset({principalobjectattributeaccessid}) — updatePrincipalobjectattributeaccess: Update (or upsert) a principalobjectattributeaccess
- DELETE /principalobjectattributeaccessset({principalobjectattributeaccessid}) — deletePrincipalobjectattributeaccess: Delete a principalobjectattributeaccess

## privilege
- GET /privileges — listPrivileges: List privileges
- GET /privileges({privilegeid}) — getPrivilege: Retrieve a privilege
- GET /privileges/Microsoft.Dynamics.CRM.RetrievePrivilegeSet() — retrievePrivilegeSetOnPrivilege: RetrievePrivilegeSet function

## privilegecheckerlog
- GET /privilegecheckerlogs — listPrivilegecheckerlogs: List privilegecheckerlogs
- POST /privilegecheckerlogs — createPrivilegecheckerlog: Create a privilegecheckerlog
- GET /privilegecheckerlogs({privilegecheckerlogid}) — getPrivilegecheckerlog: Retrieve a privilegecheckerlog
- PATCH /privilegecheckerlogs({privilegecheckerlogid}) — updatePrivilegecheckerlog: Update (or upsert) a privilegecheckerlog
- DELETE /privilegecheckerlogs({privilegecheckerlogid}) — deletePrivilegecheckerlog: Delete a privilegecheckerlog

## privilegecheckerrun
- GET /privilegecheckerruns — listPrivilegecheckerruns: List privilegecheckerruns
- POST /privilegecheckerruns — createPrivilegecheckerrun: Create a privilegecheckerrun
- GET /privilegecheckerruns({privilegecheckerrunid}) — getPrivilegecheckerrun: Retrieve a privilegecheckerrun
- PATCH /privilegecheckerruns({privilegecheckerrunid}) — updatePrivilegecheckerrun: Update (or upsert) a privilegecheckerrun
- DELETE /privilegecheckerruns({privilegecheckerrunid}) — deletePrivilegecheckerrun: Delete a privilegecheckerrun
- POST /privilegecheckerruns({privilegecheckerrunid})/Microsoft.Dynamics.CRM.CreateRoleWithPrivilegeCheckerRun — createRoleWithPrivilegeCheckerRunOnPrivilegecheckerrun: CreateRoleWithPrivilegeCheckerRun action

## processsession
- GET /processsessions — listProcesssessions: List processsessions
- POST /processsessions — createProcesssession: Create a processsession
- GET /processsessions({processsessionid}) — getProcesssession: Retrieve a processsession
- PATCH /processsessions({processsessionid}) — updateProcesssession: Update (or upsert) a processsession
- DELETE /processsessions({processsessionid}) — deleteProcesssession: Delete a processsession

## processstage
- GET /processstages — listProcessstages: List processstages
- POST /processstages — createProcessstage: Create a processstage
- GET /processstages({processstageid}) — getProcessstage: Retrieve a processstage
- DELETE /processstages({processstageid}) — deleteProcessstage: Delete a processstage

## processstageparameter
- GET /processstageparameters — listProcessstageparameters: List processstageparameters
- POST /processstageparameters — createProcessstageparameter: Create a processstageparameter
- GET /processstageparameters({processstageparameterid}) — getProcessstageparameter: Retrieve a processstageparameter
- PATCH /processstageparameters({processstageparameterid}) — updateProcessstageparameter: Update (or upsert) a processstageparameter
- DELETE /processstageparameters({processstageparameterid}) — deleteProcessstageparameter: Delete a processstageparameter

## processtrigger
- GET /processtriggers — listProcesstriggers: List processtriggers
- POST /processtriggers — createProcesstrigger: Create a processtrigger
- GET /processtriggers({processtriggerid}) — getProcesstrigger: Retrieve a processtrigger
- PATCH /processtriggers({processtriggerid}) — updateProcesstrigger: Update (or upsert) a processtrigger
- DELETE /processtriggers({processtriggerid}) — deleteProcesstrigger: Delete a processtrigger

## product
- GET /products — listProducts: List products
- POST /products — createProduct: Create a product
- GET /products({productid}) — getProduct: Retrieve a product
- PATCH /products({productid}) — updateProduct: Update (or upsert) a product
- DELETE /products({productid}) — deleteProduct: Delete a product

## productassociation
- GET /productassociations — listProductassociations: List productassociations
- POST /productassociations — createProductassociation: Create a productassociation
- GET /productassociations({productassociationid}) — getProductassociation: Retrieve a productassociation
- PATCH /productassociations({productassociationid}) — updateProductassociation: Update (or upsert) a productassociation
- DELETE /productassociations({productassociationid}) — deleteProductassociation: Delete a productassociation

## productpricelevel
- GET /productpricelevels — listProductpricelevels: List productpricelevels
- POST /productpricelevels — createProductpricelevel: Create a productpricelevel
- GET /productpricelevels({productpricelevelid}) — getProductpricelevel: Retrieve a productpricelevel
- PATCH /productpricelevels({productpricelevelid}) — updateProductpricelevel: Update (or upsert) a productpricelevel
- DELETE /productpricelevels({productpricelevelid}) — deleteProductpricelevel: Delete a productpricelevel

## productsalesliterature
- GET /productsalesliteratures — listProductsalesliteratures: List productsalesliteratures

## productsubstitute
- GET /productsubstitutes — listProductsubstitutes: List productsubstitutes
- POST /productsubstitutes — createProductsubstitute: Create a productsubstitute
- GET /productsubstitutes({productsubstituteid}) — getProductsubstitute: Retrieve a productsubstitute
- PATCH /productsubstitutes({productsubstituteid}) — updateProductsubstitute: Update (or upsert) a productsubstitute
- DELETE /productsubstitutes({productsubstituteid}) — deleteProductsubstitute: Delete a productsubstitute

## provisionlanguageforuser
- GET /provisionlanguageforusers — listProvisionlanguageforusers: List provisionlanguageforusers
- POST /provisionlanguageforusers — createProvisionlanguageforuser: Create a provisionlanguageforuser
- GET /provisionlanguageforusers({provisionlanguageforuserid}) — getProvisionlanguageforuser: Retrieve a provisionlanguageforuser
- PATCH /provisionlanguageforusers({provisionlanguageforuserid}) — updateProvisionlanguageforuser: Update (or upsert) a provisionlanguageforuser
- DELETE /provisionlanguageforusers({provisionlanguageforuserid}) — deleteProvisionlanguageforuser: Delete a provisionlanguageforuser

## publisher
- GET /publishers — listPublishers: List publishers
- POST /publishers — createPublisher: Create a publisher
- GET /publishers({publisherid}) — getPublisher: Retrieve a publisher
- PATCH /publishers({publisherid}) — updatePublisher: Update (or upsert) a publisher
- DELETE /publishers({publisherid}) — deletePublisher: Delete a publisher

## publisheraddress
- GET /publisheraddresses — listPublisheraddresses: List publisheraddresses
- POST /publisheraddresses — createPublisheraddress: Create a publisheraddress
- GET /publisheraddresses({publisheraddressid}) — getPublisheraddress: Retrieve a publisheraddress
- PATCH /publisheraddresses({publisheraddressid}) — updatePublisheraddress: Update (or upsert) a publisheraddress
- DELETE /publisheraddresses({publisheraddressid}) — deletePublisheraddress: Delete a publisheraddress

## purviewlabelinfo
- GET /purviewlabelinfos — listPurviewlabelinfos: List purviewlabelinfos
- POST /purviewlabelinfos — createPurviewlabelinfo: Create a purviewlabelinfo
- GET /purviewlabelinfos({purviewlabelinfoid}) — getPurviewlabelinfo: Retrieve a purviewlabelinfo
- PATCH /purviewlabelinfos({purviewlabelinfoid}) — updatePurviewlabelinfo: Update (or upsert) a purviewlabelinfo
- DELETE /purviewlabelinfos({purviewlabelinfoid}) — deletePurviewlabelinfo: Delete a purviewlabelinfo

## quarterlyfiscalcalendar
- GET /quarterlyfiscalcalendars — listQuarterlyfiscalcalendars: List quarterlyfiscalcalendars
- POST /quarterlyfiscalcalendars — createQuarterlyfiscalcalendar: Create a quarterlyfiscalcalendar
- GET /quarterlyfiscalcalendars({userfiscalcalendarid}) — getQuarterlyfiscalcalendar: Retrieve a quarterlyfiscalcalendar
- PATCH /quarterlyfiscalcalendars({userfiscalcalendarid}) — updateQuarterlyfiscalcalendar: Update (or upsert) a quarterlyfiscalcalendar
- DELETE /quarterlyfiscalcalendars({userfiscalcalendarid}) — deleteQuarterlyfiscalcalendar: Delete a quarterlyfiscalcalendar

## queue
- GET /queues — listQueues: List queues
- POST /queues — createQueue: Create a queue
- GET /queues({queueid}) — getQueue: Retrieve a queue
- PATCH /queues({queueid}) — updateQueue: Update (or upsert) a queue
- DELETE /queues({queueid}) — deleteQueue: Delete a queue
- POST /queues({queueid})/Microsoft.Dynamics.CRM.AddPrincipalToQueue — addPrincipalToQueueOnQueue: AddPrincipalToQueue action
- POST /queues({queueid})/Microsoft.Dynamics.CRM.AddToQueue — addToQueueOnQueue: AddToQueue action

## queueitem
- GET /queueitems — listQueueitems: List queueitems
- POST /queueitems — createQueueitem: Create a queueitem
- GET /queueitems({queueitemid}) — getQueueitem: Retrieve a queueitem
- PATCH /queueitems({queueitemid}) — updateQueueitem: Update (or upsert) a queueitem
- DELETE /queueitems({queueitemid}) — deleteQueueitem: Delete a queueitem
- POST /queueitems({queueitemid})/Microsoft.Dynamics.CRM.PickFromQueue — pickFromQueueOnQueueitem: PickFromQueue action
- POST /queueitems({queueitemid})/Microsoft.Dynamics.CRM.ReleaseToQueue — releaseToQueueOnQueueitem: ReleaseToQueue action
- POST /queueitems({queueitemid})/Microsoft.Dynamics.CRM.RemoveFromQueue — removeFromQueueOnQueueitem: RemoveFromQueue action

## quote
- GET /quotes — listQuotes: List quotes
- POST /quotes — createQuote: Create a quote
- GET /quotes({quoteid}) — getQuote: Retrieve a quote
- PATCH /quotes({quoteid}) — updateQuote: Update (or upsert) a quote
- DELETE /quotes({quoteid}) — deleteQuote: Delete a quote

## quoteclose
- GET /quotecloses — listQuotecloses: List quotecloses
- POST /quotecloses — createQuoteclose: Create a quoteclose
- GET /quotecloses({activityid}) — getQuoteclose: Retrieve a quoteclose
- PATCH /quotecloses({activityid}) — updateQuoteclose: Update (or upsert) a quoteclose
- DELETE /quotecloses({activityid}) — deleteQuoteclose: Delete a quoteclose

## quotedetail
- GET /quotedetails — listQuotedetails: List quotedetails
- POST /quotedetails — createQuotedetail: Create a quotedetail
- GET /quotedetails({quotedetailid}) — getQuotedetail: Retrieve a quotedetail
- PATCH /quotedetails({quotedetailid}) — updateQuotedetail: Update (or upsert) a quotedetail
- DELETE /quotedetails({quotedetailid}) — deleteQuotedetail: Delete a quotedetail

## ratingmodel
- GET /ratingmodels — listRatingmodels: List ratingmodels
- POST /ratingmodels — createRatingmodel: Create a ratingmodel
- GET /ratingmodels({ratingmodelid}) — getRatingmodel: Retrieve a ratingmodel
- PATCH /ratingmodels({ratingmodelid}) — updateRatingmodel: Update (or upsert) a ratingmodel
- DELETE /ratingmodels({ratingmodelid}) — deleteRatingmodel: Delete a ratingmodel

## ratingvalue
- GET /ratingvalues — listRatingvalues: List ratingvalues
- POST /ratingvalues — createRatingvalue: Create a ratingvalue
- GET /ratingvalues({ratingvalueid}) — getRatingvalue: Retrieve a ratingvalue
- PATCH /ratingvalues({ratingvalueid}) — updateRatingvalue: Update (or upsert) a ratingvalue
- DELETE /ratingvalues({ratingvalueid}) — deleteRatingvalue: Delete a ratingvalue

## recentlyused
- GET /recentlyused — listRecentlyused: List recentlyused
- POST /recentlyused — createRecentlyused: Create a recentlyused
- GET /recentlyused({recentlyusedid}) — getRecentlyused: Retrieve a recentlyused
- PATCH /recentlyused({recentlyusedid}) — updateRecentlyused: Update (or upsert) a recentlyused
- DELETE /recentlyused({recentlyusedid}) — deleteRecentlyused: Delete a recentlyused

## recommendeddocument
- GET /recommendeddocuments — listRecommendeddocuments: List recommendeddocuments

## recordfilter
- GET /recordfilters — listRecordfilters: List recordfilters
- POST /recordfilters — createRecordfilter: Create a recordfilter
- GET /recordfilters({recordfilterid}) — getRecordfilter: Retrieve a recordfilter
- PATCH /recordfilters({recordfilterid}) — updateRecordfilter: Update (or upsert) a recordfilter
- DELETE /recordfilters({recordfilterid}) — deleteRecordfilter: Delete a recordfilter

## recurrencerule
- GET /recurrencerules — listRecurrencerules: List recurrencerules
- POST /recurrencerules — createRecurrencerule: Create a recurrencerule
- GET /recurrencerules({ruleid}) — getRecurrencerule: Retrieve a recurrencerule
- PATCH /recurrencerules({ruleid}) — updateRecurrencerule: Update (or upsert) a recurrencerule
- DELETE /recurrencerules({ruleid}) — deleteRecurrencerule: Delete a recurrencerule

## recurringappointmentmaster
- GET /recurringappointmentmasters — listRecurringappointmentmasters: List recurringappointmentmasters
- POST /recurringappointmentmasters — createRecurringappointmentmaster: Create a recurringappointmentmaster
- GET /recurringappointmentmasters({activityid}) — getRecurringappointmentmaster: Retrieve a recurringappointmentmaster
- PATCH /recurringappointmentmasters({activityid}) — updateRecurringappointmentmaster: Update (or upsert) a recurringappointmentmaster
- DELETE /recurringappointmentmasters({activityid}) — deleteRecurringappointmentmaster: Delete a recurringappointmentmaster
- POST /recurringappointmentmasters/Microsoft.Dynamics.CRM.CreateException — createExceptionOnRecurringappointmentmaster: CreateException action

## recyclebinconfig
- GET /recyclebinconfigs — listRecyclebinconfigs: List recyclebinconfigs
- POST /recyclebinconfigs — createRecyclebinconfig: Create a recyclebinconfig
- GET /recyclebinconfigs({recyclebinconfigid}) — getRecyclebinconfig: Retrieve a recyclebinconfig
- PATCH /recyclebinconfigs({recyclebinconfigid}) — updateRecyclebinconfig: Update (or upsert) a recyclebinconfig
- DELETE /recyclebinconfigs({recyclebinconfigid}) — deleteRecyclebinconfig: Delete a recyclebinconfig

## relationship
- GET /relationships — listRelationships: List relationships

## relationshipattribute
- GET /relationshipattributes — listRelationshipattributes: List relationshipattributes
- GET /relationshipattributes({relationshipattributeid}) — getRelationshipattribute: Retrieve a relationshipattribute

## report
- GET /reports — listReports: List reports
- POST /reports — createReport: Create a report
- GET /reports({reportid}) — getReport: Retrieve a report
- PATCH /reports({reportid}) — updateReport: Update (or upsert) a report
- DELETE /reports({reportid}) — deleteReport: Delete a report
- GET /reports({reportid})/Microsoft.Dynamics.CRM.DownloadReportDefinition() — downloadReportDefinitionOnReport: DownloadReportDefinition function
- GET /reports({reportid})/Microsoft.Dynamics.CRM.GetReportHistoryLimit() — getReportHistoryLimitOnReport: GetReportHistoryLimit function

## reportcategory
- GET /reportcategories — listReportcategories: List reportcategories
- POST /reportcategories — createReportcategory: Create a reportcategory
- GET /reportcategories({reportcategoryid}) — getReportcategory: Retrieve a reportcategory
- PATCH /reportcategories({reportcategoryid}) — updateReportcategory: Update (or upsert) a reportcategory
- DELETE /reportcategories({reportcategoryid}) — deleteReportcategory: Delete a reportcategory

## reportparameter
- GET /reportparameters — listReportparameters: List reportparameters
- POST /reportparameters — createReportparameter: Create a reportparameter
- GET /reportparameters({reportparameterid}) — getReportparameter: Retrieve a reportparameter
- PATCH /reportparameters({reportparameterid}) — updateReportparameter: Update (or upsert) a reportparameter
- DELETE /reportparameters({reportparameterid}) — deleteReportparameter: Delete a reportparameter

## resource
- GET /resources — listResources: List resources
- POST /resources — createResource: Create a resource
- GET /resources({resourceid}) — getResource: Retrieve a resource
- PATCH /resources({resourceid}) — updateResource: Update (or upsert) a resource
- DELETE /resources({resourceid}) — deleteResource: Delete a resource

## resourcegroup
- GET /resourcegroups — listResourcegroups: List resourcegroups
- POST /resourcegroups — createResourcegroup: Create a resourcegroup
- GET /resourcegroups({resourcegroupid}) — getResourcegroup: Retrieve a resourcegroup
- PATCH /resourcegroups({resourcegroupid}) — updateResourcegroup: Update (or upsert) a resourcegroup
- DELETE /resourcegroups({resourcegroupid}) — deleteResourcegroup: Delete a resourcegroup

## resourcegroupdatasource
- GET /resourcegroupdatasources — listResourcegroupdatasources: List resourcegroupdatasources
- POST /resourcegroupdatasources — createResourcegroupdatasource: Create a resourcegroupdatasource
- GET /resourcegroupdatasources({resourcegroupdatasourceid}) — getResourcegroupdatasource: Retrieve a resourcegroupdatasource
- PATCH /resourcegroupdatasources({resourcegroupdatasourceid}) — updateResourcegroupdatasource: Update (or upsert) a resourcegroupdatasource
- DELETE /resourcegroupdatasources({resourcegroupdatasourceid}) — deleteResourcegroupdatasource: Delete a resourcegroupdatasource

## resourcespec
- GET /resourcespecs — listResourcespecs: List resourcespecs
- POST /resourcespecs — createResourcespec: Create a resourcespec
- GET /resourcespecs({resourcespecid}) — getResourcespec: Retrieve a resourcespec
- PATCH /resourcespecs({resourcespecid}) — updateResourcespec: Update (or upsert) a resourcespec
- DELETE /resourcespecs({resourcespecid}) — deleteResourcespec: Delete a resourcespec

## retaineddataexcel
- GET /retaineddataexcels — listRetaineddataexcels: List retaineddataexcels
- POST /retaineddataexcels — createRetaineddataexcel: Create a retaineddataexcel
- GET /retaineddataexcels({retaineddataexcelid}) — getRetaineddataexcel: Retrieve a retaineddataexcel
- PATCH /retaineddataexcels({retaineddataexcelid}) — updateRetaineddataexcel: Update (or upsert) a retaineddataexcel
- DELETE /retaineddataexcels({retaineddataexcelid}) — deleteRetaineddataexcel: Delete a retaineddataexcel

## retentionconfig
- GET /retentionconfigs — listRetentionconfigs: List retentionconfigs
- POST /retentionconfigs — createRetentionconfig: Create a retentionconfig
- GET /retentionconfigs({retentionconfigid}) — getRetentionconfig: Retrieve a retentionconfig
- PATCH /retentionconfigs({retentionconfigid}) — updateRetentionconfig: Update (or upsert) a retentionconfig
- DELETE /retentionconfigs({retentionconfigid}) — deleteRetentionconfig: Delete a retentionconfig

## retentionfailuredetail
- GET /retentionfailuredetails — listRetentionfailuredetails: List retentionfailuredetails
- POST /retentionfailuredetails — createRetentionfailuredetail: Create a retentionfailuredetail
- GET /retentionfailuredetails({retentionfailuredetailid}) — getRetentionfailuredetail: Retrieve a retentionfailuredetail
- PATCH /retentionfailuredetails({retentionfailuredetailid}) — updateRetentionfailuredetail: Update (or upsert) a retentionfailuredetail
- DELETE /retentionfailuredetails({retentionfailuredetailid}) — deleteRetentionfailuredetail: Delete a retentionfailuredetail

## retentionoperation
- GET /retentionoperations — listRetentionoperations: List retentionoperations
- POST /retentionoperations — createRetentionoperation: Create a retentionoperation
- GET /retentionoperations({retentionoperationid}) — getRetentionoperation: Retrieve a retentionoperation
- PATCH /retentionoperations({retentionoperationid}) — updateRetentionoperation: Update (or upsert) a retentionoperation
- DELETE /retentionoperations({retentionoperationid}) — deleteRetentionoperation: Delete a retentionoperation

## retentionoperationdetail
- GET /retentionoperationdetails — listRetentionoperationdetails: List retentionoperationdetails
- POST /retentionoperationdetails — createRetentionoperationdetail: Create a retentionoperationdetail
- GET /retentionoperationdetails({retentionoperationdetailid}) — getRetentionoperationdetail: Retrieve a retentionoperationdetail
- PATCH /retentionoperationdetails({retentionoperationdetailid}) — updateRetentionoperationdetail: Update (or upsert) a retentionoperationdetail
- DELETE /retentionoperationdetails({retentionoperationdetailid}) — deleteRetentionoperationdetail: Delete a retentionoperationdetail

## retentionsuccessdetail
- GET /retentionsuccessdetails — listRetentionsuccessdetails: List retentionsuccessdetails
- POST /retentionsuccessdetails — createRetentionsuccessdetail: Create a retentionsuccessdetail
- GET /retentionsuccessdetails({retentionsuccessdetailid}) — getRetentionsuccessdetail: Retrieve a retentionsuccessdetail
- PATCH /retentionsuccessdetails({retentionsuccessdetailid}) — updateRetentionsuccessdetail: Update (or upsert) a retentionsuccessdetail
- DELETE /retentionsuccessdetails({retentionsuccessdetailid}) — deleteRetentionsuccessdetail: Delete a retentionsuccessdetail

## ribbonmetadatatoprocess
- GET /ribbonmetadatasettoprocess — listRibbonmetadatasettoprocess: List ribbonmetadatasettoprocess

## role
- GET /roles — listRoles: List roles
- POST /roles — createRole: Create a role
- GET /roles({roleid}) — getRole: Retrieve a role
- PATCH /roles({roleid}) — updateRole: Update (or upsert) a role
- DELETE /roles({roleid}) — deleteRole: Delete a role
- POST /roles({roleid})/Microsoft.Dynamics.CRM.AddPrivilegesRole — addPrivilegesRoleOnRole: AddPrivilegesRole action
- POST /roles({roleid})/Microsoft.Dynamics.CRM.RemovePrivilegeRole — removePrivilegeRoleOnRole: RemovePrivilegeRole action
- POST /roles({roleid})/Microsoft.Dynamics.CRM.ReplacePrivilegesRole — replacePrivilegesRoleOnRole: ReplacePrivilegesRole action

## roleeditorlayout
- GET /roleeditorlayouts — listRoleeditorlayouts: List roleeditorlayouts
- POST /roleeditorlayouts — createRoleeditorlayout: Create a roleeditorlayout
- GET /roleeditorlayouts({roleeditorlayoutid}) — getRoleeditorlayout: Retrieve a roleeditorlayout
- PATCH /roleeditorlayouts({roleeditorlayoutid}) — updateRoleeditorlayout: Update (or upsert) a roleeditorlayout
- DELETE /roleeditorlayouts({roleeditorlayoutid}) — deleteRoleeditorlayout: Delete a roleeditorlayout

## roleprivileges
- GET /roleprivilegescollection — listRoleprivilegescollection: List roleprivilegescollection

## rollupfield
- GET /rollupfields — listRollupfields: List rollupfields
- POST /rollupfields — createRollupfield: Create a rollupfield
- GET /rollupfields({rollupfieldid}) — getRollupfield: Retrieve a rollupfield
- PATCH /rollupfields({rollupfieldid}) — updateRollupfield: Update (or upsert) a rollupfield
- DELETE /rollupfields({rollupfieldid}) — deleteRollupfield: Delete a rollupfield

## sa_suggestedaction
- GET /sa_suggestedactions — listSa_suggestedactions: List sa_suggestedactions
- POST /sa_suggestedactions — createSa_suggestedaction: Create a sa_suggestedaction
- GET /sa_suggestedactions({sa_suggestedactionid}) — getSa_suggestedaction: Retrieve a sa_suggestedaction
- PATCH /sa_suggestedactions({sa_suggestedactionid}) — updateSa_suggestedaction: Update (or upsert) a sa_suggestedaction
- DELETE /sa_suggestedactions({sa_suggestedactionid}) — deleteSa_suggestedaction: Delete a sa_suggestedaction

## sa_suggestedactioncriteria
- GET /sa_suggestedactioncriterias — listSa_suggestedactioncriterias: List sa_suggestedactioncriterias
- POST /sa_suggestedactioncriterias — createSa_suggestedactioncriteria: Create a sa_suggestedactioncriteria
- GET /sa_suggestedactioncriterias({sa_suggestedactioncriteriaid}) — getSa_suggestedactioncriteria: Retrieve a sa_suggestedactioncriteria
- PATCH /sa_suggestedactioncriterias({sa_suggestedactioncriteriaid}) — updateSa_suggestedactioncriteria: Update (or upsert) a sa_suggestedactioncriteria
- DELETE /sa_suggestedactioncriterias({sa_suggestedactioncriteriaid}) — deleteSa_suggestedactioncriteria: Delete a sa_suggestedactioncriteria

## salesliterature
- GET /salesliteratures — listSalesliteratures: List salesliteratures
- POST /salesliteratures — createSalesliterature: Create a salesliterature
- GET /salesliteratures({salesliteratureid}) — getSalesliterature: Retrieve a salesliterature
- PATCH /salesliteratures({salesliteratureid}) — updateSalesliterature: Update (or upsert) a salesliterature
- DELETE /salesliteratures({salesliteratureid}) — deleteSalesliterature: Delete a salesliterature

## salesliteratureitem
- GET /salesliteratureitems — listSalesliteratureitems: List salesliteratureitems
- POST /salesliteratureitems — createSalesliteratureitem: Create a salesliteratureitem
- GET /salesliteratureitems({salesliteratureitemid}) — getSalesliteratureitem: Retrieve a salesliteratureitem
- PATCH /salesliteratureitems({salesliteratureitemid}) — updateSalesliteratureitem: Update (or upsert) a salesliteratureitem
- DELETE /salesliteratureitems({salesliteratureitemid}) — deleteSalesliteratureitem: Delete a salesliteratureitem

## salesorder
- GET /salesorders — listSalesorders: List salesorders
- POST /salesorders — createSalesorder: Create a salesorder
- GET /salesorders({salesorderid}) — getSalesorder: Retrieve a salesorder
- PATCH /salesorders({salesorderid}) — updateSalesorder: Update (or upsert) a salesorder
- DELETE /salesorders({salesorderid}) — deleteSalesorder: Delete a salesorder

## salesorderdetail
- GET /salesorderdetails — listSalesorderdetails: List salesorderdetails
- POST /salesorderdetails — createSalesorderdetail: Create a salesorderdetail
- GET /salesorderdetails({salesorderdetailid}) — getSalesorderdetail: Retrieve a salesorderdetail
- PATCH /salesorderdetails({salesorderdetailid}) — updateSalesorderdetail: Update (or upsert) a salesorderdetail
- DELETE /salesorderdetails({salesorderdetailid}) — deleteSalesorderdetail: Delete a salesorderdetail

## savedquery
- GET /savedqueries — listSavedqueries: List savedqueries
- POST /savedqueries — createSavedquery: Create a savedquery
- GET /savedqueries({savedqueryid}) — getSavedquery: Retrieve a savedquery
- PATCH /savedqueries({savedqueryid}) — updateSavedquery: Update (or upsert) a savedquery
- DELETE /savedqueries({savedqueryid}) — deleteSavedquery: Delete a savedquery
- POST /savedqueries/Microsoft.Dynamics.CRM.ValidateSavedQuery — validateSavedQueryOnSavedquery: ValidateSavedQuery action
- GET /savedqueries({savedqueryid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnSavedquery: RetrieveUnpublished function
- GET /savedqueries/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnSavedquery: RetrieveUnpublishedMultiple function

## savedqueryvisualization
- GET /savedqueryvisualizations — listSavedqueryvisualizations: List savedqueryvisualizations
- POST /savedqueryvisualizations — createSavedqueryvisualization: Create a savedqueryvisualization
- GET /savedqueryvisualizations({savedqueryvisualizationid}) — getSavedqueryvisualization: Retrieve a savedqueryvisualization
- PATCH /savedqueryvisualizations({savedqueryvisualizationid}) — updateSavedqueryvisualization: Update (or upsert) a savedqueryvisualization
- DELETE /savedqueryvisualizations({savedqueryvisualizationid}) — deleteSavedqueryvisualization: Delete a savedqueryvisualization
- GET /savedqueryvisualizations({savedqueryvisualizationid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnSavedqueryvisualization: RetrieveUnpublished function
- GET /savedqueryvisualizations/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnSavedqueryvisualization: RetrieveUnpublishedMultiple function

## savingrule
- GET /savingrules — listSavingrules: List savingrules
- POST /savingrules — createSavingrule: Create a savingrule
- GET /savingrules({savingruleid}) — getSavingrule: Retrieve a savingrule
- PATCH /savingrules({savingruleid}) — updateSavingrule: Update (or upsert) a savingrule
- DELETE /savingrules({savingruleid}) — deleteSavingrule: Delete a savingrule

## sdkmessage
- GET /sdkmessages — listSdkmessages: List sdkmessages
- GET /sdkmessages({sdkmessageid}) — getSdkmessage: Retrieve a sdkmessage

## sdkmessagefilter
- GET /sdkmessagefilters — listSdkmessagefilters: List sdkmessagefilters
- GET /sdkmessagefilters({sdkmessagefilterid}) — getSdkmessagefilter: Retrieve a sdkmessagefilter

## sdkmessageprocessingstep
- GET /sdkmessageprocessingsteps — listSdkmessageprocessingsteps: List sdkmessageprocessingsteps
- POST /sdkmessageprocessingsteps — createSdkmessageprocessingstep: Create a sdkmessageprocessingstep
- GET /sdkmessageprocessingsteps({sdkmessageprocessingstepid}) — getSdkmessageprocessingstep: Retrieve a sdkmessageprocessingstep
- PATCH /sdkmessageprocessingsteps({sdkmessageprocessingstepid}) — updateSdkmessageprocessingstep: Update (or upsert) a sdkmessageprocessingstep
- DELETE /sdkmessageprocessingsteps({sdkmessageprocessingstepid}) — deleteSdkmessageprocessingstep: Delete a sdkmessageprocessingstep

## sdkmessageprocessingstepimage
- GET /sdkmessageprocessingstepimages — listSdkmessageprocessingstepimages: List sdkmessageprocessingstepimages
- POST /sdkmessageprocessingstepimages — createSdkmessageprocessingstepimage: Create a sdkmessageprocessingstepimage
- GET /sdkmessageprocessingstepimages({sdkmessageprocessingstepimageid}) — getSdkmessageprocessingstepimage: Retrieve a sdkmessageprocessingstepimage
- PATCH /sdkmessageprocessingstepimages({sdkmessageprocessingstepimageid}) — updateSdkmessageprocessingstepimage: Update (or upsert) a sdkmessageprocessingstepimage
- DELETE /sdkmessageprocessingstepimages({sdkmessageprocessingstepimageid}) — deleteSdkmessageprocessingstepimage: Delete a sdkmessageprocessingstepimage

## sdkmessageprocessingstepsecureconfig
- GET /sdkmessageprocessingstepsecureconfigs — listSdkmessageprocessingstepsecureconfigs: List sdkmessageprocessingstepsecureconfigs
- POST /sdkmessageprocessingstepsecureconfigs — createSdkmessageprocessingstepsecureconfig: Create a sdkmessageprocessingstepsecureconfig
- GET /sdkmessageprocessingstepsecureconfigs({sdkmessageprocessingstepsecureconfigid}) — getSdkmessageprocessingstepsecureconfig: Retrieve a sdkmessageprocessingstepsecureconfig
- PATCH /sdkmessageprocessingstepsecureconfigs({sdkmessageprocessingstepsecureconfigid}) — updateSdkmessageprocessingstepsecureconfig: Update (or upsert) a sdkmessageprocessingstepsecureconfig
- DELETE /sdkmessageprocessingstepsecureconfigs({sdkmessageprocessingstepsecureconfigid}) — deleteSdkmessageprocessingstepsecureconfig: Delete a sdkmessageprocessingstepsecureconfig

## searchattributesettings
- GET /searchattributesettingses — listSearchattributesettingses: List searchattributesettingses
- POST /searchattributesettingses — createSearchattributesettings: Create a searchattributesettings
- GET /searchattributesettingses({searchattributesettingsid}) — getSearchattributesettings: Retrieve a searchattributesettings
- PATCH /searchattributesettingses({searchattributesettingsid}) — updateSearchattributesettings: Update (or upsert) a searchattributesettings
- DELETE /searchattributesettingses({searchattributesettingsid}) — deleteSearchattributesettings: Delete a searchattributesettings

## searchcustomanalyzer
- GET /searchcustomanalyzers — listSearchcustomanalyzers: List searchcustomanalyzers
- POST /searchcustomanalyzers — createSearchcustomanalyzer: Create a searchcustomanalyzer
- GET /searchcustomanalyzers({searchcustomanalyzerid}) — getSearchcustomanalyzer: Retrieve a searchcustomanalyzer
- PATCH /searchcustomanalyzers({searchcustomanalyzerid}) — updateSearchcustomanalyzer: Update (or upsert) a searchcustomanalyzer
- DELETE /searchcustomanalyzers({searchcustomanalyzerid}) — deleteSearchcustomanalyzer: Delete a searchcustomanalyzer

## searchrelationshipsettings
- GET /searchrelationshipsettingses — listSearchrelationshipsettingses: List searchrelationshipsettingses
- POST /searchrelationshipsettingses — createSearchrelationshipsettings: Create a searchrelationshipsettings
- GET /searchrelationshipsettingses({searchrelationshipsettingsid}) — getSearchrelationshipsettings: Retrieve a searchrelationshipsettings
- PATCH /searchrelationshipsettingses({searchrelationshipsettingsid}) — updateSearchrelationshipsettings: Update (or upsert) a searchrelationshipsettings
- DELETE /searchrelationshipsettingses({searchrelationshipsettingsid}) — deleteSearchrelationshipsettings: Delete a searchrelationshipsettings

## searchresultscache
- GET /searchresultscaches — listSearchresultscaches: List searchresultscaches
- POST /searchresultscaches — createSearchresultscache: Create a searchresultscache
- GET /searchresultscaches({searchresultscacheid}) — getSearchresultscache: Retrieve a searchresultscache
- PATCH /searchresultscaches({searchresultscacheid}) — updateSearchresultscache: Update (or upsert) a searchresultscache
- DELETE /searchresultscaches({searchresultscacheid}) — deleteSearchresultscache: Delete a searchresultscache

## searchtelemetry
- GET /searchtelemetries — listSearchtelemetries: List searchtelemetries
- POST /searchtelemetries — createSearchtelemetry: Create a searchtelemetry
- GET /searchtelemetries({searchtelemetryid}) — getSearchtelemetry: Retrieve a searchtelemetry
- PATCH /searchtelemetries({searchtelemetryid}) — updateSearchtelemetry: Update (or upsert) a searchtelemetry
- DELETE /searchtelemetries({searchtelemetryid}) — deleteSearchtelemetry: Delete a searchtelemetry

## semiannualfiscalcalendar
- GET /semiannualfiscalcalendars — listSemiannualfiscalcalendars: List semiannualfiscalcalendars
- POST /semiannualfiscalcalendars — createSemiannualfiscalcalendar: Create a semiannualfiscalcalendar
- GET /semiannualfiscalcalendars({userfiscalcalendarid}) — getSemiannualfiscalcalendar: Retrieve a semiannualfiscalcalendar
- PATCH /semiannualfiscalcalendars({userfiscalcalendarid}) — updateSemiannualfiscalcalendar: Update (or upsert) a semiannualfiscalcalendar
- DELETE /semiannualfiscalcalendars({userfiscalcalendarid}) — deleteSemiannualfiscalcalendar: Delete a semiannualfiscalcalendar

## sensitivitylabel
- GET /sensitivitylabels — listSensitivitylabels: List sensitivitylabels
- POST /sensitivitylabels — createSensitivitylabel: Create a sensitivitylabel
- GET /sensitivitylabels({sensitivitylabelid}) — getSensitivitylabel: Retrieve a sensitivitylabel
- PATCH /sensitivitylabels({sensitivitylabelid}) — updateSensitivitylabel: Update (or upsert) a sensitivitylabel
- DELETE /sensitivitylabels({sensitivitylabelid}) — deleteSensitivitylabel: Delete a sensitivitylabel

## sensitivitylabelattributemapping
- GET /sensitivitylabelattributemappings — listSensitivitylabelattributemappings: List sensitivitylabelattributemappings
- POST /sensitivitylabelattributemappings — createSensitivitylabelattributemapping: Create a sensitivitylabelattributemapping
- GET /sensitivitylabelattributemappings({sensitivitylabelattributemappingid}) — getSensitivitylabelattributemapping: Retrieve a sensitivitylabelattributemapping
- PATCH /sensitivitylabelattributemappings({sensitivitylabelattributemappingid}) — updateSensitivitylabelattributemapping: Update (or upsert) a sensitivitylabelattributemapping
- DELETE /sensitivitylabelattributemappings({sensitivitylabelattributemappingid}) — deleteSensitivitylabelattributemapping: Delete a sensitivitylabelattributemapping

## service
- GET /services — listServices: List services
- POST /services — createService: Create a service
- GET /services({serviceid}) — getService: Retrieve a service
- PATCH /services({serviceid}) — updateService: Update (or upsert) a service
- DELETE /services({serviceid}) — deleteService: Delete a service

## serviceappointment
- GET /serviceappointments — listServiceappointments: List serviceappointments
- POST /serviceappointments — createServiceappointment: Create a serviceappointment
- GET /serviceappointments({activityid}) — getServiceappointment: Retrieve a serviceappointment
- PATCH /serviceappointments({activityid}) — updateServiceappointment: Update (or upsert) a serviceappointment
- DELETE /serviceappointments({activityid}) — deleteServiceappointment: Delete a serviceappointment

## servicecontractcontacts
- GET /servicecontractcontactscollection — listServicecontractcontactscollection: List servicecontractcontactscollection

## serviceendpoint
- GET /serviceendpoints — listServiceendpoints: List serviceendpoints
- POST /serviceendpoints — createServiceendpoint: Create a serviceendpoint
- GET /serviceendpoints({serviceendpointid}) — getServiceendpoint: Retrieve a serviceendpoint
- PATCH /serviceendpoints({serviceendpointid}) — updateServiceendpoint: Update (or upsert) a serviceendpoint
- DELETE /serviceendpoints({serviceendpointid}) — deleteServiceendpoint: Delete a serviceendpoint
- POST /serviceendpoints({serviceendpointid})/Microsoft.Dynamics.CRM.TriggerServiceEndpointCheck — triggerServiceEndpointCheckOnServiceendpoint: TriggerServiceEndpointCheck action

## serviceplan
- GET /serviceplans({serviceplanid}) — getServiceplan: Retrieve a serviceplan

## serviceplanappmodules
- GET /serviceplanappmodulesset — listServiceplanappmodulesset: List serviceplanappmodulesset

## serviceplancustomcontrol
- GET /serviceplancustomcontrolset — listServiceplancustomcontrolset: List serviceplancustomcontrolset
- POST /serviceplancustomcontrolset — createServiceplancustomcontrol: Create a serviceplancustomcontrol
- GET /serviceplancustomcontrolset({serviceplancustomcontrolid}) — getServiceplancustomcontrol: Retrieve a serviceplancustomcontrol
- PATCH /serviceplancustomcontrolset({serviceplancustomcontrolid}) — updateServiceplancustomcontrol: Update (or upsert) a serviceplancustomcontrol
- DELETE /serviceplancustomcontrolset({serviceplancustomcontrolid}) — deleteServiceplancustomcontrol: Delete a serviceplancustomcontrol

## serviceplanmapping
- GET /serviceplanmappings — listServiceplanmappings: List serviceplanmappings
- POST /serviceplanmappings — createServiceplanmapping: Create a serviceplanmapping
- GET /serviceplanmappings({serviceplanmappingid}) — getServiceplanmapping: Retrieve a serviceplanmapping
- PATCH /serviceplanmappings({serviceplanmappingid}) — updateServiceplanmapping: Update (or upsert) a serviceplanmapping
- DELETE /serviceplanmappings({serviceplanmappingid}) — deleteServiceplanmapping: Delete a serviceplanmapping

## sharedlinksetting
- GET /sharedlinksettings — listSharedlinksettings: List sharedlinksettings
- POST /sharedlinksettings — createSharedlinksetting: Create a sharedlinksetting
- GET /sharedlinksettings({sharedlinksettingid}) — getSharedlinksetting: Retrieve a sharedlinksetting
- PATCH /sharedlinksettings({sharedlinksettingid}) — updateSharedlinksetting: Update (or upsert) a sharedlinksetting
- DELETE /sharedlinksettings({sharedlinksettingid}) — deleteSharedlinksetting: Delete a sharedlinksetting

## sharedobject
- GET /sharedobjects — listSharedobjects: List sharedobjects
- POST /sharedobjects — createSharedobject: Create a sharedobject
- GET /sharedobjects({sharedobjectid}) — getSharedobject: Retrieve a sharedobject
- PATCH /sharedobjects({sharedobjectid}) — updateSharedobject: Update (or upsert) a sharedobject
- DELETE /sharedobjects({sharedobjectid}) — deleteSharedobject: Delete a sharedobject

## sharedworkspace
- GET /sharedworkspaces — listSharedworkspaces: List sharedworkspaces
- POST /sharedworkspaces — createSharedworkspace: Create a sharedworkspace
- GET /sharedworkspaces({sharedworkspaceid}) — getSharedworkspace: Retrieve a sharedworkspace
- PATCH /sharedworkspaces({sharedworkspaceid}) — updateSharedworkspace: Update (or upsert) a sharedworkspace
- DELETE /sharedworkspaces({sharedworkspaceid}) — deleteSharedworkspace: Delete a sharedworkspace

## sharedworkspaceaccesstoken2
- GET /sharedworkspaceaccesstoken2s — listSharedworkspaceaccesstoken2s: List sharedworkspaceaccesstoken2s
- POST /sharedworkspaceaccesstoken2s — createSharedworkspaceaccesstoken2: Create a sharedworkspaceaccesstoken2
- GET /sharedworkspaceaccesstoken2s({sharedworkspaceaccesstoken2id}) — getSharedworkspaceaccesstoken2: Retrieve a sharedworkspaceaccesstoken2
- PATCH /sharedworkspaceaccesstoken2s({sharedworkspaceaccesstoken2id}) — updateSharedworkspaceaccesstoken2: Update (or upsert) a sharedworkspaceaccesstoken2
- DELETE /sharedworkspaceaccesstoken2s({sharedworkspaceaccesstoken2id}) — deleteSharedworkspaceaccesstoken2: Delete a sharedworkspaceaccesstoken2

## sharedworkspacepool
- GET /sharedworkspacepools — listSharedworkspacepools: List sharedworkspacepools
- POST /sharedworkspacepools — createSharedworkspacepool: Create a sharedworkspacepool
- GET /sharedworkspacepools({sharedworkspacepoolid}) — getSharedworkspacepool: Retrieve a sharedworkspacepool
- PATCH /sharedworkspacepools({sharedworkspacepoolid}) — updateSharedworkspacepool: Update (or upsert) a sharedworkspacepool
- DELETE /sharedworkspacepools({sharedworkspacepoolid}) — deleteSharedworkspacepool: Delete a sharedworkspacepool

## sharepointdocumentlocation
- GET /sharepointdocumentlocations — listSharepointdocumentlocations: List sharepointdocumentlocations
- POST /sharepointdocumentlocations — createSharepointdocumentlocation: Create a sharepointdocumentlocation
- GET /sharepointdocumentlocations({sharepointdocumentlocationid}) — getSharepointdocumentlocation: Retrieve a sharepointdocumentlocation
- PATCH /sharepointdocumentlocations({sharepointdocumentlocationid}) — updateSharepointdocumentlocation: Update (or upsert) a sharepointdocumentlocation
- DELETE /sharepointdocumentlocations({sharepointdocumentlocationid}) — deleteSharepointdocumentlocation: Delete a sharepointdocumentlocation
- GET /sharepointdocumentlocations({sharepointdocumentlocationid})/Microsoft.Dynamics.CRM.RetrieveAbsoluteAndSiteCollectionUrl() — retrieveAbsoluteAndSiteCollectionUrlOnSharepointdocumentlocation: RetrieveAbsoluteAndSiteCollectionUrl function

## sharepointmanagedidentity
- GET /sharepointmanagedidentities — listSharepointmanagedidentities: List sharepointmanagedidentities
- POST /sharepointmanagedidentities — createSharepointmanagedidentity: Create a sharepointmanagedidentity
- GET /sharepointmanagedidentities({sharepointmanagedidentityid}) — getSharepointmanagedidentity: Retrieve a sharepointmanagedidentity
- PATCH /sharepointmanagedidentities({sharepointmanagedidentityid}) — updateSharepointmanagedidentity: Update (or upsert) a sharepointmanagedidentity
- DELETE /sharepointmanagedidentities({sharepointmanagedidentityid}) — deleteSharepointmanagedidentity: Delete a sharepointmanagedidentity

## sharepointsite
- GET /sharepointsites — listSharepointsites: List sharepointsites
- POST /sharepointsites — createSharepointsite: Create a sharepointsite
- GET /sharepointsites({sharepointsiteid}) — getSharepointsite: Retrieve a sharepointsite
- PATCH /sharepointsites({sharepointsiteid}) — updateSharepointsite: Update (or upsert) a sharepointsite
- DELETE /sharepointsites({sharepointsiteid}) — deleteSharepointsite: Delete a sharepointsite
- GET /sharepointsites({sharepointsiteid})/Microsoft.Dynamics.CRM.RetrieveAbsoluteAndSiteCollectionUrl() — retrieveAbsoluteAndSiteCollectionUrlOnSharepointsite: RetrieveAbsoluteAndSiteCollectionUrl function

## sideloadedaiplugin
- GET /sideloadedaiplugins — listSideloadedaiplugins: List sideloadedaiplugins
- POST /sideloadedaiplugins — createSideloadedaiplugin: Create a sideloadedaiplugin
- GET /sideloadedaiplugins({sideloadedaipluginid}) — getSideloadedaiplugin: Retrieve a sideloadedaiplugin
- PATCH /sideloadedaiplugins({sideloadedaipluginid}) — updateSideloadedaiplugin: Update (or upsert) a sideloadedaiplugin
- DELETE /sideloadedaiplugins({sideloadedaipluginid}) — deleteSideloadedaiplugin: Delete a sideloadedaiplugin

## signal
- GET /signals — listSignals: List signals
- POST /signals — createSignal: Create a signal
- GET /signals({signalid}) — getSignal: Retrieve a signal
- PATCH /signals({signalid}) — updateSignal: Update (or upsert) a signal
- DELETE /signals({signalid}) — deleteSignal: Delete a signal

## site
- GET /sites — listSites: List sites
- POST /sites — createSite: Create a site
- GET /sites({siteid}) — getSite: Retrieve a site
- PATCH /sites({siteid}) — updateSite: Update (or upsert) a site
- DELETE /sites({siteid}) — deleteSite: Delete a site

## sitemap
- GET /sitemaps — listSitemaps: List sitemaps
- POST /sitemaps — createSitemap: Create a sitemap
- GET /sitemaps({sitemapid}) — getSitemap: Retrieve a sitemap
- PATCH /sitemaps({sitemapid}) — updateSitemap: Update (or upsert) a sitemap
- DELETE /sitemaps({sitemapid}) — deleteSitemap: Delete a sitemap
- GET /sitemaps({sitemapid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnSitemap: RetrieveUnpublished function
- GET /sitemaps/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnSitemap: RetrieveUnpublishedMultiple function

## skill
- GET /skills — listSkills: List skills
- POST /skills — createSkill: Create a skill
- GET /skills({skillid}) — getSkill: Retrieve a skill
- PATCH /skills({skillid}) — updateSkill: Update (or upsert) a skill
- DELETE /skills({skillid}) — deleteSkill: Delete a skill

## skilldvtablesearch
- GET /skilldvtablesearchset — listSkilldvtablesearchset: List skilldvtablesearchset

## skillmetadata
- GET /skillmetadatas — listSkillmetadatas: List skillmetadatas
- POST /skillmetadatas — createSkillmetadata: Create a skillmetadata
- GET /skillmetadatas({skillmetadataid}) — getSkillmetadata: Retrieve a skillmetadata
- PATCH /skillmetadatas({skillmetadataid}) — updateSkillmetadata: Update (or upsert) a skillmetadata
- DELETE /skillmetadatas({skillmetadataid}) — deleteSkillmetadata: Delete a skillmetadata

## skillresource
- GET /skillresources — listSkillresources: List skillresources
- POST /skillresources — createSkillresource: Create a skillresource
- GET /skillresources({skillresourceid}) — getSkillresource: Retrieve a skillresource
- PATCH /skillresources({skillresourceid}) — updateSkillresource: Update (or upsert) a skillresource
- DELETE /skillresources({skillresourceid}) — deleteSkillresource: Delete a skillresource

## skillrolemapping
- GET /skillrolemappings — listSkillrolemappings: List skillrolemappings
- POST /skillrolemappings — createSkillrolemapping: Create a skillrolemapping
- GET /skillrolemappings({skillrolemappingid}) — getSkillrolemapping: Retrieve a skillrolemapping
- PATCH /skillrolemappings({skillrolemappingid}) — updateSkillrolemapping: Update (or upsert) a skillrolemapping
- DELETE /skillrolemappings({skillrolemappingid}) — deleteSkillrolemapping: Delete a skillrolemapping

## sla
- GET /slas — listSlas: List slas
- POST /slas — createSla: Create a sla
- GET /slas({slaid}) — getSla: Retrieve a sla
- PATCH /slas({slaid}) — updateSla: Update (or upsert) a sla
- DELETE /slas({slaid}) — deleteSla: Delete a sla

## slaitem
- GET /slaitems — listSlaitems: List slaitems
- POST /slaitems — createSlaitem: Create a slaitem
- GET /slaitems({slaitemid}) — getSlaitem: Retrieve a slaitem
- PATCH /slaitems({slaitemid}) — updateSlaitem: Update (or upsert) a slaitem
- DELETE /slaitems({slaitemid}) — deleteSlaitem: Delete a slaitem

## slakpiinstance
- GET /slakpiinstances — listSlakpiinstances: List slakpiinstances
- POST /slakpiinstances — createSlakpiinstance: Create a slakpiinstance
- GET /slakpiinstances({slakpiinstanceid}) — getSlakpiinstance: Retrieve a slakpiinstance
- PATCH /slakpiinstances({slakpiinstanceid}) — updateSlakpiinstance: Update (or upsert) a slakpiinstance
- DELETE /slakpiinstances({slakpiinstanceid}) — deleteSlakpiinstance: Delete a slakpiinstance

## socialactivity
- GET /socialactivities — listSocialactivities: List socialactivities
- POST /socialactivities — createSocialactivity: Create a socialactivity
- GET /socialactivities({activityid}) — getSocialactivity: Retrieve a socialactivity
- PATCH /socialactivities({activityid}) — updateSocialactivity: Update (or upsert) a socialactivity
- DELETE /socialactivities({activityid}) — deleteSocialactivity: Delete a socialactivity

## socialprofile
- GET /socialprofiles — listSocialprofiles: List socialprofiles
- POST /socialprofiles — createSocialprofile: Create a socialprofile
- GET /socialprofiles({socialprofileid}) — getSocialprofile: Retrieve a socialprofile
- PATCH /socialprofiles({socialprofileid}) — updateSocialprofile: Update (or upsert) a socialprofile
- DELETE /socialprofiles({socialprofileid}) — deleteSocialprofile: Delete a socialprofile
- POST /socialprofiles/Microsoft.Dynamics.CRM.GenerateSocialProfile — generateSocialProfileOnSocialprofile: GenerateSocialProfile action

## solution
- GET /solutions — listSolutions: List solutions
- POST /solutions — createSolution: Create a solution
- GET /solutions({solutionid}) — getSolution: Retrieve a solution
- PATCH /solutions({solutionid}) — updateSolution: Update (or upsert) a solution
- DELETE /solutions({solutionid}) — deleteSolution: Delete a solution
- POST /solutions/Microsoft.Dynamics.CRM.ExportTranslation — exportTranslationOnSolution: ExportTranslation action

## solutioncomponent
- GET /solutioncomponents — listSolutioncomponents: List solutioncomponents
- GET /solutioncomponents({solutioncomponentid}) — getSolutioncomponent: Retrieve a solutioncomponent

## solutioncomponentattributeconfiguration
- GET /solutioncomponentattributeconfigurations — listSolutioncomponentattributeconfigurations: List solutioncomponentattributeconfigurations
- POST /solutioncomponentattributeconfigurations — createSolutioncomponentattributeconfiguration: Create a solutioncomponentattributeconfiguration
- GET /solutioncomponentattributeconfigurations({solutioncomponentattributeconfigurationid}) — getSolutioncomponentattributeconfiguration: Retrieve a solutioncomponentattributeconfiguration
- PATCH /solutioncomponentattributeconfigurations({solutioncomponentattributeconfigurationid}) — updateSolutioncomponentattributeconfiguration: Update (or upsert) a solutioncomponentattributeconfiguration
- DELETE /solutioncomponentattributeconfigurations({solutioncomponentattributeconfigurationid}) — deleteSolutioncomponentattributeconfiguration: Delete a solutioncomponentattributeconfiguration

## solutioncomponentbatchconfiguration
- GET /solutioncomponentbatchconfigurations — listSolutioncomponentbatchconfigurations: List solutioncomponentbatchconfigurations
- POST /solutioncomponentbatchconfigurations — createSolutioncomponentbatchconfiguration: Create a solutioncomponentbatchconfiguration
- GET /solutioncomponentbatchconfigurations({solutioncomponentbatchconfigurationid}) — getSolutioncomponentbatchconfiguration: Retrieve a solutioncomponentbatchconfiguration
- PATCH /solutioncomponentbatchconfigurations({solutioncomponentbatchconfigurationid}) — updateSolutioncomponentbatchconfiguration: Update (or upsert) a solutioncomponentbatchconfiguration
- DELETE /solutioncomponentbatchconfigurations({solutioncomponentbatchconfigurationid}) — deleteSolutioncomponentbatchconfiguration: Delete a solutioncomponentbatchconfiguration

## solutioncomponentconfiguration
- GET /solutioncomponentconfigurations — listSolutioncomponentconfigurations: List solutioncomponentconfigurations
- POST /solutioncomponentconfigurations — createSolutioncomponentconfiguration: Create a solutioncomponentconfiguration
- GET /solutioncomponentconfigurations({solutioncomponentconfigurationid}) — getSolutioncomponentconfiguration: Retrieve a solutioncomponentconfiguration
- PATCH /solutioncomponentconfigurations({solutioncomponentconfigurationid}) — updateSolutioncomponentconfiguration: Update (or upsert) a solutioncomponentconfiguration
- DELETE /solutioncomponentconfigurations({solutioncomponentconfigurationid}) — deleteSolutioncomponentconfiguration: Delete a solutioncomponentconfiguration

## solutioncomponentrelationshipconfiguration
- GET /solutioncomponentrelationshipconfigurations — listSolutioncomponentrelationshipconfigurations: List solutioncomponentrelationshipconfigurations
- POST /solutioncomponentrelationshipconfigurations — createSolutioncomponentrelationshipconfiguration: Create a solutioncomponentrelationshipconfiguration
- GET /solutioncomponentrelationshipconfigurations({solutioncomponentrelationshipconfigurationid}) — getSolutioncomponentrelationshipconfiguration: Retrieve a solutioncomponentrelationshipconfiguration
- PATCH /solutioncomponentrelationshipconfigurations({solutioncomponentrelationshipconfigurationid}) — updateSolutioncomponentrelationshipconfiguration: Update (or upsert) a solutioncomponentrelationshipconfiguration
- DELETE /solutioncomponentrelationshipconfigurations({solutioncomponentrelationshipconfigurationid}) — deleteSolutioncomponentrelationshipconfiguration: Delete a solutioncomponentrelationshipconfiguration

## solutionhistorydata
- GET /solutionhistories — listSolutionhistories: List solutionhistories

## sourcecontrolbranchconfiguration
- GET /sourcecontrolbranchconfigurations — listSourcecontrolbranchconfigurations: List sourcecontrolbranchconfigurations
- POST /sourcecontrolbranchconfigurations — createSourcecontrolbranchconfiguration: Create a sourcecontrolbranchconfiguration
- GET /sourcecontrolbranchconfigurations({sourcecontrolbranchconfigurationid}) — getSourcecontrolbranchconfiguration: Retrieve a sourcecontrolbranchconfiguration
- PATCH /sourcecontrolbranchconfigurations({sourcecontrolbranchconfigurationid}) — updateSourcecontrolbranchconfiguration: Update (or upsert) a sourcecontrolbranchconfiguration
- DELETE /sourcecontrolbranchconfigurations({sourcecontrolbranchconfigurationid}) — deleteSourcecontrolbranchconfiguration: Delete a sourcecontrolbranchconfiguration

## sourcecontrolcomponent
- GET /sourcecontrolcomponents — listSourcecontrolcomponents: List sourcecontrolcomponents
- POST /sourcecontrolcomponents — createSourcecontrolcomponent: Create a sourcecontrolcomponent
- GET /sourcecontrolcomponents({sourcecontrolcomponentid}) — getSourcecontrolcomponent: Retrieve a sourcecontrolcomponent
- PATCH /sourcecontrolcomponents({sourcecontrolcomponentid}) — updateSourcecontrolcomponent: Update (or upsert) a sourcecontrolcomponent
- DELETE /sourcecontrolcomponents({sourcecontrolcomponentid}) — deleteSourcecontrolcomponent: Delete a sourcecontrolcomponent

## sourcecontrolcomponentpayload
- GET /sourcecontrolcomponentpayloads — listSourcecontrolcomponentpayloads: List sourcecontrolcomponentpayloads
- POST /sourcecontrolcomponentpayloads — createSourcecontrolcomponentpayload: Create a sourcecontrolcomponentpayload
- GET /sourcecontrolcomponentpayloads({sourcecontrolcomponentpayloadid}) — getSourcecontrolcomponentpayload: Retrieve a sourcecontrolcomponentpayload
- PATCH /sourcecontrolcomponentpayloads({sourcecontrolcomponentpayloadid}) — updateSourcecontrolcomponentpayload: Update (or upsert) a sourcecontrolcomponentpayload
- DELETE /sourcecontrolcomponentpayloads({sourcecontrolcomponentpayloadid}) — deleteSourcecontrolcomponentpayload: Delete a sourcecontrolcomponentpayload

## sourcecontrolconfiguration
- GET /sourcecontrolconfigurations — listSourcecontrolconfigurations: List sourcecontrolconfigurations
- POST /sourcecontrolconfigurations — createSourcecontrolconfiguration: Create a sourcecontrolconfiguration
- GET /sourcecontrolconfigurations({sourcecontrolconfigurationid}) — getSourcecontrolconfiguration: Retrieve a sourcecontrolconfiguration
- PATCH /sourcecontrolconfigurations({sourcecontrolconfigurationid}) — updateSourcecontrolconfiguration: Update (or upsert) a sourcecontrolconfiguration
- DELETE /sourcecontrolconfigurations({sourcecontrolconfigurationid}) — deleteSourcecontrolconfiguration: Delete a sourcecontrolconfiguration

## sourcecontroloperationstatus
- GET /sourcecontroloperationstatuses — listSourcecontroloperationstatuses: List sourcecontroloperationstatuses
- POST /sourcecontroloperationstatuses — createSourcecontroloperationstatus: Create a sourcecontroloperationstatus
- GET /sourcecontroloperationstatuses({sourcecontroloperationstatusid}) — getSourcecontroloperationstatus: Retrieve a sourcecontroloperationstatus
- PATCH /sourcecontroloperationstatuses({sourcecontroloperationstatusid}) — updateSourcecontroloperationstatus: Update (or upsert) a sourcecontroloperationstatus
- DELETE /sourcecontroloperationstatuses({sourcecontroloperationstatusid}) — deleteSourcecontroloperationstatus: Delete a sourcecontroloperationstatus

## sourcecontroloperationtracking
- GET /sourcecontroloperationtrackings — listSourcecontroloperationtrackings: List sourcecontroloperationtrackings
- POST /sourcecontroloperationtrackings — createSourcecontroloperationtracking: Create a sourcecontroloperationtracking
- GET /sourcecontroloperationtrackings({sourcecontroloperationtrackingid}) — getSourcecontroloperationtracking: Retrieve a sourcecontroloperationtracking
- PATCH /sourcecontroloperationtrackings({sourcecontroloperationtrackingid}) — updateSourcecontroloperationtracking: Update (or upsert) a sourcecontroloperationtracking
- DELETE /sourcecontroloperationtrackings({sourcecontroloperationtrackingid}) — deleteSourcecontroloperationtracking: Delete a sourcecontroloperationtracking

## stagedentity
- GET /stagedentities — listStagedentities: List stagedentities
- POST /stagedentities — createStagedentity: Create a stagedentity
- GET /stagedentities({stagedentityid}) — getStagedentity: Retrieve a stagedentity
- PATCH /stagedentities({stagedentityid}) — updateStagedentity: Update (or upsert) a stagedentity
- DELETE /stagedentities({stagedentityid}) — deleteStagedentity: Delete a stagedentity

## stagedentityattribute
- GET /stagedentityattributes — listStagedentityattributes: List stagedentityattributes
- POST /stagedentityattributes — createStagedentityattribute: Create a stagedentityattribute
- GET /stagedentityattributes({stagedentityattributeid}) — getStagedentityattribute: Retrieve a stagedentityattribute
- PATCH /stagedentityattributes({stagedentityattributeid}) — updateStagedentityattribute: Update (or upsert) a stagedentityattribute
- DELETE /stagedentityattributes({stagedentityattributeid}) — deleteStagedentityattribute: Delete a stagedentityattribute

## stagedmetadataasyncoperation
- GET /stagedmetadataasyncoperations — listStagedmetadataasyncoperations: List stagedmetadataasyncoperations
- POST /stagedmetadataasyncoperations — createStagedmetadataasyncoperation: Create a stagedmetadataasyncoperation
- GET /stagedmetadataasyncoperations({stagedmetadataasyncoperationid}) — getStagedmetadataasyncoperation: Retrieve a stagedmetadataasyncoperation
- PATCH /stagedmetadataasyncoperations({stagedmetadataasyncoperationid}) — updateStagedmetadataasyncoperation: Update (or upsert) a stagedmetadataasyncoperation
- DELETE /stagedmetadataasyncoperations({stagedmetadataasyncoperationid}) — deleteStagedmetadataasyncoperation: Delete a stagedmetadataasyncoperation

## stagedsourcecontrolcomponent
- GET /stagedsourcecontrolcomponents — listStagedsourcecontrolcomponents: List stagedsourcecontrolcomponents
- POST /stagedsourcecontrolcomponents — createStagedsourcecontrolcomponent: Create a stagedsourcecontrolcomponent
- GET /stagedsourcecontrolcomponents({stagedsourcecontrolcomponentid}) — getStagedsourcecontrolcomponent: Retrieve a stagedsourcecontrolcomponent
- PATCH /stagedsourcecontrolcomponents({stagedsourcecontrolcomponentid}) — updateStagedsourcecontrolcomponent: Update (or upsert) a stagedsourcecontrolcomponent
- DELETE /stagedsourcecontrolcomponents({stagedsourcecontrolcomponentid}) — deleteStagedsourcecontrolcomponent: Delete a stagedsourcecontrolcomponent

## stagesolutionupload
- GET /stagesolutionuploads — listStagesolutionuploads: List stagesolutionuploads
- POST /stagesolutionuploads — createStagesolutionupload: Create a stagesolutionupload
- GET /stagesolutionuploads({stagesolutionuploadid}) — getStagesolutionupload: Retrieve a stagesolutionupload
- PATCH /stagesolutionuploads({stagesolutionuploadid}) — updateStagesolutionupload: Update (or upsert) a stagesolutionupload
- DELETE /stagesolutionuploads({stagesolutionuploadid}) — deleteStagesolutionupload: Delete a stagesolutionupload

## subject
- GET /subjects — listSubjects: List subjects
- POST /subjects — createSubject: Create a subject
- GET /subjects({subjectid}) — getSubject: Retrieve a subject
- PATCH /subjects({subjectid}) — updateSubject: Update (or upsert) a subject
- DELETE /subjects({subjectid}) — deleteSubject: Delete a subject
- GET /subjects({subjectid})/Microsoft.Dynamics.CRM.RetrieveByTopIncidentSubjectKbArticle() — retrieveByTopIncidentSubjectKbArticleOnSubject: RetrieveByTopIncidentSubjectKbArticle function

## synapsedatabase
- GET /synapsedatabases — listSynapsedatabases: List synapsedatabases
- POST /synapsedatabases — createSynapsedatabase: Create a synapsedatabase
- GET /synapsedatabases({synapsedatabaseid}) — getSynapsedatabase: Retrieve a synapsedatabase
- PATCH /synapsedatabases({synapsedatabaseid}) — updateSynapsedatabase: Update (or upsert) a synapsedatabase
- DELETE /synapsedatabases({synapsedatabaseid}) — deleteSynapsedatabase: Delete a synapsedatabase

## synapselinkexternaltablestate
- GET /synapselinkexternaltablestates — listSynapselinkexternaltablestates: List synapselinkexternaltablestates
- POST /synapselinkexternaltablestates — createSynapselinkexternaltablestate: Create a synapselinkexternaltablestate
- GET /synapselinkexternaltablestates({synapselinkexternaltablestateid}) — getSynapselinkexternaltablestate: Retrieve a synapselinkexternaltablestate
- PATCH /synapselinkexternaltablestates({synapselinkexternaltablestateid}) — updateSynapselinkexternaltablestate: Update (or upsert) a synapselinkexternaltablestate
- DELETE /synapselinkexternaltablestates({synapselinkexternaltablestateid}) — deleteSynapselinkexternaltablestate: Delete a synapselinkexternaltablestate

## synapselinkprofile
- GET /synapselinkprofiles — listSynapselinkprofiles: List synapselinkprofiles
- POST /synapselinkprofiles — createSynapselinkprofile: Create a synapselinkprofile
- GET /synapselinkprofiles({synapselinkprofileid}) — getSynapselinkprofile: Retrieve a synapselinkprofile
- PATCH /synapselinkprofiles({synapselinkprofileid}) — updateSynapselinkprofile: Update (or upsert) a synapselinkprofile
- DELETE /synapselinkprofiles({synapselinkprofileid}) — deleteSynapselinkprofile: Delete a synapselinkprofile

## synapselinkprofileentity
- GET /synapselinkprofileentities — listSynapselinkprofileentities: List synapselinkprofileentities
- POST /synapselinkprofileentities — createSynapselinkprofileentity: Create a synapselinkprofileentity
- GET /synapselinkprofileentities({synapselinkprofileentityid}) — getSynapselinkprofileentity: Retrieve a synapselinkprofileentity
- PATCH /synapselinkprofileentities({synapselinkprofileentityid}) — updateSynapselinkprofileentity: Update (or upsert) a synapselinkprofileentity
- DELETE /synapselinkprofileentities({synapselinkprofileentityid}) — deleteSynapselinkprofileentity: Delete a synapselinkprofileentity

## synapselinkprofileentitystate
- GET /synapselinkprofileentitystates — listSynapselinkprofileentitystates: List synapselinkprofileentitystates
- POST /synapselinkprofileentitystates — createSynapselinkprofileentitystate: Create a synapselinkprofileentitystate
- GET /synapselinkprofileentitystates({synapselinkprofileentitystateid}) — getSynapselinkprofileentitystate: Retrieve a synapselinkprofileentitystate
- PATCH /synapselinkprofileentitystates({synapselinkprofileentitystateid}) — updateSynapselinkprofileentitystate: Update (or upsert) a synapselinkprofileentitystate
- DELETE /synapselinkprofileentitystates({synapselinkprofileentitystateid}) — deleteSynapselinkprofileentitystate: Delete a synapselinkprofileentitystate

## synapselinkschedule
- GET /synapselinkschedules — listSynapselinkschedules: List synapselinkschedules
- POST /synapselinkschedules — createSynapselinkschedule: Create a synapselinkschedule
- GET /synapselinkschedules({synapselinkscheduleid}) — getSynapselinkschedule: Retrieve a synapselinkschedule
- PATCH /synapselinkschedules({synapselinkscheduleid}) — updateSynapselinkschedule: Update (or upsert) a synapselinkschedule
- DELETE /synapselinkschedules({synapselinkscheduleid}) — deleteSynapselinkschedule: Delete a synapselinkschedule

## syncerror
- GET /syncerrors — listSyncerrors: List syncerrors
- POST /syncerrors — createSyncerror: Create a syncerror
- GET /syncerrors({syncerrorid}) — getSyncerror: Retrieve a syncerror
- PATCH /syncerrors({syncerrorid}) — updateSyncerror: Update (or upsert) a syncerror
- DELETE /syncerrors({syncerrorid}) — deleteSyncerror: Delete a syncerror

## systemform
- GET /systemforms — listSystemforms: List systemforms
- POST /systemforms — createSystemform: Create a systemform
- GET /systemforms({formid}) — getSystemform: Retrieve a systemform
- PATCH /systemforms({formid}) — updateSystemform: Update (or upsert) a systemform
- DELETE /systemforms({formid}) — deleteSystemform: Delete a systemform
- POST /systemforms({formid})/Microsoft.Dynamics.CRM.CopySystemForm — copySystemFormOnSystemform: CopySystemForm action
- GET /systemforms/Microsoft.Dynamics.CRM.RetrieveFilteredForms(EntityLogicalName=@EntityLogicalName,FormType=@FormType,User=@User) — retrieveFilteredFormsOnSystemform: RetrieveFilteredForms function
- GET /systemforms({formid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnSystemform: RetrieveUnpublished function
- GET /systemforms/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnSystemform: RetrieveUnpublishedMultiple function

## systemuser
- GET /systemusers — listSystemusers: List systemusers
- POST /systemusers — createSystemuser: Create a systemuser
- GET /systemusers({ownerid}) — getSystemuser: Retrieve a systemuser
- PATCH /systemusers({ownerid}) — updateSystemuser: Update (or upsert) a systemuser
- DELETE /systemusers({ownerid}) — deleteSystemuser: Delete a systemuser
- POST /systemusers({ownerid})/Microsoft.Dynamics.CRM.AddUserToRecordTeam — addUserToRecordTeamOnSystemuser: AddUserToRecordTeam action
- POST /systemusers({ownerid})/Microsoft.Dynamics.CRM.InstantiateFilters — instantiateFiltersOnSystemuser: InstantiateFilters action
- POST /systemusers({ownerid})/Microsoft.Dynamics.CRM.ReassignObjectsSystemUser — reassignObjectsSystemUserOnSystemuser: ReassignObjectsSystemUser action
- POST /systemusers({ownerid})/Microsoft.Dynamics.CRM.RemoveUserFromRecordTeam — removeUserFromRecordTeamOnSystemuser: RemoveUserFromRecordTeam action
- POST /systemusers({ownerid})/Microsoft.Dynamics.CRM.SetBusinessSystemUser — setBusinessSystemUserOnSystemuser: SetBusinessSystemUser action
- POST /systemusers({ownerid})/Microsoft.Dynamics.CRM.SetParentSystemUser — setParentSystemUserOnSystemuser: SetParentSystemUser action
- GET /systemusers({ownerid})/Microsoft.Dynamics.CRM.RetrieveAllChildUsersSystemUser() — retrieveAllChildUsersSystemUserOnSystemuser: RetrieveAllChildUsersSystemUser function
- GET /systemusers({ownerid})/Microsoft.Dynamics.CRM.RetrievePrincipalAccess(Target=@Target) — retrievePrincipalAccessOnSystemuser: RetrievePrincipalAccess function
- GET /systemusers({ownerid})/Microsoft.Dynamics.CRM.RetrievePrincipalAttributePrivileges() — retrievePrincipalAttributePrivilegesOnSystemuser: RetrievePrincipalAttributePrivileges function
- GET /systemusers({ownerid})/Microsoft.Dynamics.CRM.RetrievePrincipalSyncAttributeMappings() — retrievePrincipalSyncAttributeMappingsOnSystemuser: RetrievePrincipalSyncAttributeMappings function
- GET /systemusers({ownerid})/Microsoft.Dynamics.CRM.RetrieveUserApplicationLicenseAccess(ApplicationId=@ApplicationId) — retrieveUserApplicationLicenseAccessOnSystemuser: RetrieveUserApplicationLicenseAccess function
- GET /systemusers({ownerid})/Microsoft.Dynamics.CRM.RetrieveUserLicenseInfo() — retrieveUserLicenseInfoOnSystemuser: RetrieveUserLicenseInfo function
- GET /systemusers({ownerid})/Microsoft.Dynamics.CRM.RetrieveUserPrivilegeByPrivilegeId(PrivilegeId=@PrivilegeId,ExcludeTeamBasic=@ExcludeTeamBasic) — retrieveUserPrivilegeByPrivilegeIdOnSystemuser: RetrieveUserPrivilegeByPrivilegeId function
- GET /systemusers({ownerid})/Microsoft.Dynamics.CRM.RetrieveUserPrivilegeByPrivilegeName(PrivilegeName=@PrivilegeName,ExcludeTeamBasic=@ExcludeTeamBasic) — retrieveUserPrivilegeByPrivilegeNameOnSystemuser: RetrieveUserPrivilegeByPrivilegeName function
- GET /systemusers({ownerid})/Microsoft.Dynamics.CRM.RetrieveUserPrivileges() — retrieveUserPrivilegesOnSystemuser: RetrieveUserPrivileges function
- GET /systemusers({ownerid})/Microsoft.Dynamics.CRM.RetrieveUserQueues(IncludePublic=@IncludePublic) — retrieveUserQueuesOnSystemuser: RetrieveUserQueues function
- GET /systemusers({ownerid})/Microsoft.Dynamics.CRM.RetrieveUserSetOfPrivilegesByIds(PrivilegeIds=@PrivilegeIds,ExcludeTeamBasic=@ExcludeTeamBasic) — retrieveUserSetOfPrivilegesByIdsOnSystemuser: RetrieveUserSetOfPrivilegesByIds function
- GET /systemusers({ownerid})/Microsoft.Dynamics.CRM.RetrieveUserSetOfPrivilegesByNames(PrivilegeNames=@PrivilegeNames,ExcludeTeamBasic=@ExcludeTeamBasic) — retrieveUserSetOfPrivilegesByNamesOnSystemuser: RetrieveUserSetOfPrivilegesByNames function
- GET /systemusers({ownerid})/Microsoft.Dynamics.CRM.RetrieveUsersPrivilegesThroughTeams(ExcludeOrgDisabledPrivileges=@ExcludeOrgDisabledPrivileges,IncludeSetupUserFiltering=@IncludeSetupUserFiltering) — retrieveUsersPrivilegesThroughTeamsOnSystemuser: RetrieveUsersPrivilegesThroughTeams function

## tag
- GET /tags — listTags: List tags
- POST /tags — createTag: Create a tag
- GET /tags({tagid}) — getTag: Retrieve a tag
- PATCH /tags({tagid}) — updateTag: Update (or upsert) a tag
- DELETE /tags({tagid}) — deleteTag: Delete a tag

## taggedflowsession
- GET /taggedflowsessions — listTaggedflowsessions: List taggedflowsessions
- POST /taggedflowsessions — createTaggedflowsession: Create a taggedflowsession
- GET /taggedflowsessions({taggedflowsessionid}) — getTaggedflowsession: Retrieve a taggedflowsession
- PATCH /taggedflowsessions({taggedflowsessionid}) — updateTaggedflowsession: Update (or upsert) a taggedflowsession
- DELETE /taggedflowsessions({taggedflowsessionid}) — deleteTaggedflowsession: Delete a taggedflowsession

## taggedprocess
- GET /taggedprocesses — listTaggedprocesses: List taggedprocesses
- POST /taggedprocesses — createTaggedprocess: Create a taggedprocess
- GET /taggedprocesses({taggedprocessid}) — getTaggedprocess: Retrieve a taggedprocess
- PATCH /taggedprocesses({taggedprocessid}) — updateTaggedprocess: Update (or upsert) a taggedprocess
- DELETE /taggedprocesses({taggedprocessid}) — deleteTaggedprocess: Delete a taggedprocess

## task
- GET /tasks — listTasks: List tasks
- POST /tasks — createTask: Create a task
- GET /tasks({activityid}) — getTask: Retrieve a task
- PATCH /tasks({activityid}) — updateTask: Update (or upsert) a task
- DELETE /tasks({activityid}) — deleteTask: Delete a task

## team
- GET /teams — listTeams: List teams
- POST /teams — createTeam: Create a team
- GET /teams({ownerid}) — getTeam: Retrieve a team
- PATCH /teams({ownerid}) — updateTeam: Update (or upsert) a team
- DELETE /teams({ownerid}) — deleteTeam: Delete a team
- POST /teams({ownerid})/Microsoft.Dynamics.CRM.AddMembersTeam — addMembersTeamOnTeam: AddMembersTeam action
- POST /teams({ownerid})/Microsoft.Dynamics.CRM.ConvertOwnerTeamToAccessTeam — convertOwnerTeamToAccessTeamOnTeam: ConvertOwnerTeamToAccessTeam action
- POST /teams({ownerid})/Microsoft.Dynamics.CRM.RemoveMembersTeam — removeMembersTeamOnTeam: RemoveMembersTeam action
- POST /teams({ownerid})/Microsoft.Dynamics.CRM.SetParentTeam — setParentTeamOnTeam: SetParentTeam action
- POST /teams({ownerid})/Microsoft.Dynamics.CRM.SyncGroupMembersToTeam — syncGroupMembersToTeamOnTeam: SyncGroupMembersToTeam action
- GET /teams({ownerid})/Microsoft.Dynamics.CRM.RetrievePrincipalAccess(Target=@Target) — retrievePrincipalAccessOnTeam: RetrievePrincipalAccess function
- GET /teams({ownerid})/Microsoft.Dynamics.CRM.RetrievePrincipalAttributePrivileges() — retrievePrincipalAttributePrivilegesOnTeam: RetrievePrincipalAttributePrivileges function
- GET /teams({ownerid})/Microsoft.Dynamics.CRM.RetrievePrincipalSyncAttributeMappings() — retrievePrincipalSyncAttributeMappingsOnTeam: RetrievePrincipalSyncAttributeMappings function
- GET /teams({ownerid})/Microsoft.Dynamics.CRM.RetrieveTeamPrivileges() — retrieveTeamPrivilegesOnTeam: RetrieveTeamPrivileges function

## teamtemplate
- GET /teamtemplates — listTeamtemplates: List teamtemplates
- POST /teamtemplates — createTeamtemplate: Create a teamtemplate
- GET /teamtemplates({teamtemplateid}) — getTeamtemplate: Retrieve a teamtemplate
- PATCH /teamtemplates({teamtemplateid}) — updateTeamtemplate: Update (or upsert) a teamtemplate
- DELETE /teamtemplates({teamtemplateid}) — deleteTeamtemplate: Delete a teamtemplate

## template
- GET /templates — listTemplates: List templates
- POST /templates — createTemplate: Create a template
- GET /templates({templateid}) — getTemplate: Retrieve a template
- PATCH /templates({templateid}) — updateTemplate: Update (or upsert) a template
- DELETE /templates({templateid}) — deleteTemplate: Delete a template

## territory
- GET /territories — listTerritories: List territories
- POST /territories — createTerritory: Create a territory
- GET /territories({territoryid}) — getTerritory: Retrieve a territory
- PATCH /territories({territoryid}) — updateTerritory: Update (or upsert) a territory
- DELETE /territories({territoryid}) — deleteTerritory: Delete a territory

## textanalyticsentitymapping
- GET /textanalyticsentitymappings — listTextanalyticsentitymappings: List textanalyticsentitymappings
- POST /textanalyticsentitymappings — createTextanalyticsentitymapping: Create a textanalyticsentitymapping
- GET /textanalyticsentitymappings({textanalyticsentitymappingid}) — getTextanalyticsentitymapping: Retrieve a textanalyticsentitymapping
- PATCH /textanalyticsentitymappings({textanalyticsentitymappingid}) — updateTextanalyticsentitymapping: Update (or upsert) a textanalyticsentitymapping
- DELETE /textanalyticsentitymappings({textanalyticsentitymappingid}) — deleteTextanalyticsentitymapping: Delete a textanalyticsentitymapping

## textdatarecordsindexingstatus
- GET /textdatarecordsindexingstatuses — listTextdatarecordsindexingstatuses: List textdatarecordsindexingstatuses
- POST /textdatarecordsindexingstatuses — createTextdatarecordsindexingstatus: Create a textdatarecordsindexingstatus
- GET /textdatarecordsindexingstatuses({textdatarecordsindexingstatusid}) — getTextdatarecordsindexingstatus: Retrieve a textdatarecordsindexingstatus
- PATCH /textdatarecordsindexingstatuses({textdatarecordsindexingstatusid}) — updateTextdatarecordsindexingstatus: Update (or upsert) a textdatarecordsindexingstatus
- DELETE /textdatarecordsindexingstatuses({textdatarecordsindexingstatusid}) — deleteTextdatarecordsindexingstatus: Delete a textdatarecordsindexingstatus

## theme
- GET /themes — listThemes: List themes
- POST /themes — createTheme: Create a theme
- GET /themes({themeid}) — getTheme: Retrieve a theme
- PATCH /themes({themeid}) — updateTheme: Update (or upsert) a theme
- DELETE /themes({themeid}) — deleteTheme: Delete a theme
- POST /themes({themeid})/Microsoft.Dynamics.CRM.PublishTheme — publishThemeOnTheme: PublishTheme action

## timezonedefinition
- GET /timezonedefinitions — listTimezonedefinitions: List timezonedefinitions
- GET /timezonedefinitions({timezonedefinitionid}) — getTimezonedefinition: Retrieve a timezonedefinition
- GET /timezonedefinitions/Microsoft.Dynamics.CRM.GetAllTimeZonesWithDisplayName(LocaleId=@LocaleId) — getAllTimeZonesWithDisplayNameOnTimezonedefinition: GetAllTimeZonesWithDisplayName function

## timezonelocalizedname
- GET /timezonelocalizednames — listTimezonelocalizednames: List timezonelocalizednames
- GET /timezonelocalizednames({timezonelocalizednameid}) — getTimezonelocalizedname: Retrieve a timezonelocalizedname

## timezonerule
- GET /timezonerules — listTimezonerules: List timezonerules
- GET /timezonerules({timezoneruleid}) — getTimezonerule: Retrieve a timezonerule

## tracelog
- GET /tracelogs — listTracelogs: List tracelogs
- POST /tracelogs — createTracelog: Create a tracelog
- GET /tracelogs({tracelogid}) — getTracelog: Retrieve a tracelog
- DELETE /tracelogs({tracelogid}) — deleteTracelog: Delete a tracelog

## trait
- GET /traits — listTraits: List traits
- POST /traits — createTrait: Create a trait
- GET /traits({traitid}) — getTrait: Retrieve a trait
- PATCH /traits({traitid}) — updateTrait: Update (or upsert) a trait
- DELETE /traits({traitid}) — deleteTrait: Delete a trait

## transactioncurrency
- GET /transactioncurrencies — listTransactioncurrencies: List transactioncurrencies
- POST /transactioncurrencies — createTransactioncurrency: Create a transactioncurrency
- GET /transactioncurrencies({transactioncurrencyid}) — getTransactioncurrency: Retrieve a transactioncurrency
- PATCH /transactioncurrencies({transactioncurrencyid}) — updateTransactioncurrency: Update (or upsert) a transactioncurrency
- DELETE /transactioncurrencies({transactioncurrencyid}) — deleteTransactioncurrency: Delete a transactioncurrency

## transformationmapping
- GET /transformationmappings — listTransformationmappings: List transformationmappings
- POST /transformationmappings — createTransformationmapping: Create a transformationmapping
- GET /transformationmappings({transformationmappingid}) — getTransformationmapping: Retrieve a transformationmapping
- DELETE /transformationmappings({transformationmappingid}) — deleteTransformationmapping: Delete a transformationmapping

## transformationparametermapping
- GET /transformationparametermappings — listTransformationparametermappings: List transformationparametermappings
- POST /transformationparametermappings — createTransformationparametermapping: Create a transformationparametermapping
- GET /transformationparametermappings({transformationparametermappingid}) — getTransformationparametermapping: Retrieve a transformationparametermapping
- DELETE /transformationparametermappings({transformationparametermappingid}) — deleteTransformationparametermapping: Delete a transformationparametermapping

## translationprocess
- GET /translationprocesses — listTranslationprocesses: List translationprocesses
- POST /translationprocesses — createTranslationprocess: Create a translationprocess
- GET /translationprocesses({businessprocessflowinstanceid}) — getTranslationprocess: Retrieve a translationprocess
- PATCH /translationprocesses({businessprocessflowinstanceid}) — updateTranslationprocess: Update (or upsert) a translationprocess
- DELETE /translationprocesses({businessprocessflowinstanceid}) — deleteTranslationprocess: Delete a translationprocess

## unstructuredfilesearchentity
- GET /unstructuredfilesearchentities — listUnstructuredfilesearchentities: List unstructuredfilesearchentities
- POST /unstructuredfilesearchentities — createUnstructuredfilesearchentity: Create an unstructuredfilesearchentity
- GET /unstructuredfilesearchentities({unstructuredfilesearchentityid}) — getUnstructuredfilesearchentity: Retrieve an unstructuredfilesearchentity
- PATCH /unstructuredfilesearchentities({unstructuredfilesearchentityid}) — updateUnstructuredfilesearchentity: Update (or upsert) an unstructuredfilesearchentity
- DELETE /unstructuredfilesearchentities({unstructuredfilesearchentityid}) — deleteUnstructuredfilesearchentity: Delete an unstructuredfilesearchentity

## unstructuredfilesearchrecord
- GET /unstructuredfilesearchrecords — listUnstructuredfilesearchrecords: List unstructuredfilesearchrecords
- POST /unstructuredfilesearchrecords — createUnstructuredfilesearchrecord: Create an unstructuredfilesearchrecord
- GET /unstructuredfilesearchrecords({unstructuredfilesearchrecordid}) — getUnstructuredfilesearchrecord: Retrieve an unstructuredfilesearchrecord
- PATCH /unstructuredfilesearchrecords({unstructuredfilesearchrecordid}) — updateUnstructuredfilesearchrecord: Update (or upsert) an unstructuredfilesearchrecord
- DELETE /unstructuredfilesearchrecords({unstructuredfilesearchrecordid}) — deleteUnstructuredfilesearchrecord: Delete an unstructuredfilesearchrecord

## uom
- GET /uoms — listUoms: List uoms
- POST /uoms — createUom: Create an uom
- GET /uoms({uomid}) — getUom: Retrieve an uom
- PATCH /uoms({uomid}) — updateUom: Update (or upsert) an uom
- DELETE /uoms({uomid}) — deleteUom: Delete an uom

## uomschedule
- GET /uomschedules — listUomschedules: List uomschedules
- POST /uomschedules — createUomschedule: Create an uomschedule
- GET /uomschedules({uomscheduleid}) — getUomschedule: Retrieve an uomschedule
- PATCH /uomschedules({uomscheduleid}) — updateUomschedule: Update (or upsert) an uomschedule
- DELETE /uomschedules({uomscheduleid}) — deleteUomschedule: Delete an uomschedule

## userform
- GET /userforms — listUserforms: List userforms
- POST /userforms — createUserform: Create an userform
- GET /userforms({userformid}) — getUserform: Retrieve an userform
- PATCH /userforms({userformid}) — updateUserform: Update (or upsert) an userform
- DELETE /userforms({userformid}) — deleteUserform: Delete an userform

## usermapping
- GET /usermappings — listUsermappings: List usermappings
- POST /usermappings — createUsermapping: Create an usermapping
- GET /usermappings({usermappingid}) — getUsermapping: Retrieve an usermapping
- PATCH /usermappings({usermappingid}) — updateUsermapping: Update (or upsert) an usermapping
- DELETE /usermappings({usermappingid}) — deleteUsermapping: Delete an usermapping

## userquery
- GET /userqueries — listUserqueries: List userqueries
- POST /userqueries — createUserquery: Create an userquery
- GET /userqueries({userqueryid}) — getUserquery: Retrieve an userquery
- PATCH /userqueries({userqueryid}) — updateUserquery: Update (or upsert) an userquery
- DELETE /userqueries({userqueryid}) — deleteUserquery: Delete an userquery

## userqueryvisualization
- GET /userqueryvisualizations — listUserqueryvisualizations: List userqueryvisualizations
- POST /userqueryvisualizations — createUserqueryvisualization: Create an userqueryvisualization
- GET /userqueryvisualizations({userqueryvisualizationid}) — getUserqueryvisualization: Retrieve an userqueryvisualization
- PATCH /userqueryvisualizations({userqueryvisualizationid}) — updateUserqueryvisualization: Update (or upsert) an userqueryvisualization
- DELETE /userqueryvisualizations({userqueryvisualizationid}) — deleteUserqueryvisualization: Delete an userqueryvisualization

## userrating
- GET /userratings — listUserratings: List userratings
- POST /userratings — createUserrating: Create an userrating
- GET /userratings({userratingid}) — getUserrating: Retrieve an userrating
- PATCH /userratings({userratingid}) — updateUserrating: Update (or upsert) an userrating
- DELETE /userratings({userratingid}) — deleteUserrating: Delete an userrating

## usersettings
- GET /usersettingscollection — listUsersettingscollection: List usersettingscollection
- GET /usersettingscollection({systemuserid}) — getUsersettings: Retrieve an usersettings
- PATCH /usersettingscollection({systemuserid}) — updateUsersettings: Update (or upsert) an usersettings

## viewasexamplequestion
- GET /viewasexamplequestions — listViewasexamplequestions: List viewasexamplequestions
- POST /viewasexamplequestions — createViewasexamplequestion: Create a viewasexamplequestion
- GET /viewasexamplequestions({viewasexamplequestionid}) — getViewasexamplequestion: Retrieve a viewasexamplequestion
- PATCH /viewasexamplequestions({viewasexamplequestionid}) — updateViewasexamplequestion: Update (or upsert) a viewasexamplequestion
- DELETE /viewasexamplequestions({viewasexamplequestionid}) — deleteViewasexamplequestion: Delete a viewasexamplequestion

## virtualentitymetadata
- GET /virtualentitymetadatas — listVirtualentitymetadatas: List virtualentitymetadatas
- POST /virtualentitymetadatas — createVirtualentitymetadata: Create a virtualentitymetadata
- GET /virtualentitymetadatas({virtualentitymetadataid}) — getVirtualentitymetadata: Retrieve a virtualentitymetadata
- PATCH /virtualentitymetadatas({virtualentitymetadataid}) — updateVirtualentitymetadata: Update (or upsert) a virtualentitymetadata
- DELETE /virtualentitymetadatas({virtualentitymetadataid}) — deleteVirtualentitymetadata: Delete a virtualentitymetadata

## virtualresourcegroupresource
- GET /virtualresourcegroupresources — listVirtualresourcegroupresources: List virtualresourcegroupresources
- POST /virtualresourcegroupresources — createVirtualresourcegroupresource: Create a virtualresourcegroupresource
- GET /virtualresourcegroupresources({virtualresourcegroupresourceid}) — getVirtualresourcegroupresource: Retrieve a virtualresourcegroupresource
- PATCH /virtualresourcegroupresources({virtualresourcegroupresourceid}) — updateVirtualresourcegroupresource: Update (or upsert) a virtualresourcegroupresource
- DELETE /virtualresourcegroupresources({virtualresourcegroupresourceid}) — deleteVirtualresourcegroupresource: Delete a virtualresourcegroupresource

## webresource
- GET /webresourceset — listWebresourceset: List webresourceset
- POST /webresourceset — createWebresource: Create a webresource
- GET /webresourceset({webresourceid}) — getWebresource: Retrieve a webresource
- PATCH /webresourceset({webresourceid}) — updateWebresource: Update (or upsert) a webresource
- DELETE /webresourceset({webresourceid}) — deleteWebresource: Delete a webresource
- GET /webresourceset({webresourceid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnWebresource: RetrieveUnpublished function
- GET /webresourceset/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnWebresource: RetrieveUnpublishedMultiple function

## workflow
- GET /workflows — listWorkflows: List workflows
- POST /workflows — createWorkflow: Create a workflow
- GET /workflows({workflowid}) — getWorkflow: Retrieve a workflow
- PATCH /workflows({workflowid}) — updateWorkflow: Update (or upsert) a workflow
- DELETE /workflows({workflowid}) — deleteWorkflow: Delete a workflow
- POST /workflows({workflowid})/Microsoft.Dynamics.CRM.AddRequiredDesktopFlowComponentsToSolutions — addRequiredDesktopFlowComponentsToSolutionsOnWorkflow: AddRequiredDesktopFlowComponentsToSolutions action
- POST /workflows({workflowid})/Microsoft.Dynamics.CRM.CancelAllCloudFlowRuns — cancelAllCloudFlowRunsOnWorkflow: CancelAllCloudFlowRuns action
- POST /workflows({workflowid})/Microsoft.Dynamics.CRM.CreateWorkflowFromTemplate — createWorkflowFromTemplateOnWorkflow: CreateWorkflowFromTemplate action
- POST /workflows({workflowid})/Microsoft.Dynamics.CRM.ExecuteWorkflow — executeWorkflowOnWorkflow: ExecuteWorkflow action
- POST /workflows({workflowid})/Microsoft.Dynamics.CRM.InitializeModernFlowFromAsyncWorkflow — initializeModernFlowFromAsyncWorkflowOnWorkflow: InitializeModernFlowFromAsyncWorkflow action
- POST /workflows({workflowid})/Microsoft.Dynamics.CRM.install — installOnWorkflow: install action
- POST /workflows({workflowid})/Microsoft.Dynamics.CRM.ListChildDesktopFlows — listChildDesktopFlowsOnWorkflow: ListChildDesktopFlows action
- POST /workflows({workflowid})/Microsoft.Dynamics.CRM.ListConnectionReferences — listConnectionReferencesOnWorkflow: ListConnectionReferences action
- POST /workflows({workflowid})/Microsoft.Dynamics.CRM.RunDesktopFlow — runDesktopFlowOnWorkflow: RunDesktopFlow action
- POST /workflows({workflowid})/Microsoft.Dynamics.CRM.SaveAsDesktopFlow — saveAsDesktopFlowOnWorkflow: SaveAsDesktopFlow action
- GET /workflows({workflowid})/Microsoft.Dynamics.CRM.RetrieveUnpublished() — retrieveUnpublishedOnWorkflow: RetrieveUnpublished function
- GET /workflows/Microsoft.Dynamics.CRM.RetrieveUnpublishedMultiple() — retrieveUnpublishedMultipleOnWorkflow: RetrieveUnpublishedMultiple function

## workflowbinary
- GET /workflowbinaries — listWorkflowbinaries: List workflowbinaries
- POST /workflowbinaries — createWorkflowbinary: Create a workflowbinary
- GET /workflowbinaries({workflowbinaryid}) — getWorkflowbinary: Retrieve a workflowbinary
- PATCH /workflowbinaries({workflowbinaryid}) — updateWorkflowbinary: Update (or upsert) a workflowbinary
- DELETE /workflowbinaries({workflowbinaryid}) — deleteWorkflowbinary: Delete a workflowbinary

## workflowcardconnections
- GET /workflowcardconnectionsset — listWorkflowcardconnectionsset: List workflowcardconnectionsset

## workflowlog
- GET /workflowlogs — listWorkflowlogs: List workflowlogs
- POST /workflowlogs — createWorkflowlog: Create a workflowlog
- GET /workflowlogs({workflowlogid}) — getWorkflowlog: Retrieve a workflowlog
- PATCH /workflowlogs({workflowlogid}) — updateWorkflowlog: Update (or upsert) a workflowlog
- DELETE /workflowlogs({workflowlogid}) — deleteWorkflowlog: Delete a workflowlog

## workflowmetadata
- GET /workflowmetadata — listWorkflowmetadata: List workflowmetadata
- POST /workflowmetadata — createWorkflowmetadata: Create a workflowmetadata
- GET /workflowmetadata({workflowmetadataid}) — getWorkflowmetadata: Retrieve a workflowmetadata
- PATCH /workflowmetadata({workflowmetadataid}) — updateWorkflowmetadata: Update (or upsert) a workflowmetadata
- DELETE /workflowmetadata({workflowmetadataid}) — deleteWorkflowmetadata: Delete a workflowmetadata

## workqueue
- GET /workqueues — listWorkqueues: List workqueues
- POST /workqueues — createWorkqueue: Create a workqueue
- GET /workqueues({workqueueid}) — getWorkqueue: Retrieve a workqueue
- PATCH /workqueues({workqueueid}) — updateWorkqueue: Update (or upsert) a workqueue
- DELETE /workqueues({workqueueid}) — deleteWorkqueue: Delete a workqueue
- POST /workqueues({workqueueid})/Microsoft.Dynamics.CRM.ClearWorkQueue — clearWorkQueueOnWorkqueue: ClearWorkQueue action
- POST /workqueues({workqueueid})/Microsoft.Dynamics.CRM.ComputeSlaWorkQueueItem — computeSlaWorkQueueItemOnWorkqueue: ComputeSlaWorkQueueItem action
- POST /workqueues({workqueueid})/Microsoft.Dynamics.CRM.Dequeue — dequeueOnWorkqueue: Dequeue action
- POST /workqueues({workqueueid})/Microsoft.Dynamics.CRM.EnqueueWorkQueueItem — enqueueWorkQueueItemOnWorkqueue: EnqueueWorkQueueItem action

## workqueueitem
- GET /workqueueitems — listWorkqueueitems: List workqueueitems
- POST /workqueueitems — createWorkqueueitem: Create a workqueueitem
- GET /workqueueitems({workqueueitemid}) — getWorkqueueitem: Retrieve a workqueueitem
- PATCH /workqueueitems({workqueueitemid}) — updateWorkqueueitem: Update (or upsert) a workqueueitem
- DELETE /workqueueitems({workqueueitemid}) — deleteWorkqueueitem: Delete a workqueueitem
- POST /workqueueitems({workqueueitemid})/Microsoft.Dynamics.CRM.AddWorkQueueItemProcessingHistoryEntry — addWorkQueueItemProcessingHistoryEntryOnWorkqueueitem: AddWorkQueueItemProcessingHistoryEntry action
