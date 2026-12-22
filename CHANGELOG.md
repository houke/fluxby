# Changelog

## v1.16.0

**Release Date:** 2026-12-22

### Features

- **database:** encrypt the desktop database
- **web:** lock automatically after inactivity
- **sync:** bind the pairing code to the session keys
- **sync:** reconnect paired devices automatically after restarts
- **sync:** connect to the PeerJS signalling server only when sync is used
- **onboarding:** explain new features in Dutch and English
- **settings:** organize preferences into a topic overview
- **web:** add permissioned WebMCP tools and documentation
- **web:** add subtle app transitions and Node 24 test support
- **app:** deliver app review safety, financial workflows, and quality improvements

### Bug Fixes

- **security:** keep the database key safe during password changes
- **database:** report the real async methods of the encryption layer
- **web:** keep the import worker free of React and restore the E2E database hook
- **api:** keep profiles separated when reading and changing single items
- **import:** reject impossible dates and stop shifting US dates by a day
- **database:** never delete the desktop database when it fails to open
- **tauri:** back up the database before installing an update
- **sync:** show real connection events in the sync debug panel
- **web:** ask the browser to keep the database
- **tauri:** make the desktop menu bar work
- **web:** reset filters to the current month after a month change
- **security:** address CodeQL alerts on backup regex, pairing code and CSP test
- **sync:** show a fresh pairing code after a used or expiring one
- **web:** close branch review gaps in profile lifecycle, planning and review
- **security:** allow configured Sentry host in CSP; drop Tauri devtools flag
- **deps:** resolve npm security audit vulnerabilities
- **web:** display app dates as dd-mm-yyyy
- **web:** smooth page navigation transitions
- **web:** move account freshness below dashboard KPIs
- **settings:** restore dialog backgrounds and flatten delete card
- **web:** simplify password setup screen
- **app:** complete branch review and harden profile sync
- **web:** align documentation, translations and motion
- **app:** complete Dutch workflow review and unify UI

### Performance Improvements

- **web:** load only the active language's translations
- **app:** complete browser performance review

### Documentation

- **tauri:** describe the encrypted desktop database

### CI/CD

- **e2e:** build the shared package before running the browser tests
- **release:** remove the unreachable manual path
- speed up desktop builds and close a false green in required checks
- stop cancelled Pages builds from blocking pull requests
- split E2E tests into four shards
- audit dependencies without failing unrelated pull requests

### Tests

- **web:** give the dashboard render test room on busy runners
- raise coverage thresholds to just below the current level
- **web:** give the 50k row sync test room on shared CI runners
- **e2e:** make the Dutch import workflow independent of the calendar
- **web:** give heavy fluxby animation tests a longer timeout
- **e2e:** stabilize review flow and WebKit teardown
- **e2e:** fix stale WebMCP count, toolbar overlap and nav contrast flake
- **e2e:** wait for onboarding overlays before navigation
- **e2e:** wait for app setup controls before onboarding
- **e2e:** allow time for encrypted demo setup

### Build System

- **deps:** drop the unused Tauri dialog package
- **deps:** match workspace dependencies with actual imports
- **api:** generate the OpenAPI spec in a stable order
- **deps:** resolve all npm audit findings and the Dependabot override conflict

### Code Refactoring

- remove unused helpers, schemas and filter component
- **packages:** remove unused prototype modules
- **transactions:** consolidate actions and remove saved filters
- **web:** remove start choice remnants
- **web:** remove retired transaction tools

### Chores

