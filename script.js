const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    }));
}

// Navbar Sign In and Get Started button functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get navbar buttons
    const signInBtn = document.querySelector('.btn-signin');
    const getStartedBtn = document.querySelector('.btn-getstarted');
    // Get modals
    const signInModal = document.getElementById('signInModal');
    const signUpModal = document.getElementById('signUpModal');
    // Show sign in modal
    if (signInBtn && signInModal) {
        signInBtn.addEventListener('click', function(e) {
            e.preventDefault();
            signInModal.style.display = 'block';
            if (signUpModal) signUpModal.style.display = 'none';
        });
    }
    // Show sign up modal
    if (getStartedBtn && signUpModal) {
        getStartedBtn.addEventListener('click', function(e) {
            e.preventDefault();
            signUpModal.style.display = 'block';
            if (signInModal) signInModal.style.display = 'none';
        });
    }
});
// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active navigation link on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Search functionality
const searchInput = document.querySelector('.search-input');
const searchButton = document.querySelector('.search-button');

searchButton.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
        console.log('Searching for:', query);
        // Add your search logic here
        showNotification(`Searching for: ${query}`);
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchButton.click();
    }
});

// Category tags interaction
const tags = document.querySelectorAll('.tag');
tags.forEach(tag => {
    tag.addEventListener('click', () => {
        tags.forEach(t => t.classList.remove('active'));
        tag.classList.add('active');
        const category = tag.textContent;
        console.log('Selected category:', category);
        showNotification(`Filtering by: ${category}`);
    });
});

// Tool cards interaction
const toolCards = document.querySelectorAll('.tool-card');
toolCards.forEach(card => {
    card.addEventListener('click', () => {
        const toolName = card.querySelector('.tool-card-title').textContent;
        console.log('Selected tool:', toolName);
        showNotification(`Opening ${toolName} details...`);
    });
});

// Button interactions
const exploreBtn = document.querySelector('.btn-primary');
const recommendBtn = document.querySelector('.btn-secondary');

if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
        document.querySelector('.trending-section').scrollIntoView({
            behavior: 'smooth'
        });
    });
}

if (recommendBtn) {
    recommendBtn.addEventListener('click', () => {
        document.querySelector('.personalized-section').scrollIntoView({
            behavior: 'smooth'
        });
    });
}

// Bundle details button
const bundleBtn = document.querySelector('.btn-bundle');
if (bundleBtn) {
    bundleBtn.addEventListener('click', () => {
        showNotification('Opening bundle details...');
        console.log('Bundle details requested');
    });
}

// Sign In and Get Started buttons
const signInBtn = document.querySelector('.btn-signin');
const getStartedBtn = document.querySelector('.btn-getstarted');

if (signInBtn) {
    signInBtn.addEventListener('click', () => {
        window.location.href = 'signin.html';
    });
}

if (getStartedBtn) {
    getStartedBtn.addEventListener('click', () => {
        window.location.href = 'signup.html';
    });
}

