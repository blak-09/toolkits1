// Bundle Store JavaScript

// Bundle packages data
const bundlePackages = [
    {
        id: 1,
        name: "Starter Pack",
        description: "Perfect for individuals getting started with AI",
        icon: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        iconSvg: '<path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>',
        monthlyPrice: 49,
        annualPrice: 39,
        originalPrice: 85,
        savings: 42,
        features: [
            "ChatGPT Plus - AI Assistant",
            "Grammarly Premium - Writing",
            "Canva Pro - Design",
            "Notion AI - Productivity",
            "Email Support"
        ],
        badge: null
    },
    {
        id: 2,
        name: "Creator Pack",
        description: "Everything creators need to produce amazing content",
        icon: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        iconSvg: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>',
        monthlyPrice: 99,
        annualPrice: 79,
        originalPrice: 165,
        savings: 40,
        features: [
            "Everything in Starter, plus:",
            "Midjourney Pro - AI Images",
            "Runway ML - Video Editing",
            "ElevenLabs - Voice Synthesis",
            "Descript - Audio Editing",
            "Jasper AI - Content Writing",
            "Priority Support"
        ],
        badge: "featured"
    },
    {
        id: 3,
        name: "Business Pack",
        description: "Complete AI solution for teams and enterprises",
        icon: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        iconSvg: '<path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z"/>',
        monthlyPrice: 199,
        annualPrice: 159,
        originalPrice: 330,
        savings: 40,
        features: [
            "Everything in Creator, plus:",
            "GitHub Copilot - Code Assistant",
            "Zapier Professional - Automation",
            "Tableau - Data Analytics",
            "Intercom - Customer Support",
            "Team Collaboration Tools",
            "24/7 Priority Support",
            "Dedicated Account Manager"
        ],
        badge: null
    },
    {
        id: 4,
        name: "Enterprise Pack",
        description: "Custom solutions for large organizations",
        icon: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        iconSvg: '<path d="M20 6h-2.18c.11-.31.18-.65.18-1 0-1.66-1.34-3-3-3-1.05 0-1.96.54-2.5 1.35l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 8.76l1-1.36 1 1.36L15.38 12 17 10.83 14.92 8H20v6z"/>',
        monthlyPrice: null,
        annualPrice: null,
        originalPrice: null,
        savings: null,
        features: [
            "Everything in Business, plus:",
            "Unlimited Users",
            "Custom Integrations",
            "Advanced Security & Compliance",
            "On-Premise Deployment Options",
            "SLA Guarantees",
            "Training & Onboarding",
            "White-Label Options"
        ],
        badge: "enterprise"
    }
];

let isAnnual = false;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderBundles();
    setupEventListeners();
});

// Render bundles
function renderBundles() {
    const bundleGrid = document.getElementById('bundleCardsGrid');
    bundleGrid.innerHTML = '';

    bundlePackages.forEach((bundle, index) => {
        const bundleCard = createBundleCard(bundle);
        bundleCard.style.opacity = '0';
        bundleCard.style.transform = 'translateY(30px)';
        bundleGrid.appendChild(bundleCard);

        // Animate in
        setTimeout(() => {
            bundleCard.style.transition = 'all 0.6s ease';
            bundleCard.style.opacity = '1';
            bundleCard.style.transform = 'translateY(0)';
        }, index * 150);
    });
}

