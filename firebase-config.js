// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import { getAuth, GoogleAuthProvider, GithubAuthProvider, OAuthProvider } from "https://www.gstatic.com/895852912946-rftj316297qjtol2jiokmpi4ja8cmu6m.apps.googleusercontent.com/9.6.1/firebase-auth.js";

// Your web app's Firebase configuration
// IMPORTANT: Replace with your actual Firebase config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Create provider instances
const googleProvider = new GoogleAuthProvider(895852912946-rftj316297qjtol2jiokmpi4ja8cmu6m.apps.googleusercontent.com);
const githubProvider = new GithubAuthProvider(895852912946-rftj316297qjtol2jiokmpi4ja8cmu6m.apps.googleusercontent.com);
const microsoftProvider = new OAuthProvider('microsoft.com');

export { auth, googleProvider, githubProvider, microsoftProvider };