// Notification system
function showNotification(message) {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(135deg, #00d9ff 0%, #00ff88 100%);
        color: #0a0e27;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        font-weight: 600;
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        box-shadow: 0 10px 30px rgba(0, 217, 255, 0.3);
    `;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add animation styles for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.category-card, .tool-card, .feature-card, .testimonial-card, .stat-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// Parallax effect for hero glows
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const glows = document.querySelectorAll('.hero-glow');
    
    glows.forEach((glow, index) => {
        const speed = (index + 1) * 0.3;
        glow.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Tool item hover effects
const toolItems = document.querySelectorAll('.tool-item');
toolItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateX(10px) scale(1.02)';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateX(0) scale(1)';
    });
});

// Bundle tool cards animation
const bundleTools = document.querySelectorAll('.bundle-tool');
bundleTools.forEach((tool, index) => {
    tool.style.animationDelay = `${index * 0.1}s`;
});

// Add active state to category tags
const categoryTags = document.querySelectorAll('.tag');
categoryTags.forEach(tag => {
    tag.addEventListener('click', function() {
        categoryTags.forEach(t => t.style.borderColor = 'var(--border-color)');
        categoryTags.forEach(t => t.style.color = 'var(--text-secondary)');
        this.style.borderColor = 'var(--accent-green)';
        this.style.color = 'var(--accent-green)';
    });
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 14, 39, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// Authentication State Management
function checkAuthState() {
    const isAuthenticated = localStorage.getItem('tn_isAuthenticated') === '1';
    const userName = localStorage.getItem('tn_userName');
    const userEmail = localStorage.getItem('tn_userEmail');
    
    if (isAuthenticated) {
        updateNavbarForAuthenticatedUser(userName || userEmail);
        console.log('%c👤 User authenticated: ' + (userName || userEmail), 'color: #00ff88; font-size: 14px;');
    }
}

function updateNavbarForAuthenticatedUser(displayName) {
    const navButtons = document.querySelector('.nav-buttons');
    if (!navButtons) return;
    
    // Create user dropdown
    navButtons.innerHTML = `
        <div class="user-dropdown">
            <button class="user-btn" onclick="toggleUserMenu(event)">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
                <span>${displayName}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-left: 4px;">
                    <path d="M7 10l5 5 5-5z"/>
                </svg>
            </button>
            <div class="user-menu" id="userMenu">
                <a href="#" class="user-menu-item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    </svg>
                    Profile
                </a>
                <a href="#" class="user-menu-item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
                    </svg>
                    Settings
                </a>
                <a href="#" class="user-menu-item" onclick="signOut(); return false;">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
                    </svg>
                    Sign Out
                </a>
            </div>
        </div>
    `;
}

// Toggle user dropdown menu
window.toggleUserMenu = function(event) {
    event.stopPropagation();
    const menu = document.getElementById('userMenu');
    if (menu) {
        menu.classList.toggle('show');
    }
};

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const menu = document.getElementById('userMenu');
    if (menu && !event.target.closest('.user-dropdown')) {
        menu.classList.remove('show');
    }
});

// Check authentication on page load
checkAuthState();

// Console welcome message
console.log('%c🚀 Welcome to TaskNext Add-on!', 'color: #00d9ff; font-size: 20px; font-weight: bold;');
console.log('%cNavigate AI with Confidence', 'color: #00ff88; font-size: 14px;');

// Dynamic year in footer
const currentYear = new Date().getFullYear();
const footerText = document.querySelector('.footer-bottom p');
if (footerText) {
    footerText.textContent = `© ${currentYear} TaskNext Add-on. All rights reserved.`;
}

// AI Tools Features - Category Filtering
const categoryPills = document.querySelectorAll('.category-pill');
const featureToolCards = document.querySelectorAll('.feature-tool-card');

// Map tools to categories
const toolCategories = {
    'ChatGPT': ['writing', 'development'],
    'Midjourney': ['design'],
    'GitHub Copilot': ['development'],
    'Claude': ['writing', 'productivity'],
    'Notion AI': ['productivity', 'writing'],
    'Runway ML': ['video', 'design'],
    'ElevenLabs': ['video'],
    'Jasper AI': ['marketing', 'writing'],
    'Grammarly': ['writing']
};

categoryPills.forEach(pill => {
    pill.addEventListener('click', () => {
        // Remove active class from all pills
        categoryPills.forEach(p => p.classList.remove('active'));
        // Add active class to clicked pill
        pill.classList.add('active');
        
        const category = pill.getAttribute('data-category');
        
        // Filter tools
        featureToolCards.forEach(card => {
            const toolName = card.querySelector('.feature-tool-name').textContent;
            
            if (category === 'all') {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 10);
            } else {
                const categories = toolCategories[toolName] || [];
                if (categories.includes(category)) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            }
        });
        
        showNotification(`Showing ${category === 'all' ? 'all' : category} tools`);
    });
});

// Add smooth animation to feature cards on scroll
const featureObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const featureObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, featureObserverOptions);

featureToolCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    featureObserver.observe(card);
});

// Try Now button functionality
const tryButtons = document.querySelectorAll('.btn-feature-try');
tryButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const card = e.target.closest('.feature-tool-card');
        const toolName = card.querySelector('.feature-tool-name').textContent;
        showNotification(`Opening ${toolName}...`);
        // You can add actual navigation logic here
        console.log(`User wants to try: ${toolName}`);
    });
});
