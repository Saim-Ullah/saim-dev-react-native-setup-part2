# Assignment 2 - React Native Sign Up & Login App
Name: Saim Ullah
ID: (apni student ID yahan likhein)

## Overview

An Expo (JavaScript) React Native app made of a Sign Up screen and a Login screen.

- Several users can sign up. Accounts live in a `useState` array, so everything is erased when the app reloads.
- Login compares the typed email and password with the registered accounts.
- Form validation: all fields required, valid email format, a real date of birth (DD/MM/YYYY), phone number with 10 to 15 digits, password of 6+ characters, and no repeated email.
- Two reusable components: `CustomInput` and `CustomButton`.
- Screen switching is done with conditional rendering (no navigation library, no state management library).
- The Google, Facebook and Forgot Password buttons just show an alert.

## Folder layout

```
App.js
src/components/CustomInput.js
src/components/CustomButton.js
src/screens/SignUpScreen.js
src/screens/LoginScreen.js
```

## Running the app

1. Install Node.js (LTS version).
2. Open the project folder and install packages:
   ```
   npm install
   ```
3. Start the dev server:
   ```
   npx expo start
   ```
4. Scan the QR code using Expo Go on your phone, or press `a` to launch an Android emulator.

> **Windows note:** `npx expo start` breaks if the folder path contains `&`. Run `npm start` instead, or move the project to a path without `&`.
