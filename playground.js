// Playground JavaScript

// Demo tools database
const demoTools = [
    {
        id: 1,
        name: "Text Summarizer",
        category: "text",
        description: "Automatically summarize long texts into concise summaries using AI.",
        icon: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        iconSvg: '<path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6z"/>',
        features: ["Quick Summary", "Key Points", "Multiple Lengths"],
        demoType: "text-summarizer"
    },
    {
        id: 2,
        name: "AI Content Writer",
        category: "text",
        description: "Generate high-quality content for blogs, articles, and social media.",
        icon: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        iconSvg: '<path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>',
        features: ["Blog Posts", "Social Media", "SEO Optimized"],
        demoType: "content-writer"
    },
    {
        id: 3,
        name: "Image Generator",
        category: "image",
        description: "Create stunning AI-generated images from text descriptions.",
        icon: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        iconSvg: '<path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>',
        features: ["Text-to-Image", "Multiple Styles", "HD Quality"],
        demoType: "image-generator"
    },
    {
        id: 4,
        name: "Code Assistant",
        category: "code",
        description: "Get AI-powered code suggestions and debugging help.",
        icon: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        iconSvg: '<path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/>',
        features: ["Code Generation", "Bug Fixing", "Multi-Language"],
        demoType: "code-assistant"
    },
    {
        id: 5,
        name: "Language Translator",
        category: "text",
        description: "Translate text between 100+ languages instantly with AI.",
        icon: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
        iconSvg: '<path d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z"/>',
        features: ["100+ Languages", "Real-time", "Context Aware"],
        demoType: "translator"
    },
    {
        id: 6,
        name: "Sentiment Analyzer",
        category: "text",
        description: "Analyze the emotional tone and sentiment of any text.",
        icon: "linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)",
        iconSvg: '<path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>',
        features: ["Emotion Detection", "Score Rating", "Detailed Analysis"],
        demoType: "sentiment-analyzer"
    },
    {
        id: 7,
        name: "Text-to-Speech",
        category: "audio",
        description: "Convert written text into natural-sounding speech.",
        icon: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
        iconSvg: '<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>',
        features: ["Natural Voices", "Multiple Accents", "Speed Control"],
        demoType: "text-to-speech"
    },
    {
        id: 8,
        name: "Grammar Checker",
        category: "text",
        description: "Check and correct grammar, spelling, and punctuation errors.",
        icon: "linear-gradient(135deg, #15c39a 0%, #0d9f7e 100%)",
        iconSvg: '<path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"/>',
        features: ["Grammar Fix", "Style Suggestions", "Clarity Check"],
        demoType: "grammar-checker"
    },
    {
        id: 9,
        name: "Code Formatter",
        category: "code",
        description: "Automatically format and beautify your code.",
        icon: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        iconSvg: '<path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/>',
        features: ["Auto-Format", "Multi-Language", "Custom Rules"],
        demoType: "code-formatter"
    },
    {
        id: 10,
        name: "Image Enhancer",
        category: "image",
        description: "Enhance and upscale images using AI technology.",
        icon: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        iconSvg: '<path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5.04-6.71l-2.75 3.54-1.96-2.36L6.5 17h11l-3.54-4.71z"/>',
        features: ["Upscale 4x", "Noise Reduction", "Color Enhancement"],
        demoType: "image-enhancer"
    },
    {
        id: 11,
        name: "Keyword Extractor",
        category: "text",
        description: "Extract important keywords and phrases from text.",
        icon: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        iconSvg: '<path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>',
        features: ["Auto Extract", "Relevance Score", "SEO Keywords"],
        demoType: "keyword-extractor"
    },
    {
        id: 12,
        name: "Code Explainer",
        category: "code",
        description: "Get detailed explanations of code snippets in plain English.",
        icon: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        iconSvg: '<path d="M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>',
        features: ["Line-by-Line", "Concept Explanation", "Best Practices"],
        demoType: "code-explainer"
    }
];

