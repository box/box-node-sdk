# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [10.22.1](https://github.com/box/box-node-sdk/compare/v10.22.0...v10.22.1) (2026-12-17)


### Bug Fixes

* Replace `proxy-agent` with protocol-specific proxy agents (box/box-codegen[#1006](https://github.com/box/box-node-sdk/issues/1006)) ([#1796](https://github.com/box/box-node-sdk/issues/1796)) ([849e94a](https://github.com/box/box-node-sdk/commit/849e94a0881537fd9f0d12f86b05aef5c577eba7))

## [10.22.0](https://github.com/box/box-node-sdk/compare/v10.21.0...v10.22.0) (2026-12-11)


### ⚠ BREAKING CHANGES

* Require shared link access fields in file, folder, and web link schemas (box/box-openapi#634) (#1762)

### Bug Fixes

* Require shared link access fields in file, folder, and web link schemas (box/box-openapi[#634](https://github.com/box/box-node-sdk/issues/634)) ([#1762](https://github.com/box/box-node-sdk/issues/1762)) ([6412f1a](https://github.com/box/box-node-sdk/commit/6412f1ac481c2d5bc8e1aa8661fa9778419f0f94))

## [10.21.0](https://github.com/box/box-node-sdk/compare/v10.20.0...v10.21.0) (2026-12-03)


### ⚠ BREAKING CHANGES

* Rename search parameter to `deleterUserIds` (box/box-openapi#631) (#1734)

### New Features and Enhancements

* add AI sessions manager and API support (box/box-openapi[#630](https://github.com/box/box-node-sdk/issues/630)) ([#1729](https://github.com/box/box-node-sdk/issues/1729)) ([63daedb](https://github.com/box/box-node-sdk/commit/63daedb13c5fa237d4a543887cb11f10f664b971))


### Bug Fixes

* Rename search parameter to `deleterUserIds` (box/box-openapi[#631](https://github.com/box/box-node-sdk/issues/631)) ([#1734](https://github.com/box/box-node-sdk/issues/1734)) ([215fa14](https://github.com/box/box-node-sdk/commit/215fa147236ec17ae1fed76a2120d5cf154b406f))

## [10.20.0](https://github.com/box/box-node-sdk/compare/v10.19.0...v10.20.0) (2026-11-18)


### Bug Fixes

* Regenerate JWT assertions on token request retries (box/box-codegen[#1001](https://github.com/box/box-node-sdk/issues/1001)) ([3227052](https://github.com/box/box-node-sdk/commit/3227052bc406a6cd1ff2e2a596a1a9ccc0b9d72f))


### New Features and Enhancements

* add `is_auto_roll_in` and `auto_roll_in_at` to Invite API and invite creation (box/box-openapi[#627](https://github.com/box/box-node-sdk/issues/627)) ([9e9d3af](https://github.com/box/box-node-sdk/commit/9e9d3afb241ce211d2bd5f03a2cb2feba0277469))

## [10.19.0](https://github.com/box/box-node-sdk/compare/v10.18.0...v10.19.0) (2026-11-09)

## [10.18.0](https://github.com/box/box-node-sdk/compare/v10.17.0...v10.18.0) (2026-11-09)


### Bug Fixes

* escape `repeat` keyword in Swift field names (box/box-codegen[#998](https://github.com/box/box-node-sdk/issues/998)) ([ac03862](https://github.com/box/box-node-sdk/commit/ac03862e2f08b951662912afabaa47b6a38b8d5e))


### New Features and Enhancements

* add `DocumentSplitManager` and document split APIs + OTP for shared links (box/box-openapi[#621](https://github.com/box/box-node-sdk/issues/621)) ([ab81af7](https://github.com/box/box-node-sdk/commit/ab81af752a9d65077590127c3987c7e9ef9fdfbb))
* add `metadata_template` support and `filter_fields` to legal hold assignments (box/box-openapi[#625](https://github.com/box/box-node-sdk/issues/625)) ([a9377d9](https://github.com/box/box-node-sdk/commit/a9377d9b4bd953fc2c8d0d5c293b2163ea7701e4))
* add `ShuttleManager`, shuttle schemas, and docs (box/box-openapi[#622](https://github.com/box/box-node-sdk/issues/622)) ([0b25fda](https://github.com/box/box-node-sdk/commit/0b25fdad5455c60dce857dc4d9badd9fea23b724))
* add `verificationMethod` for Sign Request signer (box/box-openapi[#626](https://github.com/box/box-node-sdk/issues/626)) ([07afdc9](https://github.com/box/box-node-sdk/commit/07afdc9a49b6c35773069514f76870eb178d392a))
* update chunked upload to support `sha512` and add `external_id` to DocGen (box/box-openapi[#620](https://github.com/box/box-node-sdk/issues/620)) ([52ba9cc](https://github.com/box/box-node-sdk/commit/52ba9cc6c2b49cfb6953120dd3e07dca2ad0c48b))

## [10.17.0](https://github.com/box/box-node-sdk/compare/v10.16.0...v10.17.0) (2026-10-01)

### ⚠ BREAKING CHANGES

* use `FileMini`/`FolderMini`/`WebLinkMini` in `CollaborationItem` (box/box-openapi[#619](https://github.com/box/box-openapi/pull/619)) ([3f31be2](https://github.com/box/box-node-sdk/commit/3f31be2c9ae3e9379df08e2f5de5259442ad7a49))

### Bug Fixes

* use `FileMini`/`FolderMini`/`WebLinkMini` in `CollaborationItem` (box/box-openapi[#619](https://github.com/box/box-openapi/pull/619)) ([3f31be2](https://github.com/box/box-node-sdk/commit/3f31be2c9ae3e9379df08e2f5de5259442ad7a49))

## [10.16.0](https://github.com/box/box-node-sdk/compare/v10.15.0...v10.16.0) (2026-09-23)


### New Features and Enhancements

* Support upload big file version convenience method (box/box-codegen[#988](https://github.com/box/box-node-sdk/issues/988)) ([365afee](https://github.com/box/box-node-sdk/commit/365afee47a4bac68af510e4a52f547a986504e0d))

## [10.15.0](https://github.com/box/box-node-sdk/compare/v10.14.0...v10.15.0) (2026-09-09)


### Bug Fixes

* Fix type declarations that break `tsc` under `Node-only` `tsconfig` (box/box-codegen[#983](https://github.com/box/box-node-sdk/issues/983)) ([#1602](https://github.com/box/box-node-sdk/issues/1602)) ([874246d](https://github.com/box/box-node-sdk/commit/874246d84713b1aa48b65305bf8c1fdc14496e04))
* stop double-JSON-encoding error fields in Box API errors (box/box-codegen[#985](https://github.com/box/box-node-sdk/issues/985)) ([#1608](https://github.com/box/box-node-sdk/issues/1608)) ([a517b3d](https://github.com/box/box-node-sdk/commit/a517b3d019085695ad73042ed34983a969fdd779))


### New Features and Enhancements

* add Japanese ZIP code validation to sign request (box/box-openapi[#615](https://github.com/box/box-node-sdk/issues/615)) ([#1598](https://github.com/box/box-node-sdk/issues/1598)) ([be0d1ff](https://github.com/box/box-node-sdk/commit/be0d1ff043075f7edd7b54f0c6cfaafce6b8cf4f))
* Support chunk upload session plan API (box/box-openapi[#616](https://github.com/box/box-node-sdk/issues/616)) ([#1601](https://github.com/box/box-node-sdk/issues/1601)) ([f28a496](https://github.com/box/box-node-sdk/commit/f28a496f0843d666c2d5430029df5cfb4472addf))

## [10.14.0](https://github.com/box/box-node-sdk/compare/v10.13.0...v10.14.0) (2026-08-05)


### Bug Fixes

* Added two missing event types (box/box-openapi[#611](https://github.com/box/box-node-sdk/issues/611)) ([#1566](https://github.com/box/box-node-sdk/issues/1566)) ([84d0bb2](https://github.com/box/box-node-sdk/commit/84d0bb21fd6e965d8072fe95158576bcf635942b))


### New Features and Enhancements

* add `is_collaborated_content_available_when_owner_inactive` property (box/box-openapi[#613](https://github.com/box/box-node-sdk/issues/613)) ([#1572](https://github.com/box/box-node-sdk/issues/1572)) ([3e7ab94](https://github.com/box/box-node-sdk/commit/3e7ab94f95b0cc6280eb5a51e9b2769c879300cd))
* export error types from the package root (box/box-codegen[#976](https://github.com/box/box-node-sdk/issues/976)) ([#1570](https://github.com/box/box-node-sdk/issues/1570)) ([12df4fe](https://github.com/box/box-node-sdk/commit/12df4febc769625f77541cd4578227d39526471a))
* Support query APIs (box/box-openapi[#610](https://github.com/box/box-node-sdk/issues/610)) ([#1563](https://github.com/box/box-node-sdk/issues/1563)) ([a584d0a](https://github.com/box/box-node-sdk/commit/a584d0a654b8e6bf750be71a8866f10a68c6840b))

## [10.13.0](https://github.com/box/box-node-sdk/compare/v10.12.0...v10.13.0) (2026-07-17)


### Bug Fixes

* Define TypeScript SDK `tsconfig` roots (box/box-codegen[#970](https://github.com/box/box-node-sdk/issues/970)) ([#1538](https://github.com/box/box-node-sdk/issues/1538)) ([2848a20](https://github.com/box/box-node-sdk/commit/2848a2042be615c782cc8c79ea2cde432a488b77))


### New Features and Enhancements

* Add new fields to Hubs (box/box-openapi[#606](https://github.com/box/box-node-sdk/issues/606)) ([#1528](https://github.com/box/box-node-sdk/issues/1528)) ([41fc72e](https://github.com/box/box-node-sdk/commit/41fc72eebc0dcd3de31ed54dbf9ba2ea4d6ec7c2))
* Rename `connectionTimeout` in typescript to `responseHeadersTimeout` and raise default to 60 seconds (box/box-codegen[#973](https://github.com/box/box-node-sdk/issues/973)) ([#1555](https://github.com/box/box-node-sdk/issues/1555)) ([189073b](https://github.com/box/box-node-sdk/commit/189073b8632b9d494274c28b6e805338651bea85))
* Setup common default timeout (box/box-codegen[#965](https://github.com/box/box-node-sdk/issues/965)) ([#1534](https://github.com/box/box-node-sdk/issues/1534)) ([5eb3c68](https://github.com/box/box-node-sdk/commit/5eb3c68eae4b156c85fb6402ec669836ba8fe438))

## [10.12.0](https://github.com/box/box-node-sdk/compare/v10.11.1...v10.12.0) (2026-06-11)


### New Features and Enhancements

* Add new event types (box/box-openapi[#1703](https://github.com/box/box-node-sdk/issues/1703)) (box/box-openapi[#605](https://github.com/box/box-node-sdk/issues/605)) ([#1513](https://github.com/box/box-node-sdk/issues/1513)) ([01cfe5a](https://github.com/box/box-node-sdk/commit/01cfe5a26e0f91b4d4913d83462c36af0d1ac979))
* Add new parameters to ai extract structured method (box/box-openapi[#604](https://github.com/box/box-node-sdk/issues/604)) ([#1512](https://github.com/box/box-node-sdk/issues/1512)) ([f0d0196](https://github.com/box/box-node-sdk/commit/f0d019654867bf90d65e250206ddce99bc0a69f0))
* Expose `errorCode` in sign request schemas (box/box-openapi[#601](https://github.com/box/box-node-sdk/issues/601)) ([#1511](https://github.com/box/box-node-sdk/issues/1511)) ([968c5cb](https://github.com/box/box-node-sdk/commit/968c5cb57e8565028472f3e43bafdb4240d3a156))

### [10.11.1](https://github.com/box/box-node-sdk/compare/v10.11.0...v10.11.1) (2026-06-03)


### Bug Fixes

* bump `node-fetch` and `proxy-agent` (box/box-codegen[#961](https://github.com/box/box-node-sdk/issues/961)) ([#1502](https://github.com/box/box-node-sdk/issues/1502)) ([e8d61f9](https://github.com/box/box-node-sdk/commit/e8d61f92fc9c80e7f4063019638f65328c1a40f3))
* Replace `node-fetch` with native fetch in browser (box/box-codegen[#959](https://github.com/box/box-node-sdk/issues/959)) ([#1498](https://github.com/box/box-node-sdk/issues/1498)) ([c128fbb](https://github.com/box/box-node-sdk/commit/c128fbb1bf7ad8885159400a9acd94eb734076fb))

## [10.11.0](https://github.com/box/box-node-sdk/compare/v10.10.0...v10.11.0) (2026-06-01)


### New Features and Enhancements

* Add Convert Note API (box/box-openapi[#5](https://github.com/box/box-node-sdk/issues/5) (box/box-openapi[#600](https://github.com/box/box-node-sdk/issues/600)) ([#1477](https://github.com/box/box-node-sdk/issues/1477)) ([6c97f58](https://github.com/box/box-node-sdk/commit/6c97f588952d6c6a8ad0d90b72ba0532bece57da))
* add failure related fields to `DocGenJob` (box/box-openapi[#598](https://github.com/box/box-node-sdk/issues/598)) ([#1468](https://github.com/box/box-node-sdk/issues/1468)) ([1c4e465](https://github.com/box/box-node-sdk/commit/1c4e46516cef1fc0ce1657d4a4dc20c43a552065))

## [10.10.0](https://github.com/box/box-node-sdk/compare/v10.9.0...v10.10.0) (2026-05-15)


### Bug Fixes

* Bump `next` and `uuid` versions (box/box-codegen[#950](https://github.com/box/box-node-sdk/issues/950)) ([#1462](https://github.com/box/box-node-sdk/issues/1462)) ([fe77f37](https://github.com/box/box-node-sdk/commit/fe77f376c71afd5fe726cdc4991a1f6e3f0cba6b))


### New Features and Enhancements

* Sanitize request body in `BoxAPIError` (box/box-codegen[#948](https://github.com/box/box-node-sdk/issues/948)) ([#1460](https://github.com/box/box-node-sdk/issues/1460)) ([d64ffc2](https://github.com/box/box-node-sdk/commit/d64ffc2309e68a21724c514dc7be63161971ba4a))
* Setup bundle analytics header (box/box-codegen[#949](https://github.com/box/box-node-sdk/issues/949)) ([#1458](https://github.com/box/box-node-sdk/issues/1458)) ([f00b087](https://github.com/box/box-node-sdk/commit/f00b08726fc8fc2cce2b85ccb3a20107ec76dd38))

## [10.9.0](https://github.com/box/box-node-sdk/compare/v10.8.0...v10.9.0) (2026-05-06)


### ⚠ BREAKING CHANGES

* Mark `id` field of `AIAgentReference` required (box/box-openapi[#1629](https://github.com/box/box-node-sdk/issues/1629)) (box/box-openapi[#595](https://github.com/box/box-node-sdk/issues/595)) ([#1440](https://github.com/box/box-node-sdk/issues/1440)) ([3082fc3](https://github.com/box/box-node-sdk/commit/3082fc30d5e32c1290063a1a5d732c2549a03db3))

### Bug Fixes

* Fix metadata template schema (box/box-openapi[#596](https://github.com/box/box-node-sdk/issues/596)) ([#1441](https://github.com/box/box-node-sdk/issues/1441)) ([be3b952](https://github.com/box/box-node-sdk/commit/be3b952a91329605f4cb7fb2474f039201263d07))
* Mark `id` field of `AIAgentReference` required (box/box-openapi[#1629](https://github.com/box/box-node-sdk/issues/1629)) (box/box-openapi[#595](https://github.com/box/box-node-sdk/issues/595)) ([#1440](https://github.com/box/box-node-sdk/issues/1440)) ([3082fc3](https://github.com/box/box-node-sdk/commit/3082fc30d5e32c1290063a1a5d732c2549a03db3))

## [10.8.0](https://github.com/box/box-node-sdk/compare/v10.7.0...v10.8.0) (2026-04-30)


### New Features and Enhancements

* Automate Public API (box/box-openapi[#594](https://github.com/box/box-node-sdk/issues/594)) ([#1429](https://github.com/box/box-node-sdk/issues/1429)) ([ab49fe5](https://github.com/box/box-node-sdk/commit/ab49fe5d7fcb97d5295d813008f1f1cf113134b8))

## [10.7.0](https://github.com/box/box-node-sdk/compare/v10.6.0...v10.7.0) (2026-04-22)


### Bug Fixes

* Update `retentionLength` field to accept both string and number (box/box-codegen[#932](https://github.com/box/box-node-sdk/issues/932)) ([#1397](https://github.com/box/box-node-sdk/issues/1397)) ([e589c63](https://github.com/box/box-node-sdk/commit/e589c63e660ecfd76f0d7847613789ce809c7d16))


### New Features and Enhancements

* Add `max_extension_length` field to Retention Policies (box/box-openapi[#593](https://github.com/box/box-node-sdk/issues/593)) ([#1413](https://github.com/box/box-node-sdk/issues/1413)) ([28d1a71](https://github.com/box/box-node-sdk/commit/28d1a719f8f257ddb040aef604720c9eed53f80d))

## [10.6.0](https://github.com/box/box-node-sdk/compare/v10.5.0...v10.6.0) (2026-04-01)


### ⚠ BREAKING CHANGES

* Align `LegalHoldPolicyAssignedItem` with API (box/box-openapi#1554) (box/box-openapi#590) (#1378)

### Bug Fixes

* Align `LegalHoldPolicyAssignedItem` with API (box/box-openapi[#1554](https://github.com/box/box-node-sdk/issues/1554)) (box/box-openapi[#590](https://github.com/box/box-node-sdk/issues/590)) ([#1378](https://github.com/box/box-node-sdk/issues/1378)) ([466d6cf](https://github.com/box/box-node-sdk/commit/466d6cf61113bf5bac8eef14644d047124f6ef03))
* Correct search content type 'tags' to match API (box/box-openapi[#591](https://github.com/box/box-node-sdk/issues/591)) ([#1382](https://github.com/box/box-node-sdk/issues/1382)) ([6f5d307](https://github.com/box/box-node-sdk/commit/6f5d3071116113ee6e3afe082cfb6554f44c6156))


### New Features and Enhancements

* Add `reference` to `AI` and `parent_id` to `HubsItems` (box/box-openapi[#588](https://github.com/box/box-node-sdk/issues/588)) ([#1372](https://github.com/box/box-node-sdk/issues/1372)) ([e55c51f](https://github.com/box/box-node-sdk/commit/e55c51f32227e5d0d4ab7b29a51e996867a39b15))
* Support Hub Document API (box/box-codegen[#930](https://github.com/box/box-node-sdk/issues/930)) ([#1388](https://github.com/box/box-node-sdk/issues/1388)) ([0b5fbeb](https://github.com/box/box-node-sdk/commit/0b5fbebf18e582a36a17d84c3584ab80f880ea04))

## [10.5.0](https://github.com/box/box-node-sdk/compare/v10.4.0...v10.5.0) (2026-03-18)


### Bug Fixes

* Convert `retryAfter` seconds to milliseconds for `setTimeout` (box/box-codegen[#926](https://github.com/box/box-node-sdk/issues/926)) ([#1356](https://github.com/box/box-node-sdk/issues/1356)) ([fca811e](https://github.com/box/box-node-sdk/commit/fca811ef89a277b5a88fc78cf348e85c0697bc34))


### New Features and Enhancements

* add `canPublicSharedLinkBeCreated` to `Hubs` (box/box-codegen[#928](https://github.com/box/box-node-sdk/issues/928)) ([#1367](https://github.com/box/box-node-sdk/issues/1367)) ([389f8d9](https://github.com/box/box-node-sdk/commit/389f8d9b739928a78aaeb1dac9cbf025c04e304d))
* Add configurable timeouts for SDKs (box/box-codegen[#924](https://github.com/box/box-node-sdk/issues/924)) ([#1360](https://github.com/box/box-node-sdk/issues/1360)) ([8d77753](https://github.com/box/box-node-sdk/commit/8d77753ac13aa509ee60d9abd6a4d2621d1d581a))

## [10.4.0](https://github.com/box/box-node-sdk/compare/v10.3.0...v10.4.0) (2026-02-11)


### Bug Fixes

* Correct enum value for legal hold policy changes (box/box-openapi[#581](https://github.com/box/box-node-sdk/issues/581)) ([#1319](https://github.com/box/box-node-sdk/issues/1319)) ([c14bb0d](https://github.com/box/box-node-sdk/commit/c14bb0d84c92cbd8b86749b00b51d29a394858c5))
* Fix config to make `esm` build `esm` compatible (box/box-codegen[#915](https://github.com/box/box-node-sdk/issues/915)) ([#1315](https://github.com/box/box-node-sdk/issues/1315)) ([ecb8967](https://github.com/box/box-node-sdk/commit/ecb89678f13ac2a2f0505f9531e1cb44a97da1ff))


### New Features and Enhancements

* add confidence scores for structured extract (box/box-openapi[#582](https://github.com/box/box-node-sdk/issues/582)) ([#1321](https://github.com/box/box-node-sdk/issues/1321)) ([e7738ba](https://github.com/box/box-node-sdk/commit/e7738bac1d598bf619697a9aa32c2ed463e653e8))
* add signer language, cancel sign request reason (box/box-openapi[#584](https://github.com/box/box-node-sdk/issues/584)) ([#1343](https://github.com/box/box-node-sdk/issues/1343)) ([f4def35](https://github.com/box/box-node-sdk/commit/f4def35f3e06c0ff01922dc6bc0cb344d01b63c0))
* Add watermarking permissions and sources information (box/box-openapi[#579](https://github.com/box/box-node-sdk/issues/579)) ([#1312](https://github.com/box/box-node-sdk/issues/1312)) ([92a3ed4](https://github.com/box/box-node-sdk/commit/92a3ed4cc9f82cae7133a4e4eeefdf8181d7fe81))

## [10.3.0](https://github.com/box/box-node-sdk/compare/v10.2.0...v10.3.0) (2025-12-19)


### Bug Fixes

* add taxonomy to Metadata Field (read) definition (box/box-openapi[#572](https://github.com/box/box-node-sdk/issues/572)) ([#1275](https://github.com/box/box-node-sdk/issues/1275)) ([0935d71](https://github.com/box/box-node-sdk/commit/0935d7116e0c5f7e0e4bc38f6a9f46344acaccba))
* fix `RetryAfter` function when there's no `Retry-After` header (box/box-codegen[#903](https://github.com/box/box-node-sdk/issues/903)) ([#1251](https://github.com/box/box-node-sdk/issues/1251)) ([a334d81](https://github.com/box/box-node-sdk/commit/a334d81190d9f90c7c1cec5cee8187f1cd18dac9))


### New Features and Enhancements

* add Metadata Taxonomies api (box/box-openapi[#569](https://github.com/box/box-node-sdk/issues/569)) ([#1263](https://github.com/box/box-node-sdk/issues/1263)) ([ee11f67](https://github.com/box/box-node-sdk/commit/ee11f678724912ebf862edc47c4ab1a2ea348f2b))
* text input validation for Box Sign (box/box-openapi[#568](https://github.com/box/box-node-sdk/issues/568)) ([#1260](https://github.com/box/box-node-sdk/issues/1260)) ([8686901](https://github.com/box/box-node-sdk/commit/868690186705d657b2af07d8fb45a4e4b99b7877))
* Treat `nullable` fields as Optional (box/box-codegen[#906](https://github.com/box/box-node-sdk/issues/906)) ([#1265](https://github.com/box/box-node-sdk/issues/1265)) ([91d0c74](https://github.com/box/box-node-sdk/commit/91d0c74f488948772e29116e668b69d2bdbbc1c8))

## [10.2.0](https://github.com/box/box-node-sdk/compare/v10.1.0...v10.2.0) (2025-12-10)


### Bug Fixes

* Remove duplicated  in union type (box/box-codegen[#898](https://github.com/box/box-node-sdk/issues/898)) ([#1240](https://github.com/box/box-node-sdk/issues/1240)) ([0b03b60](https://github.com/box/box-node-sdk/commit/0b03b607789ccf6a94253101760aa530a9737e78))


### New Features and Enhancements

* Remove `confidence_score` and `include_confidence_score` from AI extract (box/box-openapi[#567](https://github.com/box/box-node-sdk/issues/567)) ([#1243](https://github.com/box/box-node-sdk/issues/1243)) ([55d6cd0](https://github.com/box/box-node-sdk/commit/55d6cd00790a81fa5c54379c045b4e652173dcb8))
* support `includeConfidenceScore` and `includeConfidenceScore` fields in AI extract structured (box/box-openapi[#566](https://github.com/box/box-node-sdk/issues/566)) ([#1228](https://github.com/box/box-node-sdk/issues/1228)) ([4bf9f46](https://github.com/box/box-node-sdk/commit/4bf9f46baaeaa213878c9102c0628e3c351c7b3c))
* Support new sign request metadata (box/box-openapi[#565](https://github.com/box/box-node-sdk/issues/565)) ([#1226](https://github.com/box/box-node-sdk/issues/1226)) ([8dfc1cc](https://github.com/box/box-node-sdk/commit/8dfc1ccc9c600c24d4d5e7879eaebfd6bf1f9a0e))
* update error message on exception (box/box-codegen[#896](https://github.com/box/box-node-sdk/issues/896)) ([#1233](https://github.com/box/box-node-sdk/issues/1233)) ([b298afa](https://github.com/box/box-node-sdk/commit/b298afa69fce884f7def10a8022aa67dc58ac949))

## [10.1.0](https://github.com/box/box-node-sdk/compare/v10.0.1...v10.1.0) (2025-11-10)


### Bug Fixes

* Fix error handling in TS (box/box-codegen[#882](https://github.com/box/box-node-sdk/issues/882)) ([#1180](https://github.com/box/box-node-sdk/issues/1180)) ([2b68145](https://github.com/box/box-node-sdk/commit/2b68145d9d8e46e26d08b8bc774ba757ef3b444f))
* Fix error propagation and empty fetch response handling in node SDK (box/box-codegen[#883](https://github.com/box/box-node-sdk/issues/883)) ([#1192](https://github.com/box/box-node-sdk/issues/1192)) ([5664231](https://github.com/box/box-node-sdk/commit/56642319c5b77ab0113ed4e1af5df30100449fcd))
* Remove enum types from GET enterprise configurations endpoint (box/box-openapi[#560](https://github.com/box/box-node-sdk/issues/560)) ([#1155](https://github.com/box/box-node-sdk/issues/1155)) ([3ba01aa](https://github.com/box/box-node-sdk/commit/3ba01aaac7861ce3f0578af65d838f61b78b7dcb)), closes [box/box-openapi#558](https://github.com/box/box-openapi/issues/558) [box/box-openapi#558](https://github.com/box/box-openapi/issues/558) [box/box-openapi#559](https://github.com/box/box-openapi/issues/559) [box/box-codegen#869](https://github.com/box/box-codegen/issues/869) [box/box-codegen#871](https://github.com/box/box-codegen/issues/871) [box/box-codegen#872](https://github.com/box/box-codegen/issues/872)


### New Features and Enhancements

* Add GET enterprise configuration endpoint (box/box-openapi[#559](https://github.com/box/box-node-sdk/issues/559)) ([#1143](https://github.com/box/box-node-sdk/issues/1143)) ([5eeeb4f](https://github.com/box/box-node-sdk/commit/5eeeb4fe7d0fff376cb31b820597e63d71dd0b69))
* support delete Archive endpoint (box/box-openapi[#563](https://github.com/box/box-node-sdk/issues/563)) ([#1173](https://github.com/box/box-node-sdk/issues/1173)) ([7dc774d](https://github.com/box/box-node-sdk/commit/7dc774d8764a3a0b3f60525e416ed5345d4a71b1))

### [10.0.1](https://github.com/box/box-node-sdk/compare/v10.0.0...v10.0.1) (2025-10-06)


### Bug Fixes

* Allow flexible key-value data in `AiExtractResponse.answer` and `Event.additionalDetails` (box/box-openapi[#556](https://github.com/box/box-node-sdk/issues/556)) ([#1051](https://github.com/box/box-node-sdk/issues/1051)) ([70a2275](https://github.com/box/box-node-sdk/commit/70a2275ada40f079178166d60c7f5d0a48bd5e40))
* Make `role` parameter of update collaboration optional (box/box-openapi[#557](https://github.com/box/box-node-sdk/issues/557)) ([#1068](https://github.com/box/box-node-sdk/issues/1068)) ([3992171](https://github.com/box/box-node-sdk/commit/3992171af8587d9f43888ecd2fcbcd70a9f1b2b6))
* Relax JSON deserialization guard by removing strict `content-type` check (box/box-codegen[#844](https://github.com/box/box-node-sdk/issues/844)) ([#1033](https://github.com/box/box-node-sdk/issues/1033)) ([1eb2c32](https://github.com/box/box-node-sdk/commit/1eb2c32a923be1762bf9dfbb2dfdb9e5b3e78af5))

## [10.0.0](https://github.com/box/box-node-sdk/compare/v3.8.1...v10.0.0) (2025-09-17)

Introducing **`Box Node SDK v10`**, a major release designed to elevate your developer experience and streamline integration with Box Content Cloud. Currently available as a separate [`sdk-gen`](https://github.com/box/box-node-sdk/tree/sdk-gen) branch, `v10` will ultimately become the main branch.

### Breaking Changes

- This SDK version is auto-generated and introduces a new interface for all methods. Extensive documentation is available [here](https://github.com/box/box-node-sdk/tree/sdk-gen/docs).

### What's New in `v10`

- **Full API Support** — Complete coverage of the Box API ecosystem, giving you access to all the latest features and functionalities to build feature-rich applications.  

- **Rapid API Updates** — Our new auto-generation approach enables Box API additions within days, ensuring you can leverage the most up-to-date features without delay.  

- **Embedded Documentation** — All objects and parameters are documented directly in the SDK source code, keeping essential information in one place.  

- **Enhanced Convenience Methods** — New methods for authentication, chunk uploads, automatic retries, retry strategy, and more.

### Important Notes

This version includes the Box Next Generation SDK artifact, previously developed in parallel to core Box SDKs. To facilitate migration and provide access to the newest features, we'll soon release an additional major version combining both artifacts. Migration to `v10` includes breaking changes, please review the [migration guide](https://github.com/box/box-node-sdk/blob/sdk-gen/docs/migration-guides/from-v3-to-v10.md) for details.  For more information, see the [SDK versioning strategy document](https://developer.box.com/guides/tooling/sdks/sdk-versioning). Follow developer changelog for future updates.

---

### What’s New Compared to [Typescript SDK Gen](https://github.com/box/box-typescript-sdk-gen) `v1.19.1`

#### ⚠ BREAKING CHANGES

* Change names of unions (box/box-codegen[#787](https://github.com/box/box-node-sdk/issues/787)) ([#938](https://github.com/box/box-node-sdk/issues/938)) ([06a8e9b](https://github.com/box/box-node-sdk/commit/06a8e9bb6de67547dd900b74778c8203aa388a91))
* Remove unused models from schemas (box/box-openapi[#547](https://github.com/box/box-node-sdk/issues/547)) ([#933](https://github.com/box/box-node-sdk/issues/933)) ([35690f4](https://github.com/box/box-node-sdk/commit/35690f4e4ef7383cae890d4df810ed77168384e1)), closes [box/box-codegen#773](https://github.com/box/box-codegen/issues/773) [box/box-openapi#542](https://github.com/box/box-openapi/issues/542) [box/box-openapi#544](https://github.com/box/box-openapi/issues/544) [box/box-codegen#781](https://github.com/box/box-codegen/issues/781) [box/box-openapi#545](https://github.com/box/box-openapi/issues/545)
* Remove generated suffix from files (box/box-codegen[#779](https://github.com/box/box-node-sdk/issues/779)) ([#948](https://github.com/box/box-node-sdk/issues/948)) ([4bfb073](https://github.com/box/box-node-sdk/commit/4bfb07350be95a5717ee9be032af4995d1d97395))
* Adjust imports and exports (box/box-codegen[#801](https://github.com/box/box-node-sdk/issues/801)) ([#965](https://github.com/box/box-node-sdk/issues/965)) ([d8e6a0a](https://github.com/box/box-node-sdk/commit/d8e6a0a466d367dd6c871bc20534f1b950732997))

#### Bug Fixes

* Fix serialization for unions (box/box-codegen[#800](https://github.com/box/box-node-sdk/issues/800)) ([#954](https://github.com/box/box-node-sdk/issues/954)) ([7f75f6d](https://github.com/box/box-node-sdk/commit/7f75f6d6d87f2a9b6d500306fcc0dddf023b7118))

#### New Features and Enhancements

* Add missing webhook events (box/box-openapi[#554](https://github.com/box/box-node-sdk/issues/554)) ([#982](https://github.com/box/box-node-sdk/issues/982)) ([2f5e245](https://github.com/box/box-node-sdk/commit/2f5e24574dbaff7d23140a2a5c22e54b1f047bf6))
* Support external user deletion API (box/box-codegen[#796](https://github.com/box/box-node-sdk/issues/796)) ([#946](https://github.com/box/box-node-sdk/issues/946)) ([44b37a4](https://github.com/box/box-node-sdk/commit/44b37a49ddbf587575f005342c9457cc46b5a573))

For more details check [migration guide](https://github.com/box/box-node-sdk/blob/sdk-gen/docs/migration-guides/from-box-typescript-sdk-gen-v1-to-box-node-sdk-v10.md) from `box-typescript-sdk-gen` `v1` to `box-node-sdk` `v10`.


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
