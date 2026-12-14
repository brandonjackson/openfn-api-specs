# Salesforce REST API (salesforce) v67.0

<!-- derived from openapi.json by `pnpm specs index salesforce` — do not edit by hand -->

base: https://{myDomain}.my.salesforce.com | auth: http/bearer, oauth2 (authorizationCode) | 1929 operations in 150 resources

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
- POST /services/oauth2/authorize — oauthAuthorizeHeadless: Request an authorization code headlessly (Headless Identity)
- POST /services/oauth2/introspect — oauthIntrospect: Introspect a token
- GET /services/oauth2/revoke — oauthRevokeGet: Revoke a token (GET)
- POST /services/oauth2/revoke — oauthRevoke: Revoke a token
- POST /services/oauth2/token — oauthToken: Request an OAuth access token
- GET /services/oauth2/userinfo — oauthUserInfo: Get the signed-in user's OpenID Connect claims
- POST /services/oauth2/userinfo — oauthUserInfoPost: Get the signed-in user's OpenID Connect claims (POST)
- GET /.well-known/auth-configuration — getAuthConfiguration: Get the authentication configuration
- GET /.well-known/openid-configuration — getOpenIdConfiguration: Get the OpenID Connect discovery document
- POST /services/oauth2/register — oauthRegisterClient: Register an OAuth client dynamically (OpenID Connect)
- GET /id/keys — getSalesforceKeys: Get the public keys Salesforce signs tokens with (JWKS)
- POST /services/auth/headless/forgot_password — headlessForgotPassword: Start or complete a headless password reset
- POST /services/auth/headless/init/passwordless/login — headlessInitPasswordlessLogin: Start a headless passwordless login
- POST /services/auth/headless/init/registration — headlessInitRegistration: Start a headless user registration

## Bulk API
- POST /services/async/{version}/job — createBulkJob: Create a Bulk API (1.0) job
- GET /services/async/{version}/job/{jobId} — getBulkJob: Get a Bulk API (1.0) job
- POST /services/async/{version}/job/{jobId} — updateBulkJob: Close or abort a Bulk API (1.0) job
- GET /services/async/{version}/job/{jobId}/batch — listBulkBatches: List every batch in a job
- POST /services/async/{version}/job/{jobId}/batch — createBulkBatch: Add a batch of records to a job
- GET /services/async/{version}/job/{jobId}/batch/{batchId} — getBulkBatch: Get information about a batch
- GET /services/async/{version}/job/{jobId}/batch/{batchId}/request — getBulkBatchRequest: Download the data a batch was created with
- GET /services/async/{version}/job/{jobId}/batch/{batchId}/result — getBulkBatchResults: Download a batch’s per-record results
- GET /services/async/{version}/job/{jobId}/batch/{batchId}/result/{resultId} — getBulkQueryBatchResult: Download one result set of a bulk query batch
- POST /services/async/{version}/job/{jobId}/spec — uploadBulkTransformationSpec: Upload a transformation spec that maps CSV columns to fields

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

## Chatter: Announcements
- GET /services/data/v{version}/chatter/announcements — connectGetAnnouncements: Announcements: GET
- POST /services/data/v{version}/chatter/announcements — connectPostAnnouncements: Announcements: POST
- HEAD /services/data/v{version}/chatter/announcements — connectHeadAnnouncements: Announcements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/announcements — connectGetAnnouncementsForCommunity: Announcements: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/announcements — connectPostAnnouncementsForCommunity: Announcements: POST (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/announcements — connectHeadAnnouncementsForCommunity: Announcements: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/announcements/{announcementId} — connectGetAnnouncement: Announcement: GET
- PATCH /services/data/v{version}/chatter/announcements/{announcementId} — connectPatchAnnouncement: Announcement: PATCH
- DELETE /services/data/v{version}/chatter/announcements/{announcementId} — connectDeleteAnnouncement: Announcement: DELETE
- HEAD /services/data/v{version}/chatter/announcements/{announcementId} — connectHeadAnnouncement: Announcement: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/announcements/{announcementId} — connectGetAnnouncementForCommunity: Announcement: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/announcements/{announcementId} — connectPatchAnnouncementForCommunity: Announcement: PATCH (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/chatter/announcements/{announcementId} — connectDeleteAnnouncementForCommunity: Announcement: DELETE (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/announcements/{announcementId} — connectHeadAnnouncementForCommunity: Announcement: HEAD (Experience Cloud site)

## Chatter: Chatter
- GET /services/data/v{version}/chatter — connectGetChatterDirectory: Chatter Directory: GET
- HEAD /services/data/v{version}/chatter — connectHeadChatterDirectory: Chatter Directory: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter — connectGetChatterDirectoryForCommunity: Chatter Directory: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter — connectHeadChatterDirectoryForCommunity: Chatter Directory: HEAD (Experience Cloud site)
- POST /services/data/v{version}/chatter/digests — connectPostChatterDigests: Chatter Digests: POST
- GET /services/data/v{version}/chatter/emojis — connectGetEmojis: Emojis: GET
- GET /services/data/v{version}/chatter/extensions — connectGetChatterExtensions: Chatter Extensions: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/extensions — connectGetChatterExtensionsForCommunity: Chatter Extensions: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/link-metadata — connectGetLinkMetadata: Link Metadata: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/link-metadata — connectGetLinkMetadataForCommunity: Link Metadata: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/streams — connectGetChatterFeedStreams: Chatter Feed Streams: GET
- POST /services/data/v{version}/chatter/streams — connectPostChatterFeedStreams: Chatter Feed Streams: POST
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/streams — connectGetChatterFeedStreamsForCommunity: Chatter Feed Streams: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/streams — connectPostChatterFeedStreamsForCommunity: Chatter Feed Streams: POST (Experience Cloud site)
- GET /services/data/v{version}/chatter/streams/{streamId} — connectGetChatterFeedStream: Chatter Feed Stream: GET
- PATCH /services/data/v{version}/chatter/streams/{streamId} — connectPatchChatterFeedStream: Chatter Feed Stream: PATCH
- DELETE /services/data/v{version}/chatter/streams/{streamId} — connectDeleteChatterFeedStream: Chatter Feed Stream: DELETE
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/streams/{streamId} — connectGetChatterFeedStreamForCommunity: Chatter Feed Stream: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/streams/{streamId} — connectPatchChatterFeedStreamForCommunity: Chatter Feed Stream: PATCH (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/chatter/streams/{streamId} — connectDeleteChatterFeedStreamForCommunity: Chatter Feed Stream: DELETE (Experience Cloud site)

## Chatter: Comments
- GET /services/data/v{version}/chatter/comments/{commentId} — connectGetComment: Comment: GET
- PATCH /services/data/v{version}/chatter/comments/{commentId} — connectPatchComment: Comment: PATCH
- DELETE /services/data/v{version}/chatter/comments/{commentId} — connectDeleteComment: Comment: DELETE
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId} — connectGetCommentForCommunity: Comment: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId} — connectPatchCommentForCommunity: Comment: PATCH (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId} — connectDeleteCommentForCommunity: Comment: DELETE (Experience Cloud site)
- GET /services/data/v{version}/chatter/comments/batch/{commentIds} — connectGetCommentsBatchGet: Comments, Batch Get: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/comments/batch/{commentIds} — connectGetCommentsBatchGetForCommunity: Comments, Batch Get: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/comments/{commentId}/capabilities/comments — connectGetCommentsCapabilityThreadedComments: Comments Capability, Threaded Comments: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId}/capabilities/comments — connectGetCommentsCapabilityThreadedCommentsForCommunity: Comments Capability, Threaded Comments: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/comments/{commentId}/capabilities/comments/items — connectGetCommentsCapabilityThreadedCommentsItems: Comments Capability, Threaded Comments Items: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId}/capabilities/comments/items — connectGetCommentsCapabilityThreadedCommentsItemsForCommunity: Comments Capability, Threaded Comments Items: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/comments/{commentId}/capabilities/edit/is-editable-by-me — connectGetCommentCapabilityEditability: Comment Capability, Editability: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId}/capabilities/edit/is-editable-by-me — connectGetCommentCapabilityEditabilityForCommunity: Comment Capability, Editability: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/comments/{commentId}/capabilities/status — connectGetCommentCapabilityStatus: Comment Capability, Status: GET
- PATCH /services/data/v{version}/chatter/comments/{commentId}/capabilities/status — connectPatchCommentCapabilityStatus: Comment Capability, Status: PATCH
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId}/capabilities/status — connectGetCommentCapabilityStatusForCommunity: Comment Capability, Status: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId}/capabilities/status — connectPatchCommentCapabilityStatusForCommunity: Comment Capability, Status: PATCH (Experience Cloud site)
- GET /services/data/v{version}/chatter/comments/{commentId}/capabilities/up-down-vote — connectGetCommentCapabilityUpvoteAndDownvote: Comment Capability, Upvote and Downvote: GET
- PATCH /services/data/v{version}/chatter/comments/{commentId}/capabilities/up-down-vote — connectPatchCommentCapabilityUpvoteAndDownvote: Comment Capability, Upvote and Downvote: PATCH
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId}/capabilities/up-down-vote — connectGetCommentCapabilityUpvoteAndDownvoteForCommunity: Comment Capability, Upvote and Downvote: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId}/capabilities/up-down-vote — connectPatchCommentCapabilityUpvoteAndDownvoteForCommunity: Comment Capability, Upvote and Downvote: PATCH (Experience Cloud site)
- GET /services/data/v{version}/chatter/comments/{commentId}/capabilities/up-down-vote/items — connectGetCommentCapabilityUpvoteAndDownvoteItems: Comment Capability, Upvote and Downvote Items: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId}/capabilities/up-down-vote/items — connectGetCommentCapabilityUpvoteAndDownvoteItemsForCommunity: Comment Capability, Upvote and Downvote Items: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/comments/{commentId}/capabilities/verified — connectGetCommentCapabilityVerified: Comment Capability, Verified: GET
- PATCH /services/data/v{version}/chatter/comments/{commentId}/capabilities/verified — connectPatchCommentCapabilityVerified: Comment Capability, Verified: PATCH
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId}/capabilities/verified — connectGetCommentCapabilityVerifiedForCommunity: Comment Capability, Verified: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId}/capabilities/verified — connectPatchCommentCapabilityVerifiedForCommunity: Comment Capability, Verified: PATCH (Experience Cloud site)
- GET /services/data/v{version}/chatter/comments/{commentId}/likes — connectGetCommentLikes: Comment Likes: GET
- POST /services/data/v{version}/chatter/comments/{commentId}/likes — connectPostCommentLikes: Comment Likes: POST
- PATCH /services/data/v{version}/chatter/comments/{commentId}/likes — connectPatchCommentLikes: Comment Likes: PATCH
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId}/likes — connectGetCommentLikesForCommunity: Comment Likes: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId}/likes — connectPostCommentLikesForCommunity: Comment Likes: POST (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId}/likes — connectPatchCommentLikesForCommunity: Comment Likes: PATCH (Experience Cloud site)
- GET /services/data/v{version}/chatter/comments/{commentId}/thread-context — connectGetThreadedComment: Threaded Comment: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId}/thread-context — connectGetThreadedCommentForCommunity: Threaded Comment: GET (Experience Cloud site)

## Chatter: Custom Recommendation Audience
- GET /services/data/v{version}/connect/recommendation-audiences — connectGetCustomRecommendationAudiences: Custom Recommendation Audiences: GET
- POST /services/data/v{version}/connect/recommendation-audiences — connectPostCustomRecommendationAudiences: Custom Recommendation Audiences: POST
- GET /services/data/v{version}/connect/communities/{communityId}/recommendation-audiences — connectGetCustomRecommendationAudiencesForCommunity: Custom Recommendation Audiences: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/recommendation-audiences — connectPostCustomRecommendationAudiencesForCommunity: Custom Recommendation Audiences: POST (Experience Cloud site)
- GET /services/data/v{version}/connect/recommendation-audiences/{recommendationAudienceId} — connectGetCustomRecommendationAudience: Custom Recommendation Audience: GET
- PATCH /services/data/v{version}/connect/recommendation-audiences/{recommendationAudienceId} — connectPatchCustomRecommendationAudience: Custom Recommendation Audience: PATCH
- DELETE /services/data/v{version}/connect/recommendation-audiences/{recommendationAudienceId} — connectDeleteCustomRecommendationAudience: Custom Recommendation Audience: DELETE
- GET /services/data/v{version}/connect/communities/{communityId}/recommendation-audiences/{recommendationAudienceId} — connectGetCustomRecommendationAudienceForCommunity: Custom Recommendation Audience: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/recommendation-audiences/{recommendationAudienceId} — connectPatchCustomRecommendationAudienceForCommunity: Custom Recommendation Audience: PATCH (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/recommendation-audiences/{recommendationAudienceId} — connectDeleteCustomRecommendationAudienceForCommunity: Custom Recommendation Audience: DELETE (Experience Cloud site)
- GET /services/data/v{version}/connect/recommendation-audiences/{recommendationAudienceId}/members — connectGetCustomRecommendationAudienceMembers: Custom Recommendation Audience Members: GET
- GET /services/data/v{version}/connect/communities/{communityId}/recommendation-audiences/{recommendationAudienceId}/members — connectGetCustomRecommendationAudienceMembersForCommunity: Custom Recommendation Audience Members: GET (Experience Cloud site)

## Chatter: Custom Recommendation Definition
- GET /services/data/v{version}/connect/recommendation-definitions — connectGetCustomRecommendationDefinitions: Custom Recommendation Definitions: GET
- POST /services/data/v{version}/connect/recommendation-definitions — connectPostCustomRecommendationDefinitions: Custom Recommendation Definitions: POST
- GET /services/data/v{version}/connect/communities/{communityId}/recommendation-definitions — connectGetCustomRecommendationDefinitionsForCommunity: Custom Recommendation Definitions: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/recommendation-definitions — connectPostCustomRecommendationDefinitionsForCommunity: Custom Recommendation Definitions: POST (Experience Cloud site)
- GET /services/data/v{version}/connect/recommendation-definitions/{recommendationDefinitionId} — connectGetCustomRecommendationDefinition: Custom Recommendation Definition: GET
- PATCH /services/data/v{version}/connect/recommendation-definitions/{recommendationDefinitionId} — connectPatchCustomRecommendationDefinition: Custom Recommendation Definition: PATCH
- DELETE /services/data/v{version}/connect/recommendation-definitions/{recommendationDefinitionId} — connectDeleteCustomRecommendationDefinition: Custom Recommendation Definition: DELETE
- GET /services/data/v{version}/connect/communities/{communityId}/recommendation-definitions/{recommendationDefinitionId} — connectGetCustomRecommendationDefinitionForCommunity: Custom Recommendation Definition: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/recommendation-definitions/{recommendationDefinitionId} — connectPatchCustomRecommendationDefinitionForCommunity: Custom Recommendation Definition: PATCH (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/recommendation-definitions/{recommendationDefinitionId} — connectDeleteCustomRecommendationDefinitionForCommunity: Custom Recommendation Definition: DELETE (Experience Cloud site)
- GET /services/data/v{version}/connect/recommendation-definitions/{recommendationDefinitionId}/photo — connectGetCustomRecommendationDefinitionPhoto: Custom Recommendation Definition Photo: GET
- PUT /services/data/v{version}/connect/recommendation-definitions/{recommendationDefinitionId}/photo — connectPutCustomRecommendationDefinitionPhoto: Custom Recommendation Definition Photo: PUT
- DELETE /services/data/v{version}/connect/recommendation-definitions/{recommendationDefinitionId}/photo — connectDeleteCustomRecommendationDefinitionPhoto: Custom Recommendation Definition Photo: DELETE

## Chatter: Dashboard Component Snapshot
- POST /services/data/v{version}/connect/dashboards/components/{componentId}/snapshots — connectPostDashboardComponentSnapshotResource: Dashboard Component Snapshot Resource: POST

## Chatter: Experience Cloud Sites Chatter Moderation
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId}/moderation-flags — connectGetModerationFlagsOnComments: Moderation Flags on Comments: GET
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId}/moderation-flags — connectPostModerationFlagsOnComments: Moderation Flags on Comments: POST
- DELETE /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId}/moderation-flags — connectDeleteModerationFlagsOnComments: Moderation Flags on Comments: DELETE
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/comments/{commentId}/moderation-flags — connectHeadModerationFlagsOnComments: Moderation Flags on Comments: HEAD

