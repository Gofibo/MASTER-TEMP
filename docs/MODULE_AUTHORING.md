# Library Module Authoring

This guide defines the package contract used by the current Master Template Builder. A package is either a proposal section or a Loyalty Flow. Builder discovers each package through `metadata.json`; its ID and version are the stable selection keys.

## Create a package

Run from the repository root with Node.js 18 or later:

```sh
node scripts/new-module.mjs section customer-360 --name "Customer 360"
node scripts/new-module.mjs flow birthday-reward --name "Birthday Reward" --type "Mobile Journey"
```

Section IDs are lowercase slugs and cannot be reused. Loyalty Flow IDs are assigned sequentially as `LOY-###`; the folder name combines the ID and slug. The command creates a draft package and never overwrites an existing folder.

Supported flow types are `Static Image`, `Motion`, `Code-based`, and `Mobile Journey`.

## Package shape

Sections live directly under `library/sections/<id>/`. Flows live under `library/loyalty-flows/<flow-id>-<slug>/`.

Each package contains `metadata.json` and a complete HTML document. Sections have a screen entry (`html`) and a print entry (`printSrc`). Flows have an `html` entry with an `<article>` or `<main>` root so the Loyalty gallery can display it. Put package-owned CSS, JavaScript, images, and fonts beside the HTML or in an `assets/` folder, using relative paths.

The metadata contract is:

| Field | Section | Loyalty Flow |
| --- | --- | --- |
| `id`, `name`, `version`, `status` | Required | Required |
| `html` | Required screen document | Required flow document |
| `printSrc` | Required print document | Not used |
| `type` | Not used | Required supported flow type |
| `scope` | Optional (`shared` or `customer-specific`) | Required |
| `customer` | Required for customer-specific packages | Required for customer-specific packages |
| `simulation` | Required boolean | Required boolean |
| `description`, `language`, `tags`, `assets`, `dependencies`, `guideline` | Optional | Optional; flows may also define `programs`, `preview`, and `previewAlt` |

`version` follows `MAJOR.MINOR.PATCH`. Keep an ID stable when content changes; bump the version and describe material changes in the package README or changelog. Use `draft` while content is being authored, `review` while awaiting review, `approved` only after the owner accepts it, and `archived` when it should no longer be selected for new proposals.

## Integration rules

- A section owns its content, responsive layout, interactions, and print representation. The Master Layout owns proposal navigation and shared header/footer.
- A Loyalty Flow owns one reusable customer journey. It does not include a proposal header/footer, create its own gallery viewer, or connect to production systems.
- Scope CSS to a package root selector or unique class. Avoid global element rules and duplicate IDs.
- Use relative asset URLs. List package files in `assets` and shared resources in `dependencies` when the metadata format supports them.
- Mark simulated data and behavior with `simulation: true`. Do not describe simulated integrations as verified production behavior.
- Check the package at a 390px browser viewport before requesting review. Confirm there is no horizontal page overflow, clipped content, unreadable text, or unusable controls. Record the review result in the pull request or package README; this is a human visual check, not something the metadata validator can certify.
- Keep a package in `draft` until content, source claims, assets, print behavior, and responsive layout have been reviewed.

## Validate before adding to Builder

```sh
node scripts/validate-library.mjs
```

The validator checks metadata, unique IDs, required entry files, HTML document structure, flow roots, package asset paths, and supported field values. Existing `PENDING` customer-specific legacy flows are reported as warnings while they await official IDs; newly generated flows always receive a `LOY-###` ID. Warnings are visible but do not hide package errors.

The Builder import action remains available for existing authoring workflows. The CLI is the simplest path when starting a package from a clean skeleton.
