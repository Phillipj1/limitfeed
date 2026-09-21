

Verification status

The React Native source was inspected, but the supplied project materials did not include:

package.json

package-lock.json

yarn.lock

pnpm-lock.yaml

app.json

Podfile

.nvmrc

Because the requested exact versions must come from those files, this document does not invent Node, npm, Expo, React Native, Xcode, Android Studio, JDK, CocoaPods, or dependency versions.

Prerequisites

Node

Not verifiable from the supplied project files.

Check the repository's package.json and .nvmrc when available.

node --version

Package manager

Not verifiable from the supplied project files.

Determine the repository's package manager from its lockfile:

package-lock.json  -> npm
yarn.lock          -> Yarn
pnpm-lock.yaml     -> pnpm

Do not delete or replace the repository's existing lockfile during normal setup.

Expo / React Native CLI

The source imports from react-native and uses an Expo-style project configuration in the surrounding development workflow, but the exact Expo/React Native versions were not supplied in the files available for this documentation.

Verify them from package.json before installing.

Watchman

Watchman is useful for React Native/Metro development on macOS. Its exact required version is not verifiable from the supplied source.

watchman --version

iOS

The exact Xcode and CocoaPods requirements are not verifiable because app.json and Podfile were not supplied.

Verify:

xcodebuild -version
pod --version

Android

The exact Android Studio, Android SDK, JDK, and Gradle requirements are not verifiable because the Android project metadata was not supplied.

Verify:

java -version
adb --version

Install

Once the repository's package manager has been verified, use the matching command.

npm

npm install

Yarn

yarn install

pnpm

pnpm install

Do not run all three. Use the package manager represented by the repository lockfile.

Run

The exact package.json scripts were not supplied, so the repository's canonical development command cannot be verified here.

If this is the Expo project used during development, inspect package.json and use its defined start script rather than inventing a script name.

Typical Expo projects expose a script through:

npm start

or an equivalent Yarn/pnpm command, but this is not asserted as a verified FrontApp Clean script until package.json is available.

iOS simulator

After starting the project's verified development server, use the project's documented iOS command.

The exact command is not verifiable without package.json/Expo metadata.

Android emulator

Start an Android emulator through Android Studio or the repository's configured tooling, then use the project's verified Android development command.

The exact command is not verifiable without package.json and Android project metadata.

Physical device via Expo Go

If the project is configured for Expo Go, install Expo Go on the device and start the project's development server using the verified package script.

The device must be able to reach the development machine over the selected development connection.

The exact Expo SDK compatibility cannot be documented until package.json/app.json is supplied.

Web

Web support is not verified from the supplied project files. Do not assume the app's React Native components are configured for web until the project scripts and Expo configuration are inspected.

Environment variables and configuration

No environment-variable reads are present in the supplied App.tsx. The UI does not read an API URL, token, or other runtime environment variable.

The following values are currently hardcoded in the UI:

Balanced Mode
Moderate
Limited
Blocked
147
83
25
85
63
v1.0.4
Just Now
CURRENT
10:00 PM → 7:00 AM

Missing environment variables therefore do not affect the behavior documented in App.tsx.

First-launch verification

A successful launch should render FrontApp Clean with:

Dashboard selected.

Settings available as the second tab.

The exposure-profile card.

Filter-impact metrics.

Platform chips beginning with Instagram selected.

Format filters and topic controls.

Discovery controls.

Custom Rules Engine.

Filter-database status.

The initial platform configuration is created by createDefault().

Package scripts

Not verifiable. package.json was not supplied, so a truthful script table cannot be produced.

When package.json is available, document every entry under:

{
  "scripts": {}
}

with its exact command and intended use.

Release/build commands

Not verifiable. No package.json, native build configuration, or release configuration was supplied.

Do not treat a generic Expo/EAS command as a project-specific release command until the repository configuration confirms it.