let currentCategory = 'all';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderDemos();
    setupEventListeners();
});

// Render demos
function renderDemos(category = 'all') {
    const demosGrid = document.getElementById('playgroundDemos');
    demosGrid.innerHTML = '';

    const filteredDemos = category === 'all' 
        ? demoTools 
        : demoTools.filter(demo => demo.category === category);

    filteredDemos.forEach((demo, index) => {
        const demoCard = createDemoCard(demo);
        demoCard.style.opacity = '0';
        demoCard.style.transform = 'translateY(30px)';
        demosGrid.appendChild(demoCard);

        // Animate in
        setTimeout(() => {
            demoCard.style.transition = 'all 0.5s ease';
            demoCard.style.opacity = '1';
            demoCard.style.transform = 'translateY(0)';
        }, index * 100);
    });

    if (filteredDemos.length === 0) {
        demosGrid.innerHTML = '<p style="text-align: center; color: var(--text-secondary); grid-column: 1/-1;">No demos found in this category.</p>';
    }
}

// Create demo card
function createDemoCard(demo) {
    const card = document.createElement('div');
    card.className = 'demo-card';
    
    const featuresHTML = demo.features.map(feature => 
        `<span class="demo-feature-tag">${feature}</span>`
    ).join('');

    card.innerHTML = `
        <div class="demo-card-header">
            <div class="demo-icon" style="background: ${demo.icon}">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                    ${demo.iconSvg}
                </svg>
            </div>
            <div class="demo-info">
                <h3 class="demo-name">${demo.name}</h3>
                <p class="demo-category">${getCategoryName(demo.category)}</p>
            </div>
        </div>
        <p class="demo-description">${demo.description}</p>
        <div class="demo-features">
            ${featuresHTML}
        </div>
        <div class="demo-footer">
            <div class="demo-status">
                <span class="status-dot"></span>
                <span>Live Demo</span>
            </div>
            <button class="btn-try-demo" onclick="openDemo(${demo.id})">Try Now</button>
        </div>
    `;

    return card;
}

// Get category name
function getCategoryName(category) {
    const names = {
        'text': 'Text AI',
        'image': 'Image AI',
        'code': 'Code AI',
        'audio': 'Audio AI'
    };
    return names[category] || category;
}

// Setup event listeners
function setupEventListeners() {
    // Category tabs
    const categoryTabs = document.querySelectorAll('.category-tab');
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            categoryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const category = tab.getAttribute('data-category');
            currentCategory = category;
            renderDemos(category);
        });
    });

    // Close modal
    const closeModalBtn = document.getElementById('closeDemoModal');
    const modal = document.getElementById('demoModal');
    
    closeModalBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}

// Open demo
function openDemo(demoId) {
    const demo = demoTools.find(d => d.id === demoId);
    if (!demo) return;

    const modal = document.getElementById('demoModal');
    const demoTitle = document.getElementById('demoTitle');
    const demoDescription = document.getElementById('demoDescription');
    const demoBody = document.getElementById('demoBody');

    demoTitle.textContent = demo.name;
    demoDescription.textContent = demo.description;
    demoBody.innerHTML = getDemoInterface(demo.demoType);

    modal.classList.add('active');
    
    // Setup demo-specific functionality
    setupDemoFunctionality(demo.demoType);
}