- **web:** remove the abandoned transactions UI and unused components
- **deps:** bump papaparse from 5.7.0 to 5.7.2
- **deps:** bump ip-address from 10.7.2 to 10.7.8
- **deps:** bump vite from 7.3.7 to 7.3.8
- **deps:** bump the dev-dependencies group across 1 directory with 12 updates
- **deps:** bump the production-dependencies group across 1 directory with 31 updates
- **deps:** bump cross-spawn from 7.0.6 to 7.1.2
- **deps:** bump cookie
- **deps:** bump tauri-plugin-shell from 2.5.0 to 2.6.0 in /apps/tauri
- **deps:** bump tauri-plugin-dialog from 2.8.3 to 2.8.4 in /apps/tauri
- **deps:** bump tauri-plugin-updater in /apps/tauri
- **deps:** bump body-parser from 2.3.0 to 2.4.0
- **deps:** bump fast-uri from 3.1.8 to 3.1.9
- **deps:** bump multer from 2.4.0 to 2.5.0
- **deps:** bump tauri-build from 2.7.1 to 2.7.2 in /apps/tauri
- **deps:** bump tauri-plugin-shell, serde_json and rustls in /apps/tauri
- **deps:** bump the production-dependencies group with 26 updates
- **deps:** bump the dev-dependencies group with 10 updates
- **deps:** bump tauri-plugin-fs from 2.6.0 to 2.7.1 in /apps/tauri
- **deps:** bump tauri-plugin-dialog from 2.8.1 to 2.8.3 in /apps/tauri
- **claude:** add project skills for verification and bundle audits
- **deps:** bump the production-dependencies group with 20 updates
- **deps:** bump the dev-dependencies group with 4 updates
- **deps:** bump tauri-plugin-updater in /apps/tauri
- **deps:** bump tauri from 2.12.1 to 2.12.2 in /apps/tauri
- **deps:** bump tauri-plugin-shell from 2.3.6 to 2.4.1 in /apps/tauri
- **deps:** bump tauri-plugin-process in /apps/tauri
- **deps:** bump the production-dependencies group across 1 directory with 13 updates
- **deps:** bump the dev-dependencies group with 4 updates
- **deps:** bump tauri from 2.11.5 to 2.12.1 in /apps/tauri
- **deps:** bump tauri-plugin-fs from 2.5.2 to 2.6.0 in /apps/tauri
- **deps:** bump tauri-plugin-dialog from 2.7.3 to 2.8.1 in /apps/tauri
- **deps:** bump rustls from 0.23.40 to 0.23.45 in /apps/tauri
- **deps:** bump reqwest from 0.13.4 to 0.13.5 in /apps/tauri

### Styles

- **test:** format csp-hashes test

### Other Changes

- loads of improvements by astra
- update agents.md

## v1.15.0

**Release Date:** 2026-10-01

### Features

- **web:** add permissioned WebMCP tools and documentation

### Bug Fixes

- **e2e:** force hover on third row in selection mode test
- **deps:** fix npm audit vulnerabilities
- **web:** prevent migration update reload loop

### Chores

