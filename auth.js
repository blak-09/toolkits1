firebase deploy --only hostingimport { auth, googleProvider, githubProvider, microsoftProvider } from './firebase-config.js';
import { signInWithPopup, signOut } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-auth.js";

document.addEventListener('DOMContentLoaded', () => {
    const socialAuthButtons = document.querySelectorAll('.btn-social');
    
    socialAuthButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            let provider;
            if (button.classList.contains('google')) {
                provider = googleProvider;
            } else if (button.classList.contains('github')) {
                provider = githubProvider;
            } else if (button.classList.contains('microsoft')) {
                provider = microsoftProvider;
            }

            if (provider) {
                signInWithPopup(auth, provider)
                    .then((result) => {
                        // The signed-in user info.
                        const user = result.user;
                        console.log('Signed in user:', user);
                        // You can now redirect or update the UI
                        window.location.href = 'index.html'; // Or a dashboard page
                    }).catch((error) => {
                        // Handle Errors here.
                        const errorCode = error.code;
                        const errorMessage = error.message;
                        console.error('Authentication error:', errorCode, errorMessage);
                    });
            }
        });
    });
});

    }

    // Sign in with Google
    function signInWithGoogle() {
        if (!isFirebaseAvailable()) {
            fallbackSocialAuth('Google');
            return;
        }

        const auth = getAuth();
        let provider;
        
        if (window.googleAuthProvider) {
            provider = window.googleAuthProvider;
        } else {
            provider = new firebase.auth.GoogleAuthProvider();
            provider.addScope('email');
            provider.addScope('profile');
            provider.addScope('openid');
            
            if (window.googleOAuthConfig) {
                provider.setCustomParameters({
                    'client_id': window.googleOAuthConfig.clientId,
                    'redirect_uri': window.googleOAuthConfig.redirectUri
                });
            }
        }

        createToast('Redirecting to Google...', 1500);
        auth.signInWithPopup(provider)
            .then((result) => handleAuthSuccess(result.user, 'Google'))
            .catch(handleAuthError);
    }

    // Sign in with GitHub
    function signInWithGitHub() {
        if (!isFirebaseAvailable()) {
            fallbackSocialAuth('GitHub');
            return;
        }

        const auth = getAuth();
        const provider = new firebase.auth.GithubAuthProvider();
        provider.addScope('user:email');

        createToast('Redirecting to GitHub...', 1500);
        auth.signInWithPopup(provider)
            .then((result) => handleAuthSuccess(result.user, 'GitHub'))
            .catch(handleAuthError);
    }

    // Sign in with Microsoft
    function signInWithMicrosoft() {
        if (!isFirebaseAvailable()) {
            fallbackSocialAuth('Microsoft');
            return;
        }

        const auth = getAuth();
        const provider = new firebase.auth.OAuthProvider('microsoft.com');

        createToast('Redirecting to Microsoft...', 1500);
        auth.signInWithPopup(provider)
            .then((result) => handleAuthSuccess(result.user, 'Microsoft'))
            .catch(handleAuthError);
    }

    // Fallback for social auth when Firebase is not configured
    function fallbackSocialAuth(providerName) {
        createToast('Redirecting to ' + providerName + '...', 1400);
        setTimeout(() => {
            try {
                localStorage.setItem('tn_isAuthenticated', '1');
                localStorage.setItem('tn_authProvider', providerName);
                localStorage.setItem('tn_userEmail', 'demo@' + providerName.toLowerCase() + '.com');
            } catch (err) {}
            window.location.href = 'index.html';
        }, 800);
    }

    // Setup sign-in form
    function setupSignInForm() {
        const form = document.getElementById('signinForm');
        if (!form) return;

        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const emailEl = form.querySelector('input[type="email"]');
            const passwordEl = document.getElementById('password');
            const email = emailEl?.value?.trim() || '';
            const password = passwordEl?.value || '';

            // Validation
            if (!/.+@.+\..+/.test(email)) {
                createToast('Please enter a valid email address', 2200, 'error');
                emailEl?.focus();
                return;
            }
            if (password.length < 6) {
                createToast('Password must be at least 6 characters', 2200, 'error');
                passwordEl?.focus();
                return;
            }

            // Disable submit button
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Signing in...';
            }

            if (isFirebaseAvailable()) {
                const auth = getAuth();
                auth.signInWithEmailAndPassword(email, password)
                    .then((userCredential) => handleAuthSuccess(userCredential.user, 'email'))
                    .catch((error) => {
                        handleAuthError(error);
                        if (submitBtn) {
                            submitBtn.disabled = false;
                            submitBtn.textContent = 'Sign In';
                        }
                    });
            } else {
                // Fallback without Firebase
                createToast('Signing you in...', 1200);
                setTimeout(() => {
                    saveUserToStorage({ email, displayName: email.split('@')[0] }, 'email');
                    window.location.href = 'index.html';
                }, 900);
            }
        });
    }

    // Setup sign-up form
    function setupSignUpForm() {
        const form = document.getElementById('signupForm');
        if (!form) return;

        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const nameEl = form.querySelector('input[name="fullName"]');
            const emailEl = form.querySelector('input[type="email"]');
            const passEl = document.getElementById('signupPassword');
            const confirmEl = document.getElementById('signupConfirm');

            const name = nameEl?.value?.trim() || '';
            const email = emailEl?.value?.trim() || '';
            const password = passEl?.value || '';
            const confirm = confirmEl?.value || '';

            // Validation
            if (!name) {
                createToast('Please enter your full name', 2000, 'error');
                nameEl?.focus();
                return;
            }
            if (!/.+@.+\..+/.test(email)) {
                createToast('Please enter a valid email address', 2200, 'error');
                emailEl?.focus();
                return;
            }
            if (password.length < 6) {
                createToast('Password must be at least 6 characters', 2200, 'error');
                passEl?.focus();
                return;
            }
            if (password !== confirm) {
                createToast('Passwords do not match', 2200, 'error');
                confirmEl?.focus();
                return;
            }

            // Disable submit button
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Creating account...';
            }

            if (isFirebaseAvailable()) {
                const auth = getAuth();
                auth.createUserWithEmailAndPassword(email, password)
                    .then((userCredential) => {
                        return userCredential.user.updateProfile({
                            displayName: name
                        }).then(() => userCredential.user);
                    })
                    .then((user) => {
                        createToast('Account created successfully!', 2000, 'success');
                        handleAuthSuccess(user, 'email');
                    })
                    .catch((error) => {
                        handleAuthError(error);
                        if (submitBtn) {
                            submitBtn.disabled = false;
                            submitBtn.textContent = 'Create Account';
                        }
                    });
            } else {
                // Fallback without Firebase
                createToast('Creating your account...', 1200);
                setTimeout(() => {
                    saveUserToStorage({ 
                        email, 
                        displayName: name,
                        uid: 'local_' + Date.now()
                    }, 'email');
                    window.location.href = 'index.html';
                }, 900);
            }
        });
    }

    // Setup social authentication buttons
    function setupSocialButtons() {
        // Google
        const googleBtns = document.querySelectorAll('.google-btn, .btn-social.google');
        googleBtns.forEach(btn => {
            btn.addEventListener('click', signInWithGoogle);
        });

        // GitHub
        const githubBtns = document.querySelectorAll('.github-btn, .btn-social.github');
        githubBtns.forEach(btn => {
            btn.addEventListener('click', signInWithGitHub);
        });

        // Microsoft
        const microsoftBtns = document.querySelectorAll('.microsoft-btn, .btn-social.microsoft');
        microsoftBtns.forEach(btn => {
            btn.addEventListener('click', signInWithMicrosoft);
        });
    }

    // Sign out function (accessible globally)
    window.signOut = function() {
        if (isFirebaseAvailable()) {
            const auth = getAuth();
            auth.signOut().then(() => {
                localStorage.clear();
                createToast('Signed out successfully', 2000, 'success');
                setTimeout(() => {
                    window.location.href = 'signin.html';
                }, 1000);
            }).catch((error) => {
                console.error('Sign out error:', error);
            });
        } else {
            localStorage.clear();
            createToast('Signed out successfully', 2000, 'success');
            setTimeout(() => {
                window.location.href = 'signin.html';
            }, 1000);
        }
    };

    // Initialize authentication
    function initAuth() {
        setupSignInForm();
        setupSignUpForm();
        setupSocialButtons();

        // Check if Firebase is available and warn if not configured
        if (!isFirebaseAvailable()) {
            console.warn('Firebase not configured. Using fallback authentication (localStorage only).');
            console.info('To enable real authentication, configure Firebase in firebase-config.js');
        }
    }

    // Run initialization
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAuth);
    } else {
        initAuth();
    }
})();