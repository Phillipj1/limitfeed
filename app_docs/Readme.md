This App a React Native/Expo prototype for configuring personal content-exposure rules across connected social platforms. The current implementation is a single root React component with in-memory state and no persistence or native filtering backend wired into the UI.

Current project structure

.
├── App.tsx
├── docs/
│   ├── ARCHITECTURE.md
│   ├── SETUP.md
│   └── TROUBLESHOOTING.md
└── <Expo/React Native project metadata>

App.tsx currently contains the root component, state model, event handlers, rendered Dashboard/Settings UI, and the complete StyleSheet.

Source-verification note: The supplied source material available for this documentation included App.tsx/render snapshots, but did not include the project's package.json, lockfile, app.json, Podfile, or .nvmrc. Those files are required to verify exact dependency/tool versions and release scripts. The setup documentation therefore does not invent versions or commands that were not verifiable.

UI overview

The root screen contains:

A Dashboard / Settings tab switch.

An exposure-profile summary.

Filter-impact metrics and category bars.

Platform chips for Instagram, TikTok, YouTube, and Facebook.

Per-platform format filters, topic filters, discovery controls, and schedule controls.

A Custom Rules Engine.

A filter-database status card.

A Settings screen with the Gentle / Balanced / Strict selector.

Documentation

Setup — installation and development workflow.

Troubleshooting — common development failures and fixes.

Architecture — state, rendering, data flow, persistence, and known gaps.

Verification boundary

This documentation describes behavior that is visible in the supplied React Native source. Values explicitly hardcoded in the UI are called out as such. Project-level installation details that require files not supplied with the source are marked as unverified rather than guessed.