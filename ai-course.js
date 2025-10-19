// AI Course JavaScript - Bilingual Support

// Current language
let currentLang = 'en';

// Language translations (key translations)
const translations = {
    en: {
        'breadcrumb-hub': 'Knowledge Hub',
        'course-title': 'Complete Artificial Intelligence Course',
        'btn-enroll': 'Start Learning for FREE'
    },
    hi: {
        'breadcrumb-hub': 'ज्ञान केंद्र',
        'course-title': 'संपूर्ण आर्टिफिशियल इंटेलिजेंस कोर्स',
        'btn-enroll': 'मुफ्त में सीखना शुरू करें'
    }
};

// Course modules
const modules = [
    { num: 1, en: 'Introduction to AI', hi: 'AI का परिचय', lessons: 5, duration: '45 min' },
    { num: 2, en: 'Machine Learning Basics', hi: 'मशीन लर्निंग बेसिक्स', lessons: 6, duration: '60 min' },
    { num: 3, en: 'Popular AI Tools', hi: 'लोकप्रिय AI टूल्स', lessons: 7, duration: '75 min' },
    { num: 4, en: 'Prompt Engineering', hi: 'प्रॉम्प्ट इंजीनियरिंग', lessons: 6, duration: '70 min' },
    { num: 5, en: 'AI for Content Creation', hi: 'कंटेंट के लिए AI', lessons: 5, duration: '55 min' },
    { num: 6, en: 'AI in Business', hi: 'व्यवसाय में AI', lessons: 6, duration: '65 min' },
    { num: 7, en: 'AI for Developers', hi: 'डेवलपर्स के लिए AI', lessons: 7, duration: '80 min' },
    { num: 8, en: 'Computer Vision', hi: 'कंप्यूटर विज़न', lessons: 5, duration: '60 min' },
    { num: 9, en: 'Natural Language Processing', hi: 'नेचुरल लैंग्वेज प्रोसेसिंग', lessons: 6, duration: '70 min' },
    { num: 10, en: 'AI Ethics', hi: 'AI नैतिकता', lessons: 5, duration: '50 min' },
    { num: 11, en: 'Build AI Portfolio', hi: 'AI पोर्टफोलियो', lessons: 5, duration: '65 min' },
    { num: 12, en: 'Capstone Project', hi: 'कैपस्टोन प्रोजेक्ट', lessons: 4, duration: '90 min' }
];

// Student reviews
const reviews = [
    { name: 'Rahul Kumar', rating: 5, text: 'Excellent course! Learned AI in my native language.', lang: 'en' },
    { name: 'Priya Sharma', rating: 5, text: 'बेहतरीन कोर्स! हिंदी में सीखना बहुत आसान था।', lang: 'hi' },
    { name: 'Amit Patel', rating: 5, text: 'Best free AI course available online!', lang: 'en' },
    { name: 'Sneha Singh', rating: 5, text: 'Great content and easy to understand.', lang: 'en' }
];

// FAQs
const faqs = {
    en: [
        { q: 'Is this course really free?', a: 'Yes! This course is 100% free with lifetime access.' },
        { q: 'Do I need coding knowledge?', a: 'No! This course is designed for complete beginners.' },
        { q: 'Will I get a certificate?', a: 'Yes, you\'ll receive a certificate upon course completion.' },
        { q: 'Can I learn in Hindi?', a: 'Yes! All content is available in both Hindi and English.' }
    ],
    hi: [
        { q: 'क्या यह कोर्स वाकई मुफ्त है?', a: 'हाँ! यह कोर्स आजीवन पहुंच के साथ 100% मुफ्त है।' },
        { q: 'क्या मुझे कोडिंग जानकारी चाहिए?', a: 'नहीं! यह कोर्स शुरुआती लोगों के लिए है।' },
        { q: 'क्या मुझे प्रमाणपत्र मिलेगा?', a: 'हाँ, पूर्णता पर आपको प्रमाणपत्र मिलेगा।' },
        { q: 'क्या मैं हिंदी में सीख सकता हूं?', a: 'हाँ! सभी सामग्री हिंदी और अंग्रेजी में उपलब्ध है।' }
    ]
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupLanguageToggle();
    renderCurriculum();
    renderReviews();
    renderFAQs();
    setupModals();
    updateProgress(0);
});