- **deps:** bump tauri-plugin-updater in /apps/tauri (#138)
- **deps:** bump the dev-dependencies group across 1 directory with 7 updates (#137)

## v1.14.2

**Release Date:** 2026-09-28

### Bug Fixes

- **onboarding:** preserve status across logout and login

### Performance Improvements

- **shared:** reduce mobile mascot animation work

## v1.14.1

**Release Date:** 2026-09-28

### Bug Fixes

- **seed:** create demo data in the selected language
- **release:** generate and validate bilingual notes
- **i18n:** correct release copy and remove fallbacks

## v1.14.0

**Release Date:** 2026-09-26

### Features

- **subscriptions:** review payment changes with Jev
- **web:** add Jev suggestions and recognize ING workbooks
- **transactions:** allow clearing a category

### Bug Fixes

- **i18n:** localize app and documentation strings
- **i18n:** localize developer docs headings
- **i18n:** complete bilingual string coverage
- **jev:** preserve keyless behavior and seed review examples
- **filters:** preserve date range on account switch
- **import:** limit uploads to CSV while retaining English ING support
- **cloudflare:** add proper route
- **addressbook:** trigger contact loading while scrolling
- **transactions:** refresh list after manual entry

### Documentation

- **help:** align guides with current app
- **typesafe:** review Jev app opportunities

### Tests

- **api:** remove batch benchmark timing flakiness
- **i18n:** optimize locale coverage scan
- **i18n:** raise locale audit timeout for coverage

## v1.13.3

**Release Date:** 2026-09-22

### Bug Fixes

- old tauri db support

## v1.13.2

**Release Date:** 2026-09-22

### Bug Fixes

- restore first tour and use native batched Jev requests

## v1.13.1

**Release Date:** 2026-09-21

### Bug Fixes

- **onboarding:** persist first-run completion and allow Jev

## v1.13.0

**Release Date:** 2026-09-21

### Features

- **typesafe:** add web proxy and responsive docs fixes

### Bug Fixes

- **security:** move frame ancestors policy to response headers

## v1.12.2

**Release Date:** 2026-09-21

### Bug Fixes

- **build:** exclude local artifacts from distribution
- **ci:** expose stable required PR checks
- **ci:** trigger Pages for build inputs
- **typecheck:** include landing application
- **release:** eliminate duplicate build pass
- **release:** synchronize lockfile versions
- **build:** make production distribution runnable
- **web:** prevent stale Vite config shadowing
- **dev:** reuse local HTTPS certificates safely
- **e2e:** use localhost development server
- **dev:** default to unprivileged local HTTPS ports
- **dev:** simplify trusted local HTTPS workflow
- **web:** repair encrypted browser onboarding

### Documentation

- **dev:** clarify local browser ports

### Styles

- **landing:** clear release formatting warnings

## v1.12.1

**Release Date:** 2026-09-20

### Bug Fixes

- **web:** repair encrypted web login and trace TypeSafe
- **web:** process all AI category suggestions

## v1.12.0

**Release Date:** 2026-09-20

### Features

- **web:** fix tab scroll reset and category sign handling

### Bug Fixes

- **web:** guard startup until encryption hydration completes
- **web:** fix onboarding tour hanging on 'Even geduld...' in Tauri
- **landing:** fix JSX unescaped entities in DocsAI and prettier formatting
- **scripts:** format openapi.json with prettier in generate-api.ts

### Chores

- 1.11.0 fixes

## v1.11.0

**Release Date:** 2026-09-19

### Features

- **docs:** add TypeSafe AI docs to developer hub and help center
- **web:** TypeSafe AI settings UI — action buttons + duplicates dialog + recurring merchant grouping
- **web:** TypeSafe AI integration — smarter categorisation and import parsing

### Bug Fixes

- **web:** hide 'Back to homepage' in Tauri, link to fluxby.app on web
- **typesafe:** security and quality fixes from deep review
- **web:** guard VITE_DEV_PASSWORD auto-unlock to dev mode only
- **web:** unregister stale service workers at wrong scopes
- **landing:** correct TypeSafe pricing info in HelpAI
- **landing:** use divide-y on privacy table tbody in HelpAI
- **web:** Switch thumb always white to contrast against any track color
- **database:** prevent OPFS encryption loop on auth failure and corrupted data
- **web:** fix encryption login loop - complete solution
- **web:** correctly break encryption login loop on both web and Tauri
- **web:** fix encryption login loop after database reset

### Documentation

- fix link
- readme icon fix
- **typesafe:** rubber duck review fixes + docs/typesafe.md

### Chores

- formatting
- **deps:** bump the production-dependencies group with 6 updates (#133)
- **deps:** bump the dev-dependencies group with 2 updates (#132)
- rename doc
- linting
- linting
- linting
- use houke-nexus as marketplace key in copilot settings
- fix copilot settings.json to point to nexus marketplace

### Build System

- **tauri:** add Fluxby - Local build variant

## v1.10.0

**Release Date:** 2026-09-08

### Features

- **web:** add restore-from-backup UI for Tauri desktop
- **web:** add pre-update database backup for Tauri desktop updates
- **security:** add CSP headers for XSS protection
- **api:** add centralized ReDoS protection utilities (P2-004)
- **api:** expand Zod validation to all routes (P2-003)
- **api:** add Zod validation schemas for all API endpoints
- **api:** add rate limiting middleware (P2-002)
- **api:** add rate limiting middleware for API protection
- **web:** add encrypted backup with checksum verification (P2-001)
- **web:** add encrypted backup functionality with checksum verification
- **web:** add Sentry error tracking with privacy config
- **shared:** add retry utility with exponential backoff
- **shared:** upgrade import hash to SHA-256
- **web:** enable OPFS database encryption

### Bug Fixes

- **web:** cast recharts labelFormatter label to string | number
- **security:** fix 7 npm audit vulnerabilities
- **web:** correct account balances after import
- **deps:** update ip-address to 10.2.0 in lock file to fix npm ci
- **deps:** address 5 moderate security vulnerabilities
- **agents.md:** remove project structures
- **test:** relax flaky benchmark timing tolerance to 3x for CI
- **security:** resolve 6 CodeQL alerts
- **security:** patch Rust vulnerabilities in Tauri Cargo.lock
- **security:** bump postcss to >=8.5.10 to fix XSS vulnerability
- **web:** update pre-update backup tests and openapi spec
- **api:** use global rate limiter on read-only payment-provider-rules route
- **security:** resolve CodeQL alerts #37-52
- **security:** move IBAN lookup to POST body, clarify base64 comment
- remediate CodeQL security alerts
- reverse tooltip order
- **ci:** disable updater artifacts in Tauri debug builds via config override
- **ci:** remove --bundles flag from Tauri debug build, update deprecated actions
- **ci:** fix Tauri PR check build - remove invalid --bundles none flag
- **ci:** remove invalid description field from workflow
- resolve 77 lint warnings across codebase
- **database:** declare @fluxby/shared dependency
- **web:** prevent XSS in error display using DOM APIs
- **encryption:** implement wrapped master key architecture for password changes

### Chores

- update package-lock.json after npm install
- **deps:** bump tauri from 2.11.3 to 2.11.5 in /apps/tauri (#100)
- **deps:** bump tauri-plugin-fs from 2.5.1 to 2.5.2 in /apps/tauri (#125)
- **deps:** bump tauri-plugin-shell from 2.3.5 to 2.3.6 in /apps/tauri (#126)
- **deps:** bump tauri-plugin-updater in /apps/tauri (#127)
- **deps:** bump tauri-plugin-dialog from 2.7.2 to 2.7.3 in /apps/tauri (#128)
- **deps:** bump body-parser from 2.2.1 to 2.3.0 (#98)
- **deps:** bump brace-expansion from 1.1.13 to 1.1.18 (#106)
- **deps:** bump esbuild from 0.27.7 to 0.28.2 (#109)
- **deps:** bump nanoid from 3.3.11 to 3.3.18 (#112)
- **deps:** bump fast-uri from 3.1.2 to 3.1.7 (#118)
- **deps:** bump js-yaml from 4.3.0 to 4.3.2 (#119)
- **deps:** bump ip-address from 10.2.0 to 10.7.0 (#120)
- **deps:** bump qs from 6.15.2 to 6.16.0 (#121)
- **deps:** bump @humanfs/node from 0.16.7 to 0.16.8 (#122)
- **deps:** bump postcss from 8.5.12 to 8.5.28 (#124)
- **deps:** bump the dev-dependencies group across 1 directory with 10 updates (#129)
- **deps:** bump the production-dependencies group across 1 directory with 27 updates (#130)
- **deps:** bump browserslist from 4.28.6 to 4.28.9 (#131)
- **deps:** bump the production-dependencies group across 1 directory with 29 updates (#96)
- **deps:** bump serde_with (#95)
- **deps:** bump the dev-dependencies group across 1 directory with 16 updates (#93)
- **deps:** bump tauri-plugin-dialog from 2.7.1 to 2.7.2 in /apps/tauri (#92)
- **deps:** bump serde from 1.0.228 to 1.0.229 in /apps/tauri (#91)
- **deps:** bump serde_json from 1.0.150 to 1.0.151 in /apps/tauri (#90)
- **deps:** bump js-yaml from 4.1.1 to 4.3.0 (#82)
- **deps:** bump tauri from 2.11.2 to 2.11.3 in /apps/tauri (#79)
- **deps:** bump tauri-build from 2.6.2 to 2.6.3 in /apps/tauri (#78)
- **deps:** bump form-data from 4.0.5 to 4.0.6 (#76)
- **deps:** bump multer from 2.1.1 to 2.2.0 (#75)
- **deps:** bump esbuild from 0.27.2 to 0.27.7 (#72)
- **deps:** bump qs from 6.15.0 to 6.15.2 (#63)
- **api:** update bruno collection and openapi spec; fix package.json
- **deps:** bump all dependencies from dependabot PRs #51-#64
- **deps:** bump all dependencies from Dependabot PRs #43, #46, #47
- consolidate dependency updates and fix CodeQL alerts
- **deps:** apply all dependabot updates from open PRs
- **deps:** bump remaining dependabot dependencies (PRs #17, #18)
- **deps:** bump all dependabot dependencies
- code review fixes for security audit

### CI/CD

- **deps:** bump actions/setup-node from 6 to 7 (#89)
- **deps:** bump tauri-apps/tauri-action from 0 to 1 (#85)
- **deps:** bump actions/checkout from 6 to 7 (#77)
- **deps:** bump codecov/codecov-action from 6 to 7 (#70)
- add comprehensive CI/CD configuration for security audit
- **pr-check:** add lint, typecheck, and tests to PR workflow

### Other Changes

- update transaction row visual
- formatting
- update lock
- remove mcp servers, use nexus as plugin instead
- fix workflow
- tests

## v1.9.0

**Release Date:** 2026-03-08

### Features

- **web:** add category view enhancements with persistence
- **web:** add category spending trend chart to Analytics page
- **web:** add category view enhancements

### Bug Fixes

- **web:** improve CategorySpendingChart accessibility and add tests
- **web:** improve accessibility and code quality in Categories page

### Documentation

- **nexus:** finalize category-spending-trend feature

### Other Changes

- remove file
- update gitignore

## v1.8.2

**Release Date:** 2026-03-08

### Bug Fixes

- **database:** resolve WASM memory access error in transactionAsync

### Other Changes

- fix formatting

### Code Refactoring

- **web:** improve transaction deletion architecture code quality

## v1.8.1

**Release Date:** 2026-03-07

### Other Changes

- small release fixes

## v1.8.0

**Release Date:** 2026-03-07

### Features

- **bulk-delete:** complete code review with 19 fixes
- **web:** implement bulk transaction deletion with undo support
- **help:** add iOS PWA installation instructions

### Bug Fixes

- **web:** fix selection mode edge cases
- **web:** use event capture to handle checkbox shift-clicks
- **web:** attempt to fix checkbox and recurring expansion conflicts
- **web:** resolve checkbox event propagation issue in transaction selection
- **bulk-delete:** improve UX with sticky toolbar, shift-selection, and better button placement
- **a11y:** add aria-labels to transaction checkboxes for WCAG compliance
- **web:** improve address book badge UX and overflow handling
- resolve linter warnings across apps/api and apps/landing
- **app:** implement low-effort review fixes for UX and sync

### Performance Improvements

- **web:** optimize handleSelectionClick memoization

### Documentation

- **nexus:** document bulk selection checkbox hotfix

### Other Changes

- formatting
- small fixes

### Styles

- **web:** fix prettier formatting in Transactions.tsx

### Tests

- **e2e:** add Playwright E2E tests for bulk transaction management
- **bulk-delete:** add comprehensive tests for bulk transaction deletion feature (98 tests)

## v1.7.1

**Release Date:** 2026-01-22

### Bug Fixes

- **tauri:** enable macOS updater support and fix build warnings
- **web:** ensure service worker is active before OPFS initialization on iOS
- **web:** resolve mobile keyboard overlay and loading UI consistency

### Other Changes

- lint
- linting

## v1.7.0

**Release Date:** 2026-01-19

### Features

- **web:** add sticky Y-axis to all charts and improve formatting
- **subscription-detection:** require 180-day span for 6 transactions

### Bug Fixes

- **web:** prevent query refetching and database crashes during pattern detection
- **web:** improve UX and performance for subscriptions and addressbook
- **web:** fix subscription analytics data loading and capitalize merchant names
- **settings,recurring:** improve UX and detect bank fees as subscriptions
- **dashboard:** improve empty states and date filtering
- **core:** increase subscription detection span to 150 days
- **web:** resolve multiple UI and data issues
- **web:** KPI cards now update correctly with all transaction filters
- **web:** add enabled guards to all profile-scoped queries
- **web:** fix profile switching and pattern detection issues

### Performance Improvements

- **web:** prevent cache clearing and optimize pattern detection queries

## v1.6.0

**Release Date:** 2026-01-17

### Features

- **analytics:** limit recurring payments & subscriptions cards to max 5 rows with overflow
- **analytics:** compute recurring payments from transactions like Transactions page
- **web:** comprehensive mobile UI optimizations
- **subscriptions:** implement smart amount clustering for multi-tier patterns
- **web:** improve address book, demo data, and transaction filtering
- **web:** align transaction KPIs with dashboard design

### Bug Fixes

- formatting
- **subscriptions:** rewrite subscription alerts with persistent dismissals
- **subscriptions:** check category rules before counting detected patterns
- **subscriptions:** force refetch after pattern detection to show new patterns
- **web:** fix shared IBAN visibility on page load and after adding contacts
- **subscriptions:** fix aggressive category rule dismissal and IBAN matching
- **analytics:** remove max-height constraint from recurring transactions list
- **web:** keep shared IBANs visible when partially resolved or marked
- **web:** always show SharedIbanManager and SuggestedContacts cards
- **web:** improve UI loading states and optimize address book performance
- **web:** fix subscription patterns, contact cards, and spinner visibility
- **web:** address book styling, pattern detection, analytics skeleton
- **web:** address book UI improvements and OPFS stability
- **web:** resolve performance issues for large databases
- **web:** revert transaction components to v1.5.1
- **web:** revert forecast card to v1.5.1 design
- **web:** restore Monthly Income chart and fix dashboard layout
- **web:** fix virtualized transaction list not rendering when using window scroll
- **web:** fix import progress counter and prevent timeouts for large imports
- database initialization resilience and migration logging
- **database:** add timeout handling to factory to prevent infinite hangs
- **web:** fix database initialization race condition in StrictMode
- **database:** add timeout to database initialization
- **database:** add timeout to prevent queries hanging forever

### Performance Improvements

- **web:** major performance optimizations for large datasets
- add database indexes, batch operations, virtual scrolling
- **web:** optimize slow pages and fix migration issues
- **web:** optimize dashboard queries and fix migration loop

### Other Changes

- Revert "fix(web): always show SharedIbanManager and SuggestedContacts cards"
- add skill

## v1.5.1

**Release Date:** 2026-01-14

### Bug Fixes

- **web:** 8 corrections to release 1.5.0 feedback fixes
- **web:** implement 15 bug fixes from release feedback
- **tauri:** switch to universal macOS binary and remove redundant artifacts

### Other Changes

- linter
- formatting

## v1.5.0

**Release Date:** 2026-01-11

### Features

- **sync:** improve P2P sync robustness with validation and proper request handling
- **sync:** add sync result feedback with toast notifications

### Chores

- **landing:** update OpenAPI artifact

## v1.4.2

**Release Date:** 2026-01-11

### Bug Fixes

- **web:** improve P2P sync UX and fix connection issues

### Chores

- **landing:** update OpenAPI artifact
- **repo:** commit remaining local edits and formatting

## v1.4.1

**Release Date:** 2026-01-11

### Bug Fixes

- **landing:** resolve build failure due to missing imports

## v1.4.0

**Release Date:** 2026-01-11

### Features

- **web:** disable bouncy scroll on macOS Tauri app
- **tauri,web:** add menu items and improve P2P sync reliability
- **web:** highlight header search and theme toggle in onboarding
- **web:** add subscription price change alerts and improve UX
- **web:** show empty state when filters have matches outside selected period
- **web:** polish category and addressbook actions + translations
- **web:** refine Address Book and Categories action icons
- **web:** add mobile-optimized navigation and transaction cards
- **web:** extend update checker to web users with service worker updates
- **tauri:** add in-app update mechanism via GitHub releases
- **database:** improve migration system and create comprehensive skills
- **shared:** add recurring transaction seeding and demo data
- **web:** add expandable transaction view to address book contacts
- **database:** add migration to seed demo recurring patterns
- **database:** add demo data seeding for recurring patterns
- **web:** improve subscriptions UX and dashboard date range support
- **subscriptions:** improve subscription management UX
- **web:** add shortcuts white on hover and new quick actions
- **subscriptions:** add dashboard and analytics recurring cards
- **i18n:** make spotlight search keywords translatable
- **web:** add subscriptions to search modal and fix hover sticking
- **database:** add stale code detection for cached JS bundles
- **web:** auto-execute migrations with progress UI instead of manual refresh
- **web,database:** add automatic migration prompt for version updates
- **web:** add theme toggle button to header and fix shortcut
- **web:** fix spotlight hover colors and add theme toggle shortcut
- **web:** add subscriptions & recurring pattern detection
- **web:** improve Spotlight search UX
- **web:** add global search (Spotlight) with Cmd+K shortcut

### Bug Fixes

- **web:** add top divider below native title bar in Tauri builds
- **web:** fix subscriptions not showing due to amount sign filtering
- **web:** improve empty states and fix subscriptions filter bug
- **web:** make list/calendar view toggle purple when active
- **landing:** remove iCloud from subscriptions animation and correct totals
- **web,landing:** fix subscriptions page issues and docs sidebar
- **web:** make selected subscriptions view toggle purple
- **web:** fix avgAmount storage and add empty states for subscriptions
- **web:** handle null avgAmount in subscription filters
- **web:** dashboard query, analytics recurring, and categories layout
- **web:** address multiple UI and sync issues
- **web:** filter recurring price history by date range and compute change from recent history
- **web:** remove negative sign from 'Expected this period' in Subscriptions widget
- **web:** chevron only changes on its button hover
- **web:** chevron icon turns white only when button hovered
- **web:** make addressbook chevron hover only on icon
- **web:** correct transaction type filter icons (income up, expense down)
- **web:** show correct arrows for income/expense in Address Book
- **web:** reduce bottom margin for Connection settings label in Device sync card
- **api:** make demo recurring patterns use latest transaction when available
- **web:** use COALESCE for merchant matching in pattern transactions
- **database:** add column verification to migration system
- **web:** use Plus icon for add category and add contact actions
- **ui:** restore proper hover effects in search modal
- **web:** fix proposed contacts not being removed after adding to address book
- **web:** resolve migration prompt causing app hang on load
- **api,tests:** resolve variable naming conflict and update onboarding tests
- **db:** add migration for recurring_patterns table
- **web:** use text-gray-500 instead of text-muted-foreground for Spotlight subtitles
- **web:** update search tooltip to match privacy tooltip format
- **web:** force light purple hover using !important
- **web:** use lighter purple for Spotlight subtitle hover

### Performance Improvements

- **web:** move CSV parsing to Web Worker for large file imports

### Chores

- **repo:** stage and commit all current files
- empty commit to verify GPG key

### Styles

- **web:** swap clear/"view all data" button order in transactions empty state
- **web:** reduce size of budget action buttons to small squircles
- fix lint warnings for unused variables and imports

### Tests

- **api:** ensure seeded recurring patterns use latest transaction amount
- add migration 006 to test migration prompt system

## v1.3.1

**Release Date:** 2026-01-09

### Bug Fixes

- **release:** run `npm run build` before running release script
- **release:** remove automatic `useLanguage` insertion from release script
- **landing:** restore `useLanguage` import and add `BarChart3` icon

## v1.3.0

**Release Date:** 2026-01-08

### Features

- **web:** i18n for QR validity and pairing placeholder
- **web:** enhance Privacy Mode with chart axis blurring and onboarding step
- **web:** implementation of Privacy Mode for sensitive data protection
- **web:** improve device sync UI layout
- **database:** implement file-based migration system and centralized logger
- **web:** hide "Jump to" button when already viewing suggested period
- **landing:** add device sync screenshot section with animation
- **sync:** finalize P2P sync implementation with documentation
- **web:** enable ASN Bank in import UI
- **web:** add ASN Bank CSV import support

### Bug Fixes

- **web:** enable editing of payment provider patterns
- **web:** reduce spacing between Data Management cards
- **web:** QR pairing modal & data management cards
- **web:** improve sync button tooltips and toggle hover effect
- **web:** improve settings UI interaction and spacing
- **web:** improve UX across import, transactions, and dashboard
- **landing:** add overflow constraints to DocsLayout for mobile code blocks
- **landing:** properly constrain docs page overflow on mobile
- **landing:** wrap all CodeBlocks with not-prose for proper overflow
- **landing:** ensure code blocks maintain horizontal scroll in prose
- **landing:** increase prose font size on mobile for docs pages
- **web,landing:** resolve onboarding routing loop and mobile menu issues
- **ci:** add typecheck script and ignore transpiled vite configs
- **release:** properly handle multi-line lucide-react imports
- **release:** improve release messages and fix GitHub Pages deployment

### Tests

- **api:** add integration test ensuring payment processor patterns can be updated

### Chores

- **ci:** remove GitHub Pages configuration comments from workflow
- **workspace:** commit current modified files
- update dependencies to latest versions

### Code Refactoring

- **shared:** centralize types and ensure type safety in web app

### Other Changes

- **features:** add peer-to-peer & multiple profiles; update bank CSV copy to 'multiple banks' (en/nl)
- **translation:** add peer-to-peer and multi-profile features; update bank CSV copy to multiple banks

### Styles

- **web:** unify dashboard empty state button styling with middot separator

## v1.2.0

**Release Date:** 2026-01-06

### Features

- migrate to Tailwind CSS v4 with Oxide engine
- **landing:** add TypeScript declaration for **APP_VERSION**
- **landing:** add version badge next to Fluxby in footer
- sync all package.json versions with release tag
- display app version in settings
- update release script to sync Cargo.toml version
- **database:** add sync database adapter for P2P synchronization

### Bug Fixes

- **web:** add TypeScript types to Vite config middleware
- **database:** fix TypeScript error - use undefined instead of null
- **tauri:** fix dev server URL and port configuration
- **tauri:** fix routing and 404 page for Tauri environment
- **database:** auto-recover from corrupted IndexedDB in Tauri
- **tauri:** add debug logging and error boundary for blank screen issue
- **web:** prevent redirect loop after initial setup by removing duplicate navigation
- **tauri:** use localStorage fallback for settings in Tauri
- **landing:** enable WebSocket proxy for Vite HMR and fix lint warnings
- **landing:** fix sidebar height, notice styling, and missing EN translations
- **database:** use IndexedDB VFS for Tauri instead of OPFS
- **web:** add Tauri database reset support
- **tauri:** add FS permissions via capabilities for Tauri 2
- **tauri:** fix blank screen issue with relative base path
- update Tauri version to 1.1.0

### Documentation

- add LLM contribution guidelines

### Styles

- format JSON files with multi-line arrays
- **landing:** fix global section padding to align with header
- **landing:** fix layout alignment and header overlap

### Chores

- **deps:** upgrade major dependencies
- **dx:** enable zero-build dev mode for fresh clones
- update all package.json versions to 1.1.0
- update Tauri configuration and documentation
- **release:** add build verification step and fix build errors

### Other Changes

- Fix Tauri 2 config: update plugins.fs and remove invalid plugin configs
- Revert signingIdentity to null - requires user certificate

## v1.1.0

**Release Date:** 2026-01-05

### Features

- **settings:** remove Install Fluxby card from app settings
- **web:** improve mobile transaction UI
- **landing:** fix developer docs responsiveness and table overflow
- **landing:** localize developer documentation and fix mobile responsiveness
- **landing:** translate Downloads section
- **web:** replace all localStorage usage with OPFS for persistent storage
- **web:** restrict PWA manifest to /app and set /dashboard as root

### Bug Fixes

- **web:** add consistent horizontal spacing to mobile cards
- **web,landing:** improve mobile UI styling across multiple pages
- **landing:** add missing OpenAPI documentation translations
- **landing:** constrain developer docs width to match help center
- **ui:** reposition KPI card icons to right side on desktop
- **docs:** remove overflow-x-hidden and max-width constraints
- **i18n:** remove M1/M2/M3 specification from Apple Silicon label
- **i18n:** correct Dutch downloads note translation
- **landing:** prevent horizontal overflow in developer docs on mobile
- **landing:** use shared CTA translations for Features download section

### Styles

- **web:** improve mobile layout for transaction filters and rows
- **web:** fix double borders between account cards and KPI cards on mobile
- **web:** fix responsive KPI card icon positioning

### Chores

- **ci:** ensure GitHub release is marked as latest

## v1.0.4

**Release Date:** 2026-01-04

### Chores

- **ci:** fix set-output deprecation and mark release as latest

## v1.0.3

**Release Date:** 2026-01-04

### Bug Fixes

- **release:** sync versions to tauri files and fix duplicate releases

## v1.0.2

**Release Date:** 2026-01-04

### Bug Fixes

- **landing:** use dynamic version for download links
- **ci:** consolidate GitHub release into single release with all assets
- **landing:** align download buttons at bottom of cards
- **landing:** unify macOS download card with dual download buttons
- **landing:** correct download links and split macOS options

## v1.0.1

**Release Date:** 2026-01-04

### Features

- **release:** implement per-file version checking
- **ui:** enhance KPI cards with consistent mobile layout and styling
- **ui:** make KPI cards 2x2 grid on mobile and smaller icons
- **ui:** align account setup and unlock pages top on mobile
- **ui:** improve payment processor settings and hero messaging
- **web:** improve PWA install UI and guidance
- **screenshots:** add OSX-style browser frame and batch processing script
- improve WebGL avatar, onboarding persistence, mobile UX, and security docs
- **landing:** update about page content to mention AI reformatting
- **web:** improve profile avatar selection and OPFS backup/restore

### Bug Fixes

- **ci:** reset tag
- **ci:** correct Tauri build artifact names and upload method
- **ci:** pass changelog via artifact instead of job output
- **ci:** reset tag
- **ci:** fix empty changelog in GitHub releases
- **web:** complete mobile edge-to-edge cards across all pages
- **web:** show install button only when native prompt available; keep manual instructions list
- **web:** mobile edge-to-edge cards with smaller fonts
- **web:** ensure PWA banner shows when install is available
- **web:** fix onboarding refresh and React navigation warnings
- resolve all linter errors and most warnings
- **ci:** remove VITE_BASE_URL for custom domain fluxby.app
- rewrite incorrect urls
- **deploy:** prevent README flash during GitHub Pages deployment
- **shared:** use GPU-based performance detection instead of CPU/memory
- **shared:** ensure avatar animation continuity and high-end detection on GitHub Pages
- **shared:** resolve avatar quality and animation glitches on GitHub Pages
- **shared:** improve avatar quality and animation stability on GitHub Pages
- **web:** improve import handling and onboarding - Add shared IBAN detection during CSV import - IBANs with multiple different names are moved to shared_ibans table - Users can resolve shared IBANs via Address Book UI - Fix onboarding page matching when avatar clicked - Strip /app and /dashboard base paths before matching routes - Fix ING import payment method mapping - Map overschrijving to lowercase to match transaction badge filter - Add comprehensive method map for all ING payment types - Fix UNIQUE constraint error for payment_provider_rules - Use INSERT OR IGNORE when seeding default payment providers
- **release:** wrong script run
- **release:** make sure api files are updated on release
- **landing:** add mobile optimisations
- **landing:** make all links work
- **deployment:** use correct urls for links
- **landing:** change PWA manifest name from 'Fluxby Docs' to 'Fluxby'

### Documentation

- update README usage section with categories and address book chapters
- add GitLens extension recommendation and track .vscode

### Chores

- **release:** v1.0.0
- **release:** v1.0.0
- **docs:** update agent commit message attribution format
- **docs:** update agent commit message instructions
- **release:** add version existence check and reset version

### Other Changes

- Update CNAME
- Update CNAME
- Create CNAME
- nightly run on loads of tasks
- add changes
- more iban fixes not there yet
- fix app icons for tauri builds
- fix db structure
- initial commit

### CI/CD

- **workflows:** rename tauri workflow files to fluxby naming - tauri-release.yml → fluxby-release.yml - tauri-check.yml → fluxby-pr-check.yml - Improves clarity and matches workflow names

### Build System

- **deps:** bump esbuild in the npm_and_yarn group across 1 directory
