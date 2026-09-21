Architecture

1. Scope

FrontApp Clean is currently a UI prototype implemented as a single React Native root component. The supplied source does not show a separate navigation library, API client, persistence layer, database, native filtering engine, or network service.

The architecture is therefore primarily:

User interaction
      |
      v
App component event handler
      |
      v
React state
      |
      v
render
      |
      v
Dashboard / Settings UI

2. File/component map

The verified source currently centers on:

App.tsx
└── App()
    ├── state
    ├── toggle()
    ├── cycle()
    ├── Badge()
    ├── custom-rule handlers
    ├── Dashboard JSX
    ├── Settings JSX
    └── StyleSheet.create(...)

App.tsx

Responsibilities:

Defines Platform, Limit, and Topic types.

Defines the Config interface.

Creates default per-platform configuration with createDefault().

Owns all React state.

Defines the filter event handlers.

Renders Dashboard and Settings.

Defines the Badge component.

Defines the complete style system through StyleSheet.create.

There is currently one root component: App. The UI has not yet been split into independently reusable screen/card components.

The project-level source inventory supplied for this documentation did not contain additional verified source modules. Do not infer the existence of services or native modules that are not present.

3. Type model

Platform

type Platform =
  | 'instagram'
  | 'tiktok'
  | 'youtube'
  | 'facebook';

This controls which platform configuration is selected.

Limit

type Limit = 'ALLOW' | 'LIMIT' | 'BLOCK';

This is the three-state topic/custom-rule action model.

Topic

type Topic =
  | 'newsEvents'
  | 'politics'
  | 'gambling'
  | 'technology'
  | 'gaming';

Config

interface Config {
  blockReels: boolean;
  blockShorts: boolean;
  blockTikTokFeed: boolean;
  blockSnapchatMedia: boolean;
  infiniteFeed: boolean;
  blockDMs: boolean;
  scheduleFilters: boolean;

  newsEvents: Limit;
  politics: Limit;
  gambling: Limit;
  technology: Limit;
  gaming: Limit;
}

A Config contains both boolean format/discovery controls and three-state topic controls.

4. State model

The root component owns all state.

State

Type

Initial value

Read by

Written by

tab

'dashboard' | 'settings'

'dashboard'

top navigation and conditional render

Dashboard/Settings buttons

platform

Platform

'instagram'

cur, platform-chip styling

platform chip handler

override

boolean

false

exposure-profile button label/style

temporary-override button

strictness

'Gentle' | 'Balanced' | 'Strict'

'Balanced'

Settings selector

strictness buttons

customRuleState

Limit

'LIMIT'

new custom-rule action selector

LIMIT/BLOCK selector

configs

Record<Platform, Config>

four createDefault() configs

cur, filter controls

toggle() and cycle()

customRuleInput

string

''

custom-rule TextInput

setCustomRuleInput

customRules

{ keyword: string; action: 'LIMIT' | 'BLOCK' }[]

[]

custom-rule list

add/edit/remove custom-rule handlers

cur is derived state:

const cur = configs[platform];

It is not a separate useState value.

5. Why configs is a Record<Platform, Config>

The configuration is stored as:

const [configs, setConfigs] =
  useState<Record<Platform, Config>>({
    instagram: createDefault(),
    tiktok: createDefault(),
    youtube: createDefault(),
    facebook: createDefault(),
  });

This means each platform owns a separate Config object.

The selected platform is used as the lookup key:

const cur = configs[platform];

When toggle() or cycle() writes a value, it preserves the other platform configurations and replaces only the selected platform's entry:

setConfigs((p) => ({
  ...p,
  [platform]: {
    ...p[platform],
    [key]: nextValue,
  },
}));

This makes a Reels toggle on Instagram independent from the corresponding value on TikTok, YouTube, or Facebook.

The createDefault() values are initially identical for all four platforms, but they are separate objects in the configs record.

6. Navigation

There is no navigation library in the supplied component.

The header renders two buttons:

Dashboard
Settings

They write to:

setTab('dashboard')
setTab('settings')

The body uses a conditional:

{tab === 'dashboard' ? (
  <View>
    ...
  </View>
) : (
  <View>
    ...
  </View>
)}

Dashboard

The Dashboard renders:

Exposure Profile

Today's Filter Impact

Connected Platforms

Format Filters

Content Topics

Discovery & Interactivity

Schedule Filters

Custom Rules Engine

Filter Database Status

Settings

The Settings view renders:

Global Policy Matrix

Filtering Strictness

Rule database status

There is no route stack or screen transition.

7. Per-platform overrides

The platform selector renders:

['instagram', 'tiktok', 'youtube', 'facebook']

Selecting a chip calls:

setPlatform(p)

That changes platform, which changes:

const cur = configs[platform];

All controls that use cur therefore begin reading/writing the newly selected platform's configuration.

For example:

<Switch
  value={cur.blockReels}
  onValueChange={() => toggle('blockReels')}
