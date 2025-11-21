import { initializeApp, getApps } from 'firebase/app'
import { getAuth, initializeAuth } from 'firebase/auth'
import type { Auth } from 'firebase/auth'
// `firebase/auth/react-native` doesn't always resolve statically in some setups
// so require it dynamically. This avoids build-time resolution errors in web envs.
let getReactNativePersistence: any = undefined
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  getReactNativePersistence = require('firebase/auth/react-native').getReactNativePersistence
} catch (e) {
  getReactNativePersistence = undefined
}
import AsyncStorage from '@react-native-async-storage/async-storage'
import { firebaseConfig } from '../firebase-config'

// Initialize or reuse existing app
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig)

// Try to initialize auth with React Native persistence (AsyncStorage).
// If initializeAuth fails (already initialized or environment), fall back to getAuth.
let auth: Auth
try {
  if (getReactNativePersistence) {
    // initializeAuth returns an Auth instance when available
    auth = initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) }) as Auth
  } else {
    // If react-native persistence helper isn't available, fallback to getAuth
    auth = getAuth(app)
  }
} catch (err) {
  // Fallback for web or if already initialized
  auth = getAuth(app)
}

export { app, auth }
