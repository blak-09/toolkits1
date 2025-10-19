// LLM Guide JavaScript - Interactive Functionality

// Guide Content Data
const guideContent = {
    introduction: `
        <section id="introduction" class="guide-section">
            <h2 class="section-heading">Introduction to Large Language Models</h2>
            <p class="section-text">
                Large Language Models (LLMs) are artificial intelligence systems trained on vast amounts of text data
                to understand and generate human-like text. They represent one of the most significant breakthroughs
                in AI, enabling machines to perform tasks like writing, coding, analysis, and creative work.
            </p>
            
            <div class="info-box">
                <div class="info-icon">💡</div>
                <div class="info-content">
                    <h4>What Makes LLMs Special?</h4>
                    <p>LLMs can understand context, follow instructions, and generate coherent responses across virtually any topic, making them incredibly versatile tools for both personal and professional use.</p>
                </div>
            </div>

            <h3 class="subsection-heading">How LLMs Work</h3>
            <p class="section-text">
                LLMs are built using neural networks called transformers. They learn patterns from billions of words,
                enabling them to predict what text should come next in any given context. This simple mechanism
                allows them to perform complex tasks like:
            </p>
            <ul class="feature-list">
                <li>✨ Writing and editing content</li>
                <li>💻 Writing and debugging code</li>
                <li>🔍 Analyzing and summarizing information</li>
                <li>🌐 Translating between languages</li>
                <li>🎯 Answering questions and providing explanations</li>
                <li>🎨 Creative brainstorming and ideation</li>
            </ul>
        </section>
    `,
    
    popularLlms: `
        <section id="popular-llms" class="guide-section">
            <h2 class="section-heading">Popular LLM Tools</h2>
            <p class="section-text">
                Several powerful LLMs are available today, each with unique strengths and capabilities.
            </p>

            <div class="llm-cards-grid">
                <div class="llm-card">
                    <div class="llm-header">
                        <div class="llm-icon" style="background: linear-gradient(135deg, #10a37f 0%, #1a7f64 100%);">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                                <circle cx="12" cy="12" r="10"/>
                            </svg>
                        </div>
                        <div>
                            <h3 class="llm-name">ChatGPT</h3>
                            <p class="llm-company">OpenAI</p>
                        </div>
                        <span class="popular-badge">Most Popular</span>
                    </div>
                    <p class="llm-description">
                        The most widely used LLM, offering exceptional versatility for writing, coding, analysis, and creative tasks.
                    </p>
                    <div class="llm-features">
                        <span class="feature-tag">GPT-4 Turbo</span>
                        <span class="feature-tag">Vision</span>
                        <span class="feature-tag">DALL-E Integration</span>
                    </div>
                    <div class="llm-pricing">
                        <span class="price">Free - $20/mo</span>
                        <a href="https://chat.openai.com" target="_blank" class="try-btn">Try Now →</a>
                    </div>
                </div>

                <div class="llm-card">
                    <div class="llm-header">
                        <div class="llm-icon" style="background: linear-gradient(135deg, #d97757 0%, #c96543 100%);">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                                <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
                            </svg>
                        </div>
                        <div>
                            <h3 class="llm-name">Claude</h3>
                            <p class="llm-company">Anthropic</p>
                        </div>
                    </div>
                    <p class="llm-description">
                        Known for long-form content, detailed analysis, and strong safety measures. Excellent for complex reasoning.
                    </p>
                    <div class="llm-features">
                        <span class="feature-tag">200K Context</span>
                        <span class="feature-tag">Safe & Ethical</span>
                        <span class="feature-tag">Analysis</span>
                    </div>
                    <div class="llm-pricing">
                        <span class="price">Free - $20/mo</span>
                        <a href="https://claude.ai" target="_blank" class="try-btn">Try Now →</a>
                    </div>
                </div>

                <div class="llm-card">
                    <div class="llm-header">
                        <div class="llm-icon" style="background: linear-gradient(135deg, #4285f4 0%, #34a853 100%);">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                            </svg>
                        </div>
                        <div>
                            <h3 class="llm-name">Gemini</h3>
                            <p class="llm-company">Google</p>
                        </div>
                    </div>
                    <p class="llm-description">
                        Google's multimodal AI with strong integration into Google services and real-time web access.
                    </p>
                    <div class="llm-features">
                        <span class="feature-tag">Multimodal</span>
                        <span class="feature-tag">Real-time Data</span>
                        <span class="feature-tag">Google Integration</span>
                    </div>
                    <div class="llm-pricing">
                        <span class="price">Free - $20/mo</span>
                        <a href="https://gemini.google.com" target="_blank" class="try-btn">Try Now →</a>
                    </div>
                </div>
            </div>
        </section>
    `,
    
    gettingStarted: `
        <section id="getting-started" class="guide-section">
            <h2 class="section-heading">Getting Started with LLMs</h2>
            
            <div class="steps-container">
                <div class="step-card">
                    <div class="step-number">1</div>
                    <div>
                        <h3 class="step-title">Choose Your LLM</h3>
                        <p class="step-description">
                            Start with ChatGPT if you're new - it's free, easy to use, and handles most tasks well.
                            Try Claude for longer documents or Gemini for Google integration.
                        </p>
                    </div>
                </div>

                <div class="step-card">
                    <div class="step-number">2</div>
                    <div>
                        <h3 class="step-title">Create an Account</h3>
                        <p class="step-description">
                            Sign up with your email or Google account. Most LLMs offer free tiers that are perfect
                            for learning and experimentation.
                        </p>
                    </div>
                </div>

                <div class="step-card">
                    <div class="step-number">3</div>
                    <div>
                        <h3 class="step-title">Start with Simple Prompts</h3>
                        <p class="step-description">
                            Begin with straightforward requests like "Explain quantum computing in simple terms" or
                            "Help me write a professional email."
                        </p>
                    </div>
                </div>

                <div class="step-card">
                    <div class="step-number">4</div>
                    <div>
                        <h3 class="step-title">Learn from Results</h3>
                        <p class="step-description">
                            Pay attention to how the AI responds. Refine your prompts based on what works and what doesn't.
                            The more you use LLMs, the better you'll get at prompting.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    `,
    
    promptingBasics: `
        <section id="prompting-basics" class="guide-section">
            <h2 class="section-heading">Prompting Basics: The Foundation</h2>
            <p class="section-text">
                Effective prompting is the key to getting great results from LLMs. Here's what you need to know:
            </p>

            <h3 class="subsection-heading">The 5 Elements of a Great Prompt</h3>
            
            <div class="prompt-elements">
                <div class="prompt-element">
                    <div class="element-icon">🎯</div>
                    <div class="element-content">
                        <h4>1. Clear Objective</h4>
                        <p>Be specific about what you want. Instead of "write content," say "write a 300-word blog intro about sustainable fashion."</p>
                    </div>
                </div>

                <div class="prompt-element">
                    <div class="element-icon">👤</div>
                    <div class="element-content">
                        <h4>2. Context & Role</h4>
                        <p>Give the AI context: "You are an expert marketing consultant helping a startup." This shapes the response style.</p>
                    </div>
                </div>

                <div class="prompt-element">
                    <div class="element-icon">📋</div>
                    <div class="element-content">
                        <h4>3. Format Specification</h4>
                        <p>Tell the AI how to structure the output: "Provide your answer as a bullet list" or "Format as a table."</p>
                    </div>
                </div>

                <div class="prompt-element">
                    <div class="element-icon">🎨</div>
                    <div class="element-content">
                        <h4>4. Tone & Style</h4>
                        <p>Specify the voice: "Write in a casual, friendly tone" or "Use professional, technical language."</p>
                    </div>
                </div>

                <div class="prompt-element">
                    <div class="element-icon">⚡</div>
                    <div class="element-content">
                        <h4>5. Examples (Optional)</h4>
                        <p>Show examples of what you want: "Like this: [example]." This dramatically improves accuracy.</p>
                    </div>
                </div>
            </div>

            <div class="example-box">
                <h4 class="example-title">❌ Weak Prompt</h4>
                <div class="prompt-code">
Write about coffee
                </div>
            </div>

            <div class="example-box success">
                <h4 class="example-title">✅ Strong Prompt</h4>
                <div class="prompt-code">
You are a professional content writer. Write a 250-word engaging blog introduction about the health benefits of coffee. Use a friendly, informative tone and include 2-3 scientific facts. Format with short paragraphs for easy reading.
                </div>
            </div>
        </section>
    `,
    
    advancedTechniques: `
        <section id="advanced-techniques" class="guide-section">
            <h2 class="section-heading">Advanced Prompting Techniques</h2>
            
            <div class="technique-grid">
                <div class="technique-card">
                    <h3 class="technique-title">🔗 Chain-of-Thought</h3>
                    <p class="technique-desc">
                        Ask the AI to "think step by step" or "show your reasoning." This improves accuracy on complex problems.
                    </p>
                    <div class="technique-example">
                        <strong>Example:</strong> "Calculate the project timeline. Think step by step and show your reasoning for each phase."
                    </div>
                </div>

                <div class="technique-card">
                    <h3 class="technique-title">🎭 Role Playing</h3>
                    <p class="technique-desc">
                        Assign the AI specific expert roles to get specialized knowledge and perspectives.
                    </p>
                    <div class="technique-example">
                        <strong>Example:</strong> "You are a senior software architect with 15 years of experience. Review this code..."
                    </div>
                </div>

                <div class="technique-card">
                    <h3 class="technique-title">🔄 Iterative Refinement</h3>
                    <p class="technique-desc">
                        Start broad, then refine. Use follow-up prompts to improve and customize the output.
                    </p>
                    <div class="technique-example">
                        <strong>Example:</strong> First: "Write a marketing email" → Then: "Make it more persuasive" → "Add urgency"
                    </div>
                </div>

                <div class="technique-card">
                    <h3 class="technique-title">📊 Structured Output</h3>
                    <p class="technique-desc">
                        Request specific formats like JSON, tables, or markdown for easier processing.
                    </p>
                    <div class="technique-example">
                        <strong>Example:</strong> "Provide a comparison table with columns: Feature, Tool A, Tool B, Winner"
                    </div>
                </div>

                <div class="technique-card">
                    <h3 class="technique-title">🎯 Few-Shot Learning</h3>
                    <p class="technique-desc">
                        Provide 2-3 examples of input-output pairs before your actual request.
                    </p>
                    <div class="technique-example">
                        <strong>Example:</strong> "Positive: Great! → 5 stars, Negative: Terrible → 1 star. Now classify: 'Pretty good'"
                    </div>
                </div>

                <div class="technique-card">
                    <h3 class="technique-title">🚫 Constraint Setting</h3>
                    <p class="technique-desc">
                        Set clear boundaries: word limits, forbidden topics, required elements.
                    </p>
                    <div class="technique-example">
                        <strong>Example:</strong> "Write in exactly 100 words. Do not use jargon. Must include 3 action items."
                    </div>
                </div>
            </div>
        </section>
    `,
    
    useCases: `
        <section id="use-cases" class="guide-section">
            <h2 class="section-heading">Real-World Use Cases</h2>
            
            <div class="use-case-tabs">
                <div class="tab-buttons">
                    <button class="tab-btn active" data-tab="content">📝 Content Creation</button>
                    <button class="tab-btn" data-tab="coding">💻 Coding</button>
                    <button class="tab-btn" data-tab="business">💼 Business</button>
                    <button class="tab-btn" data-tab="learning">📚 Learning</button>
                </div>

                <div class="tab-content active" data-tab-content="content">
                    <h3>Content Creation Use Cases</h3>
                    <ul class="use-case-list">
                        <li><strong>Blog Writing:</strong> Generate outlines, drafts, and final posts on any topic</li>
                        <li><strong>Social Media:</strong> Create engaging posts, captions, and hashtag strategies</li>
                        <li><strong>Email Marketing:</strong> Write compelling subject lines and email sequences</li>
                        <li><strong>SEO Content:</strong> Optimize articles for search engines with keywords</li>
                        <li><strong>Product Descriptions:</strong> Create persuasive descriptions for e-commerce</li>
                        <li><strong>Video Scripts:</strong> Write engaging scripts for YouTube or TikTok</li>
                    </ul>
                    <div class="use-case-prompt">
                        <strong>Try this prompt:</strong>
                        <code>"Create a 5-post social media content calendar for a sustainable fashion brand. Include captions, hashtags, and best posting times."</code>
                    </div>
                </div>

                <div class="tab-content" data-tab-content="coding">
                    <h3>Coding & Development Use Cases</h3>
                    <ul class="use-case-list">
                        <li><strong>Code Generation:</strong> Write functions, classes, and complete programs</li>
                        <li><strong>Debugging:</strong> Find and fix errors in existing code</li>
                        <li><strong>Code Explanation:</strong> Understand complex algorithms and libraries</li>
                        <li><strong>Refactoring:</strong> Improve code quality and performance</li>
                        <li><strong>Documentation:</strong> Generate README files and code comments</li>
                        <li><strong>Testing:</strong> Create unit tests and test cases</li>
                    </ul>
                    <div class="use-case-prompt">
                        <strong>Try this prompt:</strong>
                        <code>"Write a Python function to validate email addresses using regex. Include error handling and unit tests."</code>
                    </div>
                </div>

                <div class="tab-content" data-tab-content="business">
                    <h3>Business & Professional Use Cases</h3>
                    <ul class="use-case-list">
                        <li><strong>Business Plans:</strong> Draft executive summaries and market analysis</li>
                        <li><strong>Reports:</strong> Generate data analysis and insights reports</li>
                        <li><strong>Presentations:</strong> Create slide outlines and talking points</li>
                        <li><strong>Customer Support:</strong> Write response templates and FAQs</li>
                        <li><strong>Meeting Notes:</strong> Summarize meetings and extract action items</li>
                        <li><strong>Proposals:</strong> Draft project proposals and quotes</li>
                    </ul>
                    <div class="use-case-prompt">
                        <strong>Try this prompt:</strong>
                        <code>"Analyze these customer reviews and create a summary report with key themes, sentiment analysis, and actionable recommendations."</code>
                    </div>
                </div>

                <div class="tab-content" data-tab-content="learning">
                    <h3>Learning & Education Use Cases</h3>
                    <ul class="use-case-list">
                        <li><strong>Study Guides:</strong> Create comprehensive study materials from notes</li>
                        <li><strong>Explanations:</strong> Break down complex topics into simple terms</li>
                        <li><strong>Practice Questions:</strong> Generate quiz questions and flashcards</li>
                        <li><strong>Essay Feedback:</strong> Get suggestions to improve writing</li>
                        <li><strong>Research Help:</strong> Find sources and summarize papers</li>
                        <li><strong>Language Learning:</strong> Practice conversations and translations</li>
                    </ul>
                    <div class="use-case-prompt">
                        <strong>Try this prompt:</strong>
                        <code>"Explain quantum entanglement to me like I'm 12 years old. Use simple analogies and no complex math."</code>
                    </div>
                </div>
            </div>
        </section>
    `,
    
    bestPractices: `
        <section id="best-practices" class="guide-section">
            <h2 class="section-heading">Best Practices for Working with LLMs</h2>
            
            <div class="best-practices-grid">
                <div class="practice-card do">
                    <h3 class="practice-title">✅ DO</h3>
                    <ul class="practice-list">
                        <li>Be specific and clear in your prompts</li>
                        <li>Iterate and refine your requests</li>
                        <li>Verify important facts and information</li>
                        <li>Use examples to guide the output</li>
                        <li>Break complex tasks into smaller steps</li>
                        <li>Experiment with different phrasings</li>
                        <li>Save effective prompts for reuse</li>
                    </ul>
                </div>

                <div class="practice-card dont">
                    <h3 class="practice-title">❌ DON'T</h3>
                    <ul class="practice-list">
                        <li>Rely on LLMs for critical decisions without verification</li>
                        <li>Share sensitive or personal information</li>
                        <li>Assume all outputs are factually correct</li>
                        <li>Use vague or ambiguous prompts</li>
                        <li>Expect perfect results on the first try</li>
                        <li>Trust LLMs for real-time information (unless specified)</li>
                        <li>Ignore the context window limitations</li>
                    </ul>
                </div>
            </div>

            <div class="tip-box">
                <div class="tip-icon">💡</div>
                <div class="tip-content">
                    <h4>Pro Tip: The Conversation is Your Workspace</h4>
                    <p>Think of each conversation as a workspace. The AI remembers previous messages, so you can build on earlier responses, ask follow-up questions, and refine outputs iteratively.</p>
                </div>
            </div>
        </section>
    `,
    
    limitations: `
        <section id="limitations" class="guide-section">
            <h2 class="section-heading">Limitations & Ethical Considerations</h2>
            
            <h3 class="subsection-heading">Current Limitations</h3>
            <div class="prompt-elements">
                <div class="prompt-element">
                    <div class="element-icon">⚠️</div>
                    <div class="element-content">
                        <h4>Hallucinations</h4>
                        <p>LLMs can confidently generate incorrect information. Always verify facts, especially for critical decisions.</p>
                    </div>
                </div>

                <div class="prompt-element">
                    <div class="element-icon">📅</div>
                    <div class="element-content">
                        <h4>Knowledge Cutoff</h4>
                        <p>Most LLMs have a training cutoff date and may not have current information unless they have web access.</p>
                    </div>
                </div>

                <div class="prompt-element">
                    <div class="element-icon">🧠</div>
                    <div class="element-content">
                        <h4>Reasoning Limits</h4>
                        <p>While impressive, LLMs can struggle with complex math, logic puzzles, and multi-step reasoning.</p>
                    </div>
                </div>

                <div class="prompt-element">
                    <div class="element-icon">🎭</div>
                    <div class="element-content">
                        <h4>Bias & Fairness</h4>
                        <p>LLMs can reflect biases present in their training data. Be aware of potential unfair or stereotypical outputs.</p>
                    </div>
                </div>
            </div>

            <h3 class="subsection-heading">Ethical Use Guidelines</h3>
            <div class="info-box">
                <div class="info-icon">🤝</div>
                <div class="info-content">
                    <h4>Responsible AI Use</h4>
                    <p><strong>• Transparency:</strong> Disclose when content is AI-generated, especially in professional contexts.<br>
                    <strong>• Verification:</strong> Always fact-check important information before sharing or acting on it.<br>
                    <strong>• Privacy:</strong> Never input sensitive personal data, passwords, or confidential information.<br>
                    <strong>• Attribution:</strong> Credit sources appropriately and don't claim AI outputs as entirely your own work.<br>
                    <strong>• Impact:</strong> Consider how AI tools affect jobs, creativity, and society.</p>
                </div>
            </div>

            <div class="tip-box">
                <div class="tip-icon">🌟</div>
                <div class="tip-content">
                    <h4>The Future of LLMs</h4>
                    <p>LLMs are rapidly evolving. Expect improvements in accuracy, reasoning, multimodal capabilities, and reduced hallucinations. Stay updated with the latest developments and best practices.</p>
                </div>
            </div>
        </section>
    `
};

