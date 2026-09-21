Troubleshooting

This guide separates failures that can be inferred from the React Native/Metro workflow from project-specific failures that require files not supplied with the source.

Metro cache issues

Symptom

Metro behaves as if old JavaScript is still loaded, changes do not appear, or the bundle becomes inconsistent after edits.

Cause

Metro's cache can contain transformed artifacts from an earlier source state.

Fix

Use the cache-clearing option supported by the project's installed Expo/Metro tooling. The exact package scripts were not supplied, so the repository-specific command is not asserted here.

For an Expo project, the commonly used command is:

npx expo start --clear

If the repository's tooling differs, use the command provided by its installed Expo/Metro version.

Port already in use

Symptom

Typical errors include:

EADDRINUSE

or a message that the development server port is already occupied.

Cause

Another process is listening on the selected development-server port.

Fix

Find the process using the port:

lsof -i :8081

Replace 8081 with the actual port reported by the bundler.

Stop the stale process or start the development server on another port using the project's supported command.

iOS Pod installation/build failures

Symptom

Errors during pod install, native dependency resolution, or an Xcode build.

Cause

Potential causes include incompatible CocoaPods/Xcode versions, stale Pods, or a dependency/native-project mismatch.

Fix

The exact iOS dependency versions are not verifiable because the Podfile was not supplied.

For a normal CocoaPods cleanup, after confirming the project's native setup:

cd ios
pod install

Do not change Pod versions blindly. Check Podfile, Podfile.lock, and the project's Expo/native configuration first.

Android SDK / emulator / Gradle failures

Symptom

Examples include:

SDK location not found

adb: command not found

or Gradle build failures.

Cause

Android SDK paths, emulator state, Java/JDK compatibility, or native dependency configuration may be incorrect.

Fix

Verify:

java -version
adb --version

Then verify the Android SDK configured in Android Studio and the project's expected JDK/Gradle versions.

Exact project requirements are not documented here because the Android project files were not supplied.

Node version mismatch

Symptom

Package installation or Metro fails with an engine/version error, or dependencies refuse to install.

Cause

The installed Node version does not satisfy the repository's declared requirement.

Fix

Check the repository's .nvmrc and package.json engines field.

node --version

The repository's required version cannot be stated accurately from the supplied source because .nvmrc and package.json were not supplied.

Unable to resolve module

Symptom

Metro reports an error similar to:

Unable to resolve module 'some-module'

Cause

Common causes are a missing dependency, an incomplete install, an incorrect import path, or a stale Metro cache.

Fix

First reinstall dependencies using the repository's actual lockfile/package manager:

npm install

Only use that command if the repository uses npm.

Then clear Metro's cache:

npx expo start --clear

For a specific missing package, verify that it is declared in package.json before installing it manually.

Device cannot reach the development server

Symptom

A physical device cannot load the development bundle even though the development server is running.

Cause

The device and development machine may not have a usable network path, or the selected LAN/tunnel/firewall configuration may prevent the connection.

Fix

Check:

1. The computer and device are on reachable networks.
2. The development server is listening on the expected interface.
3. The firewall permits the development-server port.
4. The selected Expo connection mode matches the network.

If LAN access is unavailable, use the project's supported tunnel mode if available.

TypeScript errors versus bundler-blocking errors

Bundler-blocking syntax error

Example:

Expected corresponding JSX closing tag for <View>.

This is a parser error. Babel cannot parse the source, so the bundle fails.

Fix the JSX structure first.

TypeScript configuration deprecation

The project previously showed:

Option 'moduleResolution=node10' is deprecated and will stop functioning in TypeScript 7.0.

The project's tsconfig.json was:

{
  "compilerOptions": {},
  "extends": "expo/tsconfig.base"
}

An explicit moduleResolution override was used to address the inherited deprecation:

{
  "compilerOptions": {
    "moduleResolution": "bundler"
  },
  "extends": "expo/tsconfig.base"
}

This is a TypeScript configuration issue rather than a JSX parser error.

Known source-level rough edges

Dashboard summary is not derived from filter state

The exposure-profile values are literal UI text:

Balanced Mode
Moderate
Limited
Blocked

Changing configs does not update these summary values.

Filter-impact metrics are hardcoded

The Dashboard displays:

147 Filtered
83 Hard Blocks
25 Limited

These are literal values in the component. No calculation or event counter is connected to them.

Category bars are hardcoded

The Dashboard displays Politics at 85 and Shorts at 63, with fixed bar widths. They are not calculated from the active configuration.

Schedule detail is incomplete

cur.scheduleFilters controls whether the Nighttime Hard Lockdown row is shown. The row itself has no visible handler in the supplied source, so tapping it does not implement a schedule editor.

Sync/version status is hardcoded

The UI says:

Filters updated: Just Now
Local rule database · v1.0.4
CURRENT

No synchronization request or database update is performed by App.tsx.

Strictness is not connected to configs

The Settings selector updates strictness, but the filter handlers do not read that state. Selecting Gentle, Balanced, or Strict therefore changes the selected control without recalculating the per-platform configuration.

Temporary Override is UI state only

override changes the label between Temporary Override and ⏸️ 15m Pause and changes its style. No timer or filtering behavior is wired to it.

Nuclear reset

Use this only after normal troubleshooting fails. Preserve the repository's intended lockfile; do not blindly delete it if reproducible installs are important.

1. Remove dependencies

rm -rf node_modules

2. Reinstall using the repository's package manager

npm:

npm install

Yarn:

yarn install

pnpm:

pnpm install

3. Clear Metro

npx expo start --clear

4. iOS Pods

Only if the repository contains an iOS native project:

cd ios
rm -rf Pods
pod install
cd ..

If the project uses a committed Podfile.lock, follow the repository's documented native dependency workflow rather than deleting lockfiles indiscriminately.

5. Restart the development server

Use the repository's verified development script from package.json.

If the reset does not fix the problem

Collect:

node --version
npm --version

and the first meaningful error from Metro/Xcode/Gradle. Do not troubleshoot from the final line of a long stack trace alone.