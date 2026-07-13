# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Build and start the app in iOS

   ```bash
   npm run ios
   ```

## This repo

This repo was created to showcase a problem coming from Heap when interacting with the very popular library for React Native Gesture Handling https://docs.swmansion.com/react-native-gesture-handler/

We upgraded to Expo 56 and found issues. After investigation a bit more it came down
to @heap/heap-react-native-autocapture being the place where things broke down. The stack traces confirms it once you comment it out in your `babel.config.js`.

This is repo is the smallest reproduction step.

Additionaly context, we upgraded `"react-native-gesture-handler": "2.30.0"`, to `"react-native-gesture-handler": "2.31.1"`.

We have not yet been able to able to pinpoint exactly what is causing it but is does seems like a type mismatch happening.

### How to reproduce the crash?

1. Install the app and run it on your simulator/emulator
2. Notice the app runs perfectly.
3. Open the `./babel.configs.js`
4. Uncomment out the `plugins.push("@heap/heap-react-native-autocapture");`
5. Clear the metro cache `npm run start -- --clear`
6. Open the app
7. Notice the crash

This setup is a very common one. It was created from an expo template. The gesture handler was added as per the docs https://docs.swmansion.com/react-native-gesture-handler/docs/fundamentals/installation