// Initialize the guide
document.addEventListener('DOMContentLoaded', () => {
    loadGuideContent();
    initializeNavigation();
    initializeTabSwitching();
    initializeScrollProgress();
    initializeBackToTop();
});

// Load all guide content
function loadGuideContent() {
    const guideMain = document.getElementById('guideMain');
    if (!guideMain) return;
    
    // Load all sections
    guideMain.innerHTML = Object.values(guideContent).join('');
    
    // Reinitialize tab switching after content is loaded
    setTimeout(() => {
        initializeTabSwitching();
    }, 100);
}

// Navigation and active section tracking
function initializeNavigation() {
    const tocLinks = document.querySelectorAll('.toc-link');
    const sections = document.querySelectorAll('.guide-section');
    
    // Smooth scroll on TOC link click
    tocLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                
                // Update active link
                tocLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });
    
    // Update active link on scroll
    const observerOptions = {
        root: null,
        rootMargin: '-100px 0px -66%',
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                tocLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => observer.observe(section));
}

// Tab switching functionality
function initializeTabSwitching() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Show corresponding content
            const targetContent = document.querySelector(`[data-tab-content="${targetTab}"]`);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

// Reading progress tracking
function initializeScrollProgress() {
    const progressFill = document.getElementById('readProgress');
    
    window.addEventListener('scroll', () => {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = window.scrollY;
        const progress = (scrolled / documentHeight) * 100;
        
        if (progressFill) {
            progressFill.style.width = `${progress}%`;
        }
    });
}

// Back to top button
function initializeBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (!backToTopBtn) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Analytics tracking (optional)
function trackGuideInteraction(action, label) {
    console.log(`Guide Interaction: ${action} - ${label}`);
    // Add your analytics tracking here (e.g., Google Analytics)
}
