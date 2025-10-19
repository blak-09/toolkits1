import { auth, googleProvider } from './firebase-config.js';
import { signInWithPopup } from 'https://www.gstatic.com/firebasejs/9.6.1/firebase-auth.js';

// Attach handlers to existing Google buttons
function attachGoogleHandlers() {
  const googleButtons = document.querySelectorAll('.btn-social.google, .google-btn');
  googleButtons.forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      try {
        const result = await signInWithPopup(auth, googleProvider);
        const user = result.user;
        console.log('Google sign-in success:', user);
        // Save minimal user info locally
        try {
          localStorage.setItem('tn_isAuthenticated', '1');
          localStorage.setItem('tn_userEmail', user.email || '');
          localStorage.setItem('tn_userName', user.displayName || '');
          localStorage.setItem('tn_userPhoto', user.photoURL || '');
        } catch (err) {
          console.warn('localStorage save failed', err);
        }
        // Close modals if present
        const signInModal = document.getElementById('signInModal');
        const signUpModal = document.getElementById('signUpModal');
        if (signInModal) signInModal.style.display = 'none';
        if (signUpModal) signUpModal.style.display = 'none';
        // Redirect or refresh
        window.location.href = 'index.html';
      } catch (err) {
        console.error('Google sign-in error', err);
        alert('Google sign-in failed: ' + (err.message || err));
      }
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', attachGoogleHandlers);
} else {
  attachGoogleHandlers();
}

// Warn developer if firebase config appears to be placeholder values
try {
  if (!auth || typeof auth === 'undefined' || auth?.app?.options?.apiKey === 'YOUR_API_KEY') {
    console.warn('Firebase appears to be unconfigured. Please update `firebase-config.js` with your project credentials to enable Google authentication.');
  }
} catch (err) {
  console.warn('Unable to validate Firebase config', err);
}
