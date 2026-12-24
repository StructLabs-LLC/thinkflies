/**
 * Public web-app config of the Firebase project (safe to ship; access is controlled by Firestore rules + Auth).
 * Fill `appId` and `apiKey` from Firebase console → Project settings → Your apps → Web app.
 */
export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? 'AIzaSyCrOf0k_OViIgH_DrA7yk2azIxpHEt9mgg',
  authDomain: 'thinkflies.firebaseapp.com',
  projectId: 'thinkflies',
  storageBucket: 'thinkflies.firebasestorage.app',
  messagingSenderId: '229605783956',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? '1:229605783956:web:c754a21524ec69754ef781',
};
export const firebaseReady = Boolean(firebaseConfig.apiKey && firebaseConfig.appId);