// Create bundle card
function createBundleCard(bundle) {
    const card = document.createElement('div');
    card.className = 'bundle-card';
    
    if (bundle.badge === 'featured') {
        card.classList.add('featured');
    } else if (bundle.badge === 'enterprise') {
        card.classList.add('enterprise');
    }

    // Badge
    let badgeHTML = '';
    if (bundle.badge === 'featured') {
        badgeHTML = `
            <div class="featured-badge">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                Most Popular
            </div>
        `;
    } else if (bundle.badge === 'enterprise') {
        badgeHTML = `
            <div class="enterprise-badge">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
                </svg>
                Enterprise
            </div>
        `;
    }

    // Pricing
    let pricingHTML = '';
    if (bundle.monthlyPrice) {
        const currentPrice = isAnnual ? bundle.annualPrice : bundle.monthlyPrice;
        pricingHTML = `
            <div class="bundle-pricing">
                <div class="price-wrapper">
                    <span class="price-currency">$</span>
                    <span class="price-amount">${currentPrice}</span>
                    <span class="price-period">/month</span>
                </div>
                <div class="price-original">
                    <span>Regular: <s>$${bundle.originalPrice}/mo</s></span>
                </div>
                <div class="savings-percentage">Save ${bundle.savings}%</div>
            </div>
        `;
    } else {
        pricingHTML = `
            <div class="bundle-pricing">
                <div class="price-wrapper">
                    <span class="price-text">Custom Pricing</span>
                </div>
                <div class="price-original">
                    <span>Tailored to your needs</span>
                </div>
            </div>
        `;
    }

    // Features
    const featuresHTML = bundle.features.map(feature => `
        <li>
            <svg class="check-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"/>
            </svg>
            <span>${feature}</span>
        </li>
    `).join('');

    // Button text
    const buttonText = bundle.id === 4 ? 'Contact Sales' : `Select ${bundle.name}`;
    const buttonClass = bundle.badge === 'featured' ? 'btn-bundle-select primary' : 'btn-bundle-select';

    card.innerHTML = `
        ${badgeHTML}
        <div class="bundle-card-header">
            <div class="bundle-icon" style="background: ${bundle.icon}">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                    ${bundle.iconSvg}
                </svg>
            </div>
            <h3 class="bundle-card-title">${bundle.name}</h3>
            <p class="bundle-card-desc">${bundle.description}</p>
        </div>
        
        ${pricingHTML}

        <div class="bundle-features-list">
            <h4>${bundle.id === 1 ? "What's Included:" : "What's Included:"}</h4>
            <ul>
                ${featuresHTML}
            </ul>
        </div>

        <button class="${buttonClass}" onclick="selectBundle(${bundle.id})">${buttonText}</button>
    `;

    return card;
}

// Setup event listeners
function setupEventListeners() {
    const billingToggle = document.getElementById('billingToggle');
    billingToggle.addEventListener('change', handleBillingToggle);
}

// Handle billing toggle
function handleBillingToggle(e) {
    isAnnual = e.target.checked;
    
    // Update all price amounts
    const priceAmounts = document.querySelectorAll('.price-amount');
    priceAmounts.forEach((priceEl, index) => {
        const bundle = bundlePackages[index];
        if (bundle.monthlyPrice) {
            const newPrice = isAnnual ? bundle.annualPrice : bundle.monthlyPrice;
            
            // Animate price change
            priceEl.style.transform = 'scale(1.2)';
            priceEl.style.color = 'var(--accent-blue)';
            
            setTimeout(() => {
                priceEl.textContent = newPrice;
                setTimeout(() => {
                    priceEl.style.transform = 'scale(1)';
                    priceEl.style.color = 'var(--accent-green)';
                }, 100);
            }, 200);
        }
    });

    if (typeof showNotification === 'function') {
        showNotification(isAnnual ? 'Switched to Annual billing (Save 20%)' : 'Switched to Monthly billing');
    }
}

// Select bundle
function selectBundle(bundleId) {
    const bundle = bundlePackages.find(b => b.id === bundleId);
    
    if (bundle) {
        // Check if user is authenticated
        const isAuthenticated = localStorage.getItem('tn_isAuthenticated') === '1';
        
        if (!isAuthenticated) {
            // Show authentication modal for bundle selection
            showAuthModal(bundle);
            return;
        }
        
        if (typeof showNotification === 'function') {
            if (bundle.id === 4) {
                showNotification('Opening contact form for Enterprise Pack...');
            } else {
                const billingType = isAnnual ? 'Annual' : 'Monthly';
                const price = isAnnual ? bundle.annualPrice : bundle.monthlyPrice;
                showNotification(`Selected ${bundle.name} - $${price}/mo (${billingType})`);
            }
        }
        console.log('Selected bundle:', bundle);
    }
}