/>

After switching from Instagram to TikTok, that switch reads TikTok's blockReels value.

Important distinction: strictness is not global policy logic

The UI describes the Settings selector as global filtering strictness, but the code does not connect strictness to configs, toggle(), cycle(), or createDefault().

Therefore:

setStrictness(...)

changes only the Settings selector's selected visual state.

It does not automatically change per-platform filters.

Likewise, the Dashboard text saying global rules apply is display text; there is no separate global-config object in the supplied component.

8. Three-state filter model

Topic values use:

ALLOW
LIMIT
BLOCK

The Badge component maps these values to visual styles.

The cycle order is explicitly:

const order: Limit[] = [
  'ALLOW',
  'LIMIT',
  'BLOCK',
];

cycle() finds the current value and advances one position, wrapping back to ALLOW.

Therefore the interaction is:

ALLOW -> LIMIT -> BLOCK -> ALLOW

The code does not attach independent semantics such as network blocking or content classification to these labels. They are configuration values in the UI prototype.

9. Custom Rules Engine

A custom rule has this shape:

{
  keyword: string;
  action: 'LIMIT' | 'BLOCK';
}

Add lifecycle

The user types into the TextInput.

onChangeText writes to customRuleInput.

The user selects LIMIT or BLOCK.

customRuleState stores that selection.

The user presses +.

addCustomRule() trims the input.

Empty input is ignored.

A new rule is appended to customRules.

customRuleInput is cleared.

React re-renders the rule list.

The relevant identifiers are:

customRuleInput
customRuleState
customRules
addCustomRule

Editing a saved rule

The current UI presents saved-rule action controls. The action handler updates the matching array element rather than creating a new rule.

Conceptually:

saved rule
   |
   +-- LIMIT -> update action to LIMIT
   |
   +-- BLOCK -> update action to BLOCK

Removing a saved rule

The saved-rule remove control removes the selected array element.

Index-based identity

The saved-rule UI uses the rule's array index as the operational identity for edit/remove handlers. This is simple for a local prototype, but it is not a stable persistent identifier.

If rules are eventually persisted or synchronized, a stable ruleId should replace index-based identity.

10. Data-flow walkthroughs

A. Block Reels toggle

User taps Block Reels
        |
        v
onValueChange={() => toggle('blockReels')}
        |
        v
toggle('blockReels')
        |
        v
setConfigs(...)
        |
        v
configs[platform].blockReels is inverted
        |
        v
cur = configs[platform]
        |
        v
Switch receives new cur.blockReels
        |
        v
UI re-renders

Mermaid:

flowchart TD
    A[User taps Block Reels] --> B[onValueChange]
    B --> C[toggle blockReels]
    C --> D[setConfigs]
    D --> E[Update configs for selected platform]
    E --> F[cur = configs[platform]]
    F --> G[Switch re-renders]

B. Cycling Politics to BLOCK

Starting from LIMIT:

User taps Politics
        |
        v
onPress={() => cycle('politics')}
        |
        v
cycle('politics')
        |
        v
order = ALLOW, LIMIT, BLOCK
        |
        v
LIMIT -> BLOCK
        |
        v
setConfigs(...)
        |
        v
cur.politics becomes BLOCK
        |
        v
Badge receives BLOCK

The visible badge changes to the BLOCK styling.

C. Adding a custom rule

User types "crypto"
        |
        v
setCustomRuleInput("crypto")
        |
        v
User selects LIMIT
        |
        v
setCustomRuleState("LIMIT")
        |
        v
User taps +
        |
        v
addCustomRule()
        |
        v
trim input
        |
        v
append { keyword: "crypto", action: "LIMIT" }
        |
        v
clear customRuleInput
        |
        v
custom rule list re-renders

D. Switching Instagram to TikTok

User taps TIKTOK
        |
        v
setPlatform('tiktok')
        |
        v
platform becomes 'tiktok'
        |
        v
cur becomes configs.tiktok
        |
        v
all controls using cur read TikTok's Config
        |
        v
UI re-renders

The configurations for Instagram and TikTok remain separate.

11. Persistence

The supplied App.tsx keeps state entirely in React memory.

There is no visible:

AsyncStorage
SQLite
SecureStore
REST API
GraphQL client
file persistence

used by this component.

Consequently, changing filters or custom rules does not create persistent application data through App.tsx. A reload/restart recreates the initial state.

Where persistence would be added

Persistence should be introduced around the state model rather than inside individual JSX controls.

The main candidates are:

configs
customRules
strictness
possibly override state, if its semantics become persistent

A persistence layer could load initial state before rendering and save changes from the corresponding state handlers.

12. Mock versus real behavior

UI feature

Current implementation

Status

Dashboard/Settings switch

React tab state

Real interactive UI

Platform selection

React platform state

Real interactive UI

Per-platform boolean filters

configs + toggle()

Real interactive UI

