# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [4.22.1](https://github.com/box/box-node-sdk/compare/v4.22.0...v4.22.1) (2026-12-17)


### Bug Fixes

* Replace `proxy-agent` with protocol-specific proxy agents (box/box-codegen[#1006](https://github.com/box/box-node-sdk/issues/1006)) ([#1801](https://github.com/box/box-node-sdk/issues/1801)) ([4ccf634](https://github.com/box/box-node-sdk/commit/4ccf6346b137b6448caa900f20eebd76d1329805))

## [4.22.0](https://github.com/box/box-node-sdk/compare/v4.21.0...v4.22.0) (2026-12-11)


### ⚠ BREAKING CHANGES

* **boxsdkgen:** Require `access` in shared link schemas (box/box-openapi#634) (#1763)

### Bug Fixes

* **boxsdkgen:** Require `access` in shared link schemas (box/box-openapi[#634](https://github.com/box/box-node-sdk/issues/634)) ([#1763](https://github.com/box/box-node-sdk/issues/1763)) ([0c8d5d1](https://github.com/box/box-node-sdk/commit/0c8d5d18d13a4834fc3da2bbb6d4c99d5e680af5))

## [4.21.0](https://github.com/box/box-node-sdk/compare/v4.20.0...v4.21.0) (2026-12-02)


### ⚠ BREAKING CHANGES

* **boxsdkgen:** Rename search parameter to `deleterUserIds` (box/box-openapi#631) (#1736)

### New Features and Enhancements

* **boxsdkgen:** add AI sessions manager and API support (box/box-openapi[#630](https://github.com/box/box-node-sdk/issues/630)) ([#1730](https://github.com/box/box-node-sdk/issues/1730)) ([c49e870](https://github.com/box/box-node-sdk/commit/c49e870c44e04e61f85d113f3c80b3ab36548e35))


### Bug Fixes

* **boxsdkgen:** Rename search parameter to `deleterUserIds` (box/box-openapi[#631](https://github.com/box/box-node-sdk/issues/631)) ([#1736](https://github.com/box/box-node-sdk/issues/1736)) ([2e0c212](https://github.com/box/box-node-sdk/commit/2e0c2129f1d77400a9e06373ff76707fb34ec204))

## [4.20.0](https://github.com/box/box-node-sdk/compare/v4.19.0...v4.20.0) (2026-11-18)


### Bug Fixes

* **boxsdkgen:** Regenerate JWT assertions on token request retries (box/box-codegen[#1001](https://github.com/box/box-node-sdk/issues/1001)) ([73a76f3](https://github.com/box/box-node-sdk/commit/73a76f3703a49164fcccfac54081ab11c5247fc8))


### New Features and Enhancements

* **boxsdkgen:** add `isAutoRollIn`/`autoRollInAt` support to invites API and request body (box/box-openapi[#627](https://github.com/box/box-node-sdk/issues/627)) ([6975689](https://github.com/box/box-node-sdk/commit/6975689339c0f068d999676388ca949260866517))

## [4.19.0](https://github.com/box/box-node-sdk/compare/v4.18.0...v4.19.0) (2026-11-09)


### New Features and Enhancements

* **boxsdkgen:** add `DocumentSplitManager` and `document_splits` SDK APIs (box/box-openapi[#621](https://github.com/box/box-node-sdk/issues/621)) ([783d258](https://github.com/box/box-node-sdk/commit/783d258757f1d97687031591b2ab9a43f76bafd2))
* **boxsdkgen:** add `metadata_template` assign target and `filterFields` support to legal hold assignments (box/box-openapi[#625](https://github.com/box/box-node-sdk/issues/625)) ([646f895](https://github.com/box/box-node-sdk/commit/646f895ecf2ccf8b1e7eb6c5b9cb14b8de666ac4))
* **boxsdkgen:** add `ShuttleManager` and generate shuttle API models/docs (box/box-openapi[#622](https://github.com/box/box-node-sdk/issues/622)) ([2d317ea](https://github.com/box/box-node-sdk/commit/2d317ea56a10a0a9ec860ee815490e64e946358d))
* **boxsdkgen:** add `verificationMethod` union to BoxSign signer schemas (box/box-openapi[#626](https://github.com/box/box-node-sdk/issues/626)) ([04713d4](https://github.com/box/box-node-sdk/commit/04713d4803e96bbd793637d5514be2d32dd4a093))

## [4.18.0](https://github.com/box/box-node-sdk/compare/v4.17.0...v4.18.0) (2026-10-15)


### New Features and Enhancements

* **boxsdkgen:** support `sha512` for chunked uploads and add `externalId` (box/box-openapi[#620](https://github.com/box/box-node-sdk/issues/620)) ([3d41cea](https://github.com/box/box-node-sdk/commit/3d41cea0a7b47b391701a5d634dc9193cbb2f62a))

## [4.17.0](https://github.com/box/box-node-sdk/compare/v4.16.0...v4.17.0) (2026-10-01)

* **boxsdkgen:** use `FileMini`/`FolderMini`/`WebLinkMini` in `CollaborationItem` (box/box-openapi[#619](https://github.com/box/box-openapi/pull/619)) ([10521f5](https://github.com/box/box-node-sdk/commit/10521f509b61d4b616d7af50735b31bf4ce33fc8))

### Bug Fixes

* **boxsdkgen:** use `FileMini`/`FolderMini`/`WebLinkMini` in `CollaborationItem` (box/box-openapi[#619](https://github.com/box/box-openapi/pull/619)) ([10521f5](https://github.com/box/box-node-sdk/commit/10521f509b61d4b616d7af50735b31bf4ce33fc8))

## [4.16.0](https://github.com/box/box-node-sdk/compare/v4.15.0...v4.16.0) (2026-09-23)


### New Features and Enhancements

* **boxsdkgen:** Support upload big file version convenience method (box/box-codegen[#988](https://github.com/box/box-node-sdk/issues/988)) ([06984e5](https://github.com/box/box-node-sdk/commit/06984e5c435b76498b6f23de63e1a97ff4f5b0a7))

## [4.15.0](https://github.com/box/box-node-sdk/compare/v4.14.0...v4.15.0) (2026-09-09)


### Bug Fixes

* **boxsdkgen:** Fix type declarations that break `tsc` under `Node-only` `tsconfig` (box/box-codegen[#983](https://github.com/box/box-node-sdk/issues/983)) ([#1600](https://github.com/box/box-node-sdk/issues/1600)) ([73b5b87](https://github.com/box/box-node-sdk/commit/73b5b874a9dd3c7c4dac8ee741b65d3219e41d87))
* **boxsdkgen:** stop double-JSON-encoding error fields in Box API errors (box/box-codegen[#985](https://github.com/box/box-node-sdk/issues/985)) ([#1609](https://github.com/box/box-node-sdk/issues/1609)) ([61970fc](https://github.com/box/box-node-sdk/commit/61970fc7e6a0e7867255640492f5747a04ace306))


### New Features and Enhancements

* **boxsdkgen:** add Japanese ZIP code validation to sign request (box/box-openapi[#615](https://github.com/box/box-node-sdk/issues/615)) ([#1597](https://github.com/box/box-node-sdk/issues/1597)) ([195b856](https://github.com/box/box-node-sdk/commit/195b856568e6018a928db84e970ebe6629ac3d67))
* **boxsdkgen:** Support chunk upload session plan API (box/box-openapi[#616](https://github.com/box/box-node-sdk/issues/616)) ([#1599](https://github.com/box/box-node-sdk/issues/1599)) ([80f8130](https://github.com/box/box-node-sdk/commit/80f81309de05668518cc804ff799ac257266cf02))

## [4.14.0](https://github.com/box/box-node-sdk/compare/v4.13.0...v4.14.0) (2026-08-05)


### Bug Fixes

* **boxsdkgen:** Added two missing event types (box/box-openapi[#611](https://github.com/box/box-node-sdk/issues/611)) ([#1565](https://github.com/box/box-node-sdk/issues/1565)) ([24650c0](https://github.com/box/box-node-sdk/commit/24650c02bad20615fe6dc98ac57b1ac96c0fa337))


### New Features and Enhancements

* **boxsdkgen:** add `is_collaborated_content_available_when_owner_inactive` property (box/box-openapi[#613](https://github.com/box/box-node-sdk/issues/613)) ([#1571](https://github.com/box/box-node-sdk/issues/1571)) ([b8dd5fa](https://github.com/box/box-node-sdk/commit/b8dd5fae2a6f5e04716a3d38acbc599dc70d2a9d))
* **boxsdkgen:** export error types from the package root (box/box-codegen[#976](https://github.com/box/box-node-sdk/issues/976)) ([#1569](https://github.com/box/box-node-sdk/issues/1569)) ([4d9d485](https://github.com/box/box-node-sdk/commit/4d9d4850817c7d8bc75ade54314dfeb4b476f135))
* **boxsdkgen:** Support query APIs (box/box-openapi[#610](https://github.com/box/box-node-sdk/issues/610)) ([#1562](https://github.com/box/box-node-sdk/issues/1562)) ([493563f](https://github.com/box/box-node-sdk/commit/493563ff1fbab11f0cae5460434f5933343def20))

## [4.13.0](https://github.com/box/box-node-sdk/compare/v4.12.0...v4.13.0) (2026-07-17)


### New Features and Enhancements

* **boxsdkgen:** Add new fields to Hubs (box/box-openapi[#606](https://github.com/box/box-node-sdk/issues/606)) ([#1527](https://github.com/box/box-node-sdk/issues/1527)) ([7b69fd2](https://github.com/box/box-node-sdk/commit/7b69fd20aae212c3c2238de84911ef714355ace4))
* **boxsdkgen:** Rename `connectionTimeout` in typescript to `responseHeadersTimeout` and raise default to 60 seconds (box/box-codegen[#973](https://github.com/box/box-node-sdk/issues/973)) ([#1554](https://github.com/box/box-node-sdk/issues/1554)) ([be96539](https://github.com/box/box-node-sdk/commit/be96539cac231499e0bffb220de28ffc842f0322))
* **boxsdkgen:** Setup common default timeout (box/box-codegen[#965](https://github.com/box/box-node-sdk/issues/965)) ([#1533](https://github.com/box/box-node-sdk/issues/1533)) ([6075bed](https://github.com/box/box-node-sdk/commit/6075bedd5e5a7f84ae89d08496156d36d8764227))

## [4.12.0](https://github.com/box/box-node-sdk/compare/v4.11.2...v4.12.0) (2026-06-11)


### New Features and Enhancements

* **boxsdkgen:** Add new event types (box/box-openapi[#1703](https://github.com/box/box-node-sdk/issues/1703)) (box/box-openapi[#605](https://github.com/box/box-node-sdk/issues/605)) ([#1514](https://github.com/box/box-node-sdk/issues/1514)) ([f2d1618](https://github.com/box/box-node-sdk/commit/f2d1618af79ca3292ac2cc12f5d85132ca335b3e))
* **boxsdkgen:** Add new parameters to ai extract structured method (box/box-openapi[#604](https://github.com/box/box-node-sdk/issues/604)) ([#1507](https://github.com/box/box-node-sdk/issues/1507)) ([13fcaca](https://github.com/box/box-node-sdk/commit/13fcacaad4828c35b12af5203f1f827c50525b0f))
* **boxsdkgen:** Expose `errorCode` in sign request schemas (box/box-openapi[#601](https://github.com/box/box-node-sdk/issues/601)) ([#1506](https://github.com/box/box-node-sdk/issues/1506)) ([6e15f67](https://github.com/box/box-node-sdk/commit/6e15f6736a3f61c0741cb55f618096055c6f18a1))

### [4.11.2](https://github.com/box/box-node-sdk/compare/v4.11.1...v4.11.2) (2026-06-03)


### Bug Fixes

* **boxsdkgen:** Fix global not defined in browser (box/box-codegen[#959](https://github.com/box/box-node-sdk/issues/959)) ([#1494](https://github.com/box/box-node-sdk/issues/1494)) ([fef58ba](https://github.com/box/box-node-sdk/commit/fef58bac32de0c13d17b58170664fec52f5b91be))

### [4.11.1](https://github.com/box/box-node-sdk/compare/v4.11.0...v4.11.1) (2026-06-01)


### Bug Fixes

* bump `@cypress/request` to resolve deprecated packages ([#1487](https://github.com/box/box-node-sdk/issues/1487)) ([9e07cd5](https://github.com/box/box-node-sdk/commit/9e07cd50692ef5f5014065c8639dc1296e06000e))

## [4.11.0](https://github.com/box/box-node-sdk/compare/v4.10.0...v4.11.0) (2026-05-27)


### New Features and Enhancements

* **boxsdkgen:** Add Convert Note API (box/box-openapi[#600](https://github.com/box/box-node-sdk/issues/600)) ([#1478](https://github.com/box/box-node-sdk/issues/1478)) ([c346d39](https://github.com/box/box-node-sdk/commit/c346d39aa76074da53d77b51e43199616047a260))
* **boxsdkgen:** add failure related fields to `DocGenJob` (box/box-openapi[#598](https://github.com/box/box-node-sdk/issues/598)) ([#1469](https://github.com/box/box-node-sdk/issues/1469)) ([e95d705](https://github.com/box/box-node-sdk/commit/e95d705f12d4921d0da284b90f6a81ecedbcadf2))

## [4.10.0](https://github.com/box/box-node-sdk/compare/v4.9.0...v4.10.0) (2026-05-15)


### Bug Fixes

* Bump `uuid` version ([#1464](https://github.com/box/box-node-sdk/issues/1464)) ([162b075](https://github.com/box/box-node-sdk/commit/162b075c19b9c8ebe1e3b8c17a72d3f9b6b09b87))


### New Features and Enhancements

* **boxsdk:** Bundle analytics header combined SDK ([#1459](https://github.com/box/box-node-sdk/issues/1459)) ([c09168d](https://github.com/box/box-node-sdk/commit/c09168dfdef9d675ef4934490b51e421a854ed20))
* **boxsdkgen:** Sanitize request body in `BoxAPIError` (box/box-codegen[#948](https://github.com/box/box-node-sdk/issues/948)) ([#1461](https://github.com/box/box-node-sdk/issues/1461)) ([68ab417](https://github.com/box/box-node-sdk/commit/68ab41727ce9c8846adfdbac85b5cbb7f4164c8a))
* **boxsdkgen:** Setup bundle analytics header (box/box-codegen[#949](https://github.com/box/box-node-sdk/issues/949)) ([#1454](https://github.com/box/box-node-sdk/issues/1454)) ([10c7f1e](https://github.com/box/box-node-sdk/commit/10c7f1eecfee803c0f22a747d31e2f8f85e251be))
* **boxsdkgen:** Update events box/box-openapi[#1671](https://github.com/box/box-node-sdk/issues/1671) (box/box-openapi[#597](https://github.com/box/box-node-sdk/issues/597)) ([#1453](https://github.com/box/box-node-sdk/issues/1453)) ([89a9877](https://github.com/box/box-node-sdk/commit/89a9877b01ca6a16b156234baae279ee9910597f))

## [4.9.0](https://github.com/box/box-node-sdk/compare/v4.8.0...v4.9.0) (2026-05-06)


### ⚠ BREAKING CHANGES

* **boxsdkgen:** Mark `id` field of `AIAgentReference` required (box/box-openapi[#1629](https://github.com/box/box-node-sdk/issues/1629)) (box/box-openapi[#595](https://github.com/box/box-node-sdk/issues/595)) ([#1439](https://github.com/box/box-node-sdk/issues/1439)) ([3ab5519](https://github.com/box/box-node-sdk/commit/3ab5519c91695b1b3f42092655f57baa957ae0ef))

### Bug Fixes

* **boxsdkgen:** Fix metadata template schema (box/box-openapi[#596](https://github.com/box/box-node-sdk/issues/596)) ([#1442](https://github.com/box/box-node-sdk/issues/1442)) ([11aa977](https://github.com/box/box-node-sdk/commit/11aa97767a4653449b43da7a0397dc40abf39e97))
* **boxsdkgen:** Mark `id` field of `AIAgentReference` required (box/box-openapi[#1629](https://github.com/box/box-node-sdk/issues/1629)) (box/box-openapi[#595](https://github.com/box/box-node-sdk/issues/595)) ([#1439](https://github.com/box/box-node-sdk/issues/1439)) ([3ab5519](https://github.com/box/box-node-sdk/commit/3ab5519c91695b1b3f42092655f57baa957ae0ef))

## [4.8.0](https://github.com/box/box-node-sdk/compare/v4.7.0...v4.8.0) (2026-04-30)


### New Features and Enhancements

* **boxsdkgen:** Support Automate API (box/box-openapi[#594](https://github.com/box/box-node-sdk/issues/594)) ([#1432](https://github.com/box/box-node-sdk/issues/1432)) ([010fcdc](https://github.com/box/box-node-sdk/commit/010fcdc947003675403b4acc9d9a1485ee9c4bac))

## [4.7.0](https://github.com/box/box-node-sdk/compare/v4.6.0...v4.7.0) (2026-04-22)


### Bug Fixes

* **boxsdkgen:** Update `retentionLength` field to accept both string and number (box/box-codegen[#932](https://github.com/box/box-node-sdk/issues/932)) ([#1396](https://github.com/box/box-node-sdk/issues/1396)) ([556f4a6](https://github.com/box/box-node-sdk/commit/556f4a6244e8a754c9c332da4b04dd548a57c631))


### New Features and Enhancements

* **boxsdkgen:** Add `max_extension_length` field to Retention Policies (box/box-openapi[#593](https://github.com/box/box-node-sdk/issues/593)) ([#1412](https://github.com/box/box-node-sdk/issues/1412)) ([a9a3fce](https://github.com/box/box-node-sdk/commit/a9a3fce3432bf6e89e759123b52f43b2e174360d))

## [4.6.0](https://github.com/box/box-node-sdk/compare/v4.5.0...v4.6.0) (2026-04-01)


### Bug Fixes

* **boxsdkgen:** Correct search content type 'tags' to match API (box/box-openapi[#591](https://github.com/box/box-node-sdk/issues/591)) ([#1383](https://github.com/box/box-node-sdk/issues/1383)) ([d6bca72](https://github.com/box/box-node-sdk/commit/d6bca725910f2539bfb8ac984295e0c19b610191))


### New Features and Enhancements

* **boxsdkgen:** Add `reference` to `AI` and `parent_id` to `HubsItems` (box/box-openapi[#588](https://github.com/box/box-node-sdk/issues/588)) ([#1371](https://github.com/box/box-node-sdk/issues/1371)) ([5c299f0](https://github.com/box/box-node-sdk/commit/5c299f09268c546528c1748ea6e0774312a3f9f0))
* **boxsdkgen:** Support Hub Document API (box/box-codegen[#930](https://github.com/box/box-node-sdk/issues/930)) ([#1385](https://github.com/box/box-node-sdk/issues/1385)) ([306c96c](https://github.com/box/box-node-sdk/commit/306c96cb988f0091fb146e1a4b15c12284f6d572))

## [4.5.0](https://github.com/box/box-node-sdk/compare/v4.4.0...v4.5.0) (2026-03-18)


### Bug Fixes

* **boxsdkgen:** Convert `retryAfter` seconds to milliseconds for `setTimeout` (box/box-codegen[#926](https://github.com/box/box-node-sdk/issues/926)) ([#1357](https://github.com/box/box-node-sdk/issues/1357)) ([07c81a1](https://github.com/box/box-node-sdk/commit/07c81a1b74333e0990ac778b58b917cb0f20abe1))


### New Features and Enhancements

* **boxsdkgen:** add `canPublicSharedLinkBeCreated` to `Hubs` (box/box-codegen[#928](https://github.com/box/box-node-sdk/issues/928)) ([#1366](https://github.com/box/box-node-sdk/issues/1366)) ([1709a94](https://github.com/box/box-node-sdk/commit/1709a94550c6bb9cc94e3a350125471f8142fa34))
* **boxsdkgen:** Add configurable timeouts for SDKs (box/box-codegen[#924](https://github.com/box/box-node-sdk/issues/924)) ([#1361](https://github.com/box/box-node-sdk/issues/1361)) ([d743f4c](https://github.com/box/box-node-sdk/commit/d743f4c7bd5ef9d073183f0106ee69c532751de5))

## [4.4.0](https://github.com/box/box-node-sdk/compare/v4.3.0...v4.4.0) (2026-02-11)


### Bug Fixes

* **boxsdk:** Bump `cypress/request` to fix `CVE-2025-15284` ([#1309](https://github.com/box/box-node-sdk/issues/1309)) ([bbd6b88](https://github.com/box/box-node-sdk/commit/bbd6b88df606cc8c496b7a943a72ebb8f02f159c))
* **boxsdkgen:** Correct enum value for legal hold policy changes (box/box-openapi[#581](https://github.com/box/box-node-sdk/issues/581)) ([#1318](https://github.com/box/box-node-sdk/issues/1318)) ([00305a0](https://github.com/box/box-node-sdk/commit/00305a0d2c346bb23fa0039265933c5c7dd792c6))


### New Features and Enhancements

* **boxsdkgen:** add confidence scores for structured extract (box/box-openapi[#582](https://github.com/box/box-node-sdk/issues/582)) ([#1320](https://github.com/box/box-node-sdk/issues/1320)) ([e8435d0](https://github.com/box/box-node-sdk/commit/e8435d02ff7700bc0c3638c48a851f46d6a2bdec))
* **boxsdkgen:** add signer language, cancel sign request reason (box/box-openapi[#584](https://github.com/box/box-node-sdk/issues/584)) ([#1342](https://github.com/box/box-node-sdk/issues/1342)) ([f77ee6b](https://github.com/box/box-node-sdk/commit/f77ee6b454c4f1ecfa15e74085921c4efe72b84c))
* **boxsdkgen:** Add watermarking permissions and sources information (box/box-openapi[#579](https://github.com/box/box-node-sdk/issues/579)) ([#1310](https://github.com/box/box-node-sdk/issues/1310)) ([4c89711](https://github.com/box/box-node-sdk/commit/4c89711d2840e904f297b9b84d999cd9bd482a82))

## [4.3.0](https://github.com/box/box-node-sdk/compare/v4.2.0...v4.3.0) (2025-12-19)


### Bug Fixes

* **boxsdkgen:** add taxonomy to Metadata Field (read) definition (box/box-openapi[#572](https://github.com/box/box-node-sdk/issues/572)) ([#1274](https://github.com/box/box-node-sdk/issues/1274)) ([3850e6b](https://github.com/box/box-node-sdk/commit/3850e6bf164d1a8778258afb54342833366a0b03))
* **boxsdkgen:** fix `RetryAfter` function when there's no `Retry-After` header (box/box-codegen[#903](https://github.com/box/box-node-sdk/issues/903)) ([#1250](https://github.com/box/box-node-sdk/issues/1250)) ([cd917ee](https://github.com/box/box-node-sdk/commit/cd917eec7f785627952cebc32313ec192ade982f))


### New Features and Enhancements

* **boxsdkgen:** add Metadata Taxonomies api (box/box-openapi[#569](https://github.com/box/box-node-sdk/issues/569)) ([#1256](https://github.com/box/box-node-sdk/issues/1256)) ([12d8c9f](https://github.com/box/box-node-sdk/commit/12d8c9f5a9748f871b1ca492b3acd388d103039f))
* **boxsdkgen:** text input validation for Box Sign (box/box-openapi[#568](https://github.com/box/box-node-sdk/issues/568)) ([#1253](https://github.com/box/box-node-sdk/issues/1253)) ([5d4f8bf](https://github.com/box/box-node-sdk/commit/5d4f8bf8ea3ca433c18150a0d4b474ec85ddc0ef))
* **boxsdkgen:** Treat `nullable` fields as Optional (box/box-codegen[#906](https://github.com/box/box-node-sdk/issues/906)) ([#1259](https://github.com/box/box-node-sdk/issues/1259)) ([50d7080](https://github.com/box/box-node-sdk/commit/50d70806c4e40ed56b2f8cfea5f5bcec7ec56159))
* Reuse auth and network settings between legacy and `sdk-gen` ([#1242](https://github.com/box/box-node-sdk/issues/1242)) ([320c35e](https://github.com/box/box-node-sdk/commit/320c35e8d4add6407cebc0d43bb7522fa980e9cf))

## [4.2.0](https://github.com/box/box-node-sdk/compare/v4.1.1...v4.2.0) (2025-12-10)


### Bug Fixes

* **boxsdkgen:** Remove duplicated  in union type (box/box-codegen[#898](https://github.com/box/box-node-sdk/issues/898)) ([#1241](https://github.com/box/box-node-sdk/issues/1241)) ([c56f808](https://github.com/box/box-node-sdk/commit/c56f808315fab6da134de17517bbb33067523859))
* bump `jsonwebtoken` dependency ([#1244](https://github.com/box/box-node-sdk/issues/1244)) ([49692e3](https://github.com/box/box-node-sdk/commit/49692e3724c9aa40a855f85a7b0771db1c984b6f))


### New Features and Enhancements

* **boxsdkgen:** Remove `confidence_score` and `include_confidence_score` from AI extract (box/box-openapi[#567](https://github.com/box/box-node-sdk/issues/567)) ([#1245](https://github.com/box/box-node-sdk/issues/1245)) ([3a74388](https://github.com/box/box-node-sdk/commit/3a74388b46e4842708c11ada8f931b810c0b3230))
* **boxsdkgen:** support `includeConfidenceScore` and `includeConfidenceScore` fields in AI extract structured (box/box-openapi[#566](https://github.com/box/box-node-sdk/issues/566)) ([#1227](https://github.com/box/box-node-sdk/issues/1227)) ([8e2b109](https://github.com/box/box-node-sdk/commit/8e2b109ebacd48ed268a9310cb01d8f6ae5ebca4))
* **boxsdkgen:** Support new sign request metadata (box/box-openapi[#565](https://github.com/box/box-node-sdk/issues/565)) ([#1225](https://github.com/box/box-node-sdk/issues/1225)) ([955b6ba](https://github.com/box/box-node-sdk/commit/955b6ba5df942c5c1c0340c307cefad70549db53))
* **boxsdkgen:** update error message on exception (box/box-codegen[#896](https://github.com/box/box-node-sdk/issues/896)) ([#1232](https://github.com/box/box-node-sdk/issues/1232)) ([b140428](https://github.com/box/box-node-sdk/commit/b140428c303de789bc1cee49c1e8c03139602c65))

### [4.1.1](https://github.com/box/box-node-sdk/compare/v4.1.0...v4.1.1) (2025-11-12)


### Bug Fixes

* **boxsdkgen:** Fix error propagation and empty fetch response handling in node SDK (box/box-codegen[#883](https://github.com/box/box-node-sdk/issues/883)) ([#1196](https://github.com/box/box-node-sdk/issues/1196)) ([9615a34](https://github.com/box/box-node-sdk/commit/9615a3480686eb8af9374691a2ec1de82688eaa1))

## [4.1.0](https://github.com/box/box-node-sdk/compare/v4.0.0...v4.1.0) (2025-11-07)


### Bug Fixes

* **boxsdkgen:** Fix error handling in TS (box/box-codegen[#882](https://github.com/box/box-node-sdk/issues/882)) ([#1182](https://github.com/box/box-node-sdk/issues/1182)) ([c6c0f50](https://github.com/box/box-node-sdk/commit/c6c0f50e15058bfb3632649135a47624cefbc6aa))
* **boxsdkgen:** Remove enum types from GET enterprise configurations endpoint (box/box-openapi[#560](https://github.com/box/box-node-sdk/issues/560)) ([#1154](https://github.com/box/box-node-sdk/issues/1154)) ([5fd824b](https://github.com/box/box-node-sdk/commit/5fd824b9757c5250f5dc9b6e02578a43dbb129fe)), closes [box/box-codegen#869](https://github.com/box/box-codegen/issues/869) [box/box-openapi#559](https://github.com/box/box-openapi/issues/559) [box/box-codegen#872](https://github.com/box/box-codegen/issues/872)


### New Features and Enhancements

* **boxsdkgen:** Add GET enterprise configuration endpoint (box/box-openapi[#559](https://github.com/box/box-node-sdk/issues/559)) ([#1149](https://github.com/box/box-node-sdk/issues/1149)) ([55ffde1](https://github.com/box/box-node-sdk/commit/55ffde14b60682628f8229cd4856d23a2be3babf))
* **boxsdkgen:** add update Archive API (box/box-openapi[#563](https://github.com/box/box-node-sdk/issues/563)) ([#1172](https://github.com/box/box-node-sdk/issues/1172)) ([fbe3d0f](https://github.com/box/box-node-sdk/commit/fbe3d0fcd2a15487ac17a93c9189e7cc70b2bba1))

## [4.0.0](https://github.com/box/box-node-sdk/compare/v3.8.2...v4.0.0) (2025-10-23)

Introducing a new major version of Box Node SDK `v4` that includes two modules — the manually maintained module and the generated module. The coexisting modules provide easier access to the latest Box API features and support gradual migration to the standalone generated module.

### Breaking Changes

- With `v4` of Box Node SDK, support for Node version below 18 has been dropped. While it may still be possible to download and use this SDK under Node below 18, we do not provide support for issues encountered on that version.

- We have updated the module export style in the manually maintained `box-node-sdk` module to support the ES module and be more consistent with the generated `sdk-gen` module. Classes in the manual SDK are now exported as default exports from their respective files. When importing via CommonJS (`require`), use `.default` to access the class (e.g., `const BoxSDK = require('box-node-sdk').default;`).

For more information about migrating to v4 visit [v3 to v4 migration guide](https://github.com/box/box-node-sdk/blob/combined-sdk/migration-guides/from-v3-to-v4.md)

### What's New in `v4`

With this SDK version, alongside the existing manually maintained module, we’re introducing a new generated `sdk-gen` module under `box-node-sdk/sdk-gen` import path, which gives you access to:

- **Full API Support** — Complete coverage of the Box API ecosystem, giving you access to all the latest features and functionalities to build feature-rich applications.  

- **Rapid API Updates** — Our new auto-generation approach enables Box API additions within days, ensuring you can leverage the most up-to-date features without delay.  

- **Embedded Documentation** — All objects and parameters are documented directly in the SDK source code, keeping essential information in one place.  

- **Enhanced Convenience Methods** — New methods for authentication, chunk uploads, automatic retries, retry strategy, and more.

### Important Notes

This version allows you to gradually migrate your codebase to the `sdk-gen` module. The key differences between the modules are documented in the [module migration guide](https://github.com/box/box-node-sdk/blob/combined-sdk/migration-guides/from-box-node-sdk-to-sdk-gen.md).

Ultimately, we recommend to migrate to `v10` which includes only the generated `sdk-gen` module. To migrate from `v4` to `v10` follow this [migration guide](https://github.com/box/box-node-sdk/blob/combined-sdk/migration-guides/from-v4-to-v10.md). 

For more information, see the [SDK versioning strategy document](https://developer.box.com/guides/tooling/sdks/sdk-versioning/). Follow developer changelog for future updates.

### [3.8.2](https://github.com/box/box-node-sdk/compare/v3.8.1...v3.8.2) (2025-07-29)


### Bug Fixes

* Bump `cypress/request` to resolve `CVE-2025-7783` in `form-data` ([#904](https://github.com/box/box-node-sdk/issues/904)) ([8e8d2da](https://github.com/box/box-node-sdk/commit/8e8d2da58ab42bdfb9e5a49ca25e9b9fc50e0d61))

### [3.8.1](https://github.com/box/box-node-sdk/compare/v3.8.0...v3.8.1) (2025-06-11)


### Bug Fixes

* Use constant-time comparison for HMAC signatures ([#893](https://github.com/box/box-node-sdk/issues/893)) ([d819efe](https://github.com/box/box-node-sdk/commit/d819efe663a59fce53412fbe153a76dd346d4536))

## [3.8.0](https://github.com/box/box-node-sdk/compare/v3.7.1...v3.8.0) (2025-04-09)


### New Features and Enhancements

* Support AI agent ([#887](https://github.com/box/box-node-sdk/issues/887)) ([5b109ad](https://github.com/box/box-node-sdk/commit/5b109adbd506510fc83b1c90af13b063ddefab37))

### [3.7.1](https://github.com/box/box-node-sdk/compare/v3.7.0...v3.7.1) (2024-08-06)


### Bug Fixes

* add version to copy file options annotation ([#885](https://github.com/box/box-node-sdk/issues/885)) ([4f9312c](https://github.com/box/box-node-sdk/commit/4f9312c63138f8cf8e0a9e46a9e1345172dbdc6b))

## [3.7.0](https://github.com/box/box-node-sdk/compare/v3.6.0...v3.7.0) (2024-07-16)


### New Features and Enhancements

* Support AI APIs ([#883](https://github.com/box/box-node-sdk/issues/883)) ([bb81e07](https://github.com/box/box-node-sdk/commit/bb81e074eb1017bd742c90159e6cf4e6ce9d9776))

## [3.6.0](https://github.com/box/box-node-sdk/compare/v3.5.1...v3.6.0) (2024-05-20)


### New Features and Enhancements

* Transition to stable status ([#880](https://github.com/box/box-node-sdk/issues/880)) ([ae996ea](https://github.com/box/box-node-sdk/commit/ae996eafd9e34de99119a7780384b90758908313))

### [3.5.1](https://github.com/box/box-node-sdk/compare/v3.5.0...v3.5.1) (2024-05-02)


### Bug Fixes

* Fix `options` parameter in metadata query method ([#878](https://github.com/box/box-node-sdk/issues/878)) ([7943420](https://github.com/box/box-node-sdk/commit/79434209c572cd77c329d6008cda9837a9dba411))

## [3.5.0](https://github.com/box/box-node-sdk/compare/v3.4.2...v3.5.0) (2024-02-19)


### New Features and Enhancements

* Sign request group ([#870](https://github.com/box/box-node-sdk/issues/870)) ([11bf5d2](https://github.com/box/box-node-sdk/commit/11bf5d2db7e0cefc669aab99c8b65c632289ac46))

### Bug Fixes

* Bumped proxy-agent to 6.4.0 ([#874](https://github.com/box/box-node-sdk/issues/874)) ([55a8a0b](https://github.com/box/box-node-sdk/commit/55a8a0baebe151f4107fdbec0a1022e9534f88a4))
* Remove delete classification ([#869](https://github.com/box/box-node-sdk/issues/869)) ([22384ab](https://github.com/box/box-node-sdk/commit/22384abc3abbc35800cbcdea7c7eb9a452cc4859))

### [3.4.2](https://github.com/box/box-node-sdk/compare/v3.4.1...v3.4.2) (2023-11-08)


### Bug Fixes

* Fix `proxy-agent` ([#867](https://github.com/box/box-node-sdk/issues/867)) ([3de7586](https://github.com/box/box-node-sdk/commit/3de7586e44dbb7c8e1bff8f34471964805c810f5))

### [3.4.1](https://github.com/box/box-node-sdk/compare/v3.4.0...v3.4.1) (2023-11-03)


### Bug Fixes

* Update `proxy-agent` usage, drop support Node 12 ([#865](https://github.com/box/box-node-sdk/issues/865)) ([e229d3f](https://github.com/box/box-node-sdk/commit/e229d3f93de350c00768528a1c0d3a6ecfc697a9))

## [3.4.0](https://github.com/box/box-node-sdk/compare/v3.3.0...v3.4.0) (2023-11-03)


### New Features and Enhancements

* Add request option to skip `PassThrough` ([#863](https://github.com/box/box-node-sdk/issues/863)) ([726db45](https://github.com/box/box-node-sdk/commit/726db45cfbb992e545fe2865283df63c898656ac))

## [3.3.0](https://github.com/box/box-node-sdk/compare/v3.2.1...v3.3.0) (2023-10-26)


### New Features and Enhancements

* Replace `request` library with `@cypress/request` ([#860](https://github.com/box/box-node-sdk/issues/860)) ([d365ae8](https://github.com/box/box-node-sdk/commit/d365ae8368c549ecdceb7dd5b928904fd3c58978))

### Bug Fixes

* mark auth funs callbacks as optional ([#858](https://github.com/box/box-node-sdk/issues/858)) ([55f22fe](https://github.com/box/box-node-sdk/commit/55f22fec7d7d35e487f3fb51bc9bbd3e848842ab))

### [3.2.1](https://github.com/box/box-node-sdk/compare/v3.2.0...v3.2.1) (2023-10-06)


### Bug Fixes

* Overrides tough-cookie dependency ([#852](https://github.com/box/box-node-sdk/issues/852)) ([99df873](https://github.com/box/box-node-sdk/commit/99df873e1a1dad4a0073d53b4ed57c0eeb859401))

## [3.2.0](https://github.com/box/box-node-sdk/compare/v3.1.1...v3.2.0) (2023-09-07)


### New Features and Enhancements

* Support sign template ([#848](https://github.com/box/box-node-sdk/issues/848)) ([18d3413](https://github.com/box/box-node-sdk/commit/18d3413afeddf43c62dfd0caf1279e61c99b6b83))

### [3.1.1](https://github.com/box/box-node-sdk/compare/v3.1.0...v3.1.1) (2023-07-19)


## [3.1.0](https://github.com/box/box-node-sdk/compare/v3.0.0...v3.1.0) (2023-06-01)


### New Features and Enhancements

* Added support for integration mappings API ([#831](https://github.com/box/box-node-sdk/issues/831)) ([a525327](https://github.com/box/box-node-sdk/commit/a525327c1362628a0ffdb36cb4bf3346ca0e0153))

### Bug Fixes

* Correct types of `userId` and `groupId` for creating collaboration ([#833](https://github.com/box/box-node-sdk/issues/833)) ([f803ff8](https://github.com/box/box-node-sdk/commit/f803ff82330fd78a8dc4875452a21aab54686b2e)), closes [#832](https://github.com/box/box-node-sdk/issues/832)

## [3.0.0](https://github.com/box/box-node-sdk/compare/v2.10.0...v3.0.0) (2023-05-23)

The most important change in this release is **dropping support for Node versions below 12** and changing the **support environments from Node 12 to Node 16**.

### Breaking Changes

- Removed `use_index` usage. ([#812](https://github.com/box/box-node-sdk/pull/812)) ([d56799a](https://github.com/box/box-node-sdk/commit/d56799a61f42265d7785f99e92a449c58d125aef))
- Removed deprecated `BoxClient.batch()` and `BoxClient.batchExec()` method.
- Removed deprecated `CollaborationWhitelist` class, use `CollaborationAllowlist` instead.
- Removed deprecated `CollaborationAllowlist.getWhitelistedDomain()` method, use `CollaborationAllowlist.getAllowlistedDomain()` instead.
- Removed deprecated `CollaborationAllowlist.getAllWhitelistedDomains()` method, use `CollaborationAllowlist.getAllAllowlistedDomains()` instead.
- Remove deprecated `Files.getThumbnail(fileID: string, options?: Record<string, any>, callback?: Function)` method, use `Files.getRepresentationContent( fileID, representationType, options, callback)` instead.

Migration details can be found [here](https://github.com/box/box-node-sdk/blob/v3.0.0/docs/upgrade/2.x.x%20to%203.x.x.md)

### Dependency Upgrades
- Bumped `jsonwebtoken` from 8.5.1 to 9.0.0. ([#802](https://github.com/box/box-node-sdk/pull/802)) ([5b1d4e9](https://github.com/box/box-node-sdk/pull/828/commits/5b1d4e9ec557c14c1d27695733cc0bcae49061cb))
- Bumped `vm2` from 3.9.11 to 3.9.19 ([#826](https://github.com/box/box-node-sdk/pull/826)) ([220df76](https://github.com/box/box-node-sdk/commit/220df765080bc27c91daed51ac46620f6bc8b9ed))

## [2.10.0](https://github.com/box/box-node-sdk/compare/v2.9.0...v2.10.0) (2023-05-11)


### New Features and Enhancements

* Added support for ethical wall API ([#822](https://github.com/box/box-node-sdk/issues/822)) ([4814af3](https://github.com/box/box-node-sdk/commit/4814af35c1741fbfe3fa03f8f0412ade8b38dfcc))
* Added `name` and `signature_color` fields to `SignRequest` and `SignRequestCreateRequest` types and `login_required` field to `SignRequestCreateSigner` type ([#822](https://github.com/box/box-node-sdk/issues/822)) ([4814af3](https://github.com/box/box-node-sdk/commit/4814af35c1741fbfe3fa03f8f0412ade8b38dfcc))

## [2.9.0](https://github.com/box/box-node-sdk/compare/v2.8.1...v2.9.0) (2023-04-19)


### New Features and Enhancements

* New fields in `retention-policy` and `retention-policy-assignment` ([#803](https://github.com/box/box-node-sdk/issues/803)) ([f14ba84](https://github.com/box/box-node-sdk/commit/f14ba84013985513854ad396581d085d1d4f0255))

### Bug Fixes

* return empty object when `tos` status is not present ([#797](https://github.com/box/box-node-sdk/issues/797)) ([12fd9b0](https://github.com/box/box-node-sdk/commit/12fd9b053707471722f53cd1760c8cf59451fe8d))

### [2.8.1](https://github.com/box/box-node-sdk/compare/v2.8.0...v2.8.1) (2023-01-05)


### Bug Fixes

* Fix `getReadStream` delay reading ([#790](https://github.com/box/box-node-sdk/issues/790)) ([6bfc1ee](https://github.com/box/box-node-sdk/commit/6bfc1eebeb9a31606ff96127eeb1ad03d2f13d9c))

## [2.8.0](https://github.com/box/box-node-sdk/compare/v2.7.2...v2.8.0) (2022-12-21)


### New Features and Enhancements

* Session termination ([#782](https://github.com/box/box-node-sdk/issues/782)) ([7fb56c6](https://github.com/box/box-node-sdk/commit/7fb56c625f8eb03e6a5354b67a0debfd9e4ad7c8))

### [2.7.2](https://github.com/box/box-node-sdk/compare/v2.7.1...v2.7.2) (2022-11-10)


### Bug Fixes

* Add `fields` query parameter to file and folder update ([#776](https://github.com/box/box-node-sdk/issues/776)) ([a327deb](https://github.com/box/box-node-sdk/commit/a327debc83d98a4190a5a16cf848417ea5714db9))

### [2.7.1](https://github.com/box/box-node-sdk/compare/v2.7.0...v2.7.1) (2022-10-28)


### Bug Fixes

* Export missing `RetentionType` ([#774](https://github.com/box/box-node-sdk/issues/774)) ([7e6b244](https://github.com/box/box-node-sdk/commit/7e6b244ba63d363ecc921be570140c9e1ed1d032))

## [2.7.0](https://github.com/box/box-node-sdk/compare/v2.6.0...v2.7.0) (2022-10-27)


### New Features and Enhancements

* Add support for modifiable retention policies & enable deleting retention policy assignment ([#769](https://github.com/box/box-node-sdk/issues/769)) ([5e8c776](https://github.com/box/box-node-sdk/commit/5e8c776fc94e9dcf313cc15c96e42fbffaf36b74))

## [2.6.0](https://github.com/box/box-node-sdk/compare/v2.5.0...v2.6.0) (2022-09-23)


### New Features and Enhancements

* Add `content_type`, `redirect_url` field to Sign Request ([#758](https://github.com/box/box-node-sdk/issues/758)) ([8abb9b6](https://github.com/box/box-node-sdk/commit/8abb9b602b13cd72c6c8de549d19756ae147b403))
* Add sign request webhook ([#760](https://github.com/box/box-node-sdk/issues/760)) ([e92d1ab](https://github.com/box/box-node-sdk/commit/e92d1abee5faf58166f4892d7b2e6bc3c6480ac6))
* Added support for Access Only Collaboration  ([#759](https://github.com/box/box-node-sdk/issues/759)) ([dd8261f](https://github.com/box/box-node-sdk/commit/dd8261f970c207854058c3ed86ccabf9bec05ea8))

## [2.5.0](https://github.com/box/box-node-sdk/compare/v2.4.0...v2.5.0) (2022-08-09)


### New Features and Enhancements

* Added support update and remove user avatar ([#744](https://github.com/box/box-node-sdk/issues/744)) ([aaf6175](https://github.com/box/box-node-sdk/commit/aaf617528de5c61e19cfb25e28fe77c01532b9fa))

### Bug Fixes

* Fix error while generate token using oauth ([#750](https://github.com/box/box-node-sdk/issues/750)) ([f826291](https://github.com/box/box-node-sdk/commit/f82629108a1af6c4d160de1976fd01fdf0d8dde3)), closes [#286](https://github.com/box/box-node-sdk/issues/286)
* Fix lint error in test file ([#747](https://github.com/box/box-node-sdk/issues/747)) ([3b1e10d](https://github.com/box/box-node-sdk/commit/3b1e10d206aa88a8bf99989bb7ff85776a9864a4))

## [2.4.0](https://github.com/box/box-node-sdk/compare/v2.3.0...v2.4.0) (2022-07-13)


### New Features and Enhancements

* Added support for file requests ([#742](https://github.com/box/box-node-sdk/issues/742)) ([30b2e76](https://github.com/box/box-node-sdk/commit/30b2e767c6c3af68e1463cc801914f9889dc593c))
* Added support of `admin_logs_streaming` stream type ([#740](https://github.com/box/box-node-sdk/issues/740)) ([406950a](https://github.com/box/box-node-sdk/commit/406950a03af54a022427e0532e889a61e0d25152))

### Bug Fixes

* properly handle client errors in streams ([#736](https://github.com/box/box-node-sdk/issues/736)) ([12378d6](https://github.com/box/box-node-sdk/commit/12378d6755c2e3cddcb79439cdcbbe8e1e61df13))

## [2.3.0](https://github.com/box/box-node-sdk/compare/v2.2.0...v2.3.0) (2022-04-28)


### New Features and Enhancements

* Add `description` parameter to `uploadFile` methods ([#730](https://github.com/box/box-node-sdk/issues/730)) ([2596584](https://github.com/box/box-node-sdk/commit/2596584dffb44c1995c8b6b3faa67564f4d32499))

### Bug Fixes

* added missing `js-docs` on shared links ([#731](https://github.com/box/box-node-sdk/issues/731)) ([3554d41](https://github.com/box/box-node-sdk/commit/3554d41d9050e7a81224c35e3e2e257604a0b41b))

## [2.2.0](https://github.com/box/box-node-sdk/compare/v2.1.0...v2.2.0) (2022-04-20)


### New Features and Enhancements

* editable shared links ([#722](https://github.com/box/box-node-sdk/issues/722)) ([f0c0135](https://github.com/box/box-node-sdk/commit/f0c0135511fde46144e6c496432104321af443f6))

## [2.1.0](https://github.com/box/box-node-sdk/compare/v2.0.0...v2.1.0) (2022-03-28)


### New Features and Enhancements

* Client Credentials Grant authentication method ([#709](https://github.com/box/box-node-sdk/issues/709)) ([fbf4e80](https://github.com/box/box-node-sdk/commit/fbf4e80648821e38479b24bf489e7d222ae6c18f))
* Deprecating `index_name` when executing metadata query ([#686](https://github.com/box/box-node-sdk/issues/686)) ([e01cc65](https://github.com/box/box-node-sdk/commit/e01cc650e4e793955be543e93928ad82a3254492))
* **test:** add support for testing with Jest ([#676](https://github.com/box/box-node-sdk/issues/676)) ([1a11759](https://github.com/box/box-node-sdk/commit/1a11759db999510c69d6a27f7becd565620bb000))

### Bug Fixes

* Client Credentials Grant authentication method supports token down-scoping ([#710](https://github.com/box/box-node-sdk/issues/710)) ([730368f](https://github.com/box/box-node-sdk/commit/730368f410ff56e9a8c90feea2192b29c08df198))
* Fix JWT expiration field being float instead of integer ([#715](https://github.com/box/box-node-sdk/issues/715)) ([7e950f1](https://github.com/box/box-node-sdk/commit/7e950f1265a52ce251c42a186c8196089a9ed858)), closes [#713](https://github.com/box/box-node-sdk/issues/713)

## [2.0.0](https://github.com/box/box-node-sdk/compare/v1.39.0...v2.0.0) (2021-09-29)

### ⚠ BREAKING CHANGES

* Drop support for Node 6,7 ([#670](https://github.com/box/box-node-sdk/pull/670))

### New Features and Enhancements:

* Add support for is_external_collab_restricted User property ([#668](https://github.com/box/box-node-sdk/pull/668))
* Bump proxy-agent from 4.0.0 to 5.0.0 ([#664](https://github.com/box/box-node-sdk/pull/664))

## [1.39.0](https://github.com/box/box-node-sdk/compare/v1.38.0...v1.39.0) (2021-08-30)

### New Features and Enhancements:

* Add support for Box Sign API ([#658](https://github.com/box/box-node-sdk/pull/658))
* Enhance TS Imports ([#656](https://github.com/box/box-node-sdk/pull/656))

## [1.38.0](https://github.com/box/box-node-sdk/compare/v1.37.2...v1.38.0) (2021-08-05)

### New Features and Enhancements:

* Add sensitive-language event types for admin invites ([#648](https://github.com/box/box-node-sdk/pull/648))
* Use BetterDocs to adapt JSDocs to TypeScript ([#646](https://github.com/box/box-node-sdk/pull/646))
* Change ProxyAgent import to be dynamic ([#641](https://github.com/box/box-node-sdk/pull/641))
* New API for get files and file versions under retention ([#585](https://github.com/box/box-node-sdk/pull/585))

### Bug Fixes:

* Deeply freeze Config except Buffers and Readable streams ([#651](https://github.com/box/box-node-sdk/pull/651))
* Fix a typo in docs of src/managers/search.ts ([#649](https://github.com/box/box-node-sdk/pull/649))
* Update broken documentation link ([#647](https://github.com/box/box-node-sdk/pull/647))
* fix type annotations for exchangeToken functions ([#645](https://github.com/box/box-node-sdk/pull/645))
* Deprecate files getThumbnail API in favor of getRepresentationContent ([#627](https://github.com/box/box-node-sdk/pull/627))

## [1.37.2](https://github.com/box/box-node-sdk/compare/v1.37.1...v1.37.2) (2021-05-20)

### Bug Fixes:

* Fix backwards compatibility issue by moving some TypeScript @types as direct dependencies ([#630](https://github.com/box/box-node-sdk/pull/630))

## [1.37.1](https://github.com/box/box-node-sdk/compare/v1.37.0..v1.37.1) (2021-05-19)

### Bug Fixes:

* Insensitive language: replace whitelist with allowlist ([#625](https://github.com/box/box-node-sdk/pull/625))

## [1.37.0](https://github.com/box/box-node-sdk/compare/v1.36.0...v1.37.0) (2021-04-16)

### New Features and Enhancements:

* Add support for copyInstanceOnItemCopy field for metadata templates ([#572](https://github.com/box/box-node-sdk/pull/572))

### Bug Fixes:

* Fix webhook signature validation ([#568](https://github.com/box/box-node-sdk/pull/568))
* Update dependencies to patch security vulnerabilities ([#578](https://github.com/box/box-node-sdk/pull/578))

## [1.36.0](https://github.com/box/box-node-sdk/compare/v1.35.0...v1.36.0) (2021-01-27)

### New Features and Enhancements:

* Add folder lock functionality ([#560](https://github.com/box/box-node-sdk/pull/560))
* Add support for filtering groups by name ([#561](https://github.com/box/box-node-sdk/pull/561))

### Bug Fixes:

* Update proxy-agent to patch proxy support issue ([#563](https://github.com/box/box-node-sdk/pull/563))
* Update dependencies to patch security vulnerabilities ([#566](https://github.com/box/box-node-sdk/pull/566))

## [1.35.0](https://github.com/box/box-node-sdk/compare/v1.34.3...v1.35.0) (2020-11-02)

### New Features and Enhancements:

* Add support for search param to get shared link items ([#547](https://github.com/box/box-node-sdk/pull/547))

## [1.34.3](https://github.com/box/box-node-sdk/compare/v1.34.2...v1.34.3) (2020-10-02)

### Bug Fixes:

* Upgrade ajv dependency ([#545](https://github.com/box/box-node-sdk/pull/545))

## [1.34.2](https://github.com/box/box-node-sdk/compare/v1.34.1...v1.34.2) (2020-08-20)

* Make iterator bug fix for uploading files non breaking ([#534](https://github.com/box/box-node-sdk/pull/534))

## [1.34.1](https://github.com/box/box-node-sdk/compare/v1.34.0...v1.34.1) (2020-08-17)

* Fix iterator bug for uploading new file versions ([#531](https://github.com/box/box-node-sdk/pull/531))

## [1.34.0](https://github.com/box/box-node-sdk/compare/v1.33.0...v1.34.0) (2020-08-04)

* Add zip functionality ([#525](https://github.com/box/box-node-sdk/pull/525))
* Add proxy support for `http`, `https`, `socks` and `pac` protocols ([#529](https://github.com/box/box-node-sdk/pull/529))

## [1.33.0](https://github.com/box/box-node-sdk/compare/v1.32.0...v1.33.0) (2020-06-25)

* Add path parameter sanitization ([#505](https://github.com/box/box-node-sdk/pull/505))
* Add support for all streams for uploading files ([#519](https://github.com/box/box-node-sdk/pull/519))

## [1.32.0](https://github.com/box/box-node-sdk/compare/v1.31.0...v1.32.0) (2020-04-01)

* Temporarily removed Node 4 and Node 5 builds from Travis, due to tests not passing.  Will investigate, going forward ([#495](https://github.com/box/box-node-sdk/pull/495)).
* Fixed an issue where an error is thrown during a retry when a response is not returned by the previous call  ([#477](https://github.com/box/box-node-sdk/pull/477)).
* Added the ability to [query](./docs/metadata.md#query) Box items based on their metadata ([#487](https://github.com/box/box-node-sdk/pull/487)).

## [1.31.0](https://github.com/box/box-node-sdk/compare/v1.30.0...v1.31.0) (2020-02-13)

* Fixed Authentication Request Retries
* Added marker-based paging for users endpoints
* Added `getNextMarker()` to PagingIterator to get the next marker

## [1.30.0](https://github.com/box/box-node-sdk/compare/v1.29.1...v1.30.0) (2019-11-21)

* Deprecated Batch API methods
* Added support for [token exchange](./lib/box-client.js#L495) using shared links

## [1.29.1](https://github.com/box/box-node-sdk/compare/v1.29.0...v1.29.1) (2019-08-22)

* Fixed an issue where JWT authentication requests could fail after being rate limited

## [1.29.0](https://github.com/box/box-node-sdk/compare/v1.28.0...v1.29.0) (2019-04-25)

* Added convenience methods for setting metadata on [files](./docs/metadata.md#set-metadata-on-a-file)
  and [folders](./docs/metadata.md#set-metadata-on-a-folder) ([#376](https://github.com/box/box-node-sdk/pull/376))

## [1.28.0](https://github.com/box/box-node-sdk/compare/v1.27.0...v1.28.0) (2019-03-28)

* Added methods for [moving](./docs/web-links.md#move-a-web-link) and [copying](./docs/web-links.md#move-a-web-link)
  weblinks, as well as [adding or removing from a collection](./docs/web-links.md#add-web-link-to-a-collection)

## [1.27.0](https://github.com/box/box-node-sdk/compare/v1.26.2...v1.27.0) (2019-02-28)

* Added the trace ID from API response headers to error messages for easier debugging
* Added more safety checks in the error flow to protect against throwing when handling a malformed request
* Added support for [retrieving a user's avatar image](./docs/users.md#get-user-avatar)

## [1.26.2](https://github.com/box/box-node-sdk/compare/v1.26.1...v1.26.2) (2019-02-22)

* Fixed an error where under high request rates, code in the error handling logic could throw when handling a
  malformed request

## [1.26.1](https://github.com/box/box-node-sdk/compare/v1.26.0...v1.26.1) (2019-02-12)

* Fixed an error where some methods could throw an error when constructing an iterator

## [1.26.0](https://github.com/box/box-node-sdk/compare/v1.25.0...v1.26.0) (2019-02-12)

* Added support for [replying to a comment](./docs/comments.md#reply-to-a-comment) (thanks @jpan-box!)
* Fixed an issue where calling `client.events.get()` could return an iterator that would only iterate over
  the first chunk of events.  This method will now always return the raw JSON data in order to enable manual
  paging.  For automatic paging through events, `client.events.getEventStream()` or
  `client.events.getEnterpriseEventStream()` should be used instead.

## [1.25.0](https://github.com/box/box-node-sdk/compare/v1.24.1...v1.25.0) (2019-01-24)

* Added the `retryStrategy` config parameter to allow customizing how the SDK retries failing requests

## [1.24.1](https://github.com/box/box-node-sdk/compare/v1.24.0...v1.24.1) (2019-01-11)

* Fixed an issue where token expiration was not being correctly handled

## [1.24.0](https://github.com/box/box-node-sdk/compare/v1.23.0...v1.24.0) (2018-12-10)

* Added a configuration option for populating the first-party client analytics header information

## [1.23.0](https://github.com/box/box-node-sdk/compare/vA...v1.23.0) (2018-11-21)

* Added an `etag` option to common file and folder methods to allow handling race conditions
    * [`client.files.update()`](./docs/files.md#update-a-files-information)
    * [`client.files.delete()`](./docs/files.md#delete-a-file)
    * [`client.files.deletePermanently()`](./docs/trash.md#delete-a-file-from-the-trash)
    * [`client.files.deleteVersion()`](./docs/files.md#delete-a-previous-file-version)
    * [`client.folders.update()`](./docs/folders.md#update-a-folders-information)
    * [`client.folders.delete()`](./docs/folders.md#delete-a-folder)
    * [`client.folders.deletePermanently()`](./docs/trash.md#delete-a-folder-from-the-trash)

## [1.22.1](https://github.com/box/box-node-sdk/compare/v1.22.0...v1.22.1) (2018-11-15)

* Fixed an issue where retrying JWT auth token requests would sometimes fail due to a non-unique `jti` claim

## [1.22.0](https://github.com/box/box-node-sdk/compare/v1.21.0...v1.22.0) (2018-09-17)

* Chunked Uploader methods now return promises for [simpler handling of chunked uploads](./docs/files.md#automatic-uploader)
* File attributes to set on the newly-uploaded file can now be
[passed via `options.fileAttributes`](./docs/files.md#automatic-uploader) when creating a Chunked Uploader

## [1.21.0](https://github.com/box/box-node-sdk/compare/v1.20.0...v1.21.0) (2018-09-13)

* Added the ability to close an Event Stream by calling `eventStream.destroy()` (thanks @boneskull!)
* Improved error messages related to certain authentication failure cases

## [1.20.0](https://github.com/box/box-node-sdk/compare/v1.19.0...v1.20.0) (2018-08-09)

* Added missing values to the `client.webhooks.triggerTypes` enum (thanks @MathersMax!)
* Added support for [Metadata Cascade Policies](./docs/metadata.md#create-cascade-policy)

## [1.19.0](https://github.com/box/box-node-sdk/compare/v1.18.0...v1.19.0) (2018-06-14)

* Added `generateRepresentations` option to [`files.getRepresentationContent()`](./docs/files.md#get-representation-content)

## [1.18.0](https://github.com/box/box-node-sdk/compare/v1.17.0...v1.18.0) (2018-05-24)

* Updated dependencies to resolve potential security issues:
    * `request@2.87.0`
    * Transitive dependencies of `jsonwebtoken@8.2.1`
* Added a static `BoxSDK.getBasicClient()` method to enable creating a client without needing
to specify a client ID and secret (thanks to @cbetta)

## [1.17.0](https://github.com/box/box-node-sdk/compare/v1.16.1...v1.17.0) (2018-05-10)

* Updated dependencies: `request@2.85.0`, `jsonwebtoken@8.2.1`
* Added support for [Storage Policies](./docs/storage-policies.md)
* Added the option to use a Token Store for caching tokens with App Auth using JWT

## [1.16.1](https://github.com/box/box-node-sdk/compare/v1.16.0...v1.16.1) (2018-04-26)

* Fixed a bug where metadata template deletion would not properly return results via callback

## [1.16.0](https://github.com/box/box-node-sdk/compare/v1.15.0...v1.16.0) (2018-04-10)

* Added support for [assigning Retention Policies to Metadata Templates](https://github.com/box/box-node-sdk/blob/main/docs/retention-policies.md#assign-retention-policy)

## [1.15.0](https://github.com/box/box-node-sdk/compare/v1.14.1...v1.15.0) (2018-03-29)

* Fixed [`client.webhooks.validateMessage() and `sdk.validateWebhookMessage()`](https://github.com/box/box-node-sdk/blob/main/docs/webhooks.md#validate-a-webhook-message)
to accept the request body as an `Object`
* Fixed `sdk.configure()` to correct reconfigure all options
* Improved error messages for API errors and added the request object as `error.request` for easier debugging

## [1.14.1](https://github.com/box/box-node-sdk/compare/v1.14.0...v1.14.1) (2018-03-13)

* Fixed a bug when `files.getReadStream()` was called with null options

## [1.14.0](https://github.com/box/box-node-sdk/compare/v1.13.0...v1.14.0) (2018-03-12)

* Added support for [getting a metadata template by ID](./docs/metadata.md#get-by-id)
* Added a `byteRange` option to [file download](./docs/files.md#download-a-file) to support partial file download
* Improved error messages when using promises and in authentication flows

## [1.13.0](https://github.com/box/box-node-sdk/compare/v1.12.1...v1.13.0) (2018-03-01)

* Added support for getting a [stream of file representation contents](./docs/files.md#get-representation-content)
* Switched to using exponential backoff for request retries

## [1.12.1](https://github.com/box/box-node-sdk/compare/v1.12.0...v1.12.1) (2018-01-25)

* Fixed an issue where chunked uploader would not work with response streams from the request library
(0e7014561f9cd0f7f38f98536b3f0c3946231d2e)

## [1.12.0](https://github.com/box/box-node-sdk/compare/v1.11.0...v1.12.0) (2018-01-11)

* Added support for [metadata template deletion](./docs/metadata.md#delete-metadata-template)

## [1.11.0](https://github.com/box/box-node-sdk/compare/v1.10.1...v1.11.0) (2017-12-12)

* Added options to preserve file timestamps on [file upload](./docs/files.md#upload-a-file)
and to rename a file or preserve modification timestamp on [new version upload](./docs/files.md#upload-a-new-version-of-a-file)
* Added [Collaboration Whitelist](./docs/collaboration-whitelist.md) functionality to allow enterprise admins
to control which external users can collaborate on their content
* Added an option to Token Exchange to generate [annotator tokens](./docs/authentication.md#annotator-tokens) for use with Box View

## [1.10.1](https://github.com/box/box-node-sdk/compare/v1.10.0...v1.10.1) (2017-11-28)

* Updated to jsonwebtoken@8.1.0 to fix an issue where some users were getting
an error when using App Auth

## [1.10.0](https://github.com/box/box-node-sdk/compare/v1.9.0...v1.10.0) (2017-01-14)

* Added support for [Terms of Service](./docs/terms-of-service.md) endpoints
* Fixed a bug where receiving a collection without paging parameters from the API
would cause the SDK to throw an exception when using the `iterators` SDK option.
Now, this will return an iterator over the items returned by the API.
* Fixed a bug in Token Exchange where passing multiple scopes would result in an error
* Added support for [getting Representations info on a file](./docs/files.md#get-representation-info)

## [1.9.0](https://github.com/box/box-node-sdk/compare/v1.8.0...v1.9.0) (2017-09-12)

* Fixed token methods to return bluebird Promises instead of native Promises
* Added support for the `notify` and `can_view_path` options on Collaborations

## [1.8.0](https://github.com/box/box-node-sdk/compare/v1.7.0...v1.8.0) (2017-08-21)

* Added support for [Batch API](./docs/client.md#batch-api)
* Fixed a bug where the Event Stream would make more API calls than necessary,
potentially hitting Box API rate limits
* Added Promise support to methods on the SDK object
* Added Node.js version to the User-Agent header that the SDK sends
* Fixed a bug where using multiple Persistent Clients instances could cause some
clients to end up with expired tokens

## [1.7.0](https://github.com/box/box-node-sdk/compare/v1.6.0...v1.7.0) (2017-07-19)

* Add support for passing IP to all token methods, and fixed a bug where a client's IP was not being correctly reported on token refreshes

## [1.6.0](https://github.com/box/box-node-sdk/compare/v1.5.1...v1.6.0) (2017-06-23)

* Added [Recent Items](./docs/recent-items.md) support
* Updated app auth expiration time default value and validation

## [1.5.1](https://github.com/box/box-node-sdk/compare/v1.5.0...v1.5.1) (2017-06-15)

* Revert deep-freezing Config properties, since it was causing errors

## [1.5.0](https://github.com/box/box-node-sdk/compare/v1.4.2...v1.5.0) (2017-06-15)

* Added support for [Token Exchange](./docs/authentication.md#token-exchange),
which allows a client to get downscoped tokens suitable for passing to a browser
app or worker process.
* Ensured deeply-nested Config properties are immutable

## [1.4.2](https://github.com/box/box-node-sdk/compare/v1.4.1...v1.4.2) (2017-05-22)

* Fixed `BoxSDK.getPreconfiguredInstance()` to configure webhook keys

## [1.4.1](https://github.com/box/box-node-sdk/compare/v1.4.0...v1.4.1) (2017-05-22)

* Fixed `BoxSDK.getPreconfiguredInstance()` when app auth setttings are not populated

## [1.4.0](https://github.com/box/box-node-sdk/compare/v1.3.0...v1.4.0) (2017-05-19)

* Added support for [file collaborations](./docs/collaborations.md#add-a-collaboration).
Users can now invite others to collaborate on single files.
See [the blog post](https://blog.box.com/blog/file-collaboration-api/) for more information.
* Fixed an issue where users were unable to use JWT Server Auth when their computers' clocks
were not synchronized with the Box API servers.
* All asynchronous client methods now return Promises in addition to taking a
(now-optional) callback parameter, so you can write more modern JS with the SDK.
* The SDK can now be preconfigured using a JSON blob that can be downloaded in the
Box Dev Console for JWT Server Authentication apps, making it easier to get started
developing!
* Added support for [chunked upload](./docs/files.md#chunked-upload), where a large
file can be uploaded one piece at a time.  This makes large file uploads much faster
and more reliable, since parts can be uploaded in parallel and failed parts can be
retried in isolation.
* Added an `is_confirmed` option to [email alias creation](./docs/users.md#add-email-alias) for
admins to auto-confirm the alias.
* Added support for the [Enterprise Events stream](./docs/events.md#enterprise-events).
* Added an option to have collections methods (e.g. `folders.getItems()`,
`enterprise.getUsers()`, etc) return [async iterators](./README.md#iterators) that will automatically
page through the collection.  This conforms to the [proposed async iteration spec](https://github.com/tc39/proposal-async-iteration),
which will eventually allow them to be used in ergonomic for-await-of loop syntax.

## [1.3.0](https://github.com/box/box-node-sdk/compare/v1.2.0...v1.3.0) (2017-01-24)

* Added `BoxSDK.validateWebhookMessage()` and `client.webhooks.validateMessage()` for validating webhook messages from Box

## [1.2.0](https://github.com/box/box-node-sdk/compare/v1.1.0...v1.2.0) (2016-12-12)

* Added methods for all API endpoints; we now have full API coverage :tada:
* Added support for renaming a file or folder on copy
* Added `client.asUser(userID)` and `client.asSelf()` to support making calls on behalf of managed users
* Fixed event streams so they don't go into an infinite error loop when auth expires
* Fixed an error where App Auth clients would not be able to authorize due to clock skew
* Fixed the `mdfilters` parameter in `client.search.query()` to support metadata search
* Cloned options objects to prevent modification of passed-in objects by the SDK
* Added better error messaging to the sample app

## [1.1.0](https://github.com/box/box-node-sdk/compare/v1.0.0...v1.1.0) (2016-09-27)

* Added endpoint to get a file's tasks
* Fixed issues with stream uploads
* Improved performance of file uploads
* Added endpoints to delete files and folders from trash
* Added endpoint to get a trashed folder
* Upgraded request dependency to fix ReDoS vulnerability

## [1.0.0] (2016-07-13)

Initial release.