// Show authentication modal for bundle selection
function showAuthModal(bundle) {
    // Create modal HTML
    const modalHTML = `
        <div class="auth-modal-overlay" id="authModal">
            <div class="auth-modal">
                <div class="auth-modal-header">
                    <h3>Sign in to continue</h3>
                    <p>Please sign in to select the ${bundle.name} bundle</p>
                    <button class="auth-modal-close" onclick="closeAuthModal()">&times;</button>
                </div>
                <div class="auth-modal-content">
                    <div class="social-auth-modal">
                        <button class="social-btn google-btn" onclick="signInWithGoogleForBundle(${bundle.id})">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                            </svg>
                            Continue with Google
                        </button>
                        <button class="social-btn microsoft-btn" onclick="signInWithMicrosoftForBundle(${bundle.id})">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M11.4 24H0V12.6h11.4V24zM24 24H12.6V12.6H24V24zM11.4 11.4H0V0h11.4v11.4zm12.6 0H12.6V0H24v11.4z" fill="#00A4EF"/>
                            </svg>
                            Continue with Microsoft
                        </button>
                        <button class="social-btn github-btn" onclick="signInWithGitHubForBundle(${bundle.id})">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                            </svg>
                            Continue with GitHub
                        </button>
                    </div>
                    <div class="auth-modal-footer">
                        <p>Don't have an account? <a href="signup.html" class="auth-link">Sign up</a></p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to page
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Add modal styles
    const modalStyles = `
        <style>
        .auth-modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        }
        
        .auth-modal {
            background: var(--card-bg);
            border-radius: 16px;
            padding: 2rem;
            max-width: 400px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            position: relative;
            animation: slideUp 0.3s ease;
        }
        
        .auth-modal-header {
            text-align: center;
            margin-bottom: 2rem;
            position: relative;
        }
        
        .auth-modal-header h3 {
            font-size: 1.5rem;
            font-weight: 700;
            color: var(--text-primary);
            margin-bottom: 0.5rem;
        }
        
        .auth-modal-header p {
            color: var(--text-secondary);
            font-size: 0.95rem;
        }
        
        .auth-modal-close {
            position: absolute;
            top: -0.5rem;
            right: -0.5rem;
            background: var(--primary-bg);
            border: 1px solid var(--border-color);
            border-radius: 50%;
            width: 32px;
            height: 32px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            font-size: 1.2rem;
            color: var(--text-secondary);
            transition: all 0.3s ease;
        }
        
        .auth-modal-close:hover {
            background: var(--hover-bg);
            color: var(--text-primary);
        }
        
        .social-auth-modal {
            display: flex;
            flex-direction: column;
            gap: 1rem;
            margin-bottom: 1.5rem;
        }
        
        .social-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.75rem;
            padding: 0.875rem 1.5rem;
            border: 2px solid var(--border-color);
            border-radius: 12px;
            background: var(--card-bg);
            color: var(--text-primary);
            font-weight: 600;
            font-size: 0.95rem;
            cursor: pointer;
            transition: all 0.3s ease;
            text-decoration: none;
        }
        
        .social-btn:hover {
            border-color: var(--accent-blue);
            background: var(--hover-bg);
            transform: translateY(-2px);
        }
        
        .google-btn:hover {
            border-color: #4285F4;
            background: rgba(66, 133, 244, 0.1);
        }
        
        .microsoft-btn:hover {
            border-color: #00A4EF;
            background: rgba(0, 164, 239, 0.1);
        }
        
        .github-btn:hover {
            border-color: #333;
            background: rgba(51, 51, 51, 0.1);
        }
        
        .auth-modal-footer {
            text-align: center;
            padding-top: 1rem;
            border-top: 1px solid var(--border-color);
        }
        
        .auth-link {
            color: var(--accent-blue);
            text-decoration: none;
            font-weight: 600;
        }
        
        .auth-link:hover {
            color: var(--accent-green);
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideUp {
            from { 
                opacity: 0;
                transform: translateY(30px);
            }
            to { 
                opacity: 1;
                transform: translateY(0);
            }
        }
        </style>
    `;
    
    document.head.insertAdjacentHTML('beforeend', modalStyles);
}

// Close authentication modal
function closeAuthModal() {
    const modal = document.getElementById('authModal');
    if (modal) {
        modal.remove();
    }
}

// Sign in with Google for bundle selection
function signInWithGoogleForBundle(bundleId) {
    if (typeof signInWithGoogle === 'function') {
        signInWithGoogle();
        closeAuthModal();
        // Store the selected bundle for after authentication
        localStorage.setItem('tn_selectedBundle', bundleId);
    }
}

// Sign in with Microsoft for bundle selection
function signInWithMicrosoftForBundle(bundleId) {
    if (typeof signInWithMicrosoft === 'function') {
        signInWithMicrosoft();
        closeAuthModal();
        localStorage.setItem('tn_selectedBundle', bundleId);
    }
}

// Sign in with GitHub for bundle selection
function signInWithGitHubForBundle(bundleId) {
    if (typeof signInWithGitHub === 'function') {
        signInWithGitHub();
        closeAuthModal();
        localStorage.setItem('tn_selectedBundle', bundleId);
    }
}

// Add scroll animations
const bundleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Observe elements when they're added
setTimeout(() => {
    document.querySelectorAll('.bundle-card').forEach(card => {
        bundleObserver.observe(card);
    });
}, 100);
