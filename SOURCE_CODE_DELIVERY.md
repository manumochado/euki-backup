# Source Code Delivery — Euki

## Step 1: Repository Structure

When cloning this repository, you will find the following organization at the root (`root`):

root/
  app-reactive/      # Main React Native application
  native/
    ios/             # Native iOS application
    android/         # Native Android application

- **app-reactive/** → contains the application developed in React Native.  
- **native/ios/** → contains the native iOS application.  
- **native/android/** → contains the native Android application.  

This structure centralizes in a single repository the hybrid React Native app along with both native applications.

## Step 2: Android Workflow

The workflow for integrating React Native features into the native Android project is as follows:

1. Develop the feature in the React Native app (`app-reactive/`).
2. Generate the Android bundle with the command:
   npx react-native bundle \
     --platform android \
     --dev false \
     --entry-file index.js \
     --bundle-output ./native/android/app/src/main/assets/index.android.bundle \
     --assets-dest ./native/android/app/src/main/res/
3. Replace the existing `index.android.bundle` file inside:
   native/android/app/src/main/assets/index.android.bundle
4. Copy any newly added assets (images, fonts, etc.) into their corresponding directories under:
   native/android/app/src/main/res/

This ensures that the latest React Native features and assets are properly integrated into the native Android project.

## Step 3: iOS Workflow

For the native iOS project, the integration of React Native features must be done **using Xcode** to ensure files are added to the project and included in the build.

1) Develop the feature in the React Native app (`app-reactive/`).

2) Generate the iOS bundle from the React Native project:
   Run: npx react-native bundle --platform ios --dev false --entry-file index.js --bundle-output ./native/ios/main.jsbundle --assets-dest ./native/ios

3) Add/replace the JavaScript bundle in Xcode:
   - Open the native iOS project in Xcode (the one under `native/ios/`).
   - In the Project Navigator, choose a folder in your app target (e.g., the app root group).
   - Drag `native/ios/main.jsbundle` from Finder into Xcode.
   - In the import dialog, check **Copy items if needed** and ensure your **App Target** is selected (Target Membership).
   - Confirm that `main.jsbundle` appears under **Build Phases → Copy Bundle Resources** for your app target (if not, add it).

4) Add new assets in Xcode:
   - For images: drag the new image folders or files generated under `native/ios/` (or better, place them inside an Asset Catalog in `Images.xcassets`) into Xcode with **Copy items if needed** checked and the **App Target** selected.
   - For fonts: drag the `.ttf/.otf` files into Xcode with **Copy items if needed**, enable **Target Membership**, and add each font name to **Info.plist → UIAppFonts**.
   - Verify all assets are listed under **Build Phases → Copy Bundle Resources**.

5) Ensure the app loads the bundled JS in Release:
   - The app should resolve the bundle from the main bundle at runtime. If you have custom logic, confirm your bundle URL points to the embedded file (e.g., `main.jsbundle`) for Release and does not rely on the Metro dev server.
   - In Debug, you may still use the dev server; in Release, it must read from the embedded `main.jsbundle`.

6) Build and validate:
   - Clean build folder in Xcode (Product → Clean Build Folder).
   - Build for the desired scheme (Debug/Release) and run on device/simulator.
   - Verify the new features and assets are present in the app.

## Step 4: Dependencies

Any dependency added in the React Native project must also be installed in the native projects:

1. Install the dependency in `app-reactive/` using `npm` or `yarn`.
2. Run `pod install` inside `native/ios/` to apply it to the iOS project.
3. Verify it is linked correctly in the Android Gradle files under `native/android/`.
4. Always use versions compatible with the native Android and iOS platforms.

## Step 5: Environments

This project does not manage backend environments (e.g., staging, production).  
Our responsibility is focused on maintaining the **frontend code** of the applications (React Native, Android, and iOS).

- A **local database** was added to handle postal codes inside the apps.  
- All other data is consumed from an **external API** managed outside of this project.  

## Step 6: Setups

General setup instructions are documented in the **README** file at the root of the repository.  
The workflow involves three applications:

- The **React Native app** (`app-reactive/`).  
- The **native Android app** (`native/android/`).  
- The **native iOS app** (`native/ios/`).  

When incorporating new changes, all three must be built and tested to ensure alignment across platforms.  
The setups are **standard for each platform**, with no special configuration required beyond the usual installation steps.  

The long-term goal of the project is to **progressively replace the native Android and iOS apps with the React Native app** as the single codebase. The entire **Info section** of both native apps has already been fully migrated to React Native, representing the first milestone in this transition.  

## Step 7: Deployment

There is no automated deployment pipeline.  
To create production builds:

- **Android**: open `native/android/` in Android Studio or run  
  `./gradlew assembleRelease`  
  The signed APK/AAB must be generated with the appropriate keystore (not included in this repository).  

- **iOS**: open `native/ios/` in Xcode, select the target scheme, set build configuration to *Release*, and build/archive the project.  
  Distribution profiles and certificates are required (not included in this repository).

## Step 8: Known Issues

- Some warnings may appear during build in Android Studio (do not affect runtime).  
- Running the iOS project may require a clean `pod install` if dependencies are updated.  
- Initial load time in Debug is slower due to Metro bundler.

## Step 9: Unfinished / Not Working

- Automated test suites (unit/integration) were not implemented.  
- CI/CD deployment scripts were not included.  