Topic cycling

configs + cycle()

Real interactive UI

ALLOW/LIMIT/BLOCK badges

Derived from current Config

Real interactive UI

Custom rule input

customRuleInput

Real interactive UI

New rule action selector

customRuleState

Real interactive UI

Add custom rule

addCustomRule()

Real interactive UI

Saved-rule action editing

Local array update

Real interactive UI

Saved-rule removal

Local array update

Real interactive UI

Exposure profile summary

Literal display strings

Hardcoded

Today's Filter Impact metrics

147, 83, 25 literals

Hardcoded

Politics/Shorts chart values

85, 63, fixed widths

Hardcoded

Balanced Mode

Literal text

Hardcoded

Moderate / Limited / Blocked summary

Literal text

Hardcoded

Temporary Override

Local visual state

Partial/mock behavior

Schedule toggle

Stored in Config

Real local toggle

Nighttime Hard Lockdown row

Fixed text

Placeholder/detail UI

Filtering Strictness

Local selector state

Interactive, but not wired to filtering

Filter database version

v1.0.4 literal

Hardcoded

CURRENT sync status

Literal text

Hardcoded

Rule database synchronization

No sync implementation in App.tsx

Not wired

Backend/native filtering

Not present in App.tsx

Not wired

13. Styling

All styling is contained in:

const s = StyleSheet.create({
  ...
});

The naming convention is short semantic identifiers grouped by UI area.

Examples:

safe
hdr
nav
btn
card
prof
metRow
pCrd
sRow
scheduleBox
ruleSelect
syncCard

Main visual tokens in use

The source repeatedly uses these colors:

#FFFFFF  white surfaces
#F9FAFB  app background
#F8FAFC  secondary surfaces
#E5E7EB  borders
#E2E8F0  muted borders/backgrounds
#1E293B  dark profile/settings selection
#2563EB  primary blue
#334155  dark slate text
#475569  secondary text
#64748B  muted text
#94A3B8  subtle text
#FEF08A  LIMIT background
#713F12  LIMIT text
#FDE8E8  BLOCK background
#9B1C1C  BLOCK text
#22C55E  current/sync indicator
#EF4444  red metric
#EAB308  yellow metric

There is no centralized theme/token object. To change the theme globally, the current approach is to edit the repeated values inside StyleSheet.create(...) and the inline color values in Badge.

14. Component structure

The current structure is intentionally simple:

flowchart TD
    App[App root component]
    App --> Header[Header + Dashboard/Settings buttons]
    App --> Scroll[Root ScrollView]
    Scroll --> Dashboard[Dashboard branch]
    Scroll --> Settings[Settings branch]
    Dashboard --> Profile[Exposure Profile]
    Dashboard --> Metrics[Filter Impact]
    Dashboard --> Platforms[Platform selector]
    Dashboard --> Filters[Format + Topic + Discovery]
    Dashboard --> Schedule[Schedule controls]
    Dashboard --> Rules[Custom Rules Engine]
    Dashboard --> Sync[Filter Database Status]
    Settings --> Matrix[Global Policy Matrix]
    Settings --> Strict[Strictness selector]
    Settings --> GlobalStatus[Rule database status]

15. Known gaps / TODO

Based on the supplied source:

No persistence. All configuration and custom-rule state is in memory.

No backend/API connection. The UI does not load or save configuration remotely.

No native filtering implementation in App.tsx. The controls currently represent configuration state only.

Strictness is unwired. strictness changes the selected Settings control but does not alter configs.

Temporary Override is incomplete. It changes local UI state/label but has no timer or filtering effect.

Schedule details are incomplete. The toggle works locally, but the displayed 10:00 PM → 7:00 AM row is fixed and has no editor/action in the supplied source.

Dashboard metrics are hardcoded. They are not calculated from real filtering events.

Dashboard category bars are hardcoded. They do not reflect current Config values.

Sync status/version is hardcoded. There is no rule-database update mechanism in the React component.

Custom-rule identity is index-based. A stable rule ID is needed for durable storage/synchronization.

The root component is large. Dashboard sections, Settings, custom rules, and styling all live in App.tsx.

No centralized theme. Color values are repeated rather than represented as shared tokens.

Platform scope is currently fixed. Platform contains four platforms and is not data-driven.

Some controls describe behavior more broadly than the code implements. UI text such as global rules, filtering impact, synchronization, and scheduled lockdown should not be interpreted as proof of an underlying filtering service.

16. Recommended next architectural boundary

When the prototype moves beyond local UI behavior, a natural separation is:

App.tsx
  |
  +-- DashboardScreen
  +-- SettingsScreen
  +-- CustomRules
  +-- PlatformSelector
  |
  +-- state/config store
  |
  +-- persistence adapter
  |
  +-- filtering/native integration
  |
  +-- optional rule-sync service

The current code does not implement these modules; this is a structural direction for future work, not a description of existing code.