// Knowledge Hub JavaScript

// Content database
const contentDatabase = [
    {
        id: 1,
        type: "course",
        title: "FREE AI Course - Hindi & English",
        description: "Complete Artificial Intelligence course for beginners. Master AI from basics to advanced. Available in Hindi & English. Get certified FREE!",
        icon: "🎓",
        iconBg: "linear-gradient(135deg, #FF6B6B 0%, #FFD93D 100%)",
        tags: ["Free Course", "Hindi", "Certified"],
        readTime: "12 hours",
        views: "50.0k",
        likes: "5.2k",
        featured: true,
        date: "2025-01-11",
        link: "ai-course.html"
    },
    {
        id: 2,
        type: "guide",
        title: "Complete LLM Guide: Master ChatGPT & AI",
        description: "Comprehensive guide to Large Language Models - from basics to advanced techniques. Learn ChatGPT, Claude, Gemini and more.",
        icon: "🤖",
        iconBg: "linear-gradient(135deg, #00D9FF 0%, #00FF88 100%)",
        tags: ["LLM", "ChatGPT", "Complete Guide"],
        readTime: "45 min",
        views: "24.5k",
        likes: "2.8k",
        featured: true,
        date: "2025-01-10",
        link: "chatgpt-guide.html"
    },
    {
        id: 3,
        type: "tutorial",
        title: "Getting Started with ChatGPT: A Complete Guide",
        description: "Learn how to use ChatGPT effectively for content creation, coding, and problem-solving.",
        icon: "📚",
        iconBg: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        tags: ["ChatGPT", "Beginner", "AI Basics"],
        readTime: "15 min",
        views: "12.5k",
        likes: "1.2k",
        featured: false,
        date: "2025-01-05"
    },
    {
        id: 4,
        type: "guide",
        title: "Midjourney Prompting Masterclass",
        description: "Master the art of creating stunning AI images with advanced prompting techniques.",
        icon: "🎨",
        iconBg: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        tags: ["Midjourney", "Image AI", "Advanced"],
        readTime: "20 min",
        views: "8.3k",
        likes: "890",
        featured: false,
        date: "2025-01-04"
    },
    {
        id: 5,
        type: "article",
        title: "The Future of AI in Software Development",
        description: "Explore how AI tools like GitHub Copilot are transforming the development landscape.",
        icon: "💻",
        iconBg: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        tags: ["Development", "AI Trends", "Future"],
        readTime: "10 min",
        views: "15.2k",
        likes: "1.5k",
        featured: true,
        date: "2025-01-03"
    },
    {
        id: 6,
        type: "video",
        title: "Building AI-Powered Applications",
        description: "Step-by-step video tutorial on integrating AI APIs into your applications.",
        icon: "🎥",
        iconBg: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        tags: ["Development", "API", "Tutorial"],
        readTime: "45 min",
        views: "6.7k",
        likes: "720",
        featured: false,
        date: "2025-01-02"
    },
    {
        id: 7,
        type: "case-study",
        title: "How Startups Use AI to Scale",
        description: "Real-world case studies of startups leveraging AI tools for rapid growth.",
        icon: "📊",
        iconBg: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
        tags: ["Business", "Startups", "Case Study"],
        readTime: "12 min",
        views: "9.1k",
        likes: "980",
        featured: false,
        date: "2025-01-01"
    },
    {
        id: 8,
        type: "tutorial",
        title: "Voice AI: Text-to-Speech Best Practices",
        description: "Learn how to create natural-sounding voice content with AI tools.",
        icon: "🎙️",
        iconBg: "linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)",
        tags: ["Audio AI", "Voice", "Tutorial"],
        readTime: "18 min",
        views: "5.4k",
        likes: "620",
        featured: false,
        date: "2024-12-30"
    },
    {
        id: 9,
        type: "guide",
        title: "AI Content Writing: SEO Optimization",
        description: "Optimize your AI-generated content for search engines and readers.",
        icon: "✍️",
        iconBg: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
        tags: ["Content", "SEO", "Marketing"],
        readTime: "14 min",
        views: "11.8k",
        likes: "1.1k",
        featured: false,
        date: "2024-12-28"
    },
    {
        id: 10,
        type: "article",
        title: "Ethics in AI: What You Need to Know",
        description: "Understanding the ethical considerations when using AI tools.",
        icon: "⚖️",
        iconBg: "linear-gradient(135deg, #15c39a 0%, #0d9f7e 100%)",
        tags: ["Ethics", "AI Policy", "Important"],
        readTime: "8 min",
        views: "7.9k",
        likes: "850",
        featured: false,
        date: "2024-12-27"
    },
    {
        id: 11,
        type: "tutorial",
        title: "Automating Workflows with Zapier AI",
        description: "Connect and automate your favorite apps using AI-powered workflows.",
        icon: "⚡",
        iconBg: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        tags: ["Automation", "Productivity", "Zapier"],
        readTime: "22 min",
        views: "10.3k",
        likes: "1.0k",
        featured: false,
        date: "2024-12-25"
    }
];

// Learning paths database
const learningPaths = [
    {
        id: 1,
        title: "AI Beginner to Pro",
        description: "Complete journey from AI basics to advanced implementation. Perfect for newcomers.",
        icon: "🚀",
        iconBg: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        level: "Beginner",
        lessons: 24,
        duration: "8 hours",
        students: "15.2k"
    },
    {
        id: 2,
        title: "Content Creator Mastery",
        description: "Master AI tools for content creation, from writing to video production.",
        icon: "🎬",
        iconBg: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        level: "Intermediate",
        lessons: 18,
        duration: "6 hours",
        students: "8.7k"
    },
    {
        id: 3,
        title: "Developer's AI Toolkit",
        description: "Learn to integrate AI into your development workflow and build AI-powered apps.",
        icon: "👨‍💻",
        iconBg: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        level: "Advanced",
        lessons: 32,
        duration: "12 hours",
        students: "6.3k"
    }
];