// Language toggle
function setupLanguageToggle() {
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentLang = btn.getAttribute('data-lang');
            translatePage();
            renderCurriculum();
            renderFAQs();
        });
    });
}

// Translate page
function translatePage() {
    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.getAttribute('data-translate');
        if (translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });
}

// Render curriculum
function renderCurriculum() {
    const list = document.getElementById('curriculumList');
    if (!list) return;
    
    list.innerHTML = modules.map(mod => `
        <div class="module-item">
            <div class="module-header" onclick="toggleModule(${mod.num})">
                <div class="module-title-section">
                    <div class="module-number">${mod.num}</div>
                    <div class="module-info">
                        <h3>${mod[currentLang]}</h3>
                        <div class="module-meta">
                            <span>📚 ${mod.lessons} ${currentLang === 'en' ? 'Lessons' : 'पाठ'}</span>
                            <span>⏱️ ${mod.duration}</span>
                        </div>
                    </div>
                </div>
                <div class="module-toggle">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
                    </svg>
                </div>
            </div>
            <div class="module-content">
                <div class="module-lessons">
                    <p style="color: rgba(255,255,255,0.6); padding: 1rem; text-align: center;">
                        ${currentLang === 'en' ? 'Enroll to access lessons' : 'पाठों तक पहुंचने के लिए नामांकन करें'}
                    </p>
                </div>
            </div>
        </div>
    `).join('');
}

// Toggle module
function toggleModule(num) {
    const module = document.querySelectorAll('.module-item')[num - 1];
    module.classList.toggle('active');
}

// Render reviews
function renderReviews() {
    const grid = document.getElementById('reviewsGrid');
    if (!grid) return;
    
    grid.innerHTML = reviews.map(review => `
        <div class="review-card">
            <div class="review-header">
                <div class="review-author">
                    <div class="review-avatar">${review.name.charAt(0)}</div>
                    <div class="review-name">${review.name}</div>
                </div>
                <div class="review-rating">${'⭐'.repeat(review.rating)}</div>
            </div>
            <p class="review-text">${review.text}</p>
        </div>
    `).join('');
}

// Render FAQs
function renderFAQs() {
    const list = document.getElementById('faqList');
    if (!list) return;
    
    list.innerHTML = faqs[currentLang].map((faq, i) => `
        <div class="faq-item" id="faq-${i}">
            <div class="faq-question" onclick="toggleFAQ(${i})">
                <span>${faq.q}</span>
                <div class="faq-toggle">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
                    </svg>
                </div>
            </div>
            <div class="faq-answer">
                <div class="faq-answer-content">${faq.a}</div>
            </div>
        </div>
    `).join('');
}

// Toggle FAQ
function toggleFAQ(index) {
    const faq = document.getElementById(`faq-${index}`);
    faq.classList.toggle('active');
}

// Setup modals
function setupModals() {
    const modal = document.getElementById('enrollModal');
    const enrollBtn = document.getElementById('enrollBtn');
    const ctaBtn = document.getElementById('ctaEnrollBtn');
    const closeBtn = document.getElementById('modalClose');
    const overlay = document.getElementById('modalOverlay');
    
    [enrollBtn, ctaBtn].forEach(btn => {
        if (btn) {
            btn.addEventListener('click', () => {
                modal.classList.add('active');
            });
        }
    });
    
    [closeBtn, overlay].forEach(el => {
        if (el) {
            el.addEventListener('click', () => {
                modal.classList.remove('active');
            });
        }
    });
}

// Update progress
function updateProgress(percent) {
    const progressValue = document.getElementById('progressValue');
    const progressCircle = document.getElementById('progressCircle');
    
    if (progressValue) progressValue.textContent = percent;
    if (progressCircle) {
        const circumference = 2 * Math.PI * 45;
        const offset = circumference - (percent / 100) * circumference;
        progressCircle.style.strokeDashoffset = offset;
    }
}

// Continue learning
const continueBtn = document.getElementById('continueBtn');
if (continueBtn) {
    continueBtn.addEventListener('click', () => {
        document.getElementById('enrollModal').classList.add('active');
    });
}