// Get demo interface
function getDemoInterface(demoType) {
    switch(demoType) {
        case 'text-summarizer':
            return `
                <div class="demo-interface">
                    <div class="demo-input-section">
                        <label class="demo-input-label">Enter text to summarize:</label>
                        <textarea class="demo-textarea" id="demoInput" placeholder="Paste your text here..."></textarea>
                    </div>
                    <div class="demo-button-group">
                        <button class="btn-demo-action" onclick="runDemo('text-summarizer')">Generate Summary</button>
                        <button class="btn-demo-secondary" onclick="clearDemo()">Clear</button>
                    </div>
                    <div class="demo-output-section">
                        <span class="demo-output-label">Summary:</span>
                        <div class="demo-output-content" id="demoOutput">Your summary will appear here...</div>
                    </div>
                </div>
            `;
        
        case 'content-writer':
            return `
                <div class="demo-interface">
                    <div class="demo-input-section">
                        <label class="demo-input-label">Enter topic or keywords:</label>
                        <input type="text" class="demo-input" id="demoInput" placeholder="e.g., AI technology trends 2025">
                    </div>
                    <div class="demo-button-group">
                        <button class="btn-demo-action" onclick="runDemo('content-writer')">Generate Content</button>
                        <button class="btn-demo-secondary" onclick="clearDemo()">Clear</button>
                    </div>
                    <div class="demo-output-section">
                        <span class="demo-output-label">Generated Content:</span>
                        <div class="demo-output-content" id="demoOutput">Your content will appear here...</div>
                    </div>
                </div>
            `;
        
        case 'image-generator':
            return `
                <div class="demo-interface">
                    <div class="demo-input-section">
                        <label class="demo-input-label">Describe the image you want to create:</label>
                        <textarea class="demo-textarea" id="demoInput" placeholder="e.g., A futuristic city at sunset with flying cars"></textarea>
                    </div>
                    <div class="demo-button-group">
                        <button class="btn-demo-action" onclick="runDemo('image-generator')">Generate Image</button>
                        <button class="btn-demo-secondary" onclick="clearDemo()">Clear</button>
                    </div>
                    <div class="demo-output-section">
                        <span class="demo-output-label">Generated Image:</span>
                        <div class="demo-output-content" id="demoOutput">Your image will appear here...</div>
                    </div>
                </div>
            `;
        
        default:
            return `
                <div class="demo-interface">
                    <div class="demo-input-section">
                        <label class="demo-input-label">Input:</label>
                        <textarea class="demo-textarea" id="demoInput" placeholder="Enter your input here..."></textarea>
                    </div>
                    <div class="demo-button-group">
                        <button class="btn-demo-action" onclick="runDemo('${demoType}')">Run Demo</button>
                        <button class="btn-demo-secondary" onclick="clearDemo()">Clear</button>
                    </div>
                    <div class="demo-output-section">
                        <span class="demo-output-label">Output:</span>
                        <div class="demo-output-content" id="demoOutput">Your result will appear here...</div>
                    </div>
                </div>
            `;
    }
}

// Setup demo functionality
function setupDemoFunctionality(demoType) {
    // Add any demo-specific setup here
}

// Run demo
function runDemo(demoType) {
    const input = document.getElementById('demoInput').value;
    const output = document.getElementById('demoOutput');
    
    if (!input.trim()) {
        output.textContent = 'Please enter some input first.';
        return;
    }

    // Show loading
    output.innerHTML = '<div class="demo-loading"><div class="demo-spinner"></div><span>Processing...</span></div>';

    // Simulate AI processing
    setTimeout(() => {
        let result = '';
        
        switch(demoType) {
            case 'text-summarizer':
                result = `Summary: ${input.substring(0, 100)}...\n\nKey Points:\n• Main idea extracted\n• Important details highlighted\n• Concise overview provided`;
                break;
            case 'content-writer':
                result = `Generated Content:\n\n${input} is revolutionizing the way we work and live. This technology has shown tremendous potential in various industries...\n\n[This is a demo. Actual AI-generated content would be more comprehensive and tailored to your needs.]`;
                break;
            case 'image-generator':
                result = `🎨 Image generation simulated!\n\nPrompt: "${input}"\n\nIn a real implementation, an AI-generated image would appear here based on your description.`;
                break;
            default:
                result = `Processed: ${input}\n\n[Demo result - actual AI processing would provide more detailed output]`;
        }
        
        output.textContent = result;
    }, 2000);
}

// Clear demo
function clearDemo() {
    const input = document.getElementById('demoInput');
    const output = document.getElementById('demoOutput');
    
    input.value = '';
    output.textContent = 'Your result will appear here...';
}
