# Loyalty gallery integration

Serve `index.html` over HTTP on the same origin as the proposal. Set `?selection=../../../proposals/demo/loyalty-selection.json` to load the demo. The selection URL is relative to the section document. Omitting it loads the four-type standalone sample in `selection.json`.

Provide ordered `programs` with an `id`, `name` and nested `flows`. Each flow has an `id`, pinned `version` and `metadata` URL relative to the selection file. A flow selected by multiple programs appears once in first-seen order. For explicit gallery ordering, provide a top-level `flows` array with a list of program IDs on each flow, as in the standalone sample. Optional heading, description, introduction and strategy steps customize the consulting narrative. The section derives its eyebrow number from the master's enabled section order.

Each selected package provides `metadata.json` with `id`, `name`, `version`, `type`, `status`, `scope`, `description`, `programs`, `html`, and `assets`. Declare shared styles or scripts in `dependencies`. Supported types are `Static Image`, `Motion`, `Code-based`, and `Mobile Journey`. The gallery checks the configured ID and version, then loads the metadata-relative HTML in its own same-origin iframe. Keep the document body at its natural content height with zero margin and wrap the whole flow in an article or main. Package assets resolve against the package document.

The gallery supplies numbering, filters, a fullscreen button, media pausing and a single whole-card viewer. The iframe stays in place when the viewer opens. The viewer sets `data-flow-expanded` on the flow document's root for optional zoom or pan controls. An embedded flow may request the viewer with `parent.postMessage({type: 'cnv:flow-expand'}, location.origin)`. Prefer the gallery's button to keep one visible control.

The demo's `printSrc` is `library/sections/loyalty/print.html`, containing only LOY-001 at 1.0.0. The standalone sample adds three draft packages under `samples/` with independent simulation balances. Its matching `printSrc` is `library/sections/loyalty/sample-print.html`. Provide a matching static edition when changing selections.
