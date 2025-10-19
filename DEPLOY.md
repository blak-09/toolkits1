# Deploying TaskNext (static site)

This project can be deployed as a static site. Since the repository already uses Firebase for auth, Firebase Hosting is a natural choice and provides a URL quickly. Below are two recommended options: Firebase Hosting and Vercel/Netlify.

## Option A — Firebase Hosting (recommended)

1. Install the Firebase CLI (requires Node.js and npm):

```powershell
npm install -g firebase-tools
```

2. Login to Firebase from the CLI:

```powershell
firebase login
```

3. Initialize Hosting in this project (run in the project root where `index.html` is):

```powershell
firebase init hosting
```

- When asked, select your Firebase project or create a new one in the Firebase console.
- Set the public directory to `.` (the current folder) or `public` if you move files.
- Choose single-page app? `No` (unless you use client-side routing).

4. Deploy:

```powershell
firebase deploy --only hosting
```

After deploy, the CLI will print the site URL (e.g., https://your-project-id.web.app). Use that URL to test Google sign-in redirect URIs.

## Option B — Vercel or Netlify (quick alternative)

- Vercel: Install Vercel CLI and run `vercel` from the project folder. Or push repository to GitHub and import the repo on vercel.com and choose the root as the build folder.
- Netlify: Drag-and-drop the folder on netlify.com or use the Netlify CLI `netlify deploy --prod` after installing and logging in.

## Important notes for OAuth (Google, GitHub, Microsoft)

- For Google Sign-In to work in production you must configure OAuth consent and set your Authorized JavaScript origins and Authorized redirect URIs in Google Cloud Console and in Firebase Authentication provider settings.
- Example Authorized origin: `https://your-project-id.web.app`
- Example redirect URI (for Firebase popup flows usually not needed), but if you use redirect mode: `https://your-project-id.web.app/` or `https://your-project-id.web.app/signin.html`.

## Troubleshooting

- If the Google popup immediately closes or returns an error, check the browser console for `auth/invalid-api-key`, `auth/unauthorized-domain` or `auth/popup-blocked` and fix the corresponding issue in the Firebase Console / Google Cloud settings.
- If Firebase returns CORS/origin errors, confirm `authDomain` and Authorized JavaScript origins are configured correctly.

---

If you'd like, I can add `firebase.json` and `.firebaserc` placeholders now. Tell me your Firebase project id (or I can leave a placeholder that you replace).