## Chatter: Feed Elements
- GET /services/data/v{version}/chatter/feed-elements — connectGetFeedElementsPostAndSearch: Feed Elements, Post and Search: GET
- POST /services/data/v{version}/chatter/feed-elements — connectPostFeedElementsPostAndSearch: Feed Elements, Post and Search: POST
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements — connectGetFeedElementsPostAndSearchForCommunity: Feed Elements, Post and Search: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements — connectPostFeedElementsPostAndSearchForCommunity: Feed Elements, Post and Search: POST (Experience Cloud site)
- POST /services/data/v{version}/chatter/feed-elements/batch — connectPostFeedElementsBatchPost: Feed Elements, Batch Post: POST
- HEAD /services/data/v{version}/chatter/feed-elements/batch — connectHeadFeedElementsBatchPost: Feed Elements, Batch Post: HEAD
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/batch — connectPostFeedElementsBatchPostForCommunity: Feed Elements, Batch Post: POST (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/batch — connectHeadFeedElementsBatchPostForCommunity: Feed Elements, Batch Post: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/batch/{feedElementIds} — connectGetFeedElementsBatchGet: Feed Elements, Batch Get: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/batch/{feedElementIds} — connectGetFeedElementsBatchGetForCommunity: Feed Elements, Batch Get: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId} — connectGetFeedElement: Feed Element: GET
- PATCH /services/data/v{version}/chatter/feed-elements/{feedElementId} — connectPatchFeedElement: Feed Element: PATCH
- DELETE /services/data/v{version}/chatter/feed-elements/{feedElementId} — connectDeleteFeedElement: Feed Element: DELETE
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId} — connectGetFeedElementForCommunity: Feed Element: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId} — connectPatchFeedElementForCommunity: Feed Element: PATCH (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId} — connectDeleteFeedElementForCommunity: Feed Element: DELETE (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities — connectGetFeedElementsCapabilities: Feed Elements Capabilities: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities — connectGetFeedElementsCapabilitiesForCommunity: Feed Elements Capabilities: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/approval — connectGetFeedElementsCapabilityApproval: Feed Elements Capability, Approval: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/approval — connectHeadFeedElementsCapabilityApproval: Feed Elements Capability, Approval: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/approval — connectGetFeedElementsCapabilityApprovalForCommunity: Feed Elements Capability, Approval: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/approval — connectHeadFeedElementsCapabilityApprovalForCommunity: Feed Elements Capability, Approval: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/associated-actions — connectGetFeedElementsCapabilityAssociatedActions: Feed Elements Capability, Associated Actions: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/associated-actions — connectHeadFeedElementsCapabilityAssociatedActions: Feed Elements Capability, Associated Actions: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/associated-actions — connectGetFeedElementsCapabilityAssociatedActionsForCommunity: Feed Elements Capability, Associated Actions: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/associated-actions — connectHeadFeedElementsCapabilityAssociatedActionsForCommunity: Feed Elements Capability, Associated Actions: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/banner — connectGetFeedElementsCapabilityBanner: Feed Elements Capability, Banner: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/banner — connectHeadFeedElementsCapabilityBanner: Feed Elements Capability, Banner: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/banner — connectGetFeedElementsCapabilityBannerForCommunity: Feed Elements Capability, Banner: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/banner — connectHeadFeedElementsCapabilityBannerForCommunity: Feed Elements Capability, Banner: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/bookmarks — connectGetFeedElementsCapabilityBookmarks: Feed Elements Capability, Bookmarks: GET
- PATCH /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/bookmarks — connectPatchFeedElementsCapabilityBookmarks: Feed Elements Capability, Bookmarks: PATCH
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/bookmarks — connectGetFeedElementsCapabilityBookmarksForCommunity: Feed Elements Capability, Bookmarks: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/bookmarks — connectPatchFeedElementsCapabilityBookmarksForCommunity: Feed Elements Capability, Bookmarks: PATCH (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/bundle — connectGetFeedElementsCapabilityBundle: Feed Elements Capability, Bundle: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/bundle — connectHeadFeedElementsCapabilityBundle: Feed Elements Capability, Bundle: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/bundle — connectGetFeedElementsCapabilityBundleForCommunity: Feed Elements Capability, Bundle: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/bundle — connectHeadFeedElementsCapabilityBundleForCommunity: Feed Elements Capability, Bundle: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/bundle/feed-elements — connectGetFeedElementsCapabilityBundleElements: Feed Elements Capability, Bundle Elements: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/bundle/feed-elements — connectGetFeedElementsCapabilityBundleElementsForCommunity: Feed Elements Capability, Bundle Elements: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/call-collaboration — connectGetFeedElementsCapabilityCallCollaboration: Feed Elements Capability, Call Collaboration: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/call-collaboration — connectHeadFeedElementsCapabilityCallCollaboration: Feed Elements Capability, Call Collaboration: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/call-collaboration — connectGetFeedElementsCapabilityCallCollaborationForCommunity: Feed Elements Capability, Call Collaboration: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/call-collaboration — connectHeadFeedElementsCapabilityCallCollaborationForCommunity: Feed Elements Capability, Call Collaboration: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/canvas — connectGetFeedElementsCapabilityCanvas: Feed Elements Capability, Canvas: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/canvas — connectHeadFeedElementsCapabilityCanvas: Feed Elements Capability, Canvas: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/canvas — connectGetFeedElementsCapabilityCanvasForCommunity: Feed Elements Capability, Canvas: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/canvas — connectHeadFeedElementsCapabilityCanvasForCommunity: Feed Elements Capability, Canvas: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/case-comment — connectGetFeedElementsCapabilityCaseComment: Feed Elements Capability, Case Comment: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/case-comment — connectHeadFeedElementsCapabilityCaseComment: Feed Elements Capability, Case Comment: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/case-comment — connectGetFeedElementsCapabilityCaseCommentForCommunity: Feed Elements Capability, Case Comment: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/case-comment — connectHeadFeedElementsCapabilityCaseCommentForCommunity: Feed Elements Capability, Case Comment: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/chatter-likes — connectGetFeedElementsCapabilityChatterLikes: Feed Elements Capability, Chatter Likes: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/chatter-likes — connectGetFeedElementsCapabilityChatterLikesForCommunity: Feed Elements Capability, Chatter Likes: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/chatter-likes/items — connectGetFeedElementsCapabilityChatterLikesItems: Feed Elements Capability, Chatter Likes Items: GET
- POST /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/chatter-likes/items — connectPostFeedElementsCapabilityChatterLikesItems: Feed Elements Capability, Chatter Likes Items: POST
- PATCH /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/chatter-likes/items — connectPatchFeedElementsCapabilityChatterLikesItems: Feed Elements Capability, Chatter Likes Items: PATCH
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/chatter-likes/items — connectGetFeedElementsCapabilityChatterLikesItemsForCommunity: Feed Elements Capability, Chatter Likes Items: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/chatter-likes/items — connectPostFeedElementsCapabilityChatterLikesItemsForCommunity: Feed Elements Capability, Chatter Likes Items: POST (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/chatter-likes/items — connectPatchFeedElementsCapabilityChatterLikesItemsForCommunity: Feed Elements Capability, Chatter Likes Items: PATCH (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/close — connectGetFeedElementsCapabilityClose: Feed Elements Capability, Close: GET
- PATCH /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/close — connectPatchFeedElementsCapabilityClose: Feed Elements Capability, Close: PATCH
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/close — connectGetFeedElementsCapabilityCloseForCommunity: Feed Elements Capability, Close: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/close — connectPatchFeedElementsCapabilityCloseForCommunity: Feed Elements Capability, Close: PATCH (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/comments — connectGetFeedElementsCapabilityComments: Feed Elements Capability, Comments: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/comments — connectGetFeedElementsCapabilityCommentsForCommunity: Feed Elements Capability, Comments: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/comments/items — connectGetFeedElementsCapabilityCommentsItems: Feed Elements Capability, Comments Items: GET
- POST /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/comments/items — connectPostFeedElementsCapabilityCommentsItems: Feed Elements Capability, Comments Items: POST
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/comments/items — connectGetFeedElementsCapabilityCommentsItemsForCommunity: Feed Elements Capability, Comments Items: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/comments/items — connectPostFeedElementsCapabilityCommentsItemsForCommunity: Feed Elements Capability, Comments Items: POST (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/content — connectGetFeedElementsCapabilityContent: Feed Elements Capability, Content: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/content — connectHeadFeedElementsCapabilityContent: Feed Elements Capability, Content: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/content — connectGetFeedElementsCapabilityContentForCommunity: Feed Elements Capability, Content: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/content — connectHeadFeedElementsCapabilityContentForCommunity: Feed Elements Capability, Content: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/dashboard-component-snapshot — connectGetFeedElementsCapabilityDashboardComponentSnapshot: Feed Elements Capability, Dashboard Component Snapshot: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/dashboard-component-snapshot — connectHeadFeedElementsCapabilityDashboardComponentSnapshot: Feed Elements Capability, Dashboard Component Snapshot: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/dashboard-component-snapshot — connectGetFeedElementsCapabilityDashboardComponentSnapshotForCommunity: Feed Elements Capability, Dashboard Component Snapshot: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/dashboard-component-snapshot — connectHeadFeedElementsCapabilityDashboardComponentSnapshotForCommunity: Feed Elements Capability, Dashboard Component Snapshot: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/direct-message — connectGetFeedElementsCapabilityDirectMessage: Feed Elements Capability, Direct Message: GET
- PATCH /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/direct-message — connectPatchFeedElementsCapabilityDirectMessage: Feed Elements Capability, Direct Message: PATCH
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/direct-message — connectGetFeedElementsCapabilityDirectMessageForCommunity: Feed Elements Capability, Direct Message: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/direct-message — connectPatchFeedElementsCapabilityDirectMessageForCommunity: Feed Elements Capability, Direct Message: PATCH (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/direct-message/members — connectGetFeedElementsCapabilityDirectMessageMembers: Feed Elements Capability, Direct Message Members: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/direct-message/members — connectGetFeedElementsCapabilityDirectMessageMembersForCommunity: Feed Elements Capability, Direct Message Members: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/direct-message/original-members — connectGetFeedElementsCapabilityDirectMessageOriginalMembers: Feed Elements Capability, Direct Message Original Members: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/direct-message/original-members — connectGetFeedElementsCapabilityDirectMessageOriginalMembersForCommunity: Feed Elements Capability, Direct Message Original Members: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/direct-message/membership-activity — connectGetFeedElementsCapabilityDirectMessageMembershipActivity: Feed Elements Capability, Direct Message Membership Activity: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/direct-message/membership-activity — connectGetFeedElementsCapabilityDirectMessageMembershipActivityForCommunity: Feed Elements Capability, Direct Message Membership Activity: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/edit/is-editable-by-me — connectGetFeedElementsCapabilityEditability: Feed Elements Capability, Editability: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/edit/is-editable-by-me — connectGetFeedElementsCapabilityEditabilityForCommunity: Feed Elements Capability, Editability: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/email-message — connectGetFeedElementsCapabilityEmailMessage: Feed Elements Capability, Email Message: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/email-message — connectHeadFeedElementsCapabilityEmailMessage: Feed Elements Capability, Email Message: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/email-message — connectGetFeedElementsCapabilityEmailMessageForCommunity: Feed Elements Capability, Email Message: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/email-message — connectHeadFeedElementsCapabilityEmailMessageForCommunity: Feed Elements Capability, Email Message: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/enhanced-link — connectGetFeedElementsCapabilityEnhancedLink: Feed Elements Capability, Enhanced Link: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/enhanced-link — connectHeadFeedElementsCapabilityEnhancedLink: Feed Elements Capability, Enhanced Link: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/enhanced-link — connectGetFeedElementsCapabilityEnhancedLinkForCommunity: Feed Elements Capability, Enhanced Link: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/enhanced-link — connectHeadFeedElementsCapabilityEnhancedLinkForCommunity: Feed Elements Capability, Enhanced Link: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/extensions — connectGetFeedElementsCapabilityExtensions: Feed Elements Capability, Extensions: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/extensions — connectHeadFeedElementsCapabilityExtensions: Feed Elements Capability, Extensions: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/extensions — connectGetFeedElementsCapabilityExtensionsForCommunity: Feed Elements Capability, Extensions: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/extensions — connectHeadFeedElementsCapabilityExtensionsForCommunity: Feed Elements Capability, Extensions: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/feed-entity-share — connectGetFeedElementsCapabilityFeedEntityShare: Feed Elements Capability, Feed Entity Share: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/feed-entity-share — connectHeadFeedElementsCapabilityFeedEntityShare: Feed Elements Capability, Feed Entity Share: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/feed-entity-share — connectGetFeedElementsCapabilityFeedEntityShareForCommunity: Feed Elements Capability, Feed Entity Share: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/feed-entity-share — connectHeadFeedElementsCapabilityFeedEntityShareForCommunity: Feed Elements Capability, Feed Entity Share: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/files — connectGetFeedElementsCapabilityFiles: Feed Elements Capability, Files: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/files — connectHeadFeedElementsCapabilityFiles: Feed Elements Capability, Files: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/files — connectGetFeedElementsCapabilityFilesForCommunity: Feed Elements Capability, Files: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/files — connectHeadFeedElementsCapabilityFilesForCommunity: Feed Elements Capability, Files: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/interactions — connectGetFeedElementsCapabilityInteractions: Feed Elements Capability, Interactions: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/interactions — connectHeadFeedElementsCapabilityInteractions: Feed Elements Capability, Interactions: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/interactions — connectGetFeedElementsCapabilityInteractionsForCommunity: Feed Elements Capability, Interactions: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/interactions — connectHeadFeedElementsCapabilityInteractionsForCommunity: Feed Elements Capability, Interactions: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/link — connectGetFeedElementsCapabilityLink: Feed Elements Capability, Link: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/link — connectHeadFeedElementsCapabilityLink: Feed Elements Capability, Link: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/link — connectGetFeedElementsCapabilityLinkForCommunity: Feed Elements Capability, Link: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/link — connectHeadFeedElementsCapabilityLinkForCommunity: Feed Elements Capability, Link: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/media-references — connectGetFeedElementsCapabilityMediaReferences: Feed Elements Capability, Media References: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/media-references — connectHeadFeedElementsCapabilityMediaReferences: Feed Elements Capability, Media References: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/media-references — connectGetFeedElementsCapabilityMediaReferencesForCommunity: Feed Elements Capability, Media References: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/media-references — connectHeadFeedElementsCapabilityMediaReferencesForCommunity: Feed Elements Capability, Media References: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/moderation — connectGetFeedElementsCapabilityModeration: Feed Elements Capability, Moderation: GET
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/moderation — connectPostFeedElementsCapabilityModeration: Feed Elements Capability, Moderation: POST
- DELETE /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/moderation — connectDeleteFeedElementsCapabilityModeration: Feed Elements Capability, Moderation: DELETE
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/moderation — connectHeadFeedElementsCapabilityModeration: Feed Elements Capability, Moderation: HEAD
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/mute — connectGetFeedElementsCapabilityMute: Feed Elements Capability, Mute: GET
- PATCH /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/mute — connectPatchFeedElementsCapabilityMute: Feed Elements Capability, Mute: PATCH
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/mute — connectHeadFeedElementsCapabilityMute: Feed Elements Capability, Mute: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/mute — connectGetFeedElementsCapabilityMuteForCommunity: Feed Elements Capability, Mute: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/mute — connectPatchFeedElementsCapabilityMuteForCommunity: Feed Elements Capability, Mute: PATCH (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/mute — connectHeadFeedElementsCapabilityMuteForCommunity: Feed Elements Capability, Mute: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/origin — connectGetFeedElementsCapabilityOrigin: Feed Elements Capability, Origin: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/origin — connectHeadFeedElementsCapabilityOrigin: Feed Elements Capability, Origin: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/origin — connectGetFeedElementsCapabilityOriginForCommunity: Feed Elements Capability, Origin: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/origin — connectHeadFeedElementsCapabilityOriginForCommunity: Feed Elements Capability, Origin: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/poll — connectGetFeedElementsCapabilityPoll: Feed Elements Capability, Poll: GET
- PATCH /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/poll — connectPatchFeedElementsCapabilityPoll: Feed Elements Capability, Poll: PATCH
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/poll — connectGetFeedElementsCapabilityPollForCommunity: Feed Elements Capability, Poll: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/poll — connectPatchFeedElementsCapabilityPollForCommunity: Feed Elements Capability, Poll: PATCH (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/question-and-answers — connectGetFeedElementsCapabilityQuestionAndAnswers: Feed Elements Capability, Question and Answers: GET
- PATCH /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/question-and-answers — connectPatchFeedElementsCapabilityQuestionAndAnswers: Feed Elements Capability, Question and Answers: PATCH
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/question-and-answers — connectGetFeedElementsCapabilityQuestionAndAnswersForCommunity: Feed Elements Capability, Question and Answers: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/question-and-answers — connectPatchFeedElementsCapabilityQuestionAndAnswersForCommunity: Feed Elements Capability, Question and Answers: PATCH (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/read-by — connectGetFeedElementsCapabilityReadBy: Feed Elements Capability, Read By: GET
- PATCH /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/read-by — connectPatchFeedElementsCapabilityReadBy: Feed Elements Capability, Read By: PATCH
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/read-by — connectGetFeedElementsCapabilityReadByForCommunity: Feed Elements Capability, Read By: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/read-by — connectPatchFeedElementsCapabilityReadByForCommunity: Feed Elements Capability, Read By: PATCH (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/read-by/items — connectGetFeedElementsCapabilityReadByItems: Feed Elements Capability, Read By Items: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/read-by/items — connectGetFeedElementsCapabilityReadByItemsForCommunity: Feed Elements Capability, Read By Items: GET (Experience Cloud site)
- PATCH /services/data/v{version}/chatter/feed-elements/batch/{feedElementIds}/capabilities/read-by — connectPatchFeedElementsCapabilityBatchUpdateReadBy: Feed Elements Capability, Batch Update Read By: PATCH
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/batch/{feedElementIds}/capabilities/read-by — connectPatchFeedElementsCapabilityBatchUpdateReadByForCommunity: Feed Elements Capability, Batch Update Read By: PATCH (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/recommendations — connectGetFeedElementsCapabilityRecommendations: Feed Elements Capability, Recommendations: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/recommendations — connectHeadFeedElementsCapabilityRecommendations: Feed Elements Capability, Recommendations: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/recommendations — connectGetFeedElementsCapabilityRecommendationsForCommunity: Feed Elements Capability, Recommendations: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/recommendations — connectHeadFeedElementsCapabilityRecommendationsForCommunity: Feed Elements Capability, Recommendations: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/record-snapshot — connectGetFeedElementsCapabilityRecordSnapshot: Feed Elements Capability, Record Snapshot: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/record-snapshot — connectHeadFeedElementsCapabilityRecordSnapshot: Feed Elements Capability, Record Snapshot: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/record-snapshot — connectGetFeedElementsCapabilityRecordSnapshotForCommunity: Feed Elements Capability, Record Snapshot: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/record-snapshot — connectHeadFeedElementsCapabilityRecordSnapshotForCommunity: Feed Elements Capability, Record Snapshot: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/social-post — connectGetFeedElementsCapabilitySocialPost: Feed Elements Capability, Social Post: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/social-post — connectHeadFeedElementsCapabilitySocialPost: Feed Elements Capability, Social Post: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/social-post — connectGetFeedElementsCapabilitySocialPostForCommunity: Feed Elements Capability, Social Post: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/social-post — connectHeadFeedElementsCapabilitySocialPostForCommunity: Feed Elements Capability, Social Post: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/status — connectGetFeedElementsCapabilityStatus: Feed Elements Capability, Status: GET
- PATCH /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/status — connectPatchFeedElementsCapabilityStatus: Feed Elements Capability, Status: PATCH
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/status — connectHeadFeedElementsCapabilityStatus: Feed Elements Capability, Status: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/status — connectGetFeedElementsCapabilityStatusForCommunity: Feed Elements Capability, Status: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/status — connectPatchFeedElementsCapabilityStatusForCommunity: Feed Elements Capability, Status: PATCH (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/status — connectHeadFeedElementsCapabilityStatusForCommunity: Feed Elements Capability, Status: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/topics — connectGetFeedElementsCapabilityTopics: Feed Elements Capability, Topics: GET
- POST /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/topics — connectPostFeedElementsCapabilityTopics: Feed Elements Capability, Topics: POST
- DELETE /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/topics — connectDeleteFeedElementsCapabilityTopics: Feed Elements Capability, Topics: DELETE
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/topics — connectGetFeedElementsCapabilityTopicsForCommunity: Feed Elements Capability, Topics: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/topics — connectPostFeedElementsCapabilityTopicsForCommunity: Feed Elements Capability, Topics: POST (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/topics — connectDeleteFeedElementsCapabilityTopicsForCommunity: Feed Elements Capability, Topics: DELETE (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/tracked-changes — connectGetFeedElementsCapabilityTrackedChanges: Feed Elements Capability, Tracked Changes: GET
- HEAD /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/tracked-changes — connectHeadFeedElementsCapabilityTrackedChanges: Feed Elements Capability, Tracked Changes: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/tracked-changes — connectGetFeedElementsCapabilityTrackedChangesForCommunity: Feed Elements Capability, Tracked Changes: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/tracked-changes — connectHeadFeedElementsCapabilityTrackedChangesForCommunity: Feed Elements Capability, Tracked Changes: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/up-down-vote — connectGetFeedElementsCapabilityUpvoteAndDownvote: Feed Elements Capability, Upvote and Downvote: GET
- PATCH /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/up-down-vote — connectPatchFeedElementsCapabilityUpvoteAndDownvote: Feed Elements Capability, Upvote and Downvote: PATCH
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/up-down-vote — connectGetFeedElementsCapabilityUpvoteAndDownvoteForCommunity: Feed Elements Capability, Upvote and Downvote: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/up-down-vote — connectPatchFeedElementsCapabilityUpvoteAndDownvoteForCommunity: Feed Elements Capability, Upvote and Downvote: PATCH (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/capabilities/up-down-vote/items — connectGetFeedElementsCapabilityUpvoteAndDownvoteItems: Feed Elements Capability, Upvote and Downvote Items: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/capabilities/up-down-vote/items — connectGetFeedElementsCapabilityUpvoteAndDownvoteItemsForCommunity: Feed Elements Capability, Upvote and Downvote Items: GET (Experience Cloud site)
- POST /services/data/v{version}/chatter/feed-elements/publish-draft — connectPostDraftFeedElement: Draft Feed Element: POST
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/publish-draft — connectPostDraftFeedElementForCommunity: Draft Feed Element: POST (Experience Cloud site)
- GET /services/data/v{version}/chatter/feed-elements/{feedElementId}/related-posts — connectGetRelatedQuestions: Related Questions: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feed-elements/{feedElementId}/related-posts — connectGetRelatedQuestionsForCommunity: Related Questions: GET (Experience Cloud site)

## Chatter: Feeds
- GET /services/data/v{version}/chatter/feeds/bookmarks/{userId} — connectGetBookmarksFeedURL: Bookmarks Feed URL: GET
- HEAD /services/data/v{version}/chatter/feeds/bookmarks/{userId} — connectHeadBookmarksFeedURL: Bookmarks Feed URL: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/bookmarks/{userId} — connectGetBookmarksFeedURLForCommunity: Bookmarks Feed URL: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/bookmarks/{userId} — connectHeadBookmarksFeedURLForCommunity: Bookmarks Feed URL: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/bookmarks/{userId}/feed-elements — connectGetBookmarksFeedElements: Bookmarks Feed Elements: GET
- HEAD /services/data/v{version}/chatter/feeds/bookmarks/{userId}/feed-elements — connectHeadBookmarksFeedElements: Bookmarks Feed Elements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/bookmarks/{userId}/feed-elements — connectGetBookmarksFeedElementsForCommunity: Bookmarks Feed Elements: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/bookmarks/{userId}/feed-elements — connectHeadBookmarksFeedElementsForCommunity: Bookmarks Feed Elements: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/direct-message-moderation — connectGetExperienceCloudSiteDirectMessageModerationFeedURL: Experience Cloud Site Direct Message Moderation Feed URL: GET
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/direct-message-moderation — connectHeadExperienceCloudSiteDirectMessageModerationFeedURL: Experience Cloud Site Direct Message Moderation Feed URL: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/direct-message-moderation/feed-elements — connectGetExperienceCloudSitesDirectMessageModerationFeedElements: Experience Cloud Sites Direct Message Moderation Feed Elements: GET
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/direct-message-moderation/feed-elements — connectHeadExperienceCloudSitesDirectMessageModerationFeedElements: Experience Cloud Sites Direct Message Moderation Feed Elements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/home — connectGetExperienceCloudSiteHomeFeedURL: Experience Cloud Site Home Feed URL: GET
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/home — connectHeadExperienceCloudSiteHomeFeedURL: Experience Cloud Site Home Feed URL: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/home/feed-elements — connectGetExperienceCloudSiteHomeFeedElements: Experience Cloud Site Home Feed Elements: GET
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/home/feed-elements — connectHeadExperienceCloudSiteHomeFeedElements: Experience Cloud Site Home Feed Elements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/moderation — connectGetExperienceCloudSiteModerationFeedURL: Experience Cloud Site Moderation Feed URL: GET
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/moderation — connectHeadExperienceCloudSiteModerationFeedURL: Experience Cloud Site Moderation Feed URL: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/moderation/feed-elements — connectGetExperienceCloudSiteModerationFeedElements: Experience Cloud Site Moderation Feed Elements: GET
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/moderation/feed-elements — connectHeadExperienceCloudSiteModerationFeedElements: Experience Cloud Site Moderation Feed Elements: HEAD
- GET /services/data/v{version}/chatter/feeds/company — connectGetCompanyFeedURL: Company Feed URL: GET
- HEAD /services/data/v{version}/chatter/feeds/company — connectHeadCompanyFeedURL: Company Feed URL: HEAD
- GET /services/data/v{version}/chatter/feeds/company/feed-elements — connectGetCompanyFeedElements: Company Feed Elements: GET
- HEAD /services/data/v{version}/chatter/feeds/company/feed-elements — connectHeadCompanyFeedElements: Company Feed Elements: HEAD
- GET /services/data/v{version}/chatter/feeds/direct-messages — connectGetDirectMessagesFeedURL: Direct Messages Feed URL: GET
- HEAD /services/data/v{version}/chatter/feeds/direct-messages — connectHeadDirectMessagesFeedURL: Direct Messages Feed URL: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/direct-messages — connectGetDirectMessagesFeedURLForCommunity: Direct Messages Feed URL: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/direct-messages — connectHeadDirectMessagesFeedURLForCommunity: Direct Messages Feed URL: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/direct-messages/feed-elements — connectGetDirectMessagesFeedElements: Direct Messages Feed Elements: GET
- HEAD /services/data/v{version}/chatter/feeds/direct-messages/feed-elements — connectHeadDirectMessagesFeedElements: Direct Messages Feed Elements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/direct-messages/feed-elements — connectGetDirectMessagesFeedElementsForCommunity: Direct Messages Feed Elements: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/direct-messages/feed-elements — connectHeadDirectMessagesFeedElementsForCommunity: Direct Messages Feed Elements: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/draft/me — connectGetDraftFeedURL: Draft Feed URL: GET
- HEAD /services/data/v{version}/chatter/feeds/draft/me — connectHeadDraftFeedURL: Draft Feed URL: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/draft/me — connectGetDraftFeedURLForCommunity: Draft Feed URL: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/draft/me — connectHeadDraftFeedURLForCommunity: Draft Feed URL: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/draft/me/feed-elements — connectGetDraftFeedElements: Draft Feed Elements: GET
- HEAD /services/data/v{version}/chatter/feeds/draft/me/feed-elements — connectHeadDraftFeedElements: Draft Feed Elements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/draft/me/feed-elements — connectGetDraftFeedElementsForCommunity: Draft Feed Elements: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/draft/me/feed-elements — connectHeadDraftFeedElementsForCommunity: Draft Feed Elements: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/favorites/{userId} — connectGetListOfFavorites: List of Favorites: GET
- POST /services/data/v{version}/chatter/feeds/favorites/{userId} — connectPostListOfFavorites: List of Favorites: POST
- HEAD /services/data/v{version}/chatter/feeds/favorites/{userId} — connectHeadListOfFavorites: List of Favorites: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/favorites/{userId} — connectGetListOfFavoritesForCommunity: List of Favorites: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/favorites/{userId} — connectPostListOfFavoritesForCommunity: List of Favorites: POST (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/favorites/{userId} — connectHeadListOfFavoritesForCommunity: List of Favorites: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/favorites/{userId}/{favoriteId} — connectGetFavorite: Favorite: GET
- PATCH /services/data/v{version}/chatter/feeds/favorites/{userId}/{favoriteId} — connectPatchFavorite: Favorite: PATCH
- DELETE /services/data/v{version}/chatter/feeds/favorites/{userId}/{favoriteId} — connectDeleteFavorite: Favorite: DELETE
- HEAD /services/data/v{version}/chatter/feeds/favorites/{userId}/{favoriteId} — connectHeadFavorite: Favorite: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/favorites/{userId}/{favoriteId} — connectGetFavoriteForCommunity: Favorite: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/favorites/{userId}/{favoriteId} — connectPatchFavoriteForCommunity: Favorite: PATCH (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/favorites/{userId}/{favoriteId} — connectDeleteFavoriteForCommunity: Favorite: DELETE (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/favorites/{userId}/{favoriteId} — connectHeadFavoriteForCommunity: Favorite: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/favorites/{userId}/{favoriteId}/feed-elements — connectGetFavoritesFeedElements: Favorites Feed Elements: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/favorites/{userId}/{favoriteId}/feed-elements — connectGetFavoritesFeedElementsForCommunity: Favorites Feed Elements: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds — connectGetFeedsResource: Feeds Resource: GET
- HEAD /services/data/v{version}/chatter/feeds — connectHeadFeedsResource: Feeds Resource: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds — connectGetFeedsResourceForCommunity: Feeds Resource: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds — connectHeadFeedsResourceForCommunity: Feeds Resource: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/files/{userId} — connectGetFilesFeedURL: Files Feed URL: GET
- HEAD /services/data/v{version}/chatter/feeds/files/{userId} — connectHeadFilesFeedURL: Files Feed URL: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/files/{userId} — connectGetFilesFeedURLForCommunity: Files Feed URL: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/files/{userId} — connectHeadFilesFeedURLForCommunity: Files Feed URL: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/files/{userId}/feed-elements — connectGetFilesFeedElements: Files Feed Elements: GET
- HEAD /services/data/v{version}/chatter/feeds/files/{userId}/feed-elements — connectHeadFilesFeedElements: Files Feed Elements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/files/{userId}/feed-elements — connectGetFilesFeedElementsForCommunity: Files Feed Elements: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/files/{userId}/feed-elements — connectHeadFilesFeedElementsForCommunity: Files Feed Elements: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/filter/{userId} — connectGetListOfFilterFeedURLs: List of Filter Feed URLs: GET
- HEAD /services/data/v{version}/chatter/feeds/filter/{userId} — connectHeadListOfFilterFeedURLs: List of Filter Feed URLs: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/filter/{userId} — connectGetListOfFilterFeedURLsForCommunity: List of Filter Feed URLs: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/filter/{userId} — connectHeadListOfFilterFeedURLsForCommunity: List of Filter Feed URLs: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/filter/{userId}/{keyPrefix} — connectGetSpecificFilterFeedURL: Specific Filter Feed URL: GET
- HEAD /services/data/v{version}/chatter/feeds/filter/{userId}/{keyPrefix} — connectHeadSpecificFilterFeedURL: Specific Filter Feed URL: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/filter/{userId}/{keyPrefix} — connectGetSpecificFilterFeedURLForCommunity: Specific Filter Feed URL: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/filter/{userId}/{keyPrefix} — connectHeadSpecificFilterFeedURLForCommunity: Specific Filter Feed URL: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/filter/{userId}/{keyPrefix}/feed-elements — connectGetFilterFeedElements: Filter Feed Elements: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/filter/{userId}/{keyPrefix}/feed-elements — connectGetFilterFeedElementsForCommunity: Filter Feed Elements: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/groups/{userId} — connectGetGroupsFeedURL: Groups Feed URL: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/groups/{userId} — connectGetGroupsFeedURLForCommunity: Groups Feed URL: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/groups/{userId}/feed-elements — connectGetGroupsFeedElements: Groups Feed Elements: GET
- HEAD /services/data/v{version}/chatter/feeds/groups/{userId}/feed-elements — connectHeadGroupsFeedElements: Groups Feed Elements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/groups/{userId}/feed-elements — connectGetGroupsFeedElementsForCommunity: Groups Feed Elements: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/groups/{userId}/feed-elements — connectHeadGroupsFeedElementsForCommunity: Groups Feed Elements: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/isolated — connectGetIsolatedFeedURL: Isolated Feed URL: GET
- HEAD /services/data/v{version}/chatter/feeds/isolated — connectHeadIsolatedFeedURL: Isolated Feed URL: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/isolated — connectGetIsolatedFeedURLForCommunity: Isolated Feed URL: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/isolated — connectHeadIsolatedFeedURLForCommunity: Isolated Feed URL: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/isolated/feed-elements — connectGetIsolatedFeedElements: Isolated Feed Elements: GET
- HEAD /services/data/v{version}/chatter/feeds/isolated/feed-elements — connectHeadIsolatedFeedElements: Isolated Feed Elements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/isolated/feed-elements — connectGetIsolatedFeedElementsForCommunity: Isolated Feed Elements: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/isolated/feed-elements — connectHeadIsolatedFeedElementsForCommunity: Isolated Feed Elements: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/landing — connectGetLandingFeedResource: Landing Feed Resource: GET
- HEAD /services/data/v{version}/chatter/feeds/landing — connectHeadLandingFeedResource: Landing Feed Resource: HEAD
- GET /services/data/v{version}/chatter/feeds/mute/{userId} — connectGetMuteFeedURL: Mute Feed URL: GET
- HEAD /services/data/v{version}/chatter/feeds/mute/{userId} — connectHeadMuteFeedURL: Mute Feed URL: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/mute/{userId} — connectGetMuteFeedURLForCommunity: Mute Feed URL: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/mute/{userId} — connectHeadMuteFeedURLForCommunity: Mute Feed URL: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/mute/{userId}/feed-elements — connectGetMuteFeedElements: Mute Feed Elements: GET
- HEAD /services/data/v{version}/chatter/feeds/mute/{userId}/feed-elements — connectHeadMuteFeedElements: Mute Feed Elements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/mute/{userId}/feed-elements — connectGetMuteFeedElementsForCommunity: Mute Feed Elements: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/mute/{userId}/feed-elements — connectHeadMuteFeedElementsForCommunity: Mute Feed Elements: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/news/{userId} — connectGetNewsFeedURL: News Feed URL: GET
- HEAD /services/data/v{version}/chatter/feeds/news/{userId} — connectHeadNewsFeedURL: News Feed URL: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/news/{userId} — connectGetNewsFeedURLForCommunity: News Feed URL: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/news/{userId} — connectHeadNewsFeedURLForCommunity: News Feed URL: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/news/{userId}/is-modified — connectGetNewsFeedIsModified: News Feed Is-Modified: GET
- HEAD /services/data/v{version}/chatter/feeds/news/{userId}/is-modified — connectHeadNewsFeedIsModified: News Feed Is-Modified: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/news/{userId}/is-modified — connectGetNewsFeedIsModifiedForCommunity: News Feed Is-Modified: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/news/{userId}/is-modified — connectHeadNewsFeedIsModifiedForCommunity: News Feed Is-Modified: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/news/{userId}/feed-elements — connectGetNewsFeedElements: News Feed Elements: GET
- HEAD /services/data/v{version}/chatter/feeds/news/{userId}/feed-elements — connectHeadNewsFeedElements: News Feed Elements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/news/{userId}/feed-elements — connectGetNewsFeedElementsForCommunity: News Feed Elements: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/news/{userId}/feed-elements — connectHeadNewsFeedElementsForCommunity: News Feed Elements: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/pending-review — connectGetPendingReviewFeedURL: Pending Review Feed URL: GET
- HEAD /services/data/v{version}/chatter/feeds/pending-review — connectHeadPendingReviewFeedURL: Pending Review Feed URL: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/pending-review — connectGetPendingReviewFeedURLForCommunity: Pending Review Feed URL: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/pending-review — connectHeadPendingReviewFeedURLForCommunity: Pending Review Feed URL: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/pending-review/feed-elements — connectGetPendingReviewFeedElements: Pending Review Feed Elements: GET
- HEAD /services/data/v{version}/chatter/feeds/pending-review/feed-elements — connectHeadPendingReviewFeedElements: Pending Review Feed Elements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/pending-review/feed-elements — connectGetPendingReviewFeedElementsForCommunity: Pending Review Feed Elements: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/pending-review/feed-elements — connectHeadPendingReviewFeedElementsForCommunity: Pending Review Feed Elements: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/people/{userId} — connectGetPeopleFeedURL: People Feed URL: GET
- HEAD /services/data/v{version}/chatter/feeds/people/{userId} — connectHeadPeopleFeedURL: People Feed URL: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/people/{userId} — connectGetPeopleFeedURLForCommunity: People Feed URL: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/people/{userId} — connectHeadPeopleFeedURLForCommunity: People Feed URL: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/people/{userId}/feed-elements — connectGetPeopleFeedElements: People Feed Elements: GET
- HEAD /services/data/v{version}/chatter/feeds/people/{userId}/feed-elements — connectHeadPeopleFeedElements: People Feed Elements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/people/{userId}/feed-elements — connectGetPeopleFeedElementsForCommunity: People Feed Elements: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/people/{userId}/feed-elements — connectHeadPeopleFeedElementsForCommunity: People Feed Elements: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/record/{recordId} — connectGetRecordFeedURL: Record Feed URL: GET
- HEAD /services/data/v{version}/chatter/feeds/record/{recordId} — connectHeadRecordFeedURL: Record Feed URL: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/record/{recordId} — connectGetRecordFeedURLForCommunity: Record Feed URL: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/record/{recordId} — connectHeadRecordFeedURLForCommunity: Record Feed URL: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/record/{recordId}/feed-elements — connectGetRecordFeedElements: Record Feed Elements: GET
- HEAD /services/data/v{version}/chatter/feeds/record/{recordId}/feed-elements — connectHeadRecordFeedElements: Record Feed Elements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/record/{recordId}/feed-elements — connectGetRecordFeedElementsForCommunity: Record Feed Elements: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/record/{recordId}/feed-elements — connectHeadRecordFeedElementsForCommunity: Record Feed Elements: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/record/{recordId}/pinned-feed-elements — connectGetRecordPinnedFeedElements: Record Pinned Feed Elements: GET
- PATCH /services/data/v{version}/chatter/feeds/record/{recordId}/pinned-feed-elements — connectPatchRecordPinnedFeedElements: Record Pinned Feed Elements: PATCH
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/record/{recordId}/pinned-feed-elements — connectGetRecordPinnedFeedElementsForCommunity: Record Pinned Feed Elements: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/record/{recordId}/pinned-feed-elements — connectPatchRecordPinnedFeedElementsForCommunity: Record Pinned Feed Elements: PATCH (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/streams/{streamId} — connectGetStreamsFeedURL: Streams Feed URL: GET
- HEAD /services/data/v{version}/chatter/feeds/streams/{streamId} — connectHeadStreamsFeedURL: Streams Feed URL: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/streams/{streamId} — connectGetStreamsFeedURLForCommunity: Streams Feed URL: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/streams/{streamId} — connectHeadStreamsFeedURLForCommunity: Streams Feed URL: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/streams/{streamId}/feed-elements — connectGetStreamsFeedElements: Streams Feed Elements: GET
- HEAD /services/data/v{version}/chatter/feeds/streams/{streamId}/feed-elements — connectHeadStreamsFeedElements: Streams Feed Elements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/streams/{streamId}/feed-elements — connectGetStreamsFeedElementsForCommunity: Streams Feed Elements: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/streams/{streamId}/feed-elements — connectHeadStreamsFeedElementsForCommunity: Streams Feed Elements: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/to/{userId} — connectGetToFeedURL: To Feed URL: GET
- HEAD /services/data/v{version}/chatter/feeds/to/{userId} — connectHeadToFeedURL: To Feed URL: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/to/{userId} — connectGetToFeedURLForCommunity: To Feed URL: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/to/{userId} — connectHeadToFeedURLForCommunity: To Feed URL: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/to/{userId}/feed-elements — connectGetToFeedElements: To Feed Elements: GET
- HEAD /services/data/v{version}/chatter/feeds/to/{userId}/feed-elements — connectHeadToFeedElements: To Feed Elements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/to/{userId}/feed-elements — connectGetToFeedElementsForCommunity: To Feed Elements: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/to/{userId}/feed-elements — connectHeadToFeedElementsForCommunity: To Feed Elements: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/topics/{topicId} — connectGetTopicsFeedURL: Topics Feed URL: GET
- HEAD /services/data/v{version}/chatter/feeds/topics/{topicId} — connectHeadTopicsFeedURL: Topics Feed URL: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/topics/{topicId} — connectGetTopicsFeedURLForCommunity: Topics Feed URL: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/topics/{topicId} — connectHeadTopicsFeedURLForCommunity: Topics Feed URL: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/topics/{topicId}/feed-elements — connectGetTopicsFeedElements: Topics Feed Elements: GET
- HEAD /services/data/v{version}/chatter/feeds/topics/{topicId}/feed-elements — connectHeadTopicsFeedElements: Topics Feed Elements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/topics/{topicId}/feed-elements — connectGetTopicsFeedElementsForCommunity: Topics Feed Elements: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/topics/{topicId}/feed-elements — connectHeadTopicsFeedElementsForCommunity: Topics Feed Elements: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/topics/{topicId}/pinned-feed-elements — connectGetTopicsPinnedFeedElements: Topics Pinned Feed Elements: GET
- PATCH /services/data/v{version}/chatter/feeds/topics/{topicId}/pinned-feed-elements — connectPatchTopicsPinnedFeedElements: Topics Pinned Feed Elements: PATCH
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/topics/{topicId}/pinned-feed-elements — connectGetTopicsPinnedFeedElementsForCommunity: Topics Pinned Feed Elements: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/topics/{topicId}/pinned-feed-elements — connectPatchTopicsPinnedFeedElementsForCommunity: Topics Pinned Feed Elements: PATCH (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/user-profile/{userId} — connectGetUserProfileFeedURL: User Profile Feed URL: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/user-profile/{userId} — connectGetUserProfileFeedURLForCommunity: User Profile Feed URL: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/feeds/user-profile/{userId}/feed-elements — connectGetUserProfileFeedElements: User Profile Feed Elements: GET
- HEAD /services/data/v{version}/chatter/feeds/user-profile/{userId}/feed-elements — connectHeadUserProfileFeedElements: User Profile Feed Elements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/user-profile/{userId}/feed-elements — connectGetUserProfileFeedElementsForCommunity: User Profile Feed Elements: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/feeds/user-profile/{userId}/feed-elements — connectHeadUserProfileFeedElementsForCommunity: User Profile Feed Elements: HEAD (Experience Cloud site)

## Chatter: Followers on Records
- GET /services/data/v{version}/chatter/records/{recordId}/followers — connectGetFollowersOnRecordsResource: Followers on Records Resource: GET
- HEAD /services/data/v{version}/chatter/records/{recordId}/followers — connectHeadFollowersOnRecordsResource: Followers on Records Resource: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/records/{recordId}/followers — connectGetFollowersOnRecordsResourceForCommunity: Followers on Records Resource: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/records/{recordId}/followers — connectHeadFollowersOnRecordsResourceForCommunity: Followers on Records Resource: HEAD (Experience Cloud site)

## Chatter: Groups
- GET /services/data/v{version}/chatter/groups — connectGetListOfGroups: List of Groups: GET
- POST /services/data/v{version}/chatter/groups — connectPostListOfGroups: List of Groups: POST
- HEAD /services/data/v{version}/chatter/groups — connectHeadListOfGroups: List of Groups: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/groups — connectGetListOfGroupsForCommunity: List of Groups: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/groups — connectPostListOfGroupsForCommunity: List of Groups: POST (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/groups — connectHeadListOfGroupsForCommunity: List of Groups: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/groups/{groupId} — connectGetGroupInformation: Group Information: GET
- PATCH /services/data/v{version}/chatter/groups/{groupId} — connectPatchGroupInformation: Group Information: PATCH
- DELETE /services/data/v{version}/chatter/groups/{groupId} — connectDeleteGroupInformation: Group Information: DELETE
- HEAD /services/data/v{version}/chatter/groups/{groupId} — connectHeadGroupInformation: Group Information: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId} — connectGetGroupInformationForCommunity: Group Information: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId} — connectPatchGroupInformationForCommunity: Group Information: PATCH (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId} — connectDeleteGroupInformationForCommunity: Group Information: DELETE (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId} — connectHeadGroupInformationForCommunity: Group Information: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/groups/batch/{group_list} — connectGetBatchGroupInformation: Batch Group Information: GET
- HEAD /services/data/v{version}/chatter/groups/batch/{group_list} — connectHeadBatchGroupInformation: Batch Group Information: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/groups/batch/{group_list} — connectGetBatchGroupInformationForCommunity: Batch Group Information: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/groups/batch/{group_list} — connectHeadBatchGroupInformationForCommunity: Batch Group Information: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/groups/{groupID}/announcements — connectGetGroupAnnouncements: Group Announcements: GET
- POST /services/data/v{version}/chatter/groups/{groupID}/announcements — connectPostGroupAnnouncements: Group Announcements: POST
- HEAD /services/data/v{version}/chatter/groups/{groupID}/announcements — connectHeadGroupAnnouncements: Group Announcements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupID}/announcements — connectGetGroupAnnouncementsForCommunity: Group Announcements: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupID}/announcements — connectPostGroupAnnouncementsForCommunity: Group Announcements: POST (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupID}/announcements — connectHeadGroupAnnouncementsForCommunity: Group Announcements: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/groups/{groupId}/banner-photo — connectGetGroupBannerPhoto: Group Banner Photo: GET
- POST /services/data/v{version}/chatter/groups/{groupId}/banner-photo — connectPostGroupBannerPhoto: Group Banner Photo: POST
- DELETE /services/data/v{version}/chatter/groups/{groupId}/banner-photo — connectDeleteGroupBannerPhoto: Group Banner Photo: DELETE
- HEAD /services/data/v{version}/chatter/groups/{groupId}/banner-photo — connectHeadGroupBannerPhoto: Group Banner Photo: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId}/banner-photo — connectGetGroupBannerPhotoForCommunity: Group Banner Photo: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId}/banner-photo — connectPostGroupBannerPhotoForCommunity: Group Banner Photo: POST (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId}/banner-photo — connectDeleteGroupBannerPhotoForCommunity: Group Banner Photo: DELETE (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId}/banner-photo — connectHeadGroupBannerPhotoForCommunity: Group Banner Photo: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/groups/{groupID}/files — connectGetGroupFiles: Group Files: GET
- HEAD /services/data/v{version}/chatter/groups/{groupID}/files — connectHeadGroupFiles: Group Files: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupID}/files — connectGetGroupFilesForCommunity: Group Files: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupID}/files — connectHeadGroupFilesForCommunity: Group Files: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/groups/{groupId}/members — connectGetGroupMembers: Group Members: GET
- POST /services/data/v{version}/chatter/groups/{groupId}/members — connectPostGroupMembers: Group Members: POST
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId}/members — connectGetGroupMembersForCommunity: Group Members: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId}/members — connectPostGroupMembersForCommunity: Group Members: POST (Experience Cloud site)
- GET /services/data/v{version}/chatter/groups/{groupId}/members/requests — connectGetGroupMembersPrivate: Group Members—Private: GET
- POST /services/data/v{version}/chatter/groups/{groupId}/members/requests — connectPostGroupMembersPrivate: Group Members—Private: POST
- HEAD /services/data/v{version}/chatter/groups/{groupId}/members/requests — connectHeadGroupMembersPrivate: Group Members—Private: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId}/members/requests — connectGetGroupMembersPrivateForCommunity: Group Members—Private: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId}/members/requests — connectPostGroupMembersPrivateForCommunity: Group Members—Private: POST (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId}/members/requests — connectHeadGroupMembersPrivateForCommunity: Group Members—Private: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/group-membership-requests/{requestId} — connectGetGroupMembershipRequestsPrivate: Group Membership Requests—Private: GET
- PATCH /services/data/v{version}/chatter/group-membership-requests/{requestId} — connectPatchGroupMembershipRequestsPrivate: Group Membership Requests—Private: PATCH
- HEAD /services/data/v{version}/chatter/group-membership-requests/{requestId} — connectHeadGroupMembershipRequestsPrivate: Group Membership Requests—Private: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/group-membership-requests/{requestId} — connectGetGroupMembershipRequestsPrivateForCommunity: Group Membership Requests—Private: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/group-membership-requests/{requestId} — connectPatchGroupMembershipRequestsPrivateForCommunity: Group Membership Requests—Private: PATCH (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/group-membership-requests/{requestId} — connectHeadGroupMembershipRequestsPrivateForCommunity: Group Membership Requests—Private: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/group-memberships/{membershipId} — connectGetGroupMembershipsInformation: Group Memberships Information: GET
- PATCH /services/data/v{version}/chatter/group-memberships/{membershipId} — connectPatchGroupMembershipsInformation: Group Memberships Information: PATCH
- DELETE /services/data/v{version}/chatter/group-memberships/{membershipId} — connectDeleteGroupMembershipsInformation: Group Memberships Information: DELETE
- HEAD /services/data/v{version}/chatter/group-memberships/{membershipId} — connectHeadGroupMembershipsInformation: Group Memberships Information: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/group-memberships/{membershipId} — connectGetGroupMembershipsInformationForCommunity: Group Memberships Information: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/group-memberships/{membershipId} — connectPatchGroupMembershipsInformationForCommunity: Group Memberships Information: PATCH (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/chatter/group-memberships/{membershipId} — connectDeleteGroupMembershipsInformationForCommunity: Group Memberships Information: DELETE (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/group-memberships/{membershipId} — connectHeadGroupMembershipsInformationForCommunity: Group Memberships Information: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/group-memberships/batch/{membershipIds} — connectGetBatchGroupMemberships: Batch Group Memberships: GET
- HEAD /services/data/v{version}/chatter/group-memberships/batch/{membershipIds} — connectHeadBatchGroupMemberships: Batch Group Memberships: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/group-memberships/batch/{membershipIds} — connectGetBatchGroupMembershipsForCommunity: Batch Group Memberships: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/group-memberships/batch/{membershipIds} — connectHeadBatchGroupMembershipsForCommunity: Batch Group Memberships: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/groups/{groupId}/photo — connectGetGroupPhoto: Group Photo: GET
- POST /services/data/v{version}/chatter/groups/{groupId}/photo — connectPostGroupPhoto: Group Photo: POST
- DELETE /services/data/v{version}/chatter/groups/{groupId}/photo — connectDeleteGroupPhoto: Group Photo: DELETE
- HEAD /services/data/v{version}/chatter/groups/{groupId}/photo — connectHeadGroupPhoto: Group Photo: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId}/photo — connectGetGroupPhotoForCommunity: Group Photo: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId}/photo — connectPostGroupPhotoForCommunity: Group Photo: POST (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId}/photo — connectDeleteGroupPhotoForCommunity: Group Photo: DELETE (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId}/photo — connectHeadGroupPhotoForCommunity: Group Photo: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/groups/{groupID}/records — connectGetGroupRecords: Group Records: GET
- POST /services/data/v{version}/chatter/groups/{groupID}/records — connectPostGroupRecords: Group Records: POST
- HEAD /services/data/v{version}/chatter/groups/{groupID}/records — connectHeadGroupRecords: Group Records: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupID}/records — connectGetGroupRecordsForCommunity: Group Records: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupID}/records — connectPostGroupRecordsForCommunity: Group Records: POST (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupID}/records — connectHeadGroupRecordsForCommunity: Group Records: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/group-records/{groupRecordId} — connectGetGroupRecord: Group Record: GET
- DELETE /services/data/v{version}/chatter/group-records/{groupRecordId} — connectDeleteGroupRecord: Group Record: DELETE
- HEAD /services/data/v{version}/chatter/group-records/{groupRecordId} — connectHeadGroupRecord: Group Record: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/group-records/{groupRecordId} — connectGetGroupRecordForCommunity: Group Record: GET (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/chatter/group-records/{groupRecordId} — connectDeleteGroupRecordForCommunity: Group Record: DELETE (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/group-records/{groupRecordId} — connectHeadGroupRecordForCommunity: Group Record: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/groups/{groupId}/my-settings — connectGetGroupSettings: Group Settings: GET
- PATCH /services/data/v{version}/chatter/groups/{groupId}/my-settings — connectPatchGroupSettings: Group Settings: PATCH
- HEAD /services/data/v{version}/chatter/groups/{groupId}/my-settings — connectHeadGroupSettings: Group Settings: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId}/my-settings — connectGetGroupSettingsForCommunity: Group Settings: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId}/my-settings — connectPatchGroupSettingsForCommunity: Group Settings: PATCH (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupId}/my-settings — connectHeadGroupSettingsForCommunity: Group Settings: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/groups/{groupID}/topics — connectGetGroupTopics: Group Topics: GET
- HEAD /services/data/v{version}/chatter/groups/{groupID}/topics — connectHeadGroupTopics: Group Topics: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupID}/topics — connectGetGroupTopicsForCommunity: Group Topics: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/groups/{groupID}/topics — connectHeadGroupTopicsForCommunity: Group Topics: HEAD (Experience Cloud site)
- POST /services/data/v{version}/chatter/groups/group/{groupId}/invite — connectPostGroupInvites: Group Invites: POST

## Chatter: Influence
- GET /services/data/v{version}/chatter/influence/thresholds — connectGetInfluenceThresholds: Influence Thresholds: GET
- HEAD /services/data/v{version}/chatter/influence/thresholds — connectHeadInfluenceThresholds: Influence Thresholds: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/influence/thresholds — connectGetInfluenceThresholdsForCommunity: Influence Thresholds: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/influence/thresholds — connectHeadInfluenceThresholdsForCommunity: Influence Thresholds: HEAD (Experience Cloud site)

## Chatter: Likes
- GET /services/data/v{version}/chatter/likes/{likeId} — connectGetLikesResource: Likes Resource: GET
- DELETE /services/data/v{version}/chatter/likes/{likeId} — connectDeleteLikesResource: Likes Resource: DELETE
- HEAD /services/data/v{version}/chatter/likes/{likeId} — connectHeadLikesResource: Likes Resource: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/likes/{likeId} — connectGetLikesResourceForCommunity: Likes Resource: GET (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/chatter/likes/{likeId} — connectDeleteLikesResourceForCommunity: Likes Resource: DELETE (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/likes/{likeId} — connectHeadLikesResourceForCommunity: Likes Resource: HEAD (Experience Cloud site)

## Chatter: Mentions
- GET /services/data/v{version}/chatter/mentions/completions — connectGetMentionsCompletions: Mentions Completions: GET
- HEAD /services/data/v{version}/chatter/mentions/completions — connectHeadMentionsCompletions: Mentions Completions: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/mentions/completions — connectGetMentionsCompletionsForCommunity: Mentions Completions: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/mentions/completions — connectHeadMentionsCompletionsForCommunity: Mentions Completions: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/mentions/validations — connectGetMentionsValidations: Mentions Validations: GET
- HEAD /services/data/v{version}/chatter/mentions/validations — connectHeadMentionsValidations: Mentions Validations: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/mentions/validations — connectGetMentionsValidationsForCommunity: Mentions Validations: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/mentions/validations — connectHeadMentionsValidationsForCommunity: Mentions Validations: HEAD (Experience Cloud site)

## Chatter: Missions
- PATCH /services/data/v{version}/connect/communities/{communityId}/missions/users/{userId} — connectPatchMissionsUserActivityUpdate: Missions User Activity, Update: PATCH
- GET /services/data/v{version}/connect/communities/{communityId}/missions/users/{userId}/activities/export-job — connectGetMissionsUserActivityExport: Missions User Activity, Export: GET
- POST /services/data/v{version}/connect/communities/{communityId}/missions/users/{userId}/activities/purge-job — connectPostMissionsUserActivityPurge: Missions User Activity, Purge: POST
- POST /services/data/v{version}/connect/communities/{communityId}/missions/activities/purge-job — connectPostMissionsUsersActivityPurge: Missions Users Activity, Purge: POST
- GET /services/data/v{version}/connect/communities/{communityId}/missions/users/{userId}/progress — connectGetMissionsUserActivityProgress: Missions User Activity, Progress: GET

## Chatter: Question and Answers
- GET /services/data/v{version}/connect/question-and-answers/suggestions — connectGetQuestionAndAnswersSuggestionsResource: Question and Answers Suggestions Resource: GET
- GET /services/data/v{version}/connect/communities/{communityId}/question-and-answers/suggestions — connectGetQuestionAndAnswersSuggestionsResourceForCommunity: Question and Answers Suggestions Resource: GET (Experience Cloud site)
- GET /services/data/v{version}/connect/communities/{communityId}/question-and-answers/top-unanswered — connectGetTopUnansweredQuestions: Top Unanswered Questions (Pilot): GET

## Chatter: Scheduled Custom Recommendations
- GET /services/data/v{version}/connect/scheduled-recommendations — connectGetScheduledCustomRecommendations: Scheduled Custom Recommendations: GET
- POST /services/data/v{version}/connect/scheduled-recommendations — connectPostScheduledCustomRecommendations: Scheduled Custom Recommendations: POST
- GET /services/data/v{version}/connect/communities/{communityId}/scheduled-recommendations — connectGetScheduledCustomRecommendationsForCommunity: Scheduled Custom Recommendations: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/scheduled-recommendations — connectPostScheduledCustomRecommendationsForCommunity: Scheduled Custom Recommendations: POST (Experience Cloud site)
- GET /services/data/v{version}/connect/scheduled-recommendations/{scheduledRecommendationId} — connectGetScheduledCustomRecommendation: Scheduled Custom Recommendation: GET
- PATCH /services/data/v{version}/connect/scheduled-recommendations/{scheduledRecommendationId} — connectPatchScheduledCustomRecommendation: Scheduled Custom Recommendation: PATCH
- DELETE /services/data/v{version}/connect/scheduled-recommendations/{scheduledRecommendationId} — connectDeleteScheduledCustomRecommendation: Scheduled Custom Recommendation: DELETE
- GET /services/data/v{version}/connect/communities/{communityId}/scheduled-recommendations/{scheduledRecommendationId} — connectGetScheduledCustomRecommendationForCommunity: Scheduled Custom Recommendation: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/scheduled-recommendations/{scheduledRecommendationId} — connectPatchScheduledCustomRecommendationForCommunity: Scheduled Custom Recommendation: PATCH (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/scheduled-recommendations/{scheduledRecommendationId} — connectDeleteScheduledCustomRecommendationForCommunity: Scheduled Custom Recommendation: DELETE (Experience Cloud site)

## Chatter: Subscriptions
- GET /services/data/v{version}/chatter/subscriptions/{subscriptionId} — connectGetSubscriptionsResource: Subscriptions Resource: GET
- DELETE /services/data/v{version}/chatter/subscriptions/{subscriptionId} — connectDeleteSubscriptionsResource: Subscriptions Resource: DELETE
- HEAD /services/data/v{version}/chatter/subscriptions/{subscriptionId} — connectHeadSubscriptionsResource: Subscriptions Resource: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/subscriptions/{subscriptionId} — connectGetSubscriptionsResourceForCommunity: Subscriptions Resource: GET (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/chatter/subscriptions/{subscriptionId} — connectDeleteSubscriptionsResourceForCommunity: Subscriptions Resource: DELETE (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/subscriptions/{subscriptionId} — connectHeadSubscriptionsResourceForCommunity: Subscriptions Resource: HEAD (Experience Cloud site)

## Chatter: Subscriptions Notifications Member
- GET /services/data/v{version}/connect/chatter/subscriptions/notification/{entityId}/members/{userId} — connectGetSubscriptionsNotificationsMemberResource: Subscriptions Notifications Member Resource: GET
- POST /services/data/v{version}/connect/chatter/subscriptions/notification/{entityId}/members/{userId} — connectPostSubscriptionsNotificationsMemberResource: Subscriptions Notifications Member Resource: POST
- DELETE /services/data/v{version}/connect/chatter/subscriptions/notification/{entityId}/members/{userId} — connectDeleteSubscriptionsNotificationsMemberResource: Subscriptions Notifications Member Resource: DELETE
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/subscriptions/notification/{entityId}/members/{userId} — connectGetSubscriptionsNotificationsMemberResourceForCommunity: Subscriptions Notifications Member Resource: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/subscriptions/notification/{entityId}/members/{userId} — connectPostSubscriptionsNotificationsMemberResourceForCommunity: Subscriptions Notifications Member Resource: POST (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/chatter/subscriptions/notification/{entityId}/members/{userId} — connectDeleteSubscriptionsNotificationsMemberResourceForCommunity: Subscriptions Notifications Member Resource: DELETE (Experience Cloud site)

## Chatter: Topics
- GET /services/data/v{version}/connect/topics/{topicId}/endorsements — connectGetTopicsEndorsePeople: Topics, Endorse People: GET
- POST /services/data/v{version}/connect/topics/{topicId}/endorsements — connectPostTopicsEndorsePeople: Topics, Endorse People: POST
- HEAD /services/data/v{version}/connect/topics/{topicId}/endorsements — connectHeadTopicsEndorsePeople: Topics, Endorse People: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/topics/{topicId}/endorsements — connectGetTopicsEndorsePeopleForCommunity: Topics, Endorse People: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/topics/{topicId}/endorsements — connectPostTopicsEndorsePeopleForCommunity: Topics, Endorse People: POST (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/topics/{topicId}/endorsements — connectHeadTopicsEndorsePeopleForCommunity: Topics, Endorse People: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/topic-endorsements/{endorsementId} — connectGetTopicEndorsements: Topic Endorsements: GET
- DELETE /services/data/v{version}/connect/topic-endorsements/{endorsementId} — connectDeleteTopicEndorsements: Topic Endorsements: DELETE
- HEAD /services/data/v{version}/connect/topic-endorsements/{endorsementId} — connectHeadTopicEndorsements: Topic Endorsements: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/topic-endorsements/{endorsementId} — connectGetTopicEndorsementsForCommunity: Topic Endorsements: GET (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/topic-endorsements/{endorsementId} — connectDeleteTopicEndorsementsForCommunity: Topic Endorsements: DELETE (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/topic-endorsements/{endorsementId} — connectHeadTopicEndorsementsForCommunity: Topic Endorsements: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/topics/{topicId}/groups — connectGetTopicGroups: Topic Groups: GET
- HEAD /services/data/v{version}/connect/topics/{topicId}/groups — connectHeadTopicGroups: Topic Groups: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/topics/{topicId}/groups — connectGetTopicGroupsForCommunity: Topic Groups: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/topics/{topicId}/groups — connectHeadTopicGroupsForCommunity: Topic Groups: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/topics/{topicId}/knowledgeable-users — connectGetTopicsKnowledgeablePeopleList: Topics, Knowledgeable People List: GET
- HEAD /services/data/v{version}/connect/topics/{topicId}/knowledgeable-users — connectHeadTopicsKnowledgeablePeopleList: Topics, Knowledgeable People List: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/topics/{topicId}/knowledgeable-users — connectGetTopicsKnowledgeablePeopleListForCommunity: Topics, Knowledgeable People List: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/topics/{topicId}/knowledgeable-users — connectHeadTopicsKnowledgeablePeopleListForCommunity: Topics, Knowledgeable People List: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/topics/{topicId}/topic-opt-outs — connectGetTopicsOptOutsFromKnowledgeablePeopleList: Topics, Opt Outs from Knowledgeable People List: GET
- POST /services/data/v{version}/connect/topics/{topicId}/topic-opt-outs — connectPostTopicsOptOutsFromKnowledgeablePeopleList: Topics, Opt Outs from Knowledgeable People List: POST
- HEAD /services/data/v{version}/connect/topics/{topicId}/topic-opt-outs — connectHeadTopicsOptOutsFromKnowledgeablePeopleList: Topics, Opt Outs from Knowledgeable People List: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/topics/{topicId}/topic-opt-outs — connectGetTopicsOptOutsFromKnowledgeablePeopleListForCommunity: Topics, Opt Outs from Knowledgeable People List: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/topics/{topicId}/topic-opt-outs — connectPostTopicsOptOutsFromKnowledgeablePeopleListForCommunity: Topics, Opt Outs from Knowledgeable People List: POST (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/topics/{topicId}/topic-opt-outs — connectHeadTopicsOptOutsFromKnowledgeablePeopleListForCommunity: Topics, Opt Outs from Knowledgeable People List: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/topic-opt-outs/{topicOptOutId} — connectGetTopicsOptOutFromKnowledgeablePeopleList: Topics, Opt Out from Knowledgeable People List: GET
- DELETE /services/data/v{version}/connect/topic-opt-outs/{topicOptOutId} — connectDeleteTopicsOptOutFromKnowledgeablePeopleList: Topics, Opt Out from Knowledgeable People List: DELETE
- HEAD /services/data/v{version}/connect/topic-opt-outs/{topicOptOutId} — connectHeadTopicsOptOutFromKnowledgeablePeopleList: Topics, Opt Out from Knowledgeable People List: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/topic-opt-outs/{topicOptOutId} — connectGetTopicsOptOutFromKnowledgeablePeopleListForCommunity: Topics, Opt Out from Knowledgeable People List: GET (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/topic-opt-outs/{topicOptOutId} — connectDeleteTopicsOptOutFromKnowledgeablePeopleListForCommunity: Topics, Opt Out from Knowledgeable People List: DELETE (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/topic-opt-outs/{topicOptOutId} — connectHeadTopicsOptOutFromKnowledgeablePeopleListForCommunity: Topics, Opt Out from Knowledgeable People List: HEAD (Experience Cloud site)

## Chatter: User Profiles
- GET /services/data/v{version}/connect/user-profiles/{userID} — connectGetUserProfilesResource: User Profiles Resource: GET
- HEAD /services/data/v{version}/connect/user-profiles/{userID} — connectHeadUserProfilesResource: User Profiles Resource: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/user-profiles/{userID} — connectGetUserProfilesResourceForCommunity: User Profiles Resource: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/user-profiles/{userID} — connectHeadUserProfilesResourceForCommunity: User Profiles Resource: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/user-profiles/{userId}/banner-photo — connectGetUserProfilesBannerPhoto: User Profiles Banner Photo: GET
- POST /services/data/v{version}/connect/user-profiles/{userId}/banner-photo — connectPostUserProfilesBannerPhoto: User Profiles Banner Photo: POST
- DELETE /services/data/v{version}/connect/user-profiles/{userId}/banner-photo — connectDeleteUserProfilesBannerPhoto: User Profiles Banner Photo: DELETE
- HEAD /services/data/v{version}/connect/user-profiles/{userId}/banner-photo — connectHeadUserProfilesBannerPhoto: User Profiles Banner Photo: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/user-profiles/{userId}/banner-photo — connectGetUserProfilesBannerPhotoForCommunity: User Profiles Banner Photo: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/user-profiles/{userId}/banner-photo — connectPostUserProfilesBannerPhotoForCommunity: User Profiles Banner Photo: POST (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/user-profiles/{userId}/banner-photo — connectDeleteUserProfilesBannerPhotoForCommunity: User Profiles Banner Photo: DELETE (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/user-profiles/{userId}/banner-photo — connectHeadUserProfilesBannerPhotoForCommunity: User Profiles Banner Photo: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/user-profiles/{userID}/photo — connectGetUserProfilesPhoto: User Profiles Photo: GET
- POST /services/data/v{version}/connect/user-profiles/{userID}/photo — connectPostUserProfilesPhoto: User Profiles Photo: POST
- DELETE /services/data/v{version}/connect/user-profiles/{userID}/photo — connectDeleteUserProfilesPhoto: User Profiles Photo: DELETE
- GET /services/data/v{version}/connect/communities/{communityId}/user-profiles/{userID}/photo — connectGetUserProfilesPhotoForCommunity: User Profiles Photo: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/user-profiles/{userID}/photo — connectPostUserProfilesPhotoForCommunity: User Profiles Photo: POST (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/user-profiles/{userID}/photo — connectDeleteUserProfilesPhotoForCommunity: User Profiles Photo: DELETE (Experience Cloud site)

## Chatter: Users
- GET /services/data/v{version}/chatter/users — connectGetUserInformation: User Information: GET
- HEAD /services/data/v{version}/chatter/users — connectHeadUserInformation: User Information: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users — connectGetUserInformationForCommunity: User Information: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/users — connectHeadUserInformationForCommunity: User Information: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/users/{userId} — connectGetUserProfileInformation: User Profile Information: GET
- PATCH /services/data/v{version}/chatter/users/{userId} — connectPatchUserProfileInformation: User Profile Information: PATCH
- HEAD /services/data/v{version}/chatter/users/{userId} — connectHeadUserProfileInformation: User Profile Information: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId} — connectGetUserProfileInformationForCommunity: User Profile Information: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId} — connectPatchUserProfileInformationForCommunity: User Profile Information: PATCH (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId} — connectHeadUserProfileInformationForCommunity: User Profile Information: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/users/batch/{user_list} — connectGetBatchUserInformation: Batch User Information: GET
- HEAD /services/data/v{version}/chatter/users/batch/{user_list} — connectHeadBatchUserInformation: Batch User Information: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users/batch/{user_list} — connectGetBatchUserInformationForCommunity: Batch User Information: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/users/batch/{user_list} — connectHeadBatchUserInformationForCommunity: Batch User Information: HEAD (Experience Cloud site)
- POST /services/data/v{version}/chatter/users/{userId}/activities/export-job — connectPostUserActivityExport: User Activity, Export: POST
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/activities/export-job — connectPostUserActivityExportForCommunity: User Activity, Export: POST (Experience Cloud site)
- POST /services/data/v{version}/chatter/users/{userId}/activities/purge-job — connectPostUserActivityPurge: User Activity, Purge: POST
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/activities/purge-job — connectPostUserActivityPurgeForCommunity: User Activity, Purge: POST (Experience Cloud site)
- GET /services/data/v{version}/chatter/users/{userId}/conversations — connectGetUserConversationsGeneral: User Conversations, General: GET
- HEAD /services/data/v{version}/chatter/users/{userId}/conversations — connectHeadUserConversationsGeneral: User Conversations, General: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/conversations — connectGetUserConversationsGeneralForCommunity: User Conversations, General: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/conversations — connectHeadUserConversationsGeneralForCommunity: User Conversations, General: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/users/{userId}/conversations/{conversationId} — connectGetUserConversationsSpecific: User Conversations, Specific: GET
- PATCH /services/data/v{version}/chatter/users/{userId}/conversations/{conversationId} — connectPatchUserConversationsSpecific: User Conversations, Specific: PATCH
- HEAD /services/data/v{version}/chatter/users/{userId}/conversations/{conversationId} — connectHeadUserConversationsSpecific: User Conversations, Specific: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/conversations/{conversationId} — connectGetUserConversationsSpecificForCommunity: User Conversations, Specific: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/conversations/{conversationId} — connectPatchUserConversationsSpecificForCommunity: User Conversations, Specific: PATCH (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/conversations/{conversationId} — connectHeadUserConversationsSpecificForCommunity: User Conversations, Specific: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/users/{userId}/conversations/unread-count — connectGetGetUnreadCountForConversations: Get Unread Count for Conversations: GET
- HEAD /services/data/v{version}/chatter/users/{userId}/conversations/unread-count — connectHeadGetUnreadCountForConversations: Get Unread Count for Conversations: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/conversations/unread-count — connectGetGetUnreadCountForConversationsForCommunity: Get Unread Count for Conversations: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/conversations/unread-count — connectHeadGetUnreadCountForConversationsForCommunity: Get Unread Count for Conversations: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/users/{userId}/followers — connectGetUserFollowers: User Followers: GET
- HEAD /services/data/v{version}/chatter/users/{userId}/followers — connectHeadUserFollowers: User Followers: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/followers — connectGetUserFollowersForCommunity: User Followers: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/followers — connectHeadUserFollowersForCommunity: User Followers: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/users/{userId}/following — connectGetFollowing: Following: GET
- POST /services/data/v{version}/chatter/users/{userId}/following — connectPostFollowing: Following: POST
- HEAD /services/data/v{version}/chatter/users/{userId}/following — connectHeadFollowing: Following: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/following — connectGetFollowingForCommunity: Following: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/following — connectPostFollowingForCommunity: Following: POST (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/following — connectHeadFollowingForCommunity: Following: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/users/{userId}/groups — connectGetUserGroups: User Groups: GET
- HEAD /services/data/v{version}/chatter/users/{userId}/groups — connectHeadUserGroups: User Groups: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/groups — connectGetUserGroupsForCommunity: User Groups: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/groups — connectHeadUserGroupsForCommunity: User Groups: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/users/{userId}/knowledgeable-about-topics — connectGetTopicsAUserIsKnowledgeableAbout: Topics a User Is Knowledgeable About: GET
- HEAD /services/data/v{version}/chatter/users/{userId}/knowledgeable-about-topics — connectHeadTopicsAUserIsKnowledgeableAbout: Topics a User Is Knowledgeable About: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/knowledgeable-about-topics — connectGetTopicsAUserIsKnowledgeableAboutForCommunity: Topics a User Is Knowledgeable About: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/knowledgeable-about-topics — connectHeadTopicsAUserIsKnowledgeableAboutForCommunity: Topics a User Is Knowledgeable About: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/users/batch/{userIds}/knowledgeable-about-topics — connectGetTopicsAUserIsKnowledgeableAboutBatchUsers: Topics a User Is Knowledgeable About: Batch Users: GET
- HEAD /services/data/v{version}/chatter/users/batch/{userIds}/knowledgeable-about-topics — connectHeadTopicsAUserIsKnowledgeableAboutBatchUsers: Topics a User Is Knowledgeable About: Batch Users: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users/batch/{userIds}/knowledgeable-about-topics — connectGetTopicsAUserIsKnowledgeableAboutBatchUsersForCommunity: Topics a User Is Knowledgeable About: Batch Users: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/users/batch/{userIds}/knowledgeable-about-topics — connectHeadTopicsAUserIsKnowledgeableAboutBatchUsersForCommunity: Topics a User Is Knowledgeable About: Batch Users: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/users/{userId}/messages — connectGetUserMessagesGeneral: User Messages, General: GET
- POST /services/data/v{version}/chatter/users/{userId}/messages — connectPostUserMessagesGeneral: User Messages, General: POST
- HEAD /services/data/v{version}/chatter/users/{userId}/messages — connectHeadUserMessagesGeneral: User Messages, General: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/messages — connectGetUserMessagesGeneralForCommunity: User Messages, General: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/messages — connectPostUserMessagesGeneralForCommunity: User Messages, General: POST (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/messages — connectHeadUserMessagesGeneralForCommunity: User Messages, General: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/users/{userId}/messages/{messageId} — connectGetUserMessagesSpecific: User Messages, Specific: GET
- HEAD /services/data/v{version}/chatter/users/{userId}/messages/{messageId} — connectHeadUserMessagesSpecific: User Messages, Specific: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/messages/{messageId} — connectGetUserMessagesSpecificForCommunity: User Messages, Specific: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/messages/{messageId} — connectHeadUserMessagesSpecificForCommunity: User Messages, Specific: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/users/{userId}/recommendations — connectGetUserRecommendationsGeneral: User Recommendations, General: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/recommendations — connectGetUserRecommendationsGeneralForCommunity: User Recommendations, General: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/users/{userId}/recommendations/{action} — connectGetUserRecommendationsForASpecificAction: User Recommendations for a Specific Action: GET
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/recommendations/{action} — connectGetUserRecommendationsForASpecificActionForCommunity: User Recommendations for a Specific Action: GET (Experience Cloud site)
- GET /services/data/v{version}/chatter/users/{userId}/recommendations/{action}/{objectCategory} — connectGetUserRecommendationsForASpecificActionAndObjectCategory: User Recommendations for a Specific Action and Object Category: GET
- DELETE /services/data/v{version}/chatter/users/{userId}/recommendations/{action}/{objectCategory} — connectDeleteUserRecommendationsForASpecificActionAndObjectID: User Recommendations for a Specific Action and Object ID: DELETE
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/recommendations/{action}/{objectCategory} — connectGetUserRecommendationsForASpecificActionAndObjectCategoryForCommunity: User Recommendations for a Specific Action and Object Category: GET (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/recommendations/{action}/{objectCategory} — connectDeleteUserRecommendationsForASpecificActionAndObjectIDForCommunity: User Recommendations for a Specific Action and Object ID: DELETE (Experience Cloud site)
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/reputation — connectGetUserReputation: User Reputation: GET
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/reputation — connectHeadUserReputation: User Reputation: HEAD
- GET /services/data/v{version}/chatter/users/{userId}/settings — connectGetUserSettings: User Settings: GET
- PATCH /services/data/v{version}/chatter/users/{userId}/settings — connectPatchUserSettings: User Settings: PATCH
- HEAD /services/data/v{version}/chatter/users/{userId}/settings — connectHeadUserSettings: User Settings: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/settings — connectGetUserSettingsForCommunity: User Settings: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/settings — connectPatchUserSettingsForCommunity: User Settings: PATCH (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/settings — connectHeadUserSettingsForCommunity: User Settings: HEAD (Experience Cloud site)
- GET /services/data/v{version}/chatter/users/{userId}/topics — connectGetTopicsRecentlyUsed: Topics Recently Used: GET
- HEAD /services/data/v{version}/chatter/users/{userId}/topics — connectHeadTopicsRecentlyUsed: Topics Recently Used: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/topics — connectGetTopicsRecentlyUsedForCommunity: Topics Recently Used: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/topics — connectHeadTopicsRecentlyUsedForCommunity: Topics Recently Used: HEAD (Experience Cloud site)

## Composite
- GET /services/data/v{version}/composite — listCompositeResources: List the available composite resources
- POST /services/data/v{version}/composite — composite: Run up to 25 subrequests in a single call
- POST /services/data/v{version}/composite/batch — compositeBatch: Run up to 25 independent subrequests in a single call
- POST /services/data/v{version}/composite/graph — compositeGraph: Run up to 500 subrequests as independently committed graphs
- POST /services/data/v{version}/composite/sobjects — createRecordCollection: Create up to 200 records in a single call
- PATCH /services/data/v{version}/composite/sobjects — updateRecordCollection: Update up to 200 records in a single call
- DELETE /services/data/v{version}/composite/sobjects — deleteRecordCollection: Delete up to 200 records in a single call
- GET /services/data/v{version}/composite/sobjects/{sObjectName} — getRecordCollection: Get up to 2000 records of one object by id
- POST /services/data/v{version}/composite/sobjects/{sObjectName} — getRecordCollectionByPost: Get records of one object by posting a list of ids
- PATCH /services/data/v{version}/composite/sobjects/{sObjectName}/{externalIdFieldName} — upsertRecordCollection: Upsert up to 200 records by external id
- POST /services/data/v{version}/composite/tree/{sObjectName} — createSObjectTree: Create one or more record trees in a single call

## Connect: Action Links
- POST /services/data/v{version}/connect/action-link-group-definitions — connectPostActionLinkGroupDefinitions: Action Link Group Definitions: POST
- POST /services/data/v{version}/connect/communities/{communityId}/action-link-group-definitions — connectPostActionLinkGroupDefinitionsForCommunity: Action Link Group Definitions: POST (Experience Cloud site)
- GET /services/data/v{version}/connect/action-link-group-definitions/{actionLinkGroupId} — connectGetActionLinkGroupDefinition: Action Link Group Definition: GET
- DELETE /services/data/v{version}/connect/action-link-group-definitions/{actionLinkGroupId} — connectDeleteActionLinkGroupDefinition: Action Link Group Definition: DELETE
- HEAD /services/data/v{version}/connect/action-link-group-definitions/{actionLinkGroupId} — connectHeadActionLinkGroupDefinition: Action Link Group Definition: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/action-link-group-definitions/{actionLinkGroupId} — connectGetActionLinkGroupDefinitionForCommunity: Action Link Group Definition: GET (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/action-link-group-definitions/{actionLinkGroupId} — connectDeleteActionLinkGroupDefinitionForCommunity: Action Link Group Definition: DELETE (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/action-link-group-definitions/{actionLinkGroupId} — connectHeadActionLinkGroupDefinitionForCommunity: Action Link Group Definition: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/action-link-groups/{actionLinkGroupId} — connectGetActionLinkGroup: Action Link Group: GET
- HEAD /services/data/v{version}/connect/action-link-groups/{actionLinkGroupId} — connectHeadActionLinkGroup: Action Link Group: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/action-link-groups/{actionLinkGroupId} — connectGetActionLinkGroupForCommunity: Action Link Group: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/action-link-groups/{actionLinkGroupId} — connectHeadActionLinkGroupForCommunity: Action Link Group: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/action-links/{actionLinkId} — connectGetActionLink: Action Link: GET
- PATCH /services/data/v{version}/connect/action-links/{actionLinkId} — connectPatchActionLink: Action Link: PATCH
- HEAD /services/data/v{version}/connect/action-links/{actionLinkId} — connectHeadActionLink: Action Link: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/action-links/{actionLinkId} — connectGetActionLinkForCommunity: Action Link: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/action-links/{actionLinkId} — connectPatchActionLinkForCommunity: Action Link: PATCH (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/action-links/{actionLinkId} — connectHeadActionLinkForCommunity: Action Link: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/action-links/{actionLinkId}/diagnostic-info — connectGetActionLinkDiagnosticInformation: Action Link Diagnostic Information: GET
- HEAD /services/data/v{version}/connect/action-links/{actionLinkId}/diagnostic-info — connectHeadActionLinkDiagnosticInformation: Action Link Diagnostic Information: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/action-links/{actionLinkId}/diagnostic-info — connectGetActionLinkDiagnosticInformationForCommunity: Action Link Diagnostic Information: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/action-links/{actionLinkId}/diagnostic-info — connectHeadActionLinkDiagnosticInformationForCommunity: Action Link Diagnostic Information: HEAD (Experience Cloud site)

## Connect: Activity Reminders
- GET /services/data/v{version}/connect/reminders/activities — connectGetActivityReminders: Activity Reminders: GET
- GET /services/data/v{version}/connect/reminders/{activityId} — connectGetActivityReminder: Activity Reminder: GET
- PUT /services/data/v{version}/connect/reminders/{activityId} — connectPutActivityReminder: Activity Reminder: PUT
- PATCH /services/data/v{version}/connect/reminders/{activityId} — connectPatchActivityReminder: Activity Reminder: PATCH
- DELETE /services/data/v{version}/connect/reminders/{activityId} — connectDeleteActivityReminder: Activity Reminder: DELETE

## Connect: Agentforce Data Libraries (Beta)
- GET /services/data/v{version}/einstein/data-libraries — connectGetListLibrariesOrCreateALibrary: List Libraries or Create a Library: GET
- POST /services/data/v{version}/einstein/data-libraries — connectPostListLibrariesOrCreateALibrary: List Libraries or Create a Library: POST
- GET /services/data/v{version}/einstein/data-libraries/{libraryId} — connectGetGetUpdateOrDeleteALibrary: Get, Update, or Delete a Library: GET
- PATCH /services/data/v{version}/einstein/data-libraries/{libraryId} — connectPatchGetUpdateOrDeleteALibrary: Get, Update, or Delete a Library: PATCH
- DELETE /services/data/v{version}/einstein/data-libraries/{libraryId} — connectDeleteGetUpdateOrDeleteALibrary: Get, Update, or Delete a Library: DELETE
- POST /services/data/v{version}/einstein/data-libraries/{libraryId}/file-upload-urls — connectPostGenerateURLsForUploadingFiles: Generate URLs for Uploading Files: POST
- POST /services/data/v{version}/einstein/data-libraries/{libraryId}/files — connectPostAddFilesToALibrary: Add Files to a Library: POST
- POST /services/data/v{version}/einstein/data-libraries/{libraryId}/indexing — connectPostIndexLibraryResources: Index Library Resources: POST
- GET /services/data/v{version}/einstein/data-libraries/{libraryId}/status — connectGetCheckLibraryStatus: Check Library Status: GET
- GET /services/data/v{version}/einstein/data-libraries/{libraryId}/upload-readiness — connectGetCheckUploadReadiness: Check Upload Readiness: GET

## Connect: Application for Program
- POST /services/data/v{version}/connect/eu-program/applications — connectPostApplicationForProgram: Application for Program: POST

## Connect: Batch
- POST /services/data/v{version}/connect/batch — connectPostBatchResource: Batch Resource: POST

## Connect: Bot Version Activation
- GET /services/data/v{version}/connect/bot-versions/{botVersionId}/activation — connectGetBotVersionActivationResource: Bot Version Activation Resource: GET
- POST /services/data/v{version}/connect/bot-versions/{botVersionId}/activation — connectPostBotVersionActivationResource: Bot Version Activation Resource: POST

## Connect: Briefcase Priming Records
- GET /services/data/v{version}/connect/briefcase/priming-records — connectGetBriefcasePrimingRecordsResource: Briefcase Priming Records Resource: GET

## Connect: CMS Managed Content
- GET /services/data/v{version}/connect/communities/{communityId}/managed-content/delivery — connectGetManagedContentDeliveryExperienceCloudSite: Managed Content Delivery, Experience Cloud Site: GET
- GET /services/data/v{version}/connect/communities/{communityId}/managed-content/delivery/contents/search — connectGetManagedContentDeliverySearchExperienceCloudSite: Managed Content Delivery Search, Experience Cloud Site: GET
- GET /services/data/v{version}/connect/cms/delivery/channels — connectGetCMSDeliveryChannels: CMS Delivery Channels: GET
- GET /services/data/v{version}/connect/cms/delivery/channels/{channelId}/contents/query — connectGetCMSDeliveryChannelQuery: CMS Delivery, Channel Query: GET
- GET /services/data/v{version}/connect/cms/delivery/channels/{channelId}/contents/search — connectGetCMSDeliverySearchChannel: CMS Delivery Search, Channel: GET
- GET /services/data/v{version}/connect/cms/delivery/channels/{channelId}/media/{mediaGUID}/content — connectGetCMSDeliveryContentChannel: CMS Delivery Content, Channel: GET
- GET /services/data/v{version}/connect/cms/channels/{channelId}/searchable-content-types — connectGetCMSSearchableContentTypesChannel: CMS Searchable Content Types, Channel: GET
- PATCH /services/data/v{version}/connect/cms/channels/{channelId}/searchable-content-types — connectPatchCMSSearchableContentTypesChannel: CMS Searchable Content Types, Channel: PATCH
- GET /services/data/v{version}/connect/cms/folders/{folderId} — connectGetCMSFolder: CMS Folder: GET

## Connect: Call Coaching
- GET /services/data/v{version}/callcoaching/{callCoachingMediaProviderId} — connectGetCallCoaching: Call Coaching: GET
- POST /services/data/v{version}/voicecalls — connectPostVoiceCalls: Voice Calls: POST
- POST /services/data/v{version}/voicecalls/{voiceCallId}/audio_upload — connectPostVoiceCallAudioUpload: Voice Call Audio Upload: POST

## Connect: Clean
- GET /services/data/v{version}/clean/data-services — connectGetCleanRuleDataServices: Clean Rule Data Services: GET
- GET /services/data/v{version}/clean/data-services/{dataServiceId}/metrics — connectGetCleanRuleDataServiceMetrics: Clean Rule Data Service Metrics: GET
- GET /services/data/v{version}/clean/{recordId}/rules/statuses — connectGetCleanRuleStatuses: Clean Rule Statuses: GET

## Connect: Commerce B2B
- GET /services/data/v{version}/connect/business-objectives — connectGetBusinessObjectives: Business Objectives: GET
- PATCH /services/data/v{version}/connect/business-objectives — connectPatchBusinessObjectives: Business Objectives: PATCH
- GET /services/data/v{version}/connect/business-objectives/recommendations — connectGetBusinessObjectivesRecommendations: Business Objectives, Recommendations: GET
- POST /services/data/v{version}/connect/business-objectives/recommendations — connectPostBusinessObjectivesRecommendations: Business Objectives, Recommendations: POST
- PUT /services/data/v{version}/connect/business-objectives/recommendations — connectPutBusinessObjectivesRecommendations: Business Objectives, Recommendations: PUT
- PATCH /services/data/v{version}/connect/business-objectives/recommendations — connectPatchBusinessObjectivesRecommendations: Business Objectives, Recommendations: PATCH
- GET /services/data/v{version}/commerce/extension/mappings/{mappingId} — connectGetCommerceExtensionMapping: Commerce Extension Mapping: GET
- PUT /services/data/v{version}/commerce/extension/mappings/{mappingId} — connectPutCommerceExtensionMapping: Commerce Extension Mapping: PUT
- DELETE /services/data/v{version}/commerce/extension/mappings/{mappingId} — connectDeleteCommerceExtensionMapping: Commerce Extension Mapping: DELETE
- GET /services/data/v{version}/commerce/extension/mappings — connectGetCommerceExtensionMappings: Commerce Extension Mappings: GET
- POST /services/data/v{version}/commerce/extension/mappings — connectPostCommerceExtensionMappings: Commerce Extension Mappings: POST
- GET /services/data/v{version}/commerce/extension/providers/{providerId} — connectGetCommerceExtensionProvider: Commerce Extension Provider: GET
- PATCH /services/data/v{version}/commerce/extension/providers/{providerId} — connectPatchCommerceExtensionProvider: Commerce Extension Provider: PATCH
- DELETE /services/data/v{version}/commerce/extension/providers/{providerId} — connectDeleteCommerceExtensionProvider: Commerce Extension Provider: DELETE
- GET /services/data/v{version}/commerce/extension/providers — connectGetCommerceExtensionProviders: Commerce Extension Providers: GET
- POST /services/data/v{version}/commerce/extension/providers — connectPostCommerceExtensionProviders: Commerce Extension Providers: POST
- GET /services/data/v{version}/commerce/extension/extensions — connectGetCommerceExtensions: Commerce Extensions: GET
- POST /services/data/v{version}/commerce/management/import/category/jobs — connectPostCommerceImportCategoryJobCreate: Commerce Import Category Job, Create: POST
- GET /services/data/v{version}/commerce/management/import/category/jobs/{jobId} — connectGetCommerceImportCategoryJobManage: Commerce Import Category Job, Manage: GET
- PATCH /services/data/v{version}/commerce/management/import/category/jobs/{jobId} — connectPatchCommerceImportCategoryJobManage: Commerce Import Category Job, Manage: PATCH
- POST /services/data/v{version}/commerce/management/import/product/jobs — connectPostCommerceImportProductJobCreate: Commerce Import Product Job, Create: POST
- GET /services/data/v{version}/commerce/management/import/product/jobs/{jobId} — connectGetCommerceImportProductJobManage: Commerce Import Product Job, Manage: GET
- PATCH /services/data/v{version}/commerce/management/import/product/jobs/{jobId} — connectPatchCommerceImportProductJobManage: Commerce Import Product Job, Manage: PATCH
- POST /services/data/v{version}/commerce/invoicing/invoices/collection/actions/generate — connectPostInvoiceCreation: Invoice Creation (POST): POST
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/accounts/{accountId}/addresses — connectGetCommerceWebstoreAccountAddresses: Commerce Webstore Account Addresses: GET
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/accounts/{accountId}/addresses — connectPostCommerceWebstoreAccountAddresses: Commerce Webstore Account Addresses: POST
- PATCH /services/data/v{version}/commerce/webstores/{webstoreId}/accounts/{accountId}/addresses/{addressId} — connectPatchCommerceWebstoreAccountAddress: Commerce Webstore Account Address: PATCH
- DELETE /services/data/v{version}/commerce/webstores/{webstoreId}/accounts/{accountId}/addresses/{addressId} — connectDeleteCommerceWebstoreAccountAddress: Commerce Webstore Account Address: DELETE
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/application-context — connectGetCommerceWebstoreApplicationContext: Commerce Webstore Application Context: GET
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/buyers/registrations — connectPostCommerceWebstoreBuyerRegistration: Commerce Webstore Buyer Registration: POST
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/taxes/actions/calculate-taxes — connectPostCommerceWebstoreCalculateTaxes: Commerce Webstore Calculate Taxes: POST
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/carts — connectPostCommerceWebstoreCarts: Commerce Webstore Carts: POST
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/carts/compact-summary — connectGetCommerceWebstoreCartsCompactSummary: Commerce Webstore Carts Compact Summary: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId} — connectGetCommerceWebstoreCart: Commerce Webstore Cart: GET
- PUT /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId} — connectPutCommerceWebstoreCart: Commerce Webstore Cart: PUT
- DELETE /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId} — connectDeleteCommerceWebstoreCart: Commerce Webstore Cart: DELETE
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId}/actions/add-cart-to-wishlist — connectPostCommerceWebstoreCartAddToWishlist: Commerce Webstore Cart, Add to Wishlist: POST
- POST /services/data/v{version}/commerce/webstores/{webStoreId}/carts/{cartStateOrId}/delivery-groups/actions/arrange-items — connectPostCommerceWebstoreCartArrangeItems: Commerce Webstore Cart, Arrange Items: POST
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{activeCartOrId}/actions/calculate — connectPostCommerceWebstoreCartCalculate: Commerce Webstore Cart, Calculate: POST
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId}/actions/clone — connectPostCommerceWebstoreCartClone: Commerce Webstore Cart, Clone: POST
- POST /services/data/v{version}/commerce/webstores/{webstoreID}/carts/{cartStateOrId}/actions/make-primary — connectPostCommerceWebstoreCartMakePrimary: Commerce Webstore Cart, Make Primary: POST
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId}/actions/preserve — connectPostCommerceWebstoreCartPreserve: Commerce Webstore Cart, Preserve: POST
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId}/cart-coupons — connectGetCommerceWebstoreCartCoupons: Commerce Webstore Cart Coupons: GET
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId}/cart-coupons — connectPostCommerceWebstoreCartCoupons: Commerce Webstore Cart Coupons: POST
- DELETE /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId}/cart-coupons/{cartCouponId} — connectDeleteCommerceWebstoreCartCoupon: Commerce Webstore Cart Coupon: DELETE
- GET /services/data/v{version}/commerce/webstores/{webStoreId}/carts/{cartStateOrId}/delivery-groups/{deliveryGroupId} — connectGetCommerceWebstoreCartDeliveryGroup: Commerce Webstore Cart Delivery Group: GET
- PATCH /services/data/v{version}/commerce/webstores/{webStoreId}/carts/{cartStateOrId}/delivery-groups/{deliveryGroupId} — connectPatchCommerceWebstoreCartDeliveryGroup: Commerce Webstore Cart Delivery Group: PATCH
- DELETE /services/data/v{version}/commerce/webstores/{webStoreId}/carts/{cartStateOrId}/delivery-groups/{deliveryGroupId} — connectDeleteCommerceWebstoreCartDeliveryGroup: Commerce Webstore Cart Delivery Group: DELETE
- GET /services/data/v{version}/commerce/webstores/{webStoreId}/carts/{cartStateOrId}/delivery-groups — connectGetCommerceWebstoreCartDeliveryGroups: Commerce Webstore Cart Delivery Groups: GET
- POST /services/data/v{version}/commerce/webstores/{webStoreId}/carts/{cartStateOrId}/delivery-groups — connectPostCommerceWebstoreCartDeliveryGroups: Commerce Webstore Cart Delivery Groups: POST
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{activeCartOrId}/actions/evaluate-shipping — connectPostCommerceWebstoreCartEvaluateShipping: Commerce Webstore Cart, Evaluate Shipping: POST
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{activeCartOrId}/actions/evaluate-taxes — connectPostCommerceWebstoreCartEvaluateTaxes: Commerce Webstore Cart, Evaluate Taxes: POST
- PUT /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId}/inventory-reservations — connectPutCommerceWebstoreCartInventoryReservations: Commerce Webstore Cart Inventory Reservations: PUT (deprecated)
- DELETE /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId}/inventory-reservations — connectDeleteCommerceWebstoreCartInventoryReservations: Commerce Webstore Cart Inventory Reservations: DELETE (deprecated)
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId}/messages/actions/set-visibility — connectPostCommerceWebstoreCartMessagesSetVisibility: Commerce Webstore Cart Messages, Set Visibility: POST
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId}/promotions — connectGetCommerceWebstoreCartPromotions: Commerce Webstore Cart Promotions: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId}/cart-items — connectGetCommerceWebstoreCartItems: Commerce Webstore Cart Items: GET
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId}/cart-items — connectPostCommerceWebstoreCartItems: Commerce Webstore Cart Items: POST
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId}/cart-items/batch — connectPostCommerceWebstoreCartItemsBatch: Commerce Webstore Cart Items, Batch: POST
- PATCH /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId}/cart-items/{cartItemId} — connectPatchCommerceWebstoreCartItem: Commerce Webstore Cart Item: PATCH
- DELETE /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId}/cart-items/{cartItemId} — connectDeleteCommerceWebstoreCartItem: Commerce Webstore Cart Item: DELETE
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId}/cart-items/promotions — connectGetCommerceWebstoreCartItemsPromotions: Commerce Webstore Cart Items Promotions: GET
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/carts/{cartStateOrId}/cart-items/promotions — connectPostCommerceWebstoreCartItemsPromotions: Commerce Webstore Cart Items Promotions: POST
- GET /services/data/v{version}/commerce/webstores/{webStoreId}/carts/{cartStateOrId}/products/{productId} — connectGetCommerceWebstoreCartProduct: Commerce Webstore Cart Product: GET
- GET /services/data/v{version}/commerce/webstores/{webStoreId}/carts/{cartStateOrId}/products — connectGetCommerceWebstoreCartProducts: Commerce Webstore Cart Products: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/category-menu-items — connectGetCommerceWebstoreCategoryMenuItems: Commerce Webstore Category Menu Items: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/checkouts/{activeOrCheckoutId} — connectGetCommerceWebstoreCheckout: Commerce Webstore Checkout: GET
- PATCH /services/data/v{version}/commerce/webstores/{webstoreId}/checkouts/{activeOrCheckoutId} — connectPatchCommerceWebstoreCheckout: Commerce Webstore Checkout: PATCH
- DELETE /services/data/v{version}/commerce/webstores/{webstoreId}/checkouts/{activeOrCheckoutId} — connectDeleteCommerceWebstoreCheckout: Commerce Webstore Checkout: DELETE
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/checkouts — connectPostCommerceWebstoreCheckouts: Commerce Webstore Checkouts: POST
- PUT /services/data/v{version}/commerce/webstores/{webstoreId}/checkouts — connectPutCommerceWebstoreCheckouts: Commerce Webstore Checkouts: PUT
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/checkouts/{activeOrCheckoutId}/coupons — connectPostCommerceWebstoreCheckoutCoupons: Commerce Webstore Checkout Coupons: POST (deprecated)
- DELETE /services/data/v{version}/commerce/webstores/{webstoreId}/checkouts/{activeOrCheckoutId}/coupons/{cartCouponId} — connectDeleteCommerceWebstoreCheckoutCouponDelete: Commerce Webstore Checkout Coupon, Delete: DELETE (deprecated)
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/checkouts/{activeOrCheckoutId}/orders — connectPostCommerceWebstoreCheckoutOrders: Commerce Webstore Checkout Orders: POST
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/checkouts/{activeOrCheckoutId}/orders/actions — connectPostCommerceWebstoreCheckoutPlaceOrderAction: Commerce Webstore Checkout, Place Order Action: POST
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/checkouts/{activeOrCheckoutId}/payments — connectPostCommerceWebstoreCheckoutPayments: Commerce Webstore Checkout Payments: POST
- POST /services/data/v{version}/commerce/management/webstore/{webstoreId}/composite-products — connectPostCommerceWebstoreCompositeProductsCreate: Commerce Webstore Composite Products, Create: POST
- PUT /services/data/v{version}/commerce/management/webstore/{webstoreId}/composite-products/{productId} — connectPutCommerceWebstoreCompositeProductsUpdate: Commerce Webstore Composite Products, Update: PUT
- POST /services/data/v{version}/commerce/management/webstore/{webstoreId}/composite-variations — connectPostCommerceWebstoreCompositeProductVariationsCreate: Commerce Webstore Composite Product Variations, Create: POST
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/external-managed-accounts — connectGetCommerceWebstoreExternallyManagedAccounts: Commerce Webstore Externally Managed Accounts: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/myprofile — connectGetCommerceWebstoreMyProfile: Commerce Webstore My Profile: GET
- PATCH /services/data/v{version}/commerce/webstores/{webstoreId}/myprofile — connectPatchCommerceWebstoreMyProfile: Commerce Webstore My Profile: PATCH
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/myprofile/actions/initOTP — connectPostCommerceWebstoreMyProfileInitiateOTP: Commerce Webstore My Profile Initiate OTP: POST
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/myprofile/actions/verify — connectPostCommerceWebstoreMyProfileVerifyOTP: Commerce Webstore My Profile Verify OTP: POST
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/order-summaries — connectGetCommerceWebstoreOrderSummaries: Commerce Webstore Order Summaries: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/order-summaries/{orderSummaryId} — connectGetCommerceWebstoreOrderSummary: Commerce Webstore Order Summary: GET
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/order-summaries/actions/add-order-to-cart — connectPostCommerceWebstoreAddOrderSummariesToCart: Commerce Webstore Add Order Summaries to Cart: POST
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/order-summaries/{orderSummaryId}/adjustments — connectGetCommerceWebstoreOrderSummaryAdjustments: Commerce Webstore Order Summary, Adjustments: GET
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/order-summaries/actions/authorize — connectPostCommerceWebstoreOrderSummaryAuthorization: Commerce Webstore Order Summary Authorization: POST
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/order-summaries/actions/lookup — connectGetCommerceWebstoreOrderSummaryLookup: Commerce Webstore Order Summary Lookup: GET
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/order-summaries/actions/lookup — connectPostCommerceWebstoreOrderSummaryLookup: Commerce Webstore Order Summary Lookup: POST
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/order-summaries/{orderSummaryId}/delivery-groups — connectGetCommerceWebstoreOrderDeliveryGroups: Commerce Webstore Order Delivery Groups: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/order-summaries/{orderSummaryId}/items — connectGetCommerceWebstoreOrderItems: Commerce Webstore Order Items: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/order-summaries/{orderSummaryId}/items/adjustments — connectGetCommerceWebstoreOrderItemsAdjustments: Commerce Webstore Order Items, Adjustments: GET
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/order-summaries/{orderSummaryId}/items/adjustments — connectPostCommerceWebstoreOrderItemsAdjustments: Commerce Webstore Order Items, Adjustments: POST
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/order-summaries/{orderSummaryId}/actions/add-order-to-cart — connectPostCommerceWebstoreOrderSummariesAddOrderToCart: Commerce Webstore Order Summaries Add Order to Cart: POST
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/order-summaries/async-actions/adjustment-aggregates — connectPostCommerceWebstoreOrderSummariesAdjustmentAggregates: Commerce Webstore Order Summaries, Adjustment Aggregates: POST
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/order-summaries/{orderSummaryId}/shipments — connectGetCommerceWebstoreOrderShipments: Commerce Webstore Order Shipments: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/shipments/{shipmentId}/items — connectGetCommerceWebstoreShipmentItems: Commerce Webstore Shipment Items: GET
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/payments/token — connectPostCommerceWebstorePaymentsToken: Commerce Webstore Payments Token: POST
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/products — connectGetCommerceWebstoreProducts: Commerce Webstore Products: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/products/{productId} — connectGetCommerceWebstoreProduct: Commerce Webstore Product: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/product-categories/children — connectGetCommerceWebstoreProductCategoriesChildren: Commerce Webstore Product Categories Children: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/product-categories/{productCategoryId} — connectGetCommerceWebstoreProductCategory: Commerce Webstore Product Category: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/product-category-path/product-categories/{productCategoryId} — connectGetCommerceWebstoreProductCategoryPath: Commerce Webstore Product Category Path: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/products/{productId}/children — connectGetCommerceWebstoreProductChildren: Commerce Webstore Product Children: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/products/{productId}/featured-products — connectGetCommerceWebstoreProductFeaturedProducts: Commerce Webstore Product Featured Products: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/pricing/products — connectGetCommerceWebstorePricingProducts: Commerce Webstore Pricing Products: GET
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/pricing/products — connectPostCommerceWebstorePricingProducts: Commerce Webstore Pricing Products: POST
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/pricing/products/{productId} — connectGetCommerceWebstorePricingProduct: Commerce Webstore Pricing Product: GET
- GET /services/data/v{version}/commerce/management/webstores/{webstoreId}/search/boost-bury-rules — connectGetCommerceWebstoreSearchBoostAndBuryRulesCreate: Commerce Webstore Search Boost and Bury Rules, Create: GET
- POST /services/data/v{version}/commerce/management/webstores/{webstoreId}/search/boost-bury-rules — connectPostCommerceWebstoreSearchBoostAndBuryRulesCreate: Commerce Webstore Search Boost and Bury Rules, Create: POST
- GET /services/data/v{version}/commerce/management/webstores/{webstoreId}/search/boost-bury-rules/{ruleId} — connectGetCommerceWebstoreSearchBoostAndBuryRulesManage: Commerce Webstore Search Boost and Bury Rules, Manage: GET
- DELETE /services/data/v{version}/commerce/management/webstores/{webstoreId}/search/boost-bury-rules/{ruleId} — connectDeleteCommerceWebstoreSearchBoostAndBuryRulesManage: Commerce Webstore Search Boost and Bury Rules, Manage: DELETE
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/search/products — connectGetCommerceWebstoreSearchProducts: Commerce Webstore Search Products: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/search/product-search — connectGetCommerceWebstoreProductSearch: Commerce Webstore Product Search: GET
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/search/product-search — connectPostCommerceWebstoreProductSearch: Commerce Webstore Product Search: POST
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/search/suggestions — connectGetCommerceWebstoreProductSearchSuggestions: Commerce Webstore Product Search Suggestions: GET
- POST /services/data/v{version}/commerce/promotions/actions/evaluate — connectPostCommerceWebstorePromotionsEvaluateAction: Commerce Webstore Promotions, Evaluate Action: POST
- POST /services/data/v{version}/commerce/promotions/actions/evaluate-products — connectPostCommerceWebstorePromotionsEvaluateProductsAction: Commerce Webstore Promotions, Evaluate Products Action: POST
- GET /services/data/v{version}/commerce/promotions/composite-promotions — connectGetCommerceWebstoreCompositePromotions: Commerce Webstore Composite Promotions: GET
- POST /services/data/v{version}/commerce/promotions/composite-promotions — connectPostCommerceWebstoreCompositePromotions: Commerce Webstore Composite Promotions: POST
- POST /services/data/v{version}/commerce/promotions/actions/decrease-use/coupon-codes — connectPostCommerceWebstorePromotionsCouponCodeRedemptionDecrease: Commerce Webstore Promotions, Coupon Code Redemption, Decrease: POST
- POST /services/data/v{version}/commerce/promotions/actions/increase-use/coupon-codes — connectPostCommerceWebstorePromotionsCouponCodeRedemptionIncrease: Commerce Webstore Promotions, Coupon Code Redemption, Increase: POST
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/search/sort-rules — connectGetCommerceWebstoreSearchSortRules: Commerce Webstore Search, Sort Rules: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/subscriptions/{subscriptionId}/action-history — connectGetCommerceSubscriptionActionHistory: Commerce Subscription Action History: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/subscriptions — connectGetCommerceSubscriptions: Commerce Subscriptions: GET
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/subscriptions/actions/initiate-cancellation — connectPostCommerceSubscriptionCancellation: Commerce Subscription Cancellation: POST
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/subscriptions/actions/initiate-renewal — connectPostCommerceSubscriptionRenewalInitiation: Commerce Subscription Renewal Initiation: POST
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/subscriptions/actions/initiate-amendment — connectPostCommerceSubscriptionAmendmentInitiation: Commerce Subscription Amendment Initiation: POST
- PATCH /services/data/v{version}/commerce/webstores/{webstoreId}/subscriptions/{subscriptionId}/saved-payment-methods — connectPatchCommerceSubscriptionsSavedPaymentMethod: Commerce Subscriptions, Saved Payment Method: PATCH
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/taxes/products/{productId} — connectGetCommerceWebstoreTaxes: Commerce Webstore Taxes: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/wishlists — connectGetCommerceWebstoreWishlists: Commerce Webstore Wishlists: GET
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/wishlists — connectPostCommerceWebstoreWishlists: Commerce Webstore Wishlists: POST
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/wishlists/{wishlistId} — connectGetCommerceWebstoreWishlist: Commerce Webstore Wishlist: GET
- PATCH /services/data/v{version}/commerce/webstores/{webstoreId}/wishlists/{wishlistId} — connectPatchCommerceWebstoreWishlist: Commerce Webstore Wishlist: PATCH
- DELETE /services/data/v{version}/commerce/webstores/{webstoreId}/wishlists/{wishlistId} — connectDeleteCommerceWebstoreWishlist: Commerce Webstore Wishlist: DELETE
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/wishlists/{wishlistId}/actions/add-wishlist-to-cart — connectPostCommerceWebstoreWishlistAddToCart: Commerce Webstore Wishlist, Add to Cart: POST
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/wishlists/{wishlistId}/wishlist-items — connectGetCommerceWebstoreWishlistItems: Commerce Webstore Wishlist Items: GET
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/wishlists/{wishlistId}/wishlist-items — connectPostCommerceWebstoreWishlistItems: Commerce Webstore Wishlist Items: POST
- DELETE /services/data/v{version}/commerce/webstores/{webstoreId}/wishlists/{wishlistId}/wishlist-items/{wishlistItemId} — connectDeleteCommerceWebstoreWishlistItem: Commerce Webstore Wishlist Item: DELETE
- GET /services/data/v{version}/commerce/management/webstores/{webstoreId}/search/attribute-settings/facetable-fields — connectGetCommerceManagementWebstoreSearchFacetableAttributes: Commerce Management Webstore Search, Facetable Attributes: GET
- PUT /services/data/v{version}/commerce/management/webstores/{webstoreId}/search/attribute-settings/facetable-fields — connectPutCommerceManagementWebstoreSearchFacetableAttributes: Commerce Management Webstore Search, Facetable Attributes: PUT
- GET /services/data/v{version}/commerce/management/webstores/{webstoreId}/search/attribute-settings/searchable-fields — connectGetCommerceManagementWebstoreSearchSearchableAttributes: Commerce Management Webstore Search, Searchable Attributes: GET
- PATCH /services/data/v{version}/commerce/management/webstores/{webstoreId}/search/attribute-settings/searchable-fields — connectPatchCommerceManagementWebstoreSearchSearchableAttributes: Commerce Management Webstore Search, Searchable Attributes: PATCH
- GET /services/data/v{version}/commerce/management/webstores/{webstoreId}/search/indexes — connectGetCommerceManagementWebstoreSearchIndexes: Commerce Management Webstore Search, Indexes: GET
- POST /services/data/v{version}/commerce/management/webstores/{webstoreId}/search/indexes — connectPostCommerceManagementWebstoreSearchIndexes: Commerce Management Webstore Search, Indexes: POST
- GET /services/data/v{version}/commerce/management/webstores/{webstoreId}/search/indexes/{indexId} — connectGetCommerceManagementWebstoreSearchIndex: Commerce Management Webstore Search, Index: GET
- GET /services/data/v{version}/commerce/management/webstores/{webstoreId}/search/index-logs — connectGetCommerceManagementWebstoreSearchIndexLogs: Commerce Management Webstore Search, Index Logs: GET
- GET /services/data/v{version}/commerce/management/webstores/{webstoreId}/search/product-settings — connectGetCommerceManagementWebstoreSearchProductSettings: Commerce Management Webstore Search, Product Settings: GET
- PATCH /services/data/v{version}/commerce/management/webstores/{webstoreId}/search/product-settings — connectPatchCommerceManagementWebstoreSearchProductSettings: Commerce Management Webstore Search, Product Settings: PATCH
- GET /services/data/v{version}/commerce/management/webstores/{webstoreId}/search/results-rules — connectGetCommerceManagementWebstoreSearchIncludeRules: Commerce Management Webstore Search, Include Rules: GET
- PUT /services/data/v{version}/commerce/management/webstores/{webstoreId}/search/results-rules — connectPutCommerceManagementWebstoreSearchIncludeRules: Commerce Management Webstore Search, Include Rules: PUT
- GET /services/data/v{version}/commerce/management/webstores/{webstoreId}/search/sort-rules — connectGetCommerceManagementWebstoreSearchSortRules: Commerce Management Webstore Search, Sort Rules: GET
- PUT /services/data/v{version}/commerce/management/webstores/{webstoreId}/search/sort-rules — connectPutCommerceManagementWebstoreSearchSortRules: Commerce Management Webstore Search, Sort Rules: PUT
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/session-context — connectGetCommerceWebstoreSessionContext: Commerce Webstore Session Context: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/shipping-profiles — connectGetShippingProfiles: Shipping Profiles: GET

## Connect: Commerce Einstein Webstore
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/ai/status — connectGetCommerceEinsteinWebstoreDeploymentStatus: Commerce Einstein Webstore Deployment Status: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/ai/configuration — connectGetCommerceEinsteinWebstoreConfiguration: Commerce Einstein Webstore Configuration: GET
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/ai/activities/export-jobs — connectPostCommerceEinsteinWebstoreActivitiesExport: Commerce Einstein Webstore Activities, Export: POST
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/ai/activities/export-jobs/{jobId} — connectGetCommerceEinsteinWebstoreActivitiesExportStatus: Commerce Einstein Webstore Activities, Export Status: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/ai/activities/export-jobs/{jobId}/file-content — connectGetCommerceEinsteinWebstoreActivitiesDownloadExportFile: Commerce Einstein Webstore Activities, Download Export File: GET
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/ai/activities/purge-jobs — connectPostCommerceEinsteinWebstoreActivitiesPurge: Commerce Einstein Webstore Activities, Purge: POST
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/ai/activities/purge-jobs/{jobId} — connectGetCommerceEinsteinWebstoreActivitiesPurgeStatus: Commerce Einstein Webstore Activities, Purge Status: GET
- GET /services/data/v{version}/commerce/webstores/{webstoreId}/ai/recommendations — connectGetCommerceEinsteinWebstoreRecommendations: Commerce Einstein Webstore Recommendations: GET

## Connect: Connect
- GET /services/data/v{version}/connect — connectGetConnect: Connect: GET
- HEAD /services/data/v{version}/connect — connectHeadConnect: Connect: HEAD
- GET /services/data/v{version}/connect/organization — connectGetOrganization: Organization: GET
- HEAD /services/data/v{version}/connect/organization — connectHeadOrganization: Organization: HEAD

## Connect: Content Taxonomy
- GET /services/data/v{version}/connect/content-taxonomy/terms — connectGetContentTaxonomyGetTerms: Content Taxonomy, Get Terms: GET
- GET /services/data/v{version}/connect/content-taxonomy/terms/search — connectGetContentTaxonomySearchTerms: Content Taxonomy, Search Terms: GET
- POST /services/data/v{version}/connect/content-taxonomy/{taxonomyId}/terms — connectPostContentTaxonomyCreateATerm: Content Taxonomy, Create a Term: POST
- GET /services/data/v{version}/connect/content-taxonomy/{taxonomyId}/terms/{termId} — connectGetContentTaxonomyTerm: Content Taxonomy, Term: GET
- PATCH /services/data/v{version}/connect/content-taxonomy/{taxonomyId}/terms/{termId} — connectPatchContentTaxonomyTerm: Content Taxonomy, Term: PATCH
- DELETE /services/data/v{version}/connect/content-taxonomy/{taxonomyId}/terms/{termId} — connectDeleteContentTaxonomyTerm: Content Taxonomy, Term: DELETE

## Connect: Content Workspace Permissions
- GET /services/data/v{version}/connect/content/workspace/{workspaceId}/permissions/{userId} — connectGetContentWorkspacePermissionsResource: Content Workspace Permissions Resource: GET

## Connect: Conversation Application Definition
- GET /services/data/v{version}/connect/conversation-application — connectGetConversationApplicationDefinitionResource: Conversation Application Definition Resource: GET

## Connect: Conversations
- GET /services/data/v{version}/connect/conversations/upload — connectGetConversationsBulkUploadAndStatuses: Conversations, Bulk Upload and Statuses: GET
- POST /services/data/v{version}/connect/conversations/upload — connectPostConversationsBulkUploadAndStatuses: Conversations, Bulk Upload and Statuses: POST
- GET /services/data/v{version}/connect/conversation/{conversationIdentifier}/entries — connectGetConversationEntries: Conversation Entries: GET
- PATCH /services/data/v{version}/connect/conversation/{conversationIdentifier}/entries — connectPatchConversationEntries: Conversation Entries: PATCH

## Connect: Custom Domain
- GET /services/data/v{version}/connect/custom-domain/domains/{domainName}/expected-cname — connectGetCustomDomainExpectedCNAME: Custom Domain Expected CNAME: GET
- GET /services/data/v{version}/connect/custom-domain/domains/{domainName}/expected-cdn-validation-cname — connectGetCustomDomainExpectedCDNCNAME: Custom Domain Expected CDN CNAME: GET
- GET /services/data/v{version}/connect/custom-domain/domains/{domainName}/{domainId} — connectGetCustomDomainID: Custom Domain ID: GET
- GET /services/data/v{version}/connect/custom-domain/domains — connectGetCustomDomains: Custom Domains: GET
- GET /services/data/v{version}/connect/custom-domain/domains/{domainId} — connectGetDomainDetail: Domain Detail: GET
- GET /services/data/v{version}/connect/custom-domain/domains/{domainId}/custom-urls/{customUrlId} — connectGetCustomURLDetail: Custom URL Detail: GET
- GET /services/data/v{version}/connect/custom-domain/domains/{domainId}/custom-urls — connectGetCustomURLsForADomain: Custom URLs for a Domain: GET
- GET /services/data/v{version}/connect/custom-domain/domains/{domainId}/pending-configuration — connectGetCustomDomainPendingConfiguration: Custom Domain Pending Configuration: GET
- GET /services/data/v{version}/connect/custom-domain/domains/sites/{storeOrSiteId}/custom-urls — connectGetCustomURLsForASiteOrStore: Custom URLs for a Site or Store: GET

## Connect: Customer Asset Lifecycle Management
- POST /services/data/v{version}/asset-management/assets/actions/generate — connectPostGenerateAsset: Generate Asset: POST
- POST /services/data/v{version}/asset-management/assets/{assetId}/actions/change — connectPostChangeAsset: Change Asset: POST
- POST /services/data/v{version}/asset-management/assets/{assetId}/actions/cancel — connectPostCancelAsset: Cancel Asset: POST

## Connect: Data Integration
- GET /services/data/v{version}/data-integration/licensed-objects — connectGetDataIntegrationLicensedObjects: Data Integration Licensed Objects: GET
- GET /services/data/v{version}/data-integration/licensed-objects/{externalObjectName}/contracts/current — connectGetDataIntegrationLicensedObjectsContractCredit: Data Integration Licensed Objects Contract Credit: GET

## Connect: Duplicate
- GET /services/data/v{version}/dedupe — connectGetDuplicateDirectory: Duplicate Directory: GET
- GET /services/data/v{version}/dedupe/job-definitions — connectGetDuplicateJobDefinitions: Duplicate Job Definitions: GET
- GET /services/data/v{version}/dedupe/job-definitions/{jobDefinitionId} — connectGetDuplicateJobDefinition: Duplicate Job Definition: GET
- GET /services/data/v{version}/dedupe/jobs — connectGetDuplicateJobs: Duplicate Jobs: GET
- POST /services/data/v{version}/dedupe/jobs — connectPostDuplicateJobs: Duplicate Jobs: POST
- GET /services/data/v{version}/dedupe/jobs/{jobId} — connectGetDuplicateJob: Duplicate Job: GET
- PATCH /services/data/v{version}/dedupe/jobs/{jobId} — connectPatchDuplicateJob: Duplicate Job: PATCH
- DELETE /services/data/v{version}/dedupe/jobs/{jobId}/results — connectDeleteDuplicateJobResults: Duplicate Job Results: DELETE

## Connect: Einstein Recommendation
- GET /services/data/v{version}/connect/article-recommendations/metrics/runtime/case — connectGetEinsteinArticleRecommendationsRuntimeMetrics: Einstein Article Recommendations Runtime Metrics: GET
- GET /services/data/v{version}/connect/reply-recommendations/metrics/runtime/chat — connectGetEinsteinReplyRecommendationsRuntimeMetrics: Einstein Reply Recommendations Runtime Metrics: GET

## Connect: Email Merge Field Services
- GET /services/data/v{version}/email-merge-fields — connectGetEmailMergeFieldServicesResource: Email Merge Field Services Resource: GET

## Connect: Employee Profiles
- GET /services/data/v{version}/connect/employee-profiles/{employeeId}/banner-photo — connectGetEmployeeBannerPhoto: Employee Banner Photo: GET
- POST /services/data/v{version}/connect/employee-profiles/{employeeId}/banner-photo — connectPostEmployeeBannerPhoto: Employee Banner Photo: POST
- DELETE /services/data/v{version}/connect/employee-profiles/{employeeId}/banner-photo — connectDeleteEmployeeBannerPhoto: Employee Banner Photo: DELETE
- GET /services/data/v{version}/connect/employee-profiles/{employeeId}/photo — connectGetEmployeePhoto: Employee Photo: GET
- POST /services/data/v{version}/connect/employee-profiles/{employeeId}/photo — connectPostEmployeePhoto: Employee Photo: POST
- DELETE /services/data/v{version}/connect/employee-profiles/{employeeId}/photo — connectDeleteEmployeePhoto: Employee Photo: DELETE

## Connect: Enhanced CMS Workspaces
- GET /services/data/v{version}/connect/cms/channels — connectGetCMSChannels: CMS Channels: GET
- POST /services/data/v{version}/connect/cms/channels — connectPostCMSChannels: CMS Channels: POST
- GET /services/data/v{version}/connect/cms/channels/{channelId} — connectGetCMSChannel: CMS Channel: GET
- PATCH /services/data/v{version}/connect/cms/channels/{channelId} — connectPatchCMSChannel: CMS Channel: PATCH
- DELETE /services/data/v{version}/connect/cms/channels/{channelId} — connectDeleteCMSChannel: CMS Channel: DELETE
- GET /services/data/v{version}/connect/cms/delivery/channels/{channelId} — connectGetCMSDeliveryChannel: CMS Delivery Channel: GET
- GET /services/data/v{version}/connect/cms/delivery/channels/{channelId}/collections/{collectionKeyOrId} — connectGetCMSDeliveryCollection: CMS Delivery Collection: GET
- GET /services/data/v{version}/connect/sites/{siteId}/cms/delivery/collections/{collectionKeyOrId} — connectGetCMSDeliveryCollectionAtCollections: CMS Delivery Collection: GET
- GET /services/data/v{version}/connect/cms/delivery/channels/{channelId}/contents — connectGetCMSDeliveryContents: CMS Delivery Contents: GET
- GET /services/data/v{version}/connect/sites/{siteId}/cms/delivery/contents — connectGetCMSDeliveryContentsAtContents: CMS Delivery Contents: GET
- GET /services/data/v{version}/connect/cms/delivery/channels/{channelId}/contents/{contentKeyOrId} — connectGetCMSDeliveryContent: CMS Delivery Content: GET
- GET /services/data/v{version}/connect/sites/{siteId}/cms/delivery/contents/{contentKeyOrId} — connectGetCMSDeliveryContentAtContents: CMS Delivery Content: GET
- POST /services/data/v{version}/connect/cms/delivery/channels/{channelId}/contents/enhanced-search — connectPostCMSDeliveryChannelContentsSearch: CMS Delivery Channel Contents Search: POST
- POST /services/data/v{version}/connect/sites/{siteId}/cms/delivery/contents/enhanced-search — connectPostCMSDeliveryChannelContentsSearchAtEnhancedSearch: CMS Delivery Channel Contents Search: POST
- GET /services/data/v{version}/connect/cms/channels/{channelId}/search/indexes — connectGetCMSChannelSearchIndexes: CMS Channel Search Indexes: GET
- POST /services/data/v{version}/connect/cms/channels/{channelId}/search/indexes — connectPostCMSChannelSearchIndexes: CMS Channel Search Indexes: POST
- POST /services/data/v{version}/connect/cms/contents — connectPostCMSContents: CMS Contents: POST
- GET /services/data/v{version}/connect/cms/contents/{contentKeyOrId} — connectGetCMSContent: CMS Content: GET
- POST /services/data/v{version}/connect/cms/contents/{contentKeyOrId}/clone — connectPostCMSContentClone: CMS Content Clone: POST
- GET /services/data/v{version}/connect/cms/contents/{contentKeyOrId}/taxonomy-terms — connectGetCMSContentTaxonomyTerms: CMS Content Taxonomy Terms: GET
- PATCH /services/data/v{version}/connect/cms/contents/{contentKeyOrId}/taxonomy-terms — connectPatchCMSContentTaxonomyTerms: CMS Content Taxonomy Terms: PATCH
- POST /services/data/v{version}/connect/cms/contents/publish — connectPostCMSContentsPublish: CMS Contents Publish: POST
- POST /services/data/v{version}/connect/cms/contents/unpublish — connectPostCMSContentsUnpublish: CMS Contents Unpublish: POST
- POST /services/data/v{version}/connect/cms/contents/variants — connectPostCMSContentsVariants: CMS Contents Variants: POST
- GET /services/data/v{version}/connect/cms/contents/variants/{variantId} — connectGetCMSContentsVariant: CMS Contents Variant: GET
- PUT /services/data/v{version}/connect/cms/contents/variants/{variantId} — connectPutCMSContentsVariant: CMS Contents Variant: PUT
- DELETE /services/data/v{version}/connect/cms/contents/variants/{variantId} — connectDeleteCMSContentsVariant: CMS Contents Variant: DELETE
- GET /services/data/v{version}/connect/cms/digital-asset-management-providers — connectGetCMSDigitalAssetManagementProviders: CMS Digital Asset Management Providers: GET
- POST /services/data/v{version}/connect/cms/digital-asset-management-providers — connectPostCMSDigitalAssetManagementProviders: CMS Digital Asset Management Providers: POST
- PATCH /services/data/v{version}/connect/cms/digital-asset-management-providers/{providerInstanceId} — connectPatchCMSDigitalAssetManagementProvider: CMS Digital Asset Management Provider: PATCH
- DELETE /services/data/v{version}/connect/cms/digital-asset-management-providers/{providerInstanceId} — connectDeleteCMSDigitalAssetManagementProvider: CMS Digital Asset Management Provider: DELETE
- GET /services/data/v{version}/connect/cms/folders/{folderId}/shares — connectGetCMSFolderShares: CMS Folder Shares: GET
- PATCH /services/data/v{version}/connect/cms/folders/{folderId}/shares — connectPatchCMSFolderShares: CMS Folder Shares: PATCH
- GET /services/data/v{version}/connect/cms/folders/{folderId}/share-targets — connectGetCMSFolderShareTargets: CMS Folder Share Targets: GET
- GET /services/data/v{version}/connect/cms/items/search — connectGetCMSSearch: CMS Search: GET
- GET /services/data/v{version}/connect/cms/spaces — connectGetCMSSpaces: CMS Spaces: GET
- POST /services/data/v{version}/connect/cms/spaces — connectPostCMSSpaces: CMS Spaces: POST
- GET /services/data/v{version}/connect/cms/spaces/{contentSpaceId} — connectGetCMSSpace: CMS Space: GET
- PATCH /services/data/v{version}/connect/cms/spaces/{contentSpaceId} — connectPatchCMSSpace: CMS Space: PATCH
- GET /services/data/v{version}/connect/cms/spaces/{contentSpaceId}/channels — connectGetCMSSpaceChannels: CMS Space Channels: GET
- PATCH /services/data/v{version}/connect/cms/spaces/{contentSpaceId}/channels — connectPatchCMSSpaceChannels: CMS Space Channels: PATCH

## Connect: Environment Hub
- GET /services/data/v{version}/connect/environment-hub/my-domain-validation/{myDomainName} — connectGetEnvironmentHubMyDomainValidation: Environment Hub My Domain Validation: GET
- GET /services/data/v{version}/connect/environment-hub/signup-member-validation/{username} — connectGetEnvironmentHubSignUpMemberValidation: Environment Hub Sign-up Member Validation: GET
- GET /services/data/v{version}/connect/environment-hub/oauth-url-generator/{username} — connectGetEnvironmentHubOAuthURLGenerator: Environment Hub OAuth URL Generator: GET
- POST /services/data/v{version}/connect/environment-hub/sso-user-mappings/{hubMemberId} — connectPostEnvironmentHubSSOUserMappingGenerator: Environment Hub SSO User Mapping Generator: POST

## Connect: Experience Cloud CMS Content Search
- GET /services/data/v{version}/connect/sites/{siteId}/search — connectGetExperienceCloudCMSContentSearchResource: Experience Cloud CMS Content Search Resource: GET

## Connect: Experience Cloud Microsites
- POST /services/data/v{version}/sites/{siteId}/marketing-integration/forms — connectPostMicrositesMarketingIntegrationForms: Microsites Marketing Integration Forms: POST
- GET /services/data/v{version}/sites/{siteId}/marketing-integration/forms/{formId} — connectGetMicrositesMarketingIntegrationForm: Microsites Marketing Integration Form: GET
- POST /services/data/v{version}/sites/{siteId}/marketing-integration/forms/{formId}/data — connectPostMicrositesMarketingIntegrationFormData: Microsites Marketing Integration Form Data: POST

## Connect: Experience Cloud Sites
- GET /services/data/v{version}/connect/communities — connectGetExperienceCloudSitesList: Experience Cloud Sites List: GET
- POST /services/data/v{version}/connect/communities — connectPostExperienceCloudSitesList: Experience Cloud Sites List: POST
- GET /services/data/v{version}/connect/communities/{communityId} — connectGetExperienceCloudSite: Experience Cloud Site: GET
- POST /services/data/v{version}/connect/communities/{communityId}/publish — connectPostExperienceCloudSitePublish: Experience Cloud Site, Publish: POST
- GET /services/data/v{version}/connect/communities/templates — connectGetExperienceBuilderTemplates: Experience Builder Templates: GET
- GET /services/data/v{version}/connect/communities/{communityId}/external-managed-accounts — connectGetExperienceCloudSitesExternallyManagedAccounts: Experience Cloud Sites Externally Managed Accounts: GET
- GET /services/data/v{version}/connect/communities/{communityId}/preview-url/pages/{pageApiName} — connectGetExperienceCloudSitePreviewURL: Experience Cloud Site Preview URL: GET

## Connect: Experience Cloud Sites Knowledge
- GET /services/data/v{version}/connect/communities/{communityId}/trending-articles — connectGetExperienceCloudSiteTrendingArticles: Experience Cloud Site Trending Articles: GET
- GET /services/data/v{version}/connect/communities/{communityId}/topics/{topicId}/trending-articles — connectGetExperienceCloudSiteTrendingArticlesForATopic: Experience Cloud Site Trending Articles for a Topic: GET

## Connect: Experience Cloud Sites Moderation
- GET /services/data/v{version}/connect/communities/{communityId}/files/{fileId}/moderation-flags — connectGetModerationFlagsOnFiles: Moderation Flags on Files: GET
- POST /services/data/v{version}/connect/communities/{communityId}/files/{fileId}/moderation-flags — connectPostModerationFlagsOnFiles: Moderation Flags on Files: POST
- DELETE /services/data/v{version}/connect/communities/{communityId}/files/{fileId}/moderation-flags — connectDeleteModerationFlagsOnFiles: Moderation Flags on Files: DELETE
- HEAD /services/data/v{version}/connect/communities/{communityId}/files/{fileId}/moderation-flags — connectHeadModerationFlagsOnFiles: Moderation Flags on Files: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/files/moderation — connectGetFlaggedFiles: Flagged Files: GET
- HEAD /services/data/v{version}/connect/communities/{communityId}/files/moderation — connectHeadFlaggedFiles: Flagged Files: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/chatter/users/{userId}/audit-actions/counts — connectGetExperienceCloudSitesModerationUserAuditStatistics: Experience Cloud Sites Moderation User Audit Statistics: GET

## Connect: Experience Model
- GET /services/data/v{version}/connect/experience-model/property-types — connectGetExperienceModelPropertyTypes: Experience Model Property Types: GET
- GET /services/data/v{version}/connect/experience-model/property-types/{fullyQualifiedName} — connectGetExperienceModelPropertyType: Experience Model Property Type: GET

## Connect: External Email Services
- GET /services/data/v{version}/authenticated-email-service — connectGetExternalEmailServicesResource: External Email Services Resource: GET

## Connect: Field Service Recordset Filter Criteria
- POST /services/data/v{version}/connect/field-service/recordset-filter-criteria/evaluate — connectPostFieldServiceRecordsetFilterCriteriaResource: Field Service Recordset Filter Criteria Resource: POST

## Connect: Field Service Shifts from Pattern
- GET /services/data/v{version}/connect/field-service/shift-patterns/{shiftPatternId}/shifts — connectGetFieldServiceShiftsFromPatternResource: Field Service Shifts from Pattern Resource: GET
- POST /services/data/v{version}/connect/field-service/shift-patterns/{shiftPatternId}/shifts — connectPostFieldServiceShiftsFromPatternResource: Field Service Shifts from Pattern Resource: POST

## Connect: Files
- GET /services/data/v{version}/connect/file/upload/config — connectGetFileUploadConfig: File Upload Config: GET
- GET /services/data/v{version}/connect/files/{fileId} — connectGetFileInformation: File Information: GET
- POST /services/data/v{version}/connect/files/{fileId} — connectPostFileInformation: File Information: POST
- PATCH /services/data/v{version}/connect/files/{fileId} — connectPatchFileInformation: File Information: PATCH
- DELETE /services/data/v{version}/connect/files/{fileId} — connectDeleteFileInformation: File Information: DELETE
- GET /services/data/v{version}/connect/communities/{communityId}/files/{fileId} — connectGetFileInformationForCommunity: File Information: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/files/{fileId} — connectPostFileInformationForCommunity: File Information: POST (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/files/{fileId} — connectPatchFileInformationForCommunity: File Information: PATCH (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/files/{fileId} — connectDeleteFileInformationForCommunity: File Information: DELETE (Experience Cloud site)
- POST /services/data/v{version}/connect/files/{fileId}/asset — connectPostAssetFile: Asset File: POST
- POST /services/data/v{version}/connect/communities/{communityId}/files/{fileId}/asset — connectPostAssetFileForCommunity: Asset File: POST (Experience Cloud site)
- GET /services/data/v{version}/connect/file-assets/{assetId} — connectGetAssetFileInformation: Asset File Information: GET
- PATCH /services/data/v{version}/connect/file-assets/{assetId} — connectPatchAssetFileInformation: Asset File Information: PATCH
- GET /services/data/v{version}/connect/communities/{communityId}/file-assets/{assetId} — connectGetAssetFileInformationForCommunity: Asset File Information: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/file-assets/{assetId} — connectPatchAssetFileInformationForCommunity: Asset File Information: PATCH (Experience Cloud site)
- GET /services/data/v{version}/connect/file-assets/{fullyQualifiedName}/content — connectGetAssetFileContent: Asset File Content: GET
- GET /services/data/v{version}/connect/communities/{communityId}/file-assets/{fullyQualifiedName}/content — connectGetAssetFileContentForCommunity: Asset File Content: GET (Experience Cloud site)
- GET /services/data/v{version}/connect/file-assets/{fullyQualifiedName}/rendition — connectGetAssetFileRendition: Asset File Rendition: GET
- GET /services/data/v{version}/connect/communities/{communityId}/file-assets/{fullyQualifiedName}/rendition — connectGetAssetFileRenditionForCommunity: Asset File Rendition: GET (Experience Cloud site)
- GET /services/data/v{version}/connect/file-assets/batch/{assetIds} — connectGetAssetFilesBatch: Asset Files, Batch: GET
- GET /services/data/v{version}/connect/communities/{communityId}/file-assets/batch/{assetIds} — connectGetAssetFilesBatchForCommunity: Asset Files, Batch: GET (Experience Cloud site)
- GET /services/data/v{version}/connect/files/{fileId}/content — connectGetFileContent: File Content: GET
- GET /services/data/v{version}/connect/communities/{communityId}/files/{fileId}/content — connectGetFileContentForCommunity: File Content: GET (Experience Cloud site)
- GET /services/data/v{version}/connect/files/{fileId}/image — connectGetFileImage: File Image: GET
- GET /services/data/v{version}/connect/communities/{communityId}/files/{fileId}/image — connectGetFileImageForCommunity: File Image: GET (Experience Cloud site)
- GET /services/data/v{version}/connect/files/{fileId}/file-shares — connectGetFileShares: File Shares: GET
- POST /services/data/v{version}/connect/files/{fileId}/file-shares — connectPostFileShares: File Shares: POST
- GET /services/data/v{version}/connect/communities/{communityId}/files/{fileId}/file-shares — connectGetFileSharesForCommunity: File Shares: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/files/{fileId}/file-shares — connectPostFileSharesForCommunity: File Shares: POST (Experience Cloud site)
- GET /services/data/v{version}/connect/files/{fileId}/file-shares/link — connectGetFilesSharesLink: Files Shares Link: GET
- PUT /services/data/v{version}/connect/files/{fileId}/file-shares/link — connectPutFilesSharesLink: Files Shares Link: PUT
- DELETE /services/data/v{version}/connect/files/{fileId}/file-shares/link — connectDeleteFilesSharesLink: Files Shares Link: DELETE
- GET /services/data/v{version}/connect/communities/{communityId}/files/{fileId}/file-shares/link — connectGetFilesSharesLinkForCommunity: Files Shares Link: GET (Experience Cloud site)
- PUT /services/data/v{version}/connect/communities/{communityId}/files/{fileId}/file-shares/link — connectPutFilesSharesLinkForCommunity: Files Shares Link: PUT (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/files/{fileId}/file-shares/link — connectDeleteFilesSharesLinkForCommunity: Files Shares Link: DELETE (Experience Cloud site)
- GET /services/data/v{version}/connect/files/{fileId}/previews — connectGetFilePreviews: File Previews: GET
- PATCH /services/data/v{version}/connect/files/{fileId}/previews — connectPatchFilePreviews: File Previews: PATCH
- HEAD /services/data/v{version}/connect/files/{fileId}/previews — connectHeadFilePreviews: File Previews: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/files/{fileId}/previews — connectGetFilePreviewsForCommunity: File Previews: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/files/{fileId}/previews — connectPatchFilePreviewsForCommunity: File Previews: PATCH (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/files/{fileId}/previews — connectHeadFilePreviewsForCommunity: File Previews: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/files/{fileId}/previews/{previewFormat} — connectGetFilePreview: File Preview: GET
- HEAD /services/data/v{version}/connect/files/{fileId}/previews/{previewFormat} — connectHeadFilePreview: File Preview: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/files/{fileId}/previews/{previewFormat} — connectGetFilePreviewForCommunity: File Preview: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/files/{fileId}/previews/{previewFormat} — connectHeadFilePreviewForCommunity: File Preview: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/files/{fileId}/rendition — connectGetFileRendition: File Rendition: GET
- GET /services/data/v{version}/connect/communities/{communityId}/files/{fileId}/rendition — connectGetFileRenditionForCommunity: File Rendition: GET (Experience Cloud site)
- GET /services/data/v{version}/connect/files/batch/{fileIds} — connectGetFileInformationBatch: File Information, Batch: GET
- DELETE /services/data/v{version}/connect/files/batch/{fileIds} — connectDeleteFileInformationBatch: File Information, Batch: DELETE
- GET /services/data/v{version}/connect/communities/{communityId}/files/batch/{fileIds} — connectGetFileInformationBatchForCommunity: File Information, Batch: GET (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/files/batch/{fileIds} — connectDeleteFileInformationBatchForCommunity: File Information, Batch: DELETE (Experience Cloud site)

## Connect: Files Connect Repository
- GET /services/data/v{version}/connect/content-hub/repositories — connectGetFilesConnectRepositoryList: Files Connect Repository List: GET
- GET /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories — connectGetFilesConnectRepositoryListForCommunity: Files Connect Repository List: GET (Experience Cloud site)
- GET /services/data/v{version}/connect/content-hub/repositories/{repositoryId} — connectGetFilesConnectRepository: Files Connect Repository: GET
- HEAD /services/data/v{version}/connect/content-hub/repositories/{repositoryId} — connectHeadFilesConnectRepository: Files Connect Repository: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId} — connectGetFilesConnectRepositoryForCommunity: Files Connect Repository: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId} — connectHeadFilesConnectRepositoryForCommunity: Files Connect Repository: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/directory-entries — connectGetFilesConnectRepositoryDirectoryEntries: Files Connect Repository Directory Entries: GET
- HEAD /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/directory-entries — connectHeadFilesConnectRepositoryDirectoryEntries: Files Connect Repository Directory Entries: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/directory-entries — connectGetFilesConnectRepositoryDirectoryEntriesForCommunity: Files Connect Repository Directory Entries: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/directory-entries — connectHeadFilesConnectRepositoryDirectoryEntriesForCommunity: Files Connect Repository Directory Entries: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/files/{repositoryFileId} — connectGetFilesConnectRepositoryFile: Files Connect Repository File: GET
- PATCH /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/files/{repositoryFileId} — connectPatchFilesConnectRepositoryFile: Files Connect Repository File: PATCH
- HEAD /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/files/{repositoryFileId} — connectHeadFilesConnectRepositoryFile: Files Connect Repository File: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/files/{repositoryFileId} — connectGetFilesConnectRepositoryFileForCommunity: Files Connect Repository File: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/files/{repositoryFileId} — connectPatchFilesConnectRepositoryFileForCommunity: Files Connect Repository File: PATCH (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/files/{repositoryFileId} — connectHeadFilesConnectRepositoryFileForCommunity: Files Connect Repository File: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/files/{repositoryFileId}/content — connectGetFilesConnectRepositoryFileContent: Files Connect Repository File Content: GET
- HEAD /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/files/{repositoryFileId}/content — connectHeadFilesConnectRepositoryFileContent: Files Connect Repository File Content: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/files/{repositoryFileId}/content — connectGetFilesConnectRepositoryFileContentForCommunity: Files Connect Repository File Content: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/files/{repositoryFileId}/content — connectHeadFilesConnectRepositoryFileContentForCommunity: Files Connect Repository File Content: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/files/{repositoryFileId}/previews — connectGetFilesConnectRepositoryFilePreviews: Files Connect Repository File Previews: GET
- HEAD /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/files/{repositoryFileId}/previews — connectHeadFilesConnectRepositoryFilePreviews: Files Connect Repository File Previews: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/files/{repositoryFileId}/previews — connectGetFilesConnectRepositoryFilePreviewsForCommunity: Files Connect Repository File Previews: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/files/{repositoryFileId}/previews — connectHeadFilesConnectRepositoryFilePreviewsForCommunity: Files Connect Repository File Previews: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/files/{repositoryFileId}/previews/{formatType} — connectGetFilesConnectRepositoryFilePreview: Files Connect Repository File Preview: GET
- HEAD /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/files/{repositoryFileId}/previews/{formatType} — connectHeadFilesConnectRepositoryFilePreview: Files Connect Repository File Preview: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/files/{repositoryFileId}/previews/{formatType} — connectGetFilesConnectRepositoryFilePreviewForCommunity: Files Connect Repository File Preview: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/files/{repositoryFileId}/previews/{formatType} — connectHeadFilesConnectRepositoryFilePreviewForCommunity: Files Connect Repository File Preview: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/folders/{repositoryFolderId} — connectGetFilesConnectRepositoryFolder: Files Connect Repository Folder: GET
- HEAD /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/folders/{repositoryFolderId} — connectHeadFilesConnectRepositoryFolder: Files Connect Repository Folder: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/folders/{repositoryFolderId} — connectGetFilesConnectRepositoryFolderForCommunity: Files Connect Repository Folder: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/folders/{repositoryFolderId} — connectHeadFilesConnectRepositoryFolderForCommunity: Files Connect Repository Folder: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/folders/{repositoryFolderId}/allowed-item-types — connectGetFilesConnectRepositoryFolderAllowedItemTypes: Files Connect Repository Folder Allowed Item Types: GET
- HEAD /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/folders/{repositoryFolderId}/allowed-item-types — connectHeadFilesConnectRepositoryFolderAllowedItemTypes: Files Connect Repository Folder Allowed Item Types: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/folders/{repositoryFolderId}/allowed-item-types — connectGetFilesConnectRepositoryFolderAllowedItemTypesForCommunity: Files Connect Repository Folder Allowed Item Types: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/folders/{repositoryFolderId}/allowed-item-types — connectHeadFilesConnectRepositoryFolderAllowedItemTypesForCommunity: Files Connect Repository Folder Allowed Item Types: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/folders/{repositoryFolderId}/items — connectGetFilesConnectRepositoryFolderItems: Files Connect Repository Folder Items: GET
- POST /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/folders/{repositoryFolderId}/items — connectPostFilesConnectRepositoryFolderItems: Files Connect Repository Folder Items: POST
- HEAD /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/folders/{repositoryFolderId}/items — connectHeadFilesConnectRepositoryFolderItems: Files Connect Repository Folder Items: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/folders/{repositoryFolderId}/items — connectGetFilesConnectRepositoryFolderItemsForCommunity: Files Connect Repository Folder Items: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/folders/{repositoryFolderId}/items — connectPostFilesConnectRepositoryFolderItemsForCommunity: Files Connect Repository Folder Items: POST (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/folders/{repositoryFolderId}/items — connectHeadFilesConnectRepositoryFolderItemsForCommunity: Files Connect Repository Folder Items: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/item-types/{repositoryItemTypeId} — connectGetFilesConnectRepositoryItemType: Files Connect Repository Item Type: GET
- HEAD /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/item-types/{repositoryItemTypeId} — connectHeadFilesConnectRepositoryItemType: Files Connect Repository Item Type: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/item-types/{repositoryItemTypeId} — connectGetFilesConnectRepositoryItemTypeForCommunity: Files Connect Repository Item Type: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/item-types/{repositoryItemTypeId} — connectHeadFilesConnectRepositoryItemTypeForCommunity: Files Connect Repository Item Type: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/items/{repositoryItemId}/permissions — connectGetFilesConnectRepositoryPermissions: Files Connect Repository Permissions: GET
- PATCH /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/items/{repositoryItemId}/permissions — connectPatchFilesConnectRepositoryPermissions: Files Connect Repository Permissions: PATCH
- HEAD /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/items/{repositoryItemId}/permissions — connectHeadFilesConnectRepositoryPermissions: Files Connect Repository Permissions: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/items/{repositoryItemId}/permissions — connectGetFilesConnectRepositoryPermissionsForCommunity: Files Connect Repository Permissions: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/items/{repositoryItemId}/permissions — connectPatchFilesConnectRepositoryPermissionsForCommunity: Files Connect Repository Permissions: PATCH (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/items/{repositoryItemId}/permissions — connectHeadFilesConnectRepositoryPermissionsForCommunity: Files Connect Repository Permissions: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/items/{repositoryItemId}/permissions/types — connectGetFilesConnectRepositoryPermissionTypes: Files Connect Repository Permission Types: GET
- HEAD /services/data/v{version}/connect/content-hub/repositories/{repositoryId}/items/{repositoryItemId}/permissions/types — connectHeadFilesConnectRepositoryPermissionTypes: Files Connect Repository Permission Types: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/items/{repositoryItemId}/permissions/types — connectGetFilesConnectRepositoryPermissionTypesForCommunity: Files Connect Repository Permission Types: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/content-hub/repositories/{repositoryId}/items/{repositoryItemId}/permissions/types — connectHeadFilesConnectRepositoryPermissionTypesForCommunity: Files Connect Repository Permission Types: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/content-hub/items/{repositoryItemId}/repository — connectGetFilesConnectRepositoryForAFile: Files Connect Repository for a File: GET
- GET /services/data/v{version}/connect/communities/{communityId}/content-hub/items/{repositoryItemId}/repository — connectGetFilesConnectRepositoryForAFileForCommunity: Files Connect Repository for a File: GET (Experience Cloud site)

## Connect: Flow Approval Processes
- GET /services/data/v{version}/connect/interaction/flow-approval-process/status — connectGetFlowApprovalProcessesResource: Flow Approval Processes Resource: GET

## Connect: Folders
- GET /services/data/v{version}/connect/folders/{folderId} — connectGetFolderInformation: Folder Information: GET
- PATCH /services/data/v{version}/connect/folders/{folderId} — connectPatchFolderInformation: Folder Information: PATCH
- DELETE /services/data/v{version}/connect/folders/{folderId} — connectDeleteFolderInformation: Folder Information: DELETE
- HEAD /services/data/v{version}/connect/folders/{folderId} — connectHeadFolderInformation: Folder Information: HEAD
- GET /services/data/v{version}/connect/folders/{folderId}/items — connectGetFolderContents: Folder Contents: GET
- POST /services/data/v{version}/connect/folders/{folderId}/items — connectPostFolderContents: Folder Contents: POST
- GET /services/data/v{version}/connect/folders/{folderId}/folder-shares/link — connectGetFoldersSharesLink: Folders Shares Link: GET
- PUT /services/data/v{version}/connect/folders/{folderId}/folder-shares/link — connectPutFoldersSharesLink: Folders Shares Link: PUT
- DELETE /services/data/v{version}/connect/folders/{folderId}/folder-shares/link — connectDeleteFoldersSharesLink: Folders Shares Link: DELETE

## Connect: Forecasts
- GET /services/data/v{version}/connect/forecasting/jump-to-user/{forecastingTypeId} — connectGetForecastingJumpToUserOrTerritory: Forecasting Jump-To-User-Or-Territory: GET
- GET /services/data/v{version}/connect/forecasting/ancestors/{forecastingTypeId} — connectGetForecastingManagerParentsByUserRoleOrTerritoryID: Forecasting Manager Parents by User Role or Territory ID: GET
- GET /services/data/v{version}/connect/forecasting/my-forecasts-list/{forecastingTypeId} — connectGetForecastingMyForecastsList: Forecasting My Forecasts List: GET
- GET /services/data/v{version}/connect/forecasting/user-access/{userId}/{forecastingTypeId} — connectGetForecastingUserAccessByForecastingType: Forecasting User Access by Forecasting Type: GET

## Connect: Knowledge Article View Stat
- PATCH /services/data/v{version}/connect/knowledge/article/view-stat — connectPatchKnowledgeArticleViewStatResource: Knowledge Article View Stat Resource: PATCH
- PATCH /services/data/v{version}/connect/communities/{communityId}/knowledge/article/view-stat — connectPatchKnowledgeArticleViewStatResourceForCommunity: Knowledge Article View Stat Resource: PATCH (Experience Cloud site)

## Connect: List Share
- GET /services/data/v{version}/connect/list-shares/{listViewId} — connectGetListShares: List Shares: GET
- PUT /services/data/v{version}/connect/list-shares/{listViewId} — connectPutListShares: List Shares: PUT
- DELETE /services/data/v{version}/connect/list-shares/{listViewId} — connectDeleteListShares: List Shares: DELETE
- GET /services/data/v{version}/connect/list-share-recipients — connectGetListShareRecipients: List Share Recipients: GET

## Connect: Managed Topics
- GET /services/data/v{version}/connect/communities/{communityId}/managed-topics — connectGetManagedTopics: Managed Topics: GET
- POST /services/data/v{version}/connect/communities/{communityId}/managed-topics — connectPostManagedTopics: Managed Topics: POST
- PATCH /services/data/v{version}/connect/communities/{communityId}/managed-topics — connectPatchManagedTopics: Managed Topics: PATCH
- HEAD /services/data/v{version}/connect/communities/{communityId}/managed-topics — connectHeadManagedTopics: Managed Topics: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/managed-topics/{managedTopicId} — connectGetManagedTopic: Managed Topic: GET
- DELETE /services/data/v{version}/connect/communities/{communityId}/managed-topics/{managedTopicId} — connectDeleteManagedTopic: Managed Topic: DELETE
- HEAD /services/data/v{version}/connect/communities/{communityId}/managed-topics/{managedTopicId} — connectHeadManagedTopic: Managed Topic: HEAD

## Connect: Messaging Channels
- GET /services/data/v{version}/connect/livemessage/channels — connectGetMessagingChannelsResource: Messaging Channels Resource: GET
- POST /services/data/v{version}/connect/livemessage/channels — connectPostMessagingChannelsResource: Messaging Channels Resource: POST

## Connect: Microbatching
- POST /services/data/v{version}/connect/communities/{communityId}/microbatching — connectPostMicrobatching: Microbatching: POST
- GET /services/data/v{version}/connect/communities/{communityId}/microbatching/errors — connectGetMicrobatchingErrorsResource: Microbatching Errors Resource: GET
- DELETE /services/data/v{version}/connect/communities/{communityId}/microbatching/errors — connectDeleteMicrobatchingErrorsResource: Microbatching Errors Resource: DELETE
- POST /services/data/v{version}/connect/communities/{communityId}/microbatching/errors/resubmission — connectPostMicrobatchingErrorsResubmission: Microbatching Errors Resubmission: POST

## Connect: Motifs
- GET /services/data/v{version}/connect/motifs/{idOrPrefix} — connectGetMotifsResource: Motifs Resource: GET
- HEAD /services/data/v{version}/connect/motifs/{idOrPrefix} — connectHeadMotifsResource: Motifs Resource: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/motifs/{idOrPrefix} — connectGetMotifsResourceForCommunity: Motifs Resource: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/motifs/{idOrPrefix} — connectHeadMotifsResourceForCommunity: Motifs Resource: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/motifs/batch/{idOrPrefixList} — connectGetBatchMotifsResource: Batch Motifs Resource: GET
- HEAD /services/data/v{version}/connect/motifs/batch/{idOrPrefixList} — connectHeadBatchMotifsResource: Batch Motifs Resource: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/motifs/batch/{idOrPrefixList} — connectGetBatchMotifsResourceForCommunity: Batch Motifs Resource: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/motifs/batch/{idOrPrefixList} — connectHeadBatchMotifsResourceForCommunity: Batch Motifs Resource: HEAD (Experience Cloud site)

## Connect: Named Credentials
- GET /services/data/v{version}/named-credentials/credential — connectGetCredential: Credential: GET
- POST /services/data/v{version}/named-credentials/credential — connectPostCredential: Credential: POST
- PUT /services/data/v{version}/named-credentials/credential — connectPutCredential: Credential: PUT
- PATCH /services/data/v{version}/named-credentials/credential — connectPatchCredential: Credential: PATCH
- DELETE /services/data/v{version}/named-credentials/credential — connectDeleteCredential: Credential: DELETE
- GET /services/data/v{version}/named-credentials/external-auth-identity-providers — connectGetExternalAuthIdentityProviders: External Auth Identity Providers: GET
- POST /services/data/v{version}/named-credentials/external-auth-identity-providers — connectPostExternalAuthIdentityProviders: External Auth Identity Providers: POST
- GET /services/data/v{version}/named-credentials/external-auth-identity-providers/{fullName} — connectGetExternalAuthIdentityProvider: External Auth Identity Provider: GET
- PUT /services/data/v{version}/named-credentials/external-auth-identity-providers/{fullName} — connectPutExternalAuthIdentityProvider: External Auth Identity Provider: PUT
- DELETE /services/data/v{version}/named-credentials/external-auth-identity-providers/{fullName} — connectDeleteExternalAuthIdentityProvider: External Auth Identity Provider: DELETE
- GET /services/data/v{version}/named-credentials/external-auth-identity-provider-credentials/{fullName} — connectGetExternalAuthIdentityProviderCredentials: External Auth Identity Provider Credentials: GET
- POST /services/data/v{version}/named-credentials/external-auth-identity-provider-credentials/{fullName} — connectPostExternalAuthIdentityProviderCredentials: External Auth Identity Provider Credentials: POST
- PUT /services/data/v{version}/named-credentials/external-auth-identity-provider-credentials/{fullName} — connectPutExternalAuthIdentityProviderCredentials: External Auth Identity Provider Credentials: PUT
- POST /services/data/v{version}/named-credentials/credential/auth-url/o-auth — connectPostExternalCredentialOAuthURL: External Credential OAuth URL: POST
- GET /services/data/v{version}/named-credentials/external-credentials — connectGetExternalCredentials: External Credentials: GET
- POST /services/data/v{version}/named-credentials/external-credentials — connectPostExternalCredentials: External Credentials: POST
- GET /services/data/v{version}/named-credentials/external-credentials/{developerName} — connectGetExternalCredential: External Credential: GET
- PUT /services/data/v{version}/named-credentials/external-credentials/{developerName} — connectPutExternalCredential: External Credential: PUT
- DELETE /services/data/v{version}/named-credentials/external-credentials/{developerName} — connectDeleteExternalCredential: External Credential: DELETE
- GET /services/data/v{version}/named-credentials/named-credential-setup — connectGetNamedCredentials: Named Credentials: GET
- POST /services/data/v{version}/named-credentials/named-credential-setup — connectPostNamedCredentials: Named Credentials: POST
- GET /services/data/v{version}/named-credentials/named-credential-setup/{developerName} — connectGetNamedCredential: Named Credential: GET
- PUT /services/data/v{version}/named-credentials/named-credential-setup/{developerName} — connectPutNamedCredential: Named Credential: PUT
- DELETE /services/data/v{version}/named-credentials/named-credential-setup/{developerName} — connectDeleteNamedCredential: Named Credential: DELETE

## Connect: Navigation Menu Items
- GET /services/data/v{version}/connect/communities/{communityId}/navigation-menu/navigation-menu-items — connectGetNavigationMenuItemsResource: Navigation Menu Items Resource: GET

## Connect: Network Data Category
- GET /services/data/v{version}/connect/communities/{communityId}/data-category/network-data-category — connectGetNetworkDataCategoryTree: Network Data Category Tree: GET
- PUT /services/data/v{version}/connect/communities/{communityId}/data-category/network-data-category — connectPutNetworkDataCategoryTree: Network Data Category Tree: PUT
- PATCH /services/data/v{version}/connect/communities/{communityId}/network-data-category/{networkDataCategoryId} — connectPatchNetworkDataCategory: Network Data Category: PATCH
- GET /services/data/v{version}/connect/communities/{communityId}/network-data-category/{networkDataCategoryId}/child-category — connectGetNetworkDataCategoryChildCategory: Network Data Category Child Category: GET
- GET /services/data/v{version}/connect/communities/{communityId}/network-data-category/{networkDataCategoryId}/parent-path — connectGetNetworkDataCategoryParentPath: Network Data Category Parent Path: GET
- GET /services/data/v{version}/connect/communities/{communityId}/network-data-category/{networkDataCategoryId}/knowledge-article — connectGetNetworkDataCategoryArticles: Network Data Category Articles: GET
- GET /services/data/v{version}/connect/communities/{communityId}/network-data-category/{networkDataCategoryId}/catalog-item — connectGetNetworkDataCategoryCatalogItems: Network Data Category Catalog Items: GET
- GET /services/data/v{version}/connect/network-data-category/{networkDataCategoryId}/catalog-item — connectGetNetworkDataCategoryCatalogItemsAtCatalogItem: Network Data Category Catalog Items: GET
- GET /services/data/v{version}/connect/data-category/category-group — connectGetDataCategoryGroups: Data Category Groups: GET

## Connect: Next Best Action
- GET /services/data/v{version}/connect/recommendations/{recommendationId} — connectGetNextBestActionRecommendation: Next Best Action, Recommendation: GET
- POST /services/data/v{version}/connect/recommendation-strategies/{strategyName}/recommendations — connectPostNextBestActionStrategyRecommendations: Next Best Action, Strategy Recommendations: POST
- GET /services/data/v{version}/connect/recommendation-strategies/reactions — connectGetNextBestActionReactions: Next Best Action, Reactions: GET
- POST /services/data/v{version}/connect/recommendation-strategies/reactions — connectPostNextBestActionReactions: Next Best Action, Reactions: POST
- GET /services/data/v{version}/connect/recommendation-strategies/reactions/{reactionId} — connectGetNextBestActionReaction: Next Best Action, Reaction: GET
- DELETE /services/data/v{version}/connect/recommendation-strategies/reactions/{reactionId} — connectDeleteNextBestActionReaction: Next Best Action, Reaction: DELETE

## Connect: Notification Settings
- GET /services/data/v{version}/connect/notifications/settings/organization — connectGetNotificationSettings: Notification Settings: GET
- GET /services/data/v{version}/connect/notifications/settings/organization/{notificationTypeOrId} — connectGetNotificationSetting: Notification Setting: GET
- POST /services/data/v{version}/connect/notifications/settings/organization/{notificationTypeOrId} — connectPostNotificationSetting: Notification Setting: POST
- DELETE /services/data/v{version}/connect/notifications/settings/organization/{notificationTypeOrId} — connectDeleteNotificationSetting: Notification Setting: DELETE
- GET /services/data/v{version}/connect/notifications/app-settings/organization — connectGetNotificationAppSettings: Notification App Settings: GET
- GET /services/data/v{version}/connect/notifications/app-settings/organization/{notificationTypeOrId} — connectGetNotificationAppSetting: Notification App Setting: GET
- POST /services/data/v{version}/connect/notifications/app-settings/organization/{notificationTypeOrId} — connectPostNotificationAppSetting: Notification App Setting: POST
- DELETE /services/data/v{version}/connect/notifications/app-settings/organization/{notificationTypeOrId} — connectDeleteNotificationAppSetting: Notification App Setting: DELETE

## Connect: Notifications
- GET /services/data/v{version}/connect/notifications — connectGetNotifications: Notifications: GET
- PATCH /services/data/v{version}/connect/notifications — connectPatchNotifications: Notifications: PATCH
- GET /services/data/v{version}/connect/notifications/{notificationId} — connectGetNotification: Notification: GET
- PATCH /services/data/v{version}/connect/notifications/{notificationId} — connectPatchNotification: Notification: PATCH
- POST /services/data/v{version}/connect/notifications/{notificationId}/actions/{actionKey} — connectPostNotificationAction: Notification Action (Beta): POST
- GET /services/data/v{version}/connect/notifications/status — connectGetNotificationsStatus: Notifications Status: GET
- GET /services/data/v{version}/connect/notifications/types — connectGetNotificationsTypes: Notifications Types (Beta): GET

## Connect: OAuth Credentials
- GET /services/data/v{version}/apps/oauth/credentials/{externalClientAppIdentifier}/{oauthConsumerIdentifier} — connectGetOAuthCredentialsByConsumerID: OAuth Credentials by Consumer ID: GET
- GET /services/data/v{version}/apps/oauth/credentials/{externalClientAppIdentifier} — connectGetOAuthCredentialsByAppID: OAuth Credentials by App ID: GET
- GET /services/data/v{version}/apps/oauth/credentials/{externalClientAppIdentifier}/{oauthConsumerIdentifier}/staged — connectGetOAuthStagedCredentials: OAuth Staged Credentials: GET
- POST /services/data/v{version}/apps/oauth/credentials/{externalClientAppIdentifier}/{oauthConsumerIdentifier}/staged — connectPostOAuthStagedCredentials: OAuth Staged Credentials: POST
- GET /services/data/v{version}/apps/oauth/credentials/{externalClientAppIdentifier}/{oauthConsumerIdentifier}/staged/{stagedCredentialsIdentifier} — connectGetOAuthStagedCredentialsID: OAuth Staged Credentials ID: GET
- PATCH /services/data/v{version}/apps/oauth/credentials/{externalClientAppIdentifier}/{oauthConsumerIdentifier}/staged/{stagedCredentialsIdentifier} — connectPatchOAuthStagedCredentialsID: OAuth Staged Credentials ID: PATCH
- DELETE /services/data/v{version}/apps/oauth/credentials/{externalClientAppIdentifier}/{oauthConsumerIdentifier}/staged/{stagedCredentialsIdentifier} — connectDeleteOAuthStagedCredentialsID: OAuth Staged Credentials ID: DELETE

## Connect: OAuth Usage
- GET /services/data/v{version}/apps/oauth/usage — connectGetOAuthUsage: OAuth Usage: GET
- GET /services/data/v{version}/apps/oauth/usage/{appIdentifier}/users — connectGetOAuthUsersByAppID: OAuth Users by App ID: GET
- DELETE /services/data/v{version}/apps/oauth/usage/tokens/{tokenIdentifier} — connectDeleteOAuthRefreshToken: OAuth Refresh Token: DELETE
- GET /services/data/v{version}/apps/oauth/usage/{externalClientAppIdentifier}/{userIdentifier}/tokens — connectGetRefreshTokenByUserAndApp: Refresh Token by User and App: GET
- DELETE /services/data/v{version}/apps/oauth/usage/{externalClientAppIdentifier}/{userIdentifier}/tokens — connectDeleteRefreshTokenByUserAndApp: Refresh Token by User and App: DELETE
- DELETE /services/data/v{version}/apps/oauth/usage/{externalClientAppIdentifier}/tokens — connectDeleteRefreshTokenByApp: Refresh Token by App: DELETE

## Connect: Orchestration
- GET /services/data/v{version}/connect/interaction/orchestration/instances — connectGetOrchestrationInstances: Orchestration Instances: GET
- GET /services/data/v{version}/connect/interaction/orchestration/instance/detail — connectGetOrchestrationInstanceDetail: Orchestration Instance Detail: GET

## Connect: Pardot Business Unit Context
- GET /services/data/v{version}/connect/pardot/business-unit-context — connectGetPardotBusinessUnitContextResource: Pardot Business Unit Context Resource: GET

## Connect: Personalization
- GET /services/data/v{version}/connect/communities/{communityId}/personalization/audiences — connectGetPersonalizationAudiences: Personalization Audiences: GET
- POST /services/data/v{version}/connect/communities/{communityId}/personalization/audiences — connectPostPersonalizationAudiences: Personalization Audiences: POST
- GET /services/data/v{version}/connect/communities/{communityId}/personalization/audiences/batch/{audienceIds} — connectGetPersonalizationAudiencesBatch: Personalization Audiences, Batch: GET
- GET /services/data/v{version}/connect/communities/{communityId}/personalization/audiences/{audienceId} — connectGetPersonalizationAudience: Personalization Audience: GET
- PATCH /services/data/v{version}/connect/communities/{communityId}/personalization/audiences/{audienceId} — connectPatchPersonalizationAudience: Personalization Audience: PATCH
- DELETE /services/data/v{version}/connect/communities/{communityId}/personalization/audiences/{audienceId} — connectDeletePersonalizationAudience: Personalization Audience: DELETE
- GET /services/data/v{version}/connect/communities/{communityId}/personalization/targets — connectGetPersonalizationTargets: Personalization Targets: GET
- POST /services/data/v{version}/connect/communities/{communityId}/personalization/targets — connectPostPersonalizationTargets: Personalization Targets: POST
- PATCH /services/data/v{version}/connect/communities/{communityId}/personalization/targets — connectPatchPersonalizationTargets: Personalization Targets: PATCH
- GET /services/data/v{version}/connect/communities/{communityId}/personalization/targets/batch/{targetIds} — connectGetPersonalizationTargetsBatch: Personalization Targets, Batch: GET
- GET /services/data/v{version}/connect/communities/{communityId}/personalization/targets/{targetId} — connectGetPersonalizationTarget: Personalization Target: GET
- DELETE /services/data/v{version}/connect/communities/{communityId}/personalization/targets/{targetId} — connectDeletePersonalizationTarget: Personalization Target: DELETE

## Connect: Personalization Engagement Signals
- GET /services/data/v{version}/personalization/engagement-signals — connectGetEngagementSignals: Engagement Signals: GET
- POST /services/data/v{version}/personalization/engagement-signals — connectPostEngagementSignals: Engagement Signals: POST
- DELETE /services/data/v{version}/personalization/engagement-signals — connectDeleteEngagementSignals: Engagement Signals: DELETE
- GET /services/data/v{version}/personalization/engagement-signals/{idOrName} — connectGetEngagementSignalsAtEngagementSignals: Engagement Signals: GET
- POST /services/data/v{version}/personalization/engagement-signals/{idOrName} — connectPostEngagementSignalsAtEngagementSignals: Engagement Signals: POST
- DELETE /services/data/v{version}/personalization/engagement-signals/{idOrName} — connectDeleteEngagementSignalsAtEngagementSignals: Engagement Signals: DELETE
- POST /services/data/v{version}/personalization/engagement-signals/{idOrName}/metrics — connectPostEngagementSignalMetrics: Engagement Signal Metrics: POST
- DELETE /services/data/v{version}/personalization/engagement-signals/{idOrName}/metrics — connectDeleteEngagementSignalMetrics: Engagement Signal Metrics: DELETE
- POST /services/data/v{version}/personalization/engagement-signals/{idOrName}/metrics/{idOrName} — connectPostEngagementSignalMetricsAtMetrics: Engagement Signal Metrics: POST
- DELETE /services/data/v{version}/personalization/engagement-signals/{idOrName}/metrics/{idOrName} — connectDeleteEngagementSignalMetricsAtMetrics: Engagement Signal Metrics: DELETE
- GET /services/data/v{version}/personalization/compound-metrics — connectGetEngagementSignalCompoundMetrics: Engagement Signal Compound Metrics: GET
- POST /services/data/v{version}/personalization/compound-metrics — connectPostEngagementSignalCompoundMetrics: Engagement Signal Compound Metrics: POST
- DELETE /services/data/v{version}/personalization/compound-metrics — connectDeleteEngagementSignalCompoundMetrics: Engagement Signal Compound Metrics: DELETE
- GET /services/data/v{version}/personalization/compound-metrics/{compoundMetricIdOrName} — connectGetEngagementSignalCompoundMetricsAtCompoundMetrics: Engagement Signal Compound Metrics: GET
- POST /services/data/v{version}/personalization/compound-metrics/{compoundMetricIdOrName} — connectPostEngagementSignalCompoundMetricsAtCompoundMetrics: Engagement Signal Compound Metrics: POST
- DELETE /services/data/v{version}/personalization/compound-metrics/{compoundMetricIdOrName} — connectDeleteEngagementSignalCompoundMetricsAtCompoundMetrics: Engagement Signal Compound Metrics: DELETE

## Connect: Personalization Experimentation
- POST /services/data/v{version}/personalization/abn-experiments — connectPostPersonalizationExperimentCreation: Personalization Experiment Creation: POST
- GET /services/data/v{version}/personalization/abn-experiments/{IdOrName} — connectGetPersonalizationExperimentList: Personalization Experiment List: GET
- PATCH /services/data/v{version}/personalization/abn-experiments/{IdOrName} — connectPatchPersonalizationExperimentUpdate: Personalization Experiment Update: PATCH
- DELETE /services/data/v{version}/personalization/abn-experiments/{IdOrName} — connectDeletePersonalizationExperimentDeletion: Personalization Experiment Deletion: DELETE

## Connect: Personalization Recommenders
- GET /services/data/v{version}/personalization/personalization-recommenders — connectGetPersonalizationRecommenderCollection: Personalization Recommender Collection: GET
- POST /services/data/v{version}/personalization/personalization-recommenders — connectPostPersonalizationRecommenderCreation: Personalization Recommender Creation: POST
- GET /services/data/v{version}/personalization/personalization-recommenders/{idOrName} — connectGetPersonalizationRecommenderList: Personalization Recommender List: GET
- PATCH /services/data/v{version}/personalization/personalization-recommenders/{idOrName} — connectPatchPersonalizationRecommenderUpdate: Personalization Recommender Update: PATCH
- DELETE /services/data/v{version}/personalization/personalization-recommenders/{idOrName} — connectDeletePersonalizationRecommenderDeletion: Personalization Recommender Deletion: DELETE
- GET /services/data/v{version}/personalization/personalization-recommenders/{idOrName}/jobs — connectGetPersonalizationRecommenderJobs: Personalization Recommender Jobs: GET

## Connect: Private Connect
- GET /services/data/v{version}/network-connection/inbound/connection-types/{connectionType}/topologies — connectGetNetworkConnectionTopologiesInbound: Network Connection Topologies, Inbound: GET
- POST /services/data/v{version}/network-connection/inbound/connections/{developerName} — connectPostNetworkConnectionInbound: Network Connection, Inbound: POST
- GET /services/data/v{version}/network-connection/outbound/connection-types/{connectionType}/topologies — connectGetNetworkConnectionTopologiesOutbound: Network Connection Topologies, Outbound: GET
- POST /services/data/v{version}/network-connection/outbound/connections/{developerName} — connectPostNetworkConnectionOutbound: Network Connection, Outbound: POST

## Connect: Prompt Templates
- POST /services/data/v{version}/einstein/prompt-templates/{promptTemplateDevName}/generations — connectPostEinsteinPromptTemplateGenerations: Einstein Prompt Template Generations: POST
- GET /services/data/v{version}/einstein/prompt-templates — connectGetGetPromptTemplates: Get Prompt Templates: GET

## Connect: Push Notifications
- POST /services/data/v{version}/connect/notifications/push — connectPostPushNotificationsResource: Push Notifications Resource: POST

## Connect: Quick Text
- GET /services/data/v{version}/connect/quicktextbody — connectGetQuickTextResource: Quick Text Resource: GET

## Connect: Quip Related Records
- GET /services/data/v{version}/connect/quip/related-records/{quipDocumentId} — connectGetQuipRelatedRecordsResource: Quip Related Records Resource: GET

## Connect: Salesforce Omnichannel Inventory
- POST /services/data/v{version}/commerce/oci/availability-records/actions/batch-update — connectPostAvailabilityRecordsBatchUpdate: Availability Records, Batch Update: POST
- POST /services/data/v{version}/commerce/oci/availability/availability-records/actions/get-availability — connectPostAvailabilityRecordsGetAvailability: Availability Records, Get Availability: POST
- POST /services/data/v{version}/commerce/oci/availability-records/uploads — connectPostAvailabilityRecordsUpload: Availability Records, Upload: POST
- GET /services/data/v{version}/commerce/oci/availability-records/uploads/{uploadId} — connectGetAvailabilityRecordsUpload: Availability Records, Upload: GET
- POST /services/data/v{version}/commerce/inventory/check-availability — connectPostInventoryCheckAvailability: Inventory Check Availability: POST
- GET /services/data/v{version}/commerce/inventory/levels — connectGetInventoryLevels: Inventory Levels: GET
- POST /services/data/v{version}/commerce/oci/location-graph/uploads — connectPostLocationGraphUpload: Location Graph, Upload: POST
- GET /services/data/v{version}/commerce/oci/location-graph/uploads/{uploadId} — connectGetLocationGraphUpload: Location Graph, Upload: GET
- POST /services/data/v{version}/commerce/oci/reservation/actions/reservations — connectPostReservationsCreate: Reservations, Create: POST
- POST /services/data/v{version}/commerce/oci/reservation/actions/fulfillments — connectPostReservationsFulfill: Reservations, Fulfill: POST
- POST /services/data/v{version}/commerce/oci/reservation/actions/releases — connectPostReservationsRelease: Reservations, Release: POST
- POST /services/data/v{version}/commerce/oci/reservation/actions/transfers — connectPostReservationsTransfer: Reservations, Transfer: POST
- POST /services/data/v{version}/commerce/oci/reservation/actions/update — connectPostReservationsUpdate: Reservations, Update: POST

## Connect: Salesforce Order Management
- POST /services/data/v{version}/commerce/webstores/{webstoreId}/accounts/{accountId}/actions/register-guest-buyer — connectPostRegisterGuestBuyer: Register Guest Buyer: POST
- GET /services/data/v{version}/commerce/order-management/analytics/insights/products-return-rate — connectGetProductsReturnRate: Products Return Rate: GET
- GET /services/data/v{version}/commerce/order-management/analytics/ai/text-classifications — connectGetAnalyticsTextClassifications: Analytics, Text Classifications: GET
- POST /services/data/v{version}/commerce/order-management/analytics/ai/text-classifications — connectPostAnalyticsTextClassifications: Analytics, Text Classifications: POST
- POST /services/data/v{version}/commerce/delivery/estimation-setup/{externalReference}/estimate/estimate-date — connectPostEstimateDeliveryDate: Estimate Delivery Date: POST
- POST /services/data/v{version}/commerce/fulfillment/fulfillment-orders — connectPostFulfillmentOrders: Fulfillment Orders: POST
- POST /services/data/v{version}/commerce/fulfillment/fulfillment-orders/{fulfillmentOrderId}/actions/cancel-item — connectPostFulfillmentOrdersCancelItem: Fulfillment Orders, Cancel Item: POST
- POST /services/data/v{version}/commerce/fulfillment/fulfillment-orders/{fulfillmentOrderId}/actions/create-invoice — connectPostFulfillmentOrdersCreateInvoice: Fulfillment Orders, Create Invoice: POST
- POST /services/data/v{version}/commerce/fulfillment/actions/create-multiple — connectPostFulfillmentOrdersCreateMultiple: Fulfillment Orders, Create Multiple: POST
- POST /services/data/v{version}/commerce/fulfillment/fulfillment-orders/actions/create-multiple-invoices — connectPostFulfillmentOrdersCreateMultipleInvoices: Fulfillment Orders, Create Multiple Invoices: POST
- POST /services/data/v{version}/commerce/order-management/exchanges/actions/preview-cart-to-exchange-order — connectPostPreviewCartToExchangeOrder: Preview Cart to Exchange Order: POST
- POST /services/data/v{version}/commerce/order-management/exchanges/actions/submit-cart-to-exchange-order — connectPostSubmitCartToExchangeOrder: Submit Cart to Exchange Order: POST
- POST /services/data/v{version}/commerce/fulfillment/pick-tickets/actions/distribute-quantities — connectPostFulfillmentOrdersDistributeQuantities: Fulfillment Orders, Distribute Quantities: POST
- POST /services/data/v{version}/commerce/order-management/order-payment-summaries — connectPostOrderPaymentSummaries: Order Payment Summaries: POST
- POST /services/data/v{version}/commerce/order-management/order-summaries — connectPostOrderSummaries: Order Summaries: POST
- POST /services/data/v{version}/commerce/order-management/order-summaries/{orderSummaryId}/actions/create-credit-memo — connectPostOrderSummariesCreateCreditMemo: Order Summaries, Create Credit Memo: POST
- POST /services/data/v{version}/commerce/order-management/order-summaries/actions/create-multiple-change-invoices — connectPostOrderSummariesCreateMultipleInvoicesFromChangeOrders: Order Summaries, Create Multiple Invoices from Change Orders: POST
- POST /services/data/v{version}/commerce/order-management/order-summaries/{orderSummaryId}/async-actions/ensure-funds-async — connectPostOrderSummariesEnsureFundsAsync: Order Summaries, Ensure Funds Async: POST
- POST /services/data/v{version}/commerce/order-management/order-summaries/{orderSummaryId}/async-actions/ensure-refunds-async — connectPostOrderSummariesEnsureRefundsAsync: Order Summaries, Ensure Refunds Async: POST
- POST /services/data/v{version}/commerce/order-management/order-summaries/async-actions/multiple-ensure-funds-async — connectPostOrderSummariesMultipleEnsureFundsAsync: Order Summaries, Multiple Ensure Funds Async: POST
- POST /services/data/v{version}/commerce/order-management/order-summaries/{orderSummaryId}/actions/adjust-item-preview — connectPostOrderSummariesPreviewAdjust: Order Summaries, Preview Adjust: POST
- POST /services/data/v{version}/commerce/order-management/order-summaries/{orderSummaryId}/actions/preview-cancel — connectPostOrderSummariesPreviewCancel: Order Summaries, Preview Cancel: POST
- POST /services/data/v{version}/commerce/order-management/order-summaries/{orderSummaryId}/actions/preview-return — connectPostOrderSummariesPreviewReturn: Order Summaries, Preview Return: POST
- POST /services/data/v{version}/commerce/order-management/order-summaries/{orderSummaryId}/actions/adjust-item-submit — connectPostOrderSummariesSubmitAdjust: Order Summaries, Submit Adjust: POST
- POST /services/data/v{version}/commerce/order-management/order-summaries/{orderSummaryId}/actions/submit-cancel — connectPostOrderSummariesSubmitCancel: Order Summaries, Submit Cancel: POST
- POST /services/data/v{version}/commerce/order-management/order-summaries/{orderSummaryId}/actions/submit-return — connectPostOrderSummariesSubmitReturn: Order Summaries, Submit Return: POST
- POST /services/data/v{version}/commerce/order-summaries — connectPostPendingOrderSummaries: Pending Order Summaries: POST
- GET /services/data/v{version}/commerce/order-management/products — connectGetProducts: Products: GET
- GET /services/data/v{version}/commerce/order-management/webstores/{webstoreId}/products/{skuOrProductId} — connectGetRepricingProductDetails: Repricing, Product Details: GET
- GET /services/data/v{version}/commerce/order-management/webstores/{webstoreId}/products — connectGetRepricingProductSearch: Repricing, Product Search: GET
- POST /services/data/v{version}/commerce/returns/return-orders/{returnOrderId}/actions/return-items — connectPostReturnOrdersReturnItems: Return Orders, Return Items: POST
- POST /services/data/v{version}/commerce/returns/return-orders — connectPostReturnOrders: Return Orders: POST
- POST /services/data/v{version}/commerce/order-management/routing/fulfillment-order-capacity/actions/confirm-held-capacity — connectPostRoutingConfirmHeldCapacity: Routing, Confirm Held Capacity: POST
- POST /services/data/v{version}/commerce/order-management/routing/actions/find-routes-with-fewest-splits — connectPostRoutingFindRoutesWithFewestSplits: Routing, Find Routes with Fewest Splits: POST
- POST /services/data/v{version}/commerce/order-management/routing/actions/find-routes-with-fewest-splits-using-oci — connectPostRoutingFindRoutesWithFewestSplitsUsingOCI: Routing, Find Routes with Fewest Splits Using OCI: POST
- POST /services/data/v{version}/commerce/order-management/routing/fulfillment-order-capacity/actions/get-capacity-values — connectPostRoutingGetCapacityValues: Routing, Get Capacity Values: POST
- POST /services/data/v{version}/commerce/order-management/routing/fulfillment-order-capacity/actions/hold-capacity — connectPostRoutingHoldCapacity: Routing, Hold Capacity: POST
- POST /services/data/v{version}/commerce/order-management/routing/actions/rank-byaverage-distance — connectPostRoutingRankByAverageDistance: Routing, Rank By Average Distance: POST
- POST /services/data/v{version}/commerce/order-management/routing/fulfillment-order-capacity/actions/release-held-capacity — connectPostRoutingReleaseHeldCapacity: Routing, Release Held Capacity: POST

## Connect: Salesforce Payments
- POST /services/data/v{version}/commerce/payments/authorizations — connectPostPaymentAuthorization: Payment Authorization: POST
- POST /services/data/v{version}/commerce/payments/authorizations/{authorizationId}/captures — connectPostPaymentAuthorizationCapture: Payment Authorization, Capture: POST
- POST /services/data/v{version}/commerce/payments/authorizations/{authorizationId}/reversals — connectPostPaymentAuthorizationReverse: Payment Authorization, Reverse: POST
- POST /services/data/v{version}/commerce/payments/postAuths — connectPostPostAuthorization: Post Authorization: POST
- POST /services/data/v{version}/commerce/payments/payments/{paymentId}/refunds — connectPostPaymentCreateRefund: Payment, Create Refund: POST
- POST /services/data/v{version}/commerce/payments/sales — connectPostPaymentSale: Payment, Sale: POST
- POST /services/data/v{version}/commerce/payments/payment-methods — connectPostPaymentMethodTokenization: Payment Method Tokenization: POST
- POST /services/data/v{version}/payments/payment-intents — connectPostPaymentIntents: Payment Intents: POST
- GET /services/data/v{version}/payments/payment-method-sets/{paymentMethodSetId} — connectGetPaymentMethodSets: Payment Method Sets: GET
- GET /services/data/v{version}/payments/payment-method-sets — connectGetPaymentMethodSetsAtPaymentMethodSets: Payment Method Sets: GET
- GET /services/data/v{version}/payments/payment-intents/{paymentIntentId}/timeline — connectGetPaymentActivityTimeline: Payment Activity Timeline: GET
- POST /services/data/v{version}/payments/merchant-accounts/{merchantAccountId}/saved-payment-methods/{savedPaymentMethodId} — connectPostSavedPaymentMethod: Saved Payment Method: POST
- PATCH /services/data/v{version}/payments/merchant-accounts/{merchantAccountId}/saved-payment-methods/{savedPaymentMethodId} — connectPatchSavedPaymentMethod: Saved Payment Method: PATCH
- DELETE /services/data/v{version}/payments/merchant-accounts/{merchantAccountId}/saved-payment-methods/{savedPaymentMethodId} — connectDeleteSavedPaymentMethod: Saved Payment Method: DELETE
- GET /services/data/v{version}/payments/merchant-accounts/{merchantAccountId}/saved-payment-methods — connectGetSavedPaymentMethods: Saved Payment Methods: GET
- POST /services/data/v{version}/payments/merchant-accounts/{merchantAccountId}/saved-payment-methods — connectPostSavedPaymentMethods: Saved Payment Methods: POST
- POST /services/data/v{version}/payments/merchant-accounts/{merchantAccountId}/saved-payment-methods/saveToken — connectPostSavePaymentMethodToken: Save Payment Method Token: POST
- PATCH /services/data/v{version}/payments/merchant-accounts/{merchantAccountId}/saved-payment-methods/saveToken — connectPatchSavePaymentMethodToken: Save Payment Method Token: PATCH
- DELETE /services/data/v{version}/payments/merchant-accounts/{merchantAccountId}/saved-payment-methods/saveToken — connectDeleteSavePaymentMethodToken: Save Payment Method Token: DELETE
- GET /services/data/v{version}/payments/payment-link-configs/{paymentLinkId} — connectGetPaymentLinkGetDetails: Payment Link, Get Details: GET
- POST /services/data/v{version}/payments/link-to-order/{paymentLinkId} — connectPostPaymentLinkCreateOrder: Payment Link, Create Order: POST

## Connect: Salesforce Scheduler
- POST /services/data/v{version}/connect/scheduling/available-territory-slots — connectPostAvailableTerritorySlots: Available Territory Slots: POST
- GET /services/data/v{version}/connect/scheduling/engagement-channel-types — connectGetEngagementChannelTypes: Engagement Channel Types: GET
- POST /services/data/v{version}/connect/scheduling/group-appointments — connectPostGroupAppointments: Group Appointments (POST): POST
- POST /services/data/v{version}/connect/scheduling/service-appointments — connectPostServiceAppointments: Service Appointments: POST
- PATCH /services/data/v{version}/connect/scheduling/service-appointments — connectPatchServiceAppointments: Service Appointments: PATCH
- GET /services/data/v{version}/connect/scheduling/service-territories — connectGetServiceTerritories: Service Territories: GET
- GET /services/data/v{version}/connect/scheduling/waitlists — connectGetWaitlists: Waitlists: GET
- POST /services/data/v{version}/connect/scheduling/waitlist-checkin — connectPostWaitlistCheckIns: Waitlist Check Ins: POST
- PATCH /services/data/v{version}/connect/scheduling/waitlist/participants — connectPatchWaitlistParticipants: Waitlist Participants: PATCH

## Connect: Search
- GET /services/data/v{version}/connect/search/sobjects/result-groups — connectGetSearchObjectsResults: Search Objects Results: GET
- POST /services/data/v{version}/connect/search/sobjects/{objectApiName}/results — connectPostSearchObjectResults: Search Object Results: POST
- GET /services/data/v{version}/connect/search/sobjects/answer — connectGetSearchObjectsAnswer: Search Objects Answer: GET
- GET /services/data/v{version}/connect/search/sobjects/{objectApiName}/answer — connectGetSearchObjectAnswer: Search Object Answer: GET

## Connect: Share Captured Activity
- PUT /services/data/v{version}/salesforce-inbox/shared-activities/{activityId} — connectPutShareCapturedActivityResource: Share Captured Activity Resource: PUT

## Connect: Surveys
- POST /services/data/v{version}/connect/surveys/{surveyId}/survey-invitation-emails — connectPostSalesforceSurveysInvitationEmailsResource: Salesforce Surveys Invitation Emails Resource: POST
- POST /services/data/v{version}/connect/surveys/{surveyId}/survey-response — connectPostSurveyResponsesUsingInvitationConfigurations: Survey Responses Using Invitation Configurations (POST, PATCH): POST
- PATCH /services/data/v{version}/connect/surveys/{surveyId}/survey-response — connectPatchSurveyResponsesUsingInvitationConfigurations: Survey Responses Using Invitation Configurations (POST, PATCH): PATCH
- POST /services/data/v{version}/connect/surveys/{surveyId}/invitation/{surveyInvitationId}/survey-response — connectPostSurveysResponsesUsingInvitationID: Surveys Responses Using Invitation ID (POST, PATCH): POST
- PATCH /services/data/v{version}/connect/surveys/{surveyId}/invitation/{surveyInvitationId}/survey-response — connectPatchSurveysResponsesUsingInvitationID: Surveys Responses Using Invitation ID (POST, PATCH): PATCH

## Connect: Topics
- GET /services/data/v{version}/connect/topics — connectGetListOfTopics: List of Topics: GET
- POST /services/data/v{version}/connect/topics — connectPostListOfTopics: List of Topics: POST
- HEAD /services/data/v{version}/connect/topics — connectHeadListOfTopics: List of Topics: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/topics — connectGetListOfTopicsForCommunity: List of Topics: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/topics — connectPostListOfTopicsForCommunity: List of Topics: POST (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/topics — connectHeadListOfTopicsForCommunity: List of Topics: HEAD (Experience Cloud site)
- POST /services/data/v{version}/connect/topics/data-category-groups/{dataCategoryGroup}/data-categories/{dataCategory}/articles — connectPostTopicAndArticleAssignments: Topic and Article Assignments: POST
- POST /services/data/v{version}/connect/communities/{communityId}/topics/data-category-groups/{dataCategoryGroup}/data-categories/{dataCategory}/articles — connectPostTopicAndArticleAssignmentsForCommunity: Topic and Article Assignments: POST (Experience Cloud site)
- GET /services/data/v{version}/connect/topics/data-category-rules/data-category-groups/{dataCategoryGroup}/data-categories/{dataCategory} — connectGetTopicAndArticleAssignmentRules: Topic and Article Assignment Rules: GET
- POST /services/data/v{version}/connect/topics/data-category-rules/data-category-groups/{dataCategoryGroup}/data-categories/{dataCategory} — connectPostTopicAndArticleAssignmentRules: Topic and Article Assignment Rules: POST
- PUT /services/data/v{version}/connect/topics/data-category-rules/data-category-groups/{dataCategoryGroup}/data-categories/{dataCategory} — connectPutTopicAndArticleAssignmentRules: Topic and Article Assignment Rules: PUT
- GET /services/data/v{version}/connect/communities/{communityId}/topics/data-category-rules/data-category-groups/{dataCategoryGroup}/data-categories/{dataCategory} — connectGetTopicAndArticleAssignmentRulesForCommunity: Topic and Article Assignment Rules: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/topics/data-category-rules/data-category-groups/{dataCategoryGroup}/data-categories/{dataCategory} — connectPostTopicAndArticleAssignmentRulesForCommunity: Topic and Article Assignment Rules: POST (Experience Cloud site)
- PUT /services/data/v{version}/connect/communities/{communityId}/topics/data-category-rules/data-category-groups/{dataCategoryGroup}/data-categories/{dataCategory} — connectPutTopicAndArticleAssignmentRulesForCommunity: Topic and Article Assignment Rules: PUT (Experience Cloud site)
- GET /services/data/v{version}/connect/topics/suggestions — connectGetTopicsSuggestions: Topics Suggestions: GET
- HEAD /services/data/v{version}/connect/topics/suggestions — connectHeadTopicsSuggestions: Topics Suggestions: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/topics/suggestions — connectGetTopicsSuggestionsForCommunity: Topics Suggestions: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/topics/suggestions — connectHeadTopicsSuggestionsForCommunity: Topics Suggestions: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/topics/trending — connectGetTrendingTopics: Trending Topics: GET
- HEAD /services/data/v{version}/connect/topics/trending — connectHeadTrendingTopics: Trending Topics: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/topics/trending — connectGetTrendingTopicsForCommunity: Trending Topics: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/topics/trending — connectHeadTrendingTopicsForCommunity: Trending Topics: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/topics/{topicId} — connectGetTopic: Topic: GET
- PATCH /services/data/v{version}/connect/topics/{topicId} — connectPatchTopic: Topic: PATCH
- DELETE /services/data/v{version}/connect/topics/{topicId} — connectDeleteTopic: Topic: DELETE
- HEAD /services/data/v{version}/connect/topics/{topicId} — connectHeadTopic: Topic: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/topics/{topicId} — connectGetTopicForCommunity: Topic: GET (Experience Cloud site)
- PATCH /services/data/v{version}/connect/communities/{communityId}/topics/{topicId} — connectPatchTopicForCommunity: Topic: PATCH (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/topics/{topicId} — connectDeleteTopicForCommunity: Topic: DELETE (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/topics/{topicId} — connectHeadTopicForCommunity: Topic: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/topics/{topicId}/files — connectGetTopicFiles: Topic Files: GET
- HEAD /services/data/v{version}/connect/topics/{topicId}/files — connectHeadTopicFiles: Topic Files: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/topics/{topicId}/files — connectGetTopicFilesForCommunity: Topic Files: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/topics/{topicId}/files — connectHeadTopicFilesForCommunity: Topic Files: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/topics/{topicId}/related-topics — connectGetRelatedTopics: Related Topics: GET
- HEAD /services/data/v{version}/connect/topics/{topicId}/related-topics — connectHeadRelatedTopics: Related Topics: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/topics/{topicId}/related-topics — connectGetRelatedTopicsForCommunity: Related Topics: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/topics/{topicId}/related-topics — connectHeadRelatedTopicsForCommunity: Related Topics: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/topics/{topicId}/top-viewed-articles — connectGetTopViewedArticlesForATopic: Top Viewed Articles for a Topic: GET
- GET /services/data/v{version}/connect/communities/{communityId}/topics/{topicId}/top-viewed-articles — connectGetTopViewedArticlesForATopicForCommunity: Top Viewed Articles for a Topic: GET (Experience Cloud site)

## Connect: Topics on Records
- GET /services/data/v{version}/connect/records/{recordId}/topics — connectGetTopicsOnRecordsResource: Topics on Records Resource: GET
- POST /services/data/v{version}/connect/records/{recordId}/topics — connectPostTopicsOnRecordsResource: Topics on Records Resource: POST
- PUT /services/data/v{version}/connect/records/{recordId}/topics — connectPutTopicsOnRecordsResource: Topics on Records Resource: PUT
- DELETE /services/data/v{version}/connect/records/{recordId}/topics — connectDeleteTopicsOnRecordsResource: Topics on Records Resource: DELETE
- GET /services/data/v{version}/connect/communities/{communityId}/records/{recordId}/topics — connectGetTopicsOnRecordsResourceForCommunity: Topics on Records Resource: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/records/{recordId}/topics — connectPostTopicsOnRecordsResourceForCommunity: Topics on Records Resource: POST (Experience Cloud site)
- PUT /services/data/v{version}/connect/communities/{communityId}/records/{recordId}/topics — connectPutTopicsOnRecordsResourceForCommunity: Topics on Records Resource: PUT (Experience Cloud site)
- DELETE /services/data/v{version}/connect/communities/{communityId}/records/{recordId}/topics — connectDeleteTopicsOnRecordsResourceForCommunity: Topics on Records Resource: DELETE (Experience Cloud site)

## Connect: Type System
- GET /services/data/v{version}/connect/lightning-types — connectGetLightningTypes: Lightning Types: GET
- GET /services/data/v{version}/connect/lightning-types/{fullyQualifiedName} — connectGetLightningType: Lightning Type: GET
- POST /services/data/v{version}/connect/lightning-model/types — connectPostLightningModelTypes: Lightning Model Types: POST

## Connect: User Files
- GET /services/data/v{version}/connect/files/users/{userId} — connectGetUsersFilesGeneral: Users Files, General: GET
- POST /services/data/v{version}/connect/files/users/{userId} — connectPostUsersFilesGeneral: Users Files, General: POST
- HEAD /services/data/v{version}/connect/files/users/{userId} — connectHeadUsersFilesGeneral: Users Files, General: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/files/users/{userId} — connectGetUsersFilesGeneralForCommunity: Users Files, General: GET (Experience Cloud site)
- POST /services/data/v{version}/connect/communities/{communityId}/files/users/{userId} — connectPostUsersFilesGeneralForCommunity: Users Files, General: POST (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/files/users/{userId} — connectHeadUsersFilesGeneralForCommunity: Users Files, General: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/files/users/{userId}/filter/groups — connectGetUserFilesFilteredByGroup: User Files, Filtered by Group: GET
- HEAD /services/data/v{version}/connect/files/users/{userId}/filter/groups — connectHeadUserFilesFilteredByGroup: User Files, Filtered by Group: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/files/users/{userId}/filter/groups — connectGetUserFilesFilteredByGroupForCommunity: User Files, Filtered by Group: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/files/users/{userId}/filter/groups — connectHeadUserFilesFilteredByGroupForCommunity: User Files, Filtered by Group: HEAD (Experience Cloud site)
- GET /services/data/v{version}/connect/files/users/{userId}/filter/shared-with-me — connectGetUserFilesFilteredBySharing: User Files, Filtered by Sharing: GET
- HEAD /services/data/v{version}/connect/files/users/{userId}/filter/shared-with-me — connectHeadUserFilesFilteredBySharing: User Files, Filtered by Sharing: HEAD
- GET /services/data/v{version}/connect/communities/{communityId}/files/users/{userId}/filter/shared-with-me — connectGetUserFilesFilteredBySharingForCommunity: User Files, Filtered by Sharing: GET (Experience Cloud site)
- HEAD /services/data/v{version}/connect/communities/{communityId}/files/users/{userId}/filter/shared-with-me — connectHeadUserFilesFilteredBySharingForCommunity: User Files, Filtered by Sharing: HEAD (Experience Cloud site)

## Connect: Voice
- POST /services/data/v{version}/connect/voice/root-email-address-update/start — connectPostVoiceRootEmailAddressStartUpdate: Voice Root Email Address, Start Update: POST
- POST /services/data/v{version}/connect/voice/root-email-address-update/accept — connectPostVoiceRootEmailAddressAcceptUpdate: Voice Root Email Address, Accept Update: POST

## Consent
- GET /services/data/v{version}/consent/action/{action} — getConsent: Compile consent settings for an action
- PATCH /services/data/v{version}/consent/action/{action} — executeConsentWrite: Write consent settings across the objects that track them
- GET /services/data/v{version}/consent/dsr/rtp/execute — getPortabilityRequestStatus: Get the status of a portability request
- POST /services/data/v{version}/consent/dsr/rtp/execute — createPortabilityRequest: Compile data for a portability request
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
- POST /services/data/v{version}/async/specifications/oas3 — requestOpenApiDocument: Request an OpenAPI 3.0 document for the sObjects REST API (Beta)
- GET /services/data/v{version}/async/specifications/oas3/{locatorId} — getOpenApiDocumentStatus: Get the status of an OpenAPI document request (Beta)
- GET /services/data/v{version}/async/specifications/oas3/{locatorId}/results — getOpenApiDocument: Get the generated OpenAPI 3.0 document (Beta)

## Einstein Prediction Service
- POST /services/data/v{version}/smartdatadiscovery/predict — einsteinPredict: Get predictions (Einstein Prediction Service)
- GET /services/data/v{version}/smartdatadiscovery/predictionDefinitions/{predictionDefinitionId} — getPredictionDefinition: Get prediction definition metadata
- GET /services/data/v{version}/smartdatadiscovery/predictionDefinitions — listPredictionDefinitions: List prediction definitions
- GET /services/data/v{version}/smartdatadiscovery/predictionDefinitions/{predictionDefinitionId}/models — listPredictionModels: List the models of a prediction definition

## Einstein: AI Evaluations
- GET /services/data/v{version}/einstein/ai-evaluations/runs/{runId}/results — getAiEvaluationRunResults: Get the results of an agent test run
- GET /services/data/v{version}/einstein/ai-evaluations/runs/{runId} — getAiEvaluationRun: Get the status of an agent test run
- POST /services/data/v{version}/einstein/ai-evaluations/runs — runAiEvaluation: Run an agent test (AI evaluation)

## Embedded Service
- GET /services/data/v{version}/support/embeddedservice/configuration/{embeddedServiceConfigDeveloperName} — getEmbeddedServiceConfig: Get an Embedded Service deployment configuration
- HEAD /services/data/v{version}/support/embeddedservice/configuration/{embeddedServiceConfigDeveloperName} — headEmbeddedServiceConfig: Return headers for an Embedded Service configuration

## Filter Operators
- GET /services/data/v{version}/analytics/filteroperators — analyticsListFilterOperators: List filter operators

## GraphQL
- POST /services/data/v{version}/graphql — executeGraphQL: Run a GraphQL query or mutation

## Industries: Business Rules Engine
- POST /services/data/v{version}/connect/business-rules/decision-matrices/{matrixUniqueName} — lookupDecisionMatrix: Look up a decision matrix
- POST /services/data/v{version}/connect/business-rules/decision-models/export — exportDecisionModelNotation: Export a Decision Model Notation file
- POST /services/data/v{version}/connect/business-rules/decision-table/definitions — createDecisionTable: Create a decision table
- GET /services/data/v{version}/connect/business-rules/decision-table/definitions/{decisionTableId} — getDecisionTable: Get a decision table definition
- PATCH /services/data/v{version}/connect/business-rules/decision-table/definitions/{decisionTableId} — updateDecisionTable: Update a decision table definition
- DELETE /services/data/v{version}/connect/business-rules/decision-table/definitions/{decisionTableId} — deleteDecisionTable: Delete a decision table definition
- POST /services/data/v{version}/connect/business-rules/decision-table/{decisionTableId} — lookupDecisionTable: Look up a decision table
- POST /services/data/v{version}/connect/business-rules/decision-table/lookup/{decisionTableId} — invokeDecisionTableLookup: Invoke a decision table lookup
- POST /services/data/v{version}/connect/business-rules/expression-set — createExpressionSet: Create an expression set
- GET /services/data/v{version}/connect/business-rules/expression-set/{expressionSetId} — getExpressionSet: Retrieve an expression set
- PATCH /services/data/v{version}/connect/business-rules/expression-set/{expressionSetId} — updateExpressionSet: Update an expression set
- DELETE /services/data/v{version}/connect/business-rules/expression-set/{expressionSetId} — deleteExpressionSet: Delete an expression set
- GET /services/data/v{version}/connect/business-rules/expression-set/version/{expressionSetVersionId}/dependencies — getExpressionSetVersionDependencies: Retrieve expression set version dependencies
- POST /services/data/v{version}/connect/business-rules/expressionset/{expressionSetAPIName} — invokeExpressionSet: Invoke an expression set
- GET /services/data/v{version}/connect/business-rules/lookup-tables — listBusinessRulesLookupTables: Retrieve lookup tables

## Industries: Fundraising
- POST /services/data/v{version}/connect/fundraising/commitments — createFundraisingCommitments: Create gift commitments
- POST /services/data/v{version}/connect/fundraising/commitments/payment-updates — updateFundraisingCommitmentPayments: Update commitment payments
- PATCH /services/data/v{version}/connect/fundraising/commitments/{commitmentId} — updateFundraisingCommitment: Update a gift commitment
- POST /services/data/v{version}/connect/fundraising/gifts — createFundraisingGifts: Create gifts
- POST /services/data/v{version}/connect/fundraising/transactions/payment-updates — updateFundraisingGiftTransactionPayments: Update gift transaction payments

## Industries: Loyalty Management
- POST /services/data/v{version}/loyalty-programs/{loyaltyProgramName}/corporate-member-enrollments — enrollLoyaltyCorporateMember: Enroll a corporate member in a loyalty program
- POST /services/data/v{version}/loyalty-programs/{loyaltyProgramName}/individual-member-enrollments — enrollLoyaltyIndividualMember: Enroll an individual member in a loyalty program
- GET /services/data/v{version}/connect/loyalty/member/{memberId}/memberbenefits — getLoyaltyMemberBenefits: Get a loyalty member's benefits
- GET /services/data/v{version}/loyalty-programs/{loyaltyProgramName}/members — getLoyaltyMemberProfile: Get a loyalty member profile
- GET /services/data/v{version}/loyalty/programs/{loyaltyProgramName}/members/{membershipNumber}/vouchers — getLoyaltyMemberVouchers: Get a loyalty member's vouchers
- POST /services/data/v{version}/loyalty/programs/{loyaltyProgramName}/members/{membershipNumber}/vouchers/{voucherCode}/redeem — redeemLoyaltyVoucher: Redeem a voucher
- POST /services/data/v{version}/connect/loyalty/programs/{loyaltyProgramName}/transaction-history — getLoyaltyTransactionHistory: Get loyalty transaction history
- POST /services/data/v{version}/connect/realtime/loyalty/programs/{loyaltyProgramName} — executeLoyaltyTransactionJournals: Execute or simulate transaction journals
- GET /services/data/v{version}/loyalty/programs/{loyaltyProgramName}/members/{membershipNumber}/transaction-ledger-summary — getLoyaltyTransactionLedgerSummary: Get a member's transaction ledger summary
- GET /services/data/v{version}/game/gameparticipantreward/{gameParticipantRewardId}/game-reward — getGameReward: Get a game reward
- GET /services/data/v{version}/game/participant/{participantId}/games — listParticipantGames: Get the games of a participant
- POST /services/data/v{version}/connect/loyalty/programs/{loyaltyProgramName}/program-processes/{processName} — runLoyaltyProgramProcess: Run a loyalty program process
- POST /services/data/v{version}/global-promotions-management/eligible-promotions — getEligiblePromotions: Get eligible promotions
- GET /services/data/v{version}/global-promotions-management/promotions/{promotionId} — getPromotion: Get promotion details
- POST /services/data/v{version}/global-promotions-management/promotions — createPromotions: Create promotions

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
- POST /services/data/v{version}/quickActions/{actionName} — invokeGlobalQuickAction: Create a record using a global quick action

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
- GET /services/data/v{version}/scheduling — listSchedulingResources: List the Salesforce Scheduler REST resources

## Search
- GET /services/data/v{version}/parameterizedSearch — parameterizedSearchGet: Search with parameters in the URI
- POST /services/data/v{version}/parameterizedSearch — parameterizedSearchPost: Search with parameters in the request body
- GET /services/data/v{version}/search — search: Run a SOSL search
- GET /services/data/v{version}/search/layout — getSearchResultLayouts: Get search result layouts for objects
- GET /services/data/v{version}/search/scopeOrder — getSearchScopeOrder: Get the default search scope and order
- GET /services/data/v{version}/search/suggestSearchQueries — getSuggestedSearchQueries: Get suggested search queries
- GET /services/data/v{version}/search/suggestTitleMatches — getSuggestedTitleMatches: Get knowledge article titles matching a search string
- GET /services/data/v{version}/search/suggestions — getSearchSuggestions: Get records suggested by autocomplete and instant results

## Subscription Management
- POST /services/data/v{version}/asset-management/assets/collection/actions/initiate-amend-quantity — initiateAssetAmendQuantity: Initiate an amendment of asset quantity
- POST /services/data/v{version}/asset-management/assets/collection/actions/initiate-cancellation — initiateAssetCancellation: Initiate an asset cancellation
- POST /services/data/v{version}/asset-management/assets/collection/actions/initiate-renewal — initiateAssetRenewal: Initiate an asset renewal
- POST /services/data/v{version}/commerce/pricing/salestransaction/actions/calculate-price — calculateSalesTransactionPrice: Calculate the price of a sales transaction
- POST /services/data/v{version}/commerce/catalog-products/actions/get-products — getCatalogProducts: Request product information
- POST /services/data/v{version}/commerce/quotes/actions/place — placeQuote: Create or update a quote

## Surveys
- GET /services/data/v{version}/localizedvalue/record/{developerName}/{language} — getSurveyTranslation: Get the translated value of a survey field
- POST /services/data/v{version}/localizedvalue/record/{developerName}/{language} — upsertSurveyTranslation: Add or change the translation of a survey field
- DELETE /services/data/v{version}/localizedvalue/record/{developerName}/{language} — deleteSurveyTranslation: Delete the translation of a survey field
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
- GET /services/data/v{version}/tooling/jobs/query — toolingListQueryJobs: Get information about all Tooling API query jobs
- POST /services/data/v{version}/tooling/jobs/query — toolingCreateQueryJob: Create a Bulk API 2.0 query job on a Tooling API object
- GET /services/data/v{version}/tooling/jobs/query/{queryJobId} — toolingGetQueryJob: Get information about one Tooling API query job
- GET /services/data/v{version}/tooling/jobs/query/{queryJobId}/results — toolingGetQueryJobResults: Get the results of a Tooling API query job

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
- GET /services/data/v{version}/ui-api/list-ui/{listViewIdOrObjectApiName} — uiApiGetListUiByIdOrObject: Get list view records and metadata by list view ID, or list views for an object (deprecated) (deprecated)
- GET /services/data/v{version}/ui-api/list-ui/{objectApiName}/{listViewApiName} — uiApiGetListUi: Get list view records and metadata by API name (deprecated) (deprecated)
- GET /services/data/v{version}/ui-api/mru-list-info/{objectApiName} — uiApiGetMruListInfo: Get most recently used list view metadata (deprecated) (deprecated)
- GET /services/data/v{version}/ui-api/mru-list-records/{objectApiName} — uiApiGetMruListRecords: Get most recently used list view records (deprecated) (deprecated)
- GET /services/data/v{version}/ui-api/mru-list-ui/{objectApiName} — uiApiGetMruListUi: Get most recently used list view records and metadata (deprecated) (deprecated)

## UI API: Lookups
- GET /services/data/v{version}/ui-api/lookups/{objectApiName}/{fieldApiName} — uiApiGetLookupSuggestionsByGet: Get lookup field suggestions with GET (API versions 41.0–62.0) (deprecated)
- POST /services/data/v{version}/ui-api/lookups/{objectApiName}/{fieldApiName} — uiApiGetLookupSuggestions: Get lookup field suggestions
- GET /services/data/v{version}/ui-api/lookups/{objectApiName}/{fieldApiName}/{targetApiName} — uiApiGetLookupSuggestionsForObject: Get lookup field suggestions for a specified object (API versions 41.0–62.0) (deprecated)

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
- POST /services/data/v{version}/sobjects/{sObjectName}/Id — createRecordByIdPath: Create a record with a POST to the Id external-id path

## sObjects
- GET /services/data/v{version}/sobjects — describeGlobal: List the objects available in the org
- GET /services/data/v{version}/sobjects/{sObjectName} — getSObjectBasicInformation: Get basic metadata for an object
- POST /services/data/v{version}/sobjects/{sObjectName} — createRecord: Create a record
- GET /services/data/v{version}/sobjects/{sObjectName}/deleted — getDeletedRecords: List records deleted within a timespan
- GET /services/data/v{version}/sobjects/{sObjectName}/describe — describeSObject: Get field and other metadata for an object
- GET /services/data/v{version}/sobjects/{sObjectName}/describe/namedLayouts/{layoutName} — getNamedLayout: Get a named layout for an object
- GET /services/data/v{version}/sobjects/{sObjectName}/updated — getUpdatedRecords: List records created or updated within a timespan
