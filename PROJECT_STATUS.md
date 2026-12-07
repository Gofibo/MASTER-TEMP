# CNV Master Template — Project Status

**Last updated:** 2026-12-07  
**Repository:** `Gofibo/CNV-PROPOSAL`, branch `main`  
**Latest implementation commit:** `ec3b3f1` — `Build CNV master proposal demo` (pushed to `origin/main`)

## Purpose and current state

This project is a reusable, configurable CNV proposal website and section/loyalty-flow library. The current deliverable is a browser-based demo proposal for the fictional **Tiệm Mộc** brand, using simulated data. The Master Template is organized under this directory and is served as static files over HTTP. It is a demo, not a production integration or a finished authoring tool.

The current demo config enables six sections in order: Overview, Zalo Mini App, Loyalty, POS, CDP, CRM. Its Loyalty gallery includes the simulated journeys `LOY-001` (redemption, version `1.0.1`) and `LOY-002` (earn points, version `1.0.0`). The canonical demo configuration is `proposals/demo/proposal.json`; the Loyalty gallery selection is `proposals/demo/loyalty-selection.json`.

## Owner decisions and authorization recorded

- The Master Template guidelines in `docs/` are the design and behavior requirements. The owner initially asked that they remain unchanged while the status file was prepared, then explicitly requested that the specifications be updated to reflect the approved implementation decisions.
- The owner authorized implementation from the existing project Markdown specifications, delegation to coding agents, review and approval of their code, simulated data for the demo, and pushing the completed work to GitHub.
- For the Loyalty demo, the owner requested two sample flows and horizontal swipe navigation between phone screens on mobile to reduce vertical scrolling. This direction is now recorded in `docs/SECTION_03_LOYALTY.md` and `docs/LOYALTY_FLOW_GUIDELINE.md`.
- The owner requested a separate favicon, more breathing room for the customer logo without a `DEMO` badge beside it, and the default Consultant/Zalo footer details; these are reflected in the Master Layout and data-structure specifications.
- The owner requested continuation after worker interruptions, retaining the same models for retries. The section and loyalty work was completed after retrying.
- The initial implementation was pushed to `main` at commit `ec3b3f1`. Owner-requested follow-up changes since that commit—including favicon/customer branding/footer updates, the second Loyalty flow, mobile horizontal journeys and the corresponding specification updates—are in the working tree and have not yet been committed or pushed.
- No approval to deploy, connect production services, or represent simulated capabilities as verified production functionality is recorded.

## Completed

- Reorganized `PUBLIC/MASTER-TEMP` around `docs/`, `master/`, `library/`, `proposals/`, `builder/` and `output/`, following the structure described by the data-structure document.
- Implemented the Master shell and demo bootstrap/configuration. Enabled sections are rendered as tabs in configured order; active section numbering is propagated to screen and print content.
- Implemented simulated Tiệm Mộc packages for Overview, Zalo Mini App, Loyalty, POS, CDP and CRM. The POS/CDP/CRM packages include demo metadata and print sources.
- Added the CNV favicon, used a Coca-Cola logo as a clearly labeled illustrative asset for the Tiệm Mộc demo, removed the adjacent header `DEMO` badge, and set the demo footer to Nguyễn Phi / 094.3452.098.
- Added the Loyalty gallery and a simulated, draft Mobile Journey flow, `LOY-001` version `1.0.1`, showing a 250-to-150-point redemption. Other sample flow types are also included in the Loyalty package.
- Added a second draft Mobile Journey, `LOY-002` version `1.0.0`, for simulated purchase earn points. `LOY-001` is now version `1.0.1` with the mobile layout update. The two demo flows are assigned to separate program filters, and both are included in the static Loyalty print edition.
- Changed both selected demo journeys to use a horizontally scrollable, touch-friendly row for phone screens on narrow viewports, with an on-screen swipe hint.
- Implemented proposal print assembly from the configured enabled sections, including a demo cover and static print editions. The browser's print dialog is used to save as PDF.
- Added package metadata and local assets, the demo selection JSON, and usage notes in the root and Loyalty READMEs.
- Updated the corresponding Master Layout, data-structure, Loyalty section and Loyalty Flow specifications to match these owner-approved decisions; the requirements were documented without copying full guideline content into this status file.
- Committed and pushed the work to GitHub. Local `.DS_Store` changes were intentionally left out of the commit.

## Verification completed and limits