let currentFilter = 'all';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedContent();
    renderContent();
    renderLearningPaths();
    setupEventListeners();
});

// Render featured content
function renderFeaturedContent() {
    const featuredGrid = document.getElementById('featuredContent');
    const featured = contentDatabase.filter(item => item.featured);
    
    featuredGrid.innerHTML = featured.map(item => createFeaturedCard(item)).join('');
}

// Create featured card
function createFeaturedCard(item) {
    return `
        <div class="featured-card" onclick="openContent(${item.id})">
            <div class="featured-image" style="background: ${item.iconBg}">
                <span class="featured-image-icon">${item.icon}</span>
                <span class="featured-badge">${item.type}</span>
            </div>
            <div class="featured-content">
                <div class="featured-meta">
                    <span class="meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                        </svg>
                        ${item.views}
                    </span>
                    <span class="meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                        </svg>
                        ${item.likes}
                    </span>
                    <span class="meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                        </svg>
                        ${item.readTime}
                    </span>
                </div>
                <h3 class="featured-title">${item.title}</h3>
                <p class="featured-description">${item.description}</p>
                <div class="featured-tags">
                    ${item.tags.map(tag => `<span class="content-tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `;
}

// Render content
function renderContent(filter = 'all') {
    const contentGrid = document.getElementById('contentGrid');
    const filtered = filter === 'all' 
        ? contentDatabase.filter(item => !item.featured)
        : contentDatabase.filter(item => item.type === filter && !item.featured);
    
    contentGrid.innerHTML = filtered.map(item => createContentCard(item)).join('');
}

// Create content card
function createContentCard(item) {
    return `
        <div class="content-card" onclick="openContent(${item.id})">
            <div class="content-header">
                <div class="content-icon" style="background: ${item.iconBg}">
                    ${item.icon}
                </div>
                <div class="content-info">
                    <div class="content-type">${item.type}</div>
                    <h3 class="content-title">${item.title}</h3>
                </div>
            </div>
            <p class="content-description">${item.description}</p>
            <div class="content-footer">
                <div class="content-stats">
                    <span class="stat">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5z"/>
                        </svg>
                        ${item.views}
                    </span>
                    <span class="stat">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                        </svg>
                        ${item.likes}
                    </span>
                </div>
                <span class="read-time">${item.readTime}</span>
            </div>
        </div>
    `;
}

// Render learning paths
function renderLearningPaths() {
    const pathsGrid = document.getElementById('learningPaths');
    
    pathsGrid.innerHTML = learningPaths.map(path => `
        <div class="learning-path-card">
            <div class="path-header">
                <div class="path-icon" style="background: ${path.iconBg}">
                    ${path.icon}
                </div>
                <span class="path-level">${path.level}</span>
            </div>
            <h3 class="path-title">${path.title}</h3>
            <p class="path-description">${path.description}</p>
            <div class="path-stats">
                <div class="path-stat">
                    <span class="path-stat-value">${path.lessons}</span>
                    <span class="path-stat-label">Lessons</span>
                </div>
                <div class="path-stat">
                    <span class="path-stat-value">${path.duration}</span>
                    <span class="path-stat-label">Duration</span>
                </div>
                <div class="path-stat">
                    <span class="path-stat-value">${path.students}</span>
                    <span class="path-stat-label">Students</span>
                </div>
            </div>
            <button class="btn-start-path" onclick="startPath(${path.id})">Start Learning</button>
        </div>
    `).join('');
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            currentFilter = filter;
            renderContent(filter);
        });
    });

    // Sort dropdown
    const sortSelect = document.getElementById('sortSelect');
    sortSelect.addEventListener('change', handleSort);

    // Search
    const searchInput = document.getElementById('knowledgeSearch');
    searchInput.addEventListener('input', debounce(handleSearch, 300));

    // Newsletter
    const newsletterBtn = document.querySelector('.btn-newsletter');
    newsletterBtn.addEventListener('click', handleNewsletter);
}

// Handle sort
function handleSort(e) {
    const sortBy = e.target.value;
    // Implement sorting logic
    if (typeof showNotification === 'function') {
        showNotification(`Sorted by: ${sortBy}`);
    }
}

// Handle search
function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    // Implement search logic
    console.log('Searching for:', query);
}

// Open content
function openContent(contentId) {
    const content = contentDatabase.find(c => c.id === contentId);
    if (content) {
        // If content has a link, navigate to it
        if (content.link) {
            window.location.href = content.link;
        } else if (typeof showNotification === 'function') {
            showNotification(`Opening: ${content.title}`);
        }
    }
    console.log('Open content:', content);
}

// Start learning path
function startPath(pathId) {
    const path = learningPaths.find(p => p.id === pathId);
    if (path && typeof showNotification === 'function') {
        showNotification(`Starting: ${path.title}`);
    }
    console.log('Start path:', path);
}

// Handle newsletter
function handleNewsletter() {
    const emailInput = document.querySelector('.newsletter-input');
    const email = emailInput.value.trim();
    
    if (!email) {
        if (typeof showNotification === 'function') {
            showNotification('Please enter your email');
        }
        return;
    }
    
    if (typeof showNotification === 'function') {
        showNotification('Thank you for subscribing!');
    }
    emailInput.value = '';
}

// Debounce utility
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