- JavaScript syntax and JSON parsing checks passed; configured screen and print paths were checked for existence; `git diff --check` passed before commit.
- The browser demo was served over local HTTP and checked with all six sections loaded, expected order/numbering, Loyalty demo content, fullscreen/simulation interactions, and no horizontal overflow at a 390px viewport. The worker reports also cover responsive browser checks at multiple widths and standalone searchable one-page section printouts.
- The combined print document was checked for section order, static assets, numbering, scripts and missing resources. The full combined PDF was not downloaded/visually inspected in this verification.
- Physical iOS Safari and Android Chrome were not tested.
- POS/CDP/CRM integration capabilities and all other production behavior remain unverified. All customer details and behavior in the demo are simulated.

## Open issues and next work

1. **Technical Specification:** The current data-structure document explicitly describes the schema, metadata discovery, version pinning, asset resolution, HTML composition, PDF strategy and Builder technology as pending Technical Specification decisions. Write and get owner approval for that specification before building the Builder or changing architecture.
2. **Builder:** `builder/` is only a placeholder. The demo reads JSON directly; there is no visual proposal authoring, validation, save, preview or customer-output generation tool. A future Builder should make proposal configuration manageable without hand-editing JSON, as described in the data-structure guideline.
3. **Library readiness and approval workflow:** `LOY-001` and `LOY-002` are marked draft in their metadata. The guidelines expect approval before a flow is used in a customer-facing deliverable. Treat them as demo-only until reviewed and approved. Establish validation and approval handling for section/flow packages and their versions.
4. **End-to-end print review:** Run the full combined proposal through the supported browser print flow, inspect the resulting PDF visually and confirm pagination, searchable text, assets, cover/footer and section order. Add or adjust print editions as required by approved guidelines.
5. **Cross-device review:** Check actual or representative iOS Safari and Android Chrome behavior, especially mobile Mini App fullscreen/safe-area handling and interactive Loyalty flows.
6. **Content and production readiness:** Replace simulated customer and consultant data only with owner-approved proposal content. Verify claims, integrations, privacy of assets/data, customer branding and licensing before any customer use. Do not imply production connectivity based on this demo.
7. **Delivery packaging:** The current demo serves the whole working tree locally. Define and implement the approved build/export process so customer output contains only selected sections, flows and assets and excludes internal Builder/library content, if required by the owner-approved specification.

## Suggested handoff sequence

1. Read this status file and `README.md`.
2. Read the applicable approved requirements in `docs/`: `VISUAL_GUIDELINE.md`, `MASTER_LAYOUT_GUIDELINE.md`, `MASTER_TEMPLATE_DATA_STRUCTURE.md`, `LOYALTY_FLOW_GUIDELINE.md`, and the relevant `SECTION_*.md` files.
3. Inspect the live implementation at `index.html`, `master/`, `proposals/demo/` and `library/`; treat the guidelines as requirements and the demo as an implementation to evaluate, not as a replacement for them.
4. Start with the pending Technical Specification and surface any conflicts between current behavior and the guidelines for owner review. Do not silently change approved guidelines.
5. Keep customer data simulated until approved content is provided; validate changes and update this file when project state changes.

## Reference map

- Project usage and current Builder limitation: [`README.md`](README.md)
- Visual system: [`docs/VISUAL_GUIDELINE.md`](docs/VISUAL_GUIDELINE.md)
- Master shell, navigation, section integration and print requirements: [`docs/MASTER_LAYOUT_GUIDELINE.md`](docs/MASTER_LAYOUT_GUIDELINE.md)
- Proposed library/configuration/Builder model and pending technical decisions: [`docs/MASTER_TEMPLATE_DATA_STRUCTURE.md`](docs/MASTER_TEMPLATE_DATA_STRUCTURE.md)
- Loyalty library package and flow requirements: [`docs/LOYALTY_FLOW_GUIDELINE.md`](docs/LOYALTY_FLOW_GUIDELINE.md), [`library/sections/loyalty/README.md`](library/sections/loyalty/README.md)
- Section-specific requirements: [`docs/SECTION_01_OVERVIEW.md`](docs/SECTION_01_OVERVIEW.md), [`docs/SECTION_02_ZALO_MINI_APP.md`](docs/SECTION_02_ZALO_MINI_APP.md), [`docs/SECTION_03_LOYALTY.md`](docs/SECTION_03_LOYALTY.md), [`docs/SECTION_04_POS_INTEGRATION.md`](docs/SECTION_04_POS_INTEGRATION.md), [`docs/SECTION_05_CDP.md`](docs/SECTION_05_CDP.md), [`docs/SECTION_06_CRM.md`](docs/SECTION_06_CRM.md)
- Demo configuration and pinned Loyalty selection: [`proposals/demo/proposal.json`](proposals/demo/proposal.json), [`proposals/demo/loyalty-selection.json`](proposals/demo/loyalty-selection.json)
