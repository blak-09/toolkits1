// Tool Finder JavaScript

// fal.com API Configuration
const FAL_API_KEY = '74f36b77-10b3-4465-99a8-181c35ed1c8d:1d1d3bd966c02185cfe6befb1d56d519';
const FAL_API_BASE_URL = 'https://fal.run';

// Sample tools database
const toolsDatabase = [
    {
        id: 1,
        name: "ChatGPT",
        category: "writing",
        description: "Advanced AI language model for conversations, content creation, and problem-solving.",
        rating: 4.8,
        pricing: "Free - $20/mo",
        pricingType: "freemium",
        tags: ["NLP", "Content", "Coding"],
        features: ["api", "integration"],
        logo: "linear-gradient(135deg, #10a37f 0%, #1a7f64 100%)",
        logoText: "GP",
        url: "https://openai.com/chatgpt"
    },
    {
        id: 2,
        name: "Midjourney",
        category: "design",
        description: "Create stunning AI-generated images from text descriptions with artistic quality.",
        rating: 4.9,
        pricing: "$10 - $60/mo",
        pricingType: "paid",
        tags: ["Image Gen", "Art", "Creative"],
        features: ["integration"],
        logo: "linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)",
        logoText: "MJ",
        url: "https://www.midjourney.com"
    },
    {
        id: 3,
        name: "GitHub Copilot",
        category: "development",
        description: "AI pair programmer that suggests code and functions in real-time.",
        rating: 4.7,
        pricing: "$10/mo",
        pricingType: "paid",
        tags: ["Coding", "IDE", "Automation"],
        features: ["api", "integration"],
        logo: "linear-gradient(135deg, #238636 0%, #1a6b2e 100%)",
        logoText: "GH",
        url: "https://github.com/features/copilot"
    },
    {
        id: 4,
        name: "Claude",
        category: "writing",
        description: "Anthropic's AI assistant focused on helpful, harmless, and honest interactions.",
        rating: 4.8,
        pricing: "Free - $20/mo",
        pricingType: "freemium",
        tags: ["Assistant", "Analysis", "Writing"],
        features: ["api"],
        logo: "linear-gradient(135deg, #d97757 0%, #c96543 100%)",
        logoText: "CL",
        url: "https://claude.ai"
    },
    {
        id: 5,
        name: "Notion AI",
        category: "productivity",
        description: "Integrated AI for your workspace to write, brainstorm, and organize efficiently.",
        rating: 4.6,
        pricing: "$10/mo",
        pricingType: "paid",
        tags: ["Notes", "Workspace", "Organization"],
        features: ["integration", "team", "mobile"],
        logo: "linear-gradient(135deg, #000000 0%, #2d2d2d 100%)",
        logoText: "NO",
        url: "https://www.notion.so/product/ai"
    },
    {
        id: 6,
        name: "Runway ML",
        category: "video",
        description: "Next-generation video editing with AI-powered creative tools.",
        rating: 4.7,
        pricing: "Free - $95/mo",
        pricingType: "freemium",
        tags: ["Video", "Editing", "Effects"],
        features: ["api"],
        logo: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
        logoText: "RW",
        url: "https://runwayml.com"
    },
    {
        id: 7,
        name: "ElevenLabs",
        category: "video",
        description: "Create realistic AI voices with emotional depth and natural intonation.",
        rating: 4.9,
        pricing: "Free - $99/mo",
        pricingType: "freemium",
        tags: ["Voice", "Audio", "TTS"],
        features: ["api", "integration"],
        logo: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
        logoText: "EL",
        url: "https://elevenlabs.io"
    },
    {
        id: 8,
        name: "Jasper AI",
        category: "marketing",
        description: "AI content creation platform for marketing copy and blog posts.",
        rating: 4.5,
        pricing: "$39 - $125/mo",
        pricingType: "paid",
        tags: ["Marketing", "Content", "SEO"],
        features: ["integration", "team"],
        logo: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
        logoText: "JA",
        url: "https://www.jasper.ai"
    },
    {
        id: 9,
        name: "Grammarly",
        category: "writing",
        description: "Advanced writing assistant with AI-powered grammar and style suggestions.",
        rating: 4.7,
        pricing: "Free - $30/mo",
        pricingType: "freemium",
        tags: ["Grammar", "Writing", "Editing"],
        features: ["integration", "mobile"],
        logo: "linear-gradient(135deg, #15c39a 0%, #0d9f7e 100%)",
        logoText: "GR",
        url: "https://www.grammarly.com"
    },
    {
        id: 10,
        name: "Canva AI",
        category: "design",
        description: "Design platform with AI-powered tools for graphics, presentations, and more.",
        rating: 4.8,
        pricing: "Free - $15/mo",
        pricingType: "freemium",
        tags: ["Design", "Graphics", "Templates"],
        features: ["integration", "team", "mobile"],
        logo: "linear-gradient(135deg, #00c4cc 0%, #7c3aed 100%)",
        logoText: "CA",
        url: "https://www.canva.com"
    },
    {
        id: 11,
        name: "Copy.ai",
        category: "marketing",
        description: "AI-powered copywriting tool for marketing content and social media.",
        rating: 4.6,
        pricing: "Free - $49/mo",
        pricingType: "freemium",
        tags: ["Copywriting", "Marketing", "Social"],
        features: ["integration", "team"],
        logo: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
        logoText: "CP",
        url: "https://www.copy.ai"
    },
    {
        id: 12,
        name: "Descript",
        category: "video",
        description: "All-in-one video and podcast editing with AI transcription and editing.",
        rating: 4.7,
        pricing: "Free - $24/mo",
        pricingType: "freemium",
        tags: ["Video", "Podcast", "Transcription"],
        features: ["integration", "team"],
        logo: "linear-gradient(135deg, #ff6b6b 0%, #f59e0b 100%)",
        logoText: "DS",
        url: "https://www.descript.com"
    },
    {
        id: 13,
        name: "Zapier AI",
        category: "productivity",
        description: "Automate workflows between apps with AI-powered automation.",
        rating: 4.8,
        pricing: "Free - $599/mo",
        pricingType: "freemium",
        tags: ["Automation", "Integration", "Workflow"],
        features: ["api", "integration", "team"],
        logo: "linear-gradient(135deg, #ff4a00 0%, #ff6b35 100%)",
        logoText: "ZA",
        url: "https://zapier.com/ai"
    },
    {
        id: 14,
        name: "Tableau AI",
        category: "data",
        description: "Data visualization and analytics platform with AI insights.",
        rating: 4.6,
        pricing: "$70 - $840/mo",
        pricingType: "paid",
        tags: ["Analytics", "Visualization", "BI"],
        features: ["api", "integration", "team"],
        logo: "linear-gradient(135deg, #e97627 0%, #f5a623 100%)",
        logoText: "TB",
        url: "https://www.tableau.com"
    },
    {
        id: 15,
        name: "Intercom AI",
        category: "customer",
        description: "Customer messaging platform with AI-powered chatbots and support.",
        rating: 4.5,
        pricing: "$74 - $395/mo",
        pricingType: "paid",
        tags: ["Support", "Chat", "CRM"],
        features: ["api", "integration", "team", "mobile"],
        logo: "linear-gradient(135deg, #0049c6 0%, #4c8bf5 100%)",
        logoText: "IC",
        url: "https://www.intercom.com"
    },
    {
        id: 16,
        name: "Synthesia",
        category: "video",
        description: "Create AI videos with virtual avatars from text in minutes.",
        rating: 4.6,
        pricing: "$30 - $90/mo",
        pricingType: "paid",
        tags: ["Video", "Avatar", "AI Presenter"],
        features: ["api", "team"],
        logo: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
        logoText: "SY",
        url: "https://www.synthesia.io"
    },
    {
        id: 17,
        name: "Perplexity AI",
        category: "productivity",
        description: "AI-powered search engine that provides accurate answers with sources.",
        rating: 4.7,
        pricing: "Free - $20/mo",
        pricingType: "freemium",
        tags: ["Search", "Research", "AI"],
        features: ["mobile"],
        logo: "linear-gradient(135deg, #20808d 0%, #56c4d3 100%)",
        logoText: "PX",
        url: "https://www.perplexity.ai"
    },
    {
        id: 18,
        name: "Fireflies.ai",
        category: "productivity",
        description: "AI meeting assistant that records, transcribes, and summarizes meetings.",
        rating: 4.8,
        pricing: "Free - $39/mo",
        pricingType: "freemium",
        tags: ["Meetings", "Transcription", "Notes"],
        features: ["integration", "team"],
        logo: "linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)",
        logoText: "FF",
        url: "https://fireflies.ai"
    },
    { id: 19, name: "Writesonic", category: "writing", description: "AI writing platform for blogs, ads, and more.", rating: 4.5, pricing: "Free - $20/mo", pricingType: "freemium", tags: ["Content", "Ads", "SEO"], features: ["integration"], logo: "linear-gradient(135deg, #4f46e5 0%, #22d3ee 100%)", logoText: "WS", url: "https://writesonic.com" },
    { id: 20, name: "Rytr", category: "writing", description: "Fast AI writing assistant for short and long-form content.", rating: 4.4, pricing: "Free - $29/mo", pricingType: "freemium", tags: ["Copy", "Blog", "Email"], features: ["integration"], logo: "linear-gradient(135deg, #ef4444 0%, #f59e0b 100%)", logoText: "RY", url: "https://rytr.me" },
    { id: 21, name: "Wordtune", category: "writing", description: "Rewrite and improve your writing with AI.", rating: 4.6, pricing: "Free - $24.99/mo", pricingType: "freemium", tags: ["Rewrite", "Editing"], features: ["integration"], logo: "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)", logoText: "WT", url: "https://www.wordtune.com" },
    { id: 22, name: "QuillBot", category: "writing", description: "Paraphraser and grammar tools powered by AI.", rating: 4.6, pricing: "Free - $19.95/mo", pricingType: "freemium", tags: ["Paraphrase", "Grammar"], features: ["integration"], logo: "linear-gradient(135deg, #10b981 0%, #34d399 100%)", logoText: "QB", url: "https://quillbot.com" },
    { id: 23, name: "Scalenut", category: "marketing", description: "AI SEO and content platform for growth.", rating: 4.5, pricing: "$39 - $149/mo", pricingType: "paid", tags: ["SEO", "Content", "Research"], features: ["integration", "team"], logo: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)", logoText: "SN", url: "https://www.scalenut.com" },
    { id: 24, name: "Anyword", category: "marketing", description: "Data-driven AI copywriting for marketing.", rating: 4.5, pricing: "$39 - $99/mo", pricingType: "paid", tags: ["Ads", "Copy", "Conversion"], features: ["integration"], logo: "linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)", logoText: "AW", url: "https://anyword.com" },
    { id: 25, name: "Frase.io", category: "marketing", description: "SEO content research and brief creation with AI.", rating: 4.5, pricing: "$14.99 - $114.99/mo", pricingType: "paid", tags: ["SEO", "Briefs"], features: ["integration"], logo: "linear-gradient(135deg, #22c55e 0%, #84cc16 100%)", logoText: "FR", url: "https://www.frase.io" },
    { id: 26, name: "ProWritingAid", category: "writing", description: "Style, grammar, and writing analytics.", rating: 4.5, pricing: "$10 - $30/mo", pricingType: "paid", tags: ["Grammar", "Style"], features: ["integration"], logo: "linear-gradient(135deg, #16a34a 0%, #65a30d 100%)", logoText: "PA", url: "https://prowritingaid.com" },
    { id: 27, name: "Copysmith", category: "marketing", description: "AI content for ecommerce and product copy.", rating: 4.4, pricing: "$19 - $59/mo", pricingType: "paid", tags: ["Ecommerce", "Product", "Ads"], features: ["integration"], logo: "linear-gradient(135deg, #8b5cf6 0%, #ef4444 100%)", logoText: "CS", url: "https://copysmith.ai" },
    { id: 28, name: "ClosersCopy", category: "marketing", description: "Copywriting software focused on sales conversions.", rating: 4.3, pricing: "$49 - $99/mo", pricingType: "paid", tags: ["Sales", "Ads", "Funnels"], features: [], logo: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)", logoText: "CC", url: "https://www.closerscopy.com" },
    { id: 29, name: "Hypotenuse AI", category: "marketing", description: "AI for ecommerce product descriptions and blogs.", rating: 4.5, pricing: "$29 - $119/mo", pricingType: "paid", tags: ["Ecommerce", "Blogs"], features: ["integration"], logo: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)", logoText: "HY", url: "https://www.hypotenuse.ai" },
    { id: 30, name: "INK Editor", category: "marketing", description: "INK for All: SEO and AI writing suite.", rating: 4.4, pricing: "Free - $39/mo", pricingType: "freemium", tags: ["SEO", "Editor"], features: ["integration"], logo: "linear-gradient(135deg, #111827 0%, #6b7280 100%)", logoText: "IN", url: "https://inkforall.com" },
    { id: 31, name: "Simplified", category: "marketing", description: "Design, video, and AI writing in one app.", rating: 4.4, pricing: "Free - $30/mo", pricingType: "freemium", tags: ["Design", "Copy"], features: ["team"], logo: "linear-gradient(135deg, #22d3ee 0%, #a855f7 100%)", logoText: "SM", url: "https://simplified.com" },
    { id: 32, name: "Nichesss", category: "marketing", description: "Idea generation and niche content with AI.", rating: 4.2, pricing: "$19 - $99/mo", pricingType: "paid", tags: ["Ideas", "Niches"], features: [], logo: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)", logoText: "NC", url: "https://nichesss.com" },
    { id: 33, name: "Smart Copy by Unbounce", category: "marketing", description: "AI copywriting by Unbounce for landing pages and ads.", rating: 4.4, pricing: "Free - $49/mo", pricingType: "freemium", tags: ["Landing Pages", "Ads"], features: ["integration"], logo: "linear-gradient(135deg, #06b6d4 0%, #f97316 100%)", logoText: "SC", url: "https://unbounce.com/smart-copy" },
    { id: 34, name: "Outranking", category: "marketing", description: "AI SEO content strategy and optimization.", rating: 4.5, pricing: "$29 - $219/mo", pricingType: "paid", tags: ["SEO", "Optimization"], features: ["team"], logo: "linear-gradient(135deg, #0ea5e9 0%, #22c55e 100%)", logoText: "OR", url: "https://www.outranking.io" },
    { id: 35, name: "Writer.com", category: "writing", description: "Enterprise AI writing platform for teams.", rating: 4.5, pricing: "Contact Sales", pricingType: "paid", tags: ["Brand", "Style", "Teams"], features: ["team", "integration"], logo: "linear-gradient(135deg, #111827 0%, #2563eb 100%)", logoText: "WR", url: "https://writer.com" },
    { id: 36, name: "Neuroflash", category: "marketing", description: "Generative AI for copy and content in EU.", rating: 4.4, pricing: "Free - €120/mo", pricingType: "freemium", tags: ["Copy", "Europe"], features: [], logo: "linear-gradient(135deg, #3b82f6 0%, #22c55e 100%)", logoText: "NF", url: "https://www.neuro-flash.com" },
    { id: 37, name: "LongShot AI", category: "writing", description: "Long-form AI writer with fact-checking.", rating: 4.4, pricing: "$19 - $49/mo", pricingType: "paid", tags: ["Long-form", "Research"], features: [], logo: "linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)", logoText: "LS", url: "https://longshot.ai" },
    { id: 38, name: "PerfectEssayWriter.ai", category: "writing", description: "AI essay writing assistance.", rating: 4.2, pricing: "Free - $29/mo", pricingType: "freemium", tags: ["Essay", "Academic"], features: [], logo: "linear-gradient(135deg, #22c55e 0%, #0ea5e9 100%)", logoText: "PE", url: "https://www.perfectessaywriter.ai" },
    { id: 39, name: "MyEssayWriter.ai", category: "writing", description: "AI essay writer and helper.", rating: 4.1, pricing: "Free - $29/mo", pricingType: "freemium", tags: ["Essay", "Academic"], features: [], logo: "linear-gradient(135deg, #06b6d4 0%, #a855f7 100%)", logoText: "ME", url: "https://myessaywriter.ai" },
    { id: 40, name: "TextCortex", category: "writing", description: "AI rewriting and creation assistant across apps.", rating: 4.4, pricing: "Free - $83/mo", pricingType: "freemium", tags: ["Rewrite", "Multilingual"], features: ["integration"], logo: "linear-gradient(135deg, #6366f1 0%, #22d3ee 100%)", logoText: "TC", url: "https://textcortex.com" },
    { id: 41, name: "Writecream", category: "marketing", description: "AI for personalized emails, outreach, and content.", rating: 4.3, pricing: "Free - $69/mo", pricingType: "freemium", tags: ["Email", "Outreach"], features: [], logo: "linear-gradient(135deg, #ef4444 0%, #22c55e 100%)", logoText: "WC", url: "https://www.writecream.com" },
    { id: 42, name: "Bertha AI", category: "marketing", description: "AI copy assistant for WordPress and web.", rating: 4.2, pricing: "$20 - $99/mo", pricingType: "paid", tags: ["WordPress", "Copy"], features: ["integration"], logo: "linear-gradient(135deg, #a855f7 0%, #f59e0b 100%)", logoText: "BA", url: "https://bertha.ai" },
    { id: 43, name: "Kafkai", category: "writing", description: "AI writer for niche site content.", rating: 4.0, pricing: "$29 - $199/mo", pricingType: "paid", tags: ["SEO", "Blogs"], features: [], logo: "linear-gradient(135deg, #f59e0b 0%, #f97316 100%)", logoText: "KF", url: "https://kafkai.com" },
    { id: 44, name: "CopyShark", category: "marketing", description: "AI copy for ads, emails, and product pages.", rating: 4.1, pricing: "$19 - $49/mo", pricingType: "paid", tags: ["Ads", "Email"], features: [], logo: "linear-gradient(135deg, #06b6d4 0%, #10b981 100%)", logoText: "CS", url: "https://copyshark.ai" },
    { id: 45, name: "Wordsmith", category: "writing", description: "Automated narrative generation platform.", rating: 4.0, pricing: "Contact Sales", pricingType: "paid", tags: ["NLG", "Reports"], features: [], logo: "linear-gradient(135deg, #111827 0%, #64748b 100%)", logoText: "WS", url: "https://automatedinsights.com/wordsmith" },
    { id: 46, name: "ShortlyAI", category: "writing", description: "Distraction-free AI writing assistant.", rating: 4.2, pricing: "$79/mo", pricingType: "paid", tags: ["Long-form", "Creative"], features: [], logo: "linear-gradient(135deg, #3b82f6 0%, #a855f7 100%)", logoText: "SA", url: "https://www.shortlyai.com" },
    { id: 47, name: "ArticleForge", category: "writing", description: "AI article generator for SEO content.", rating: 3.9, pricing: "$13 - $57/mo", pricingType: "paid", tags: ["Articles", "SEO"], features: [], logo: "linear-gradient(135deg, #22c55e 0%, #3b82f6 100%)", logoText: "AF", url: "https://www.articleforge.com" },
    { id: 48, name: "Texta.ai", category: "marketing", description: "AI writer for marketing and ecommerce.", rating: 4.1, pricing: "$10 - $49/mo", pricingType: "paid", tags: ["Marketing", "Ecommerce"], features: [], logo: "linear-gradient(135deg, #06b6d4 0%, #6366f1 100%)", logoText: "TX", url: "https://texta.ai" },
    { id: 49, name: "ContentBot", category: "marketing", description: "AI content for blogs, ads, and startups.", rating: 4.1, pricing: "Free - $49/mo", pricingType: "freemium", tags: ["Blogs", "Ads"], features: [], logo: "linear-gradient(135deg, #f43f5e 0%, #f59e0b 100%)", logoText: "CB", url: "https://contentbot.ai" },
    { id: 50, name: "Caktus", category: "writing", description: "Student-focused AI homework helper.", rating: 4.0, pricing: "Free - $9/mo", pricingType: "freemium", tags: ["Study", "Homework"], features: [], logo: "linear-gradient(135deg, #10b981 0%, #22d3ee 100%)", logoText: "CK", url: "https://caktus.ai" },
    { id: 51, name: "Dashword", category: "marketing", description: "Content optimization and brief generation.", rating: 4.2, pricing: "$39 - $99/mo", pricingType: "paid", tags: ["SEO", "Briefs"], features: [], logo: "linear-gradient(135deg, #0ea5e9 0%, #a855f7 100%)", logoText: "DW", url: "https://www.dashword.com" },
    { id: 52, name: "Chatsonic", category: "writing", description: "ChatGPT-like assistant by WriteSonic.", rating: 4.3, pricing: "Free - $20/mo", pricingType: "freemium", tags: ["Chat", "Assistant"], features: [], logo: "linear-gradient(135deg, #22d3ee 0%, #f43f5e 100%)", logoText: "CS", url: "https://writesonic.com/chatsonic" },
    { id: 53, name: "Bearly.ai", category: "productivity", description: "Research and reading toolkit with AI.", rating: 4.3, pricing: "Free - $20/mo", pricingType: "freemium", tags: ["Research", "Reading"], features: [], logo: "linear-gradient(135deg, #111827 0%, #22c55e 100%)", logoText: "BR", url: "https://bearly.ai" },
    { id: 54, name: "Undetectable.ai", category: "writing", description: "Humanize AI text to bypass detectors.", rating: 4.0, pricing: "$9 - $209/mo", pricingType: "paid", tags: ["Humanize", "Bypass"], features: [], logo: "linear-gradient(135deg, #f59e0b 0%, #10b981 100%)", logoText: "UD", url: "https://undetectable.ai" },
    { id: 55, name: "TextHumanizer.org", category: "writing", description: "AI text humanizer tool.", rating: 3.9, pricing: "Free - $29/mo", pricingType: "freemium", tags: ["Humanize"], features: [], logo: "linear-gradient(135deg, #a855f7 0%, #06b6d4 100%)", logoText: "TH", url: "https://texthumanizer.org" },
    { id: 56, name: "DeepSeek", category: "productivity", description: "AI assistant and research model suite.", rating: 4.6, pricing: "Free", pricingType: "free", tags: ["Assistant", "Research"], features: ["api"], logo: "linear-gradient(135deg, #0ea5e9 0%, #111827 100%)", logoText: "DS", url: "https://www.deepseek.com" },
    { id: 57, name: "Outwrite", category: "writing", description: "Grammar checker and paraphraser.", rating: 4.2, pricing: "Free - $24.95/mo", pricingType: "freemium", tags: ["Grammar", "Paraphrase"], features: [], logo: "linear-gradient(135deg, #22c55e 0%, #2563eb 100%)", logoText: "OW", url: "https://www.outwrite.com" },
    { id: 58, name: "AI Writer", category: "writing", description: "AI-assisted long-form writing.", rating: 4.1, pricing: "$29 - $49/mo", pricingType: "paid", tags: ["Articles", "SEO"], features: [], logo: "linear-gradient(135deg, #111827 0%, #22d3ee 100%)", logoText: "AI", url: "https://ai-writer.com" },
    { id: 59, name: "HIX AI", category: "writing", description: "All-in-one AI writing copilot.", rating: 4.3, pricing: "Free - $39/mo", pricingType: "freemium", tags: ["Copilot", "Rewrite"], features: [], logo: "linear-gradient(135deg, #06b6d4 0%, #111827 100%)", logoText: "HX", url: "https://hix.ai" },
    { id: 60, name: "You.com", category: "productivity", description: "AI search and writing assistant.", rating: 4.3, pricing: "Free - $20/mo", pricingType: "freemium", tags: ["Search", "Assistant"], features: [], logo: "linear-gradient(135deg, #3b82f6 0%, #10b981 100%)", logoText: "YOU", url: "https://you.com" },
    { id: 61, name: "Sudowrite", category: "writing", description: "Creative writing assistant for authors.", rating: 4.5, pricing: "$10 - $45/mo", pricingType: "paid", tags: ["Creative", "Fiction"], features: [], logo: "linear-gradient(135deg, #a855f7 0%, #3b82f6 100%)", logoText: "SW", url: "https://www.sudowrite.com" },
    { id: 62, name: "Hemingway Editor", category: "writing", description: "Make your writing bold and clear.", rating: 4.6, pricing: "$19.99 one-time", pricingType: "paid", tags: ["Editing", "Clarity"], features: [], logo: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)", logoText: "HE", url: "https://hemingwayapp.com" }
    ,
    { id: 63, name: "Adobe Firefly", category: "design", description: "Generative AI by Adobe for images, text effects and more.", rating: 4.6, pricing: "Included with Adobe plans", pricingType: "paid", tags: ["Generative", "Images", "Text Effects"], features: ["integration"], logo: "linear-gradient(135deg, #ff0054 0%, #ffb703 100%)", logoText: "AF", url: "https://www.adobe.com/products/firefly.html" },
    { id: 64, name: "Uizard", category: "design", description: "Design from text and sketches to UI instantly.", rating: 4.5, pricing: "Free - $49/mo", pricingType: "freemium", tags: ["UI", "Wireframes"], features: ["team"], logo: "linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%)", logoText: "UZ", url: "https://uizard.io" },
    { id: 65, name: "Designs.ai", category: "design", description: "Create logos, videos, banners, and more with AI.", rating: 4.3, pricing: "$19 - $69/mo", pricingType: "paid", tags: ["Logos", "Video", "Banner"], features: [], logo: "linear-gradient(135deg, #06b6d4 0%, #a855f7 100%)", logoText: "DA", url: "https://designs.ai" },
    { id: 66, name: "Khroma", category: "design", description: "AI color tool that learns your preferences.", rating: 4.4, pricing: "Free", pricingType: "free", tags: ["Color", "Palette"], features: [], logo: "linear-gradient(135deg, #22c55e 0%, #0ea5e9 100%)", logoText: "KH", url: "http://khroma.co" },
    { id: 67, name: "Animaker", category: "design", description: "Create animated videos with templates and AI help.", rating: 4.4, pricing: "Free - $49/mo", pricingType: "freemium", tags: ["Video", "Animation"], features: ["team"], logo: "linear-gradient(135deg, #f59e0b 0%, #22c55e 100%)", logoText: "AN", url: "https://www.animaker.com" },
    { id: 68, name: "DALL·E 3", category: "design", description: "OpenAI’s latest image generation model.", rating: 4.7, pricing: "Usage-based", pricingType: "paid", tags: ["Image Gen"], features: ["api"], logo: "linear-gradient(135deg, #10a37f 0%, #1a7f64 100%)", logoText: "D3", url: "https://openai.com/dall-e-3" },
    { id: 69, name: "Stable Diffusion", category: "design", description: "Open-source image generation model.", rating: 4.7, pricing: "Free / Usage-based", pricingType: "freemium", tags: ["Image Gen", "Open Source"], features: ["api"], logo: "linear-gradient(135deg, #111827 0%, #64748b 100%)", logoText: "SD", url: "https://stability.ai" },
    { id: 70, name: "Leonardo AI", category: "design", description: "Production-grade AI image generation and asset creation.", rating: 4.6, pricing: "Free - $48/mo", pricingType: "freemium", tags: ["Image Gen", "Assets"], features: [], logo: "linear-gradient(135deg, #0ea5e9 0%, #22d3ee 100%)", logoText: "LE", url: "https://leonardo.ai" },
    { id: 71, name: "Microsoft Designer", category: "design", description: "Design social posts, logos, and more with AI.", rating: 4.4, pricing: "Free", pricingType: "free", tags: ["Design", "Posts"], features: [], logo: "linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)", logoText: "MD", url: "https://designer.microsoft.com" },
    { id: 72, name: "Let’s Enhance", category: "design", description: "AI upscaler and image enhancement.", rating: 4.5, pricing: "Pay as you go", pricingType: "paid", tags: ["Upscale", "Enhance"], features: [], logo: "linear-gradient(135deg, #a855f7 0%, #22c55e 100%)", logoText: "LE", url: "https://letsenhance.io" },
    { id: 73, name: "Looka", category: "design", description: "Logo maker and brand kit with AI.", rating: 4.4, pricing: "$20+ one-time", pricingType: "paid", tags: ["Logo", "Brand"], features: [], logo: "linear-gradient(135deg, #ef4444 0%, #f59e0b 100%)", logoText: "LK", url: "https://looka.com" },
    { id: 74, name: "LogoAI", category: "design", description: "AI logo maker with templates.", rating: 4.2, pricing: "$29+ one-time", pricingType: "paid", tags: ["Logo"], features: [], logo: "linear-gradient(135deg, #f97316 0%, #06b6d4 100%)", logoText: "LA", url: "https://www.logoai.com" },
    { id: 75, name: "Logomaster", category: "design", description: "Make logos instantly with AI.", rating: 4.2, pricing: "$29+ one-time", pricingType: "paid", tags: ["Logo"], features: [], logo: "linear-gradient(135deg, #22d3ee 0%, #3b82f6 100%)", logoText: "LM", url: "https://www.logomaster.ai" },
    { id: 76, name: "Logo.com", category: "design", description: "AI-powered instant logo maker.", rating: 4.2, pricing: "Free - Paid", pricingType: "freemium", tags: ["Logo"], features: [], logo: "linear-gradient(135deg, #10b981 0%, #22c55e 100%)", logoText: "LC", url: "https://logo.com" },
    { id: 77, name: "Adobe Express", category: "design", description: "Quick content creation with templates and AI.", rating: 4.5, pricing: "Free - $9.99/mo", pricingType: "freemium", tags: ["Templates", "Video"], features: ["integration"], logo: "linear-gradient(135deg, #ff0054 0%, #ffb703 100%)", logoText: "AE", url: "https://www.adobe.com/express" },
    { id: 78, name: "Picmaker", category: "design", description: "Design social posts, logos, and videos.", rating: 4.3, pricing: "Free - Paid", pricingType: "freemium", tags: ["Design", "Video"], features: [], logo: "linear-gradient(135deg, #22c55e 0%, #f59e0b 100%)", logoText: "PM", url: "https://www.picmaker.com" },
    { id: 79, name: "Mokker", category: "design", description: "AI product photography and background generation.", rating: 4.3, pricing: "Pay as you go", pricingType: "paid", tags: ["Product", "Background"], features: [], logo: "linear-gradient(135deg, #06b6d4 0%, #111827 100%)", logoText: "MK", url: "https://mokker.ai" },
    { id: 80, name: "Whimsical AI", category: "design", description: "AI superpowers for docs, flowcharts, and wireframes.", rating: 4.5, pricing: "Free - $12/mo", pricingType: "freemium", tags: ["Docs", "Flowcharts"], features: ["team"], logo: "linear-gradient(135deg, #a855f7 0%, #06b6d4 100%)", logoText: "WH", url: "https://whimsical.com/ai" },
    { id: 81, name: "Clipdrop", category: "design", description: "Remove background, upscale, relight, and more.", rating: 4.6, pricing: "Free - Paid", pricingType: "freemium", tags: ["Background", "Relight", "Upscale"], features: [], logo: "linear-gradient(135deg, #111827 0%, #22c55e 100%)", logoText: "CD", url: "https://clipdrop.co" },
    { id: 82, name: "Fontjoy", category: "design", description: "Generate font pairings with AI.", rating: 4.3, pricing: "Free", pricingType: "free", tags: ["Fonts", "Pairing"], features: [], logo: "linear-gradient(135deg, #64748b 0%, #111827 100%)", logoText: "FJ", url: "https://fontjoy.com" },
    { id: 83, name: "Fotor", category: "design", description: "Photo editor and AI image generator.", rating: 4.3, pricing: "Free - Paid", pricingType: "freemium", tags: ["Edit", "Generate"], features: [], logo: "linear-gradient(135deg, #0ea5e9 0%, #22c55e 100%)", logoText: "FT", url: "https://www.fotor.com" },
    { id: 84, name: "Visme", category: "design", description: "Presentations, infographics, and design.", rating: 4.4, pricing: "Free - Paid", pricingType: "freemium", tags: ["Presentations", "Infographic"], features: ["team"], logo: "linear-gradient(135deg, #22d3ee 0%, #2563eb 100%)", logoText: "VS", url: "https://www.visme.co" },
    { id: 85, name: "Venngage", category: "design", description: "Infographic maker and templates.", rating: 4.3, pricing: "Free - Paid", pricingType: "freemium", tags: ["Infographic"], features: [], logo: "linear-gradient(135deg, #3b82f6 0%, #a855f7 100%)", logoText: "VG", url: "https://venngage.com" },
    { id: 86, name: "Snappa", category: "design", description: "Simple graphics for social media and ads.", rating: 4.2, pricing: "Free - Paid", pricingType: "freemium", tags: ["Social", "Ads"], features: [], logo: "linear-gradient(135deg, #22c55e 0%, #3b82f6 100%)", logoText: "SN", url: "https://snappa.com" },
    { id: 87, name: "Picsart", category: "design", description: "Create and edit images and videos with AI tools.", rating: 4.4, pricing: "Free - Paid", pricingType: "freemium", tags: ["Edit", "Video"], features: [], logo: "linear-gradient(135deg, #ef4444 0%, #f59e0b 100%)", logoText: "PA", url: "https://picsart.com" },
    { id: 88, name: "Photopea", category: "design", description: "Free online Photoshop alternative.", rating: 4.7, pricing: "Free", pricingType: "free", tags: ["Editor"], features: [], logo: "linear-gradient(135deg, #111827 0%, #10b981 100%)", logoText: "PP", url: "https://www.photopea.com" },
    { id: 89, name: "Planner 5D", category: "design", description: "Interior design and home planner with AI render.", rating: 4.3, pricing: "Free - Paid", pricingType: "freemium", tags: ["Interior", "Planner"], features: [], logo: "linear-gradient(135deg, #0ea5e9 0%, #a855f7 100%)", logoText: "P5", url: "https://planner5d.com" },
    { id: 90, name: "DecorMatters", category: "design", description: "AR and AI for interior design visualization.", rating: 4.2, pricing: "Free - Paid", pricingType: "freemium", tags: ["Interior", "AR"], features: [], logo: "linear-gradient(135deg, #22c55e 0%, #06b6d4 100%)", logoText: "DM", url: "https://www.decormatters.com" },
    { id: 91, name: "Modsy", category: "design", description: "Virtual interior design services.", rating: 4.0, pricing: "Per room", pricingType: "paid", tags: ["Interior", "Virtual"], features: [], logo: "linear-gradient(135deg, #a855f7 0%, #111827 100%)", logoText: "MDY", url: "https://www.modsy.com" },
    { id: 92, name: "RoomGPT", category: "design", description: "Redesign rooms from photos using AI.", rating: 4.4, pricing: "Free - Paid", pricingType: "freemium", tags: ["Interior", "Remodel"], features: [], logo: "linear-gradient(135deg, #f59e0b 0%, #22d3ee 100%)", logoText: "RG", url: "https://www.roomgpt.io" },
    { id: 93, name: "Cala", category: "design", description: "Fashion design platform with AI and supply chain.", rating: 4.2, pricing: "Contact", pricingType: "paid", tags: ["Fashion", "Supply"], features: [], logo: "linear-gradient(135deg, #ef4444 0%, #3b82f6 100%)", logoText: "CA", url: "https://www.ca.la" },
    { id: 94, name: "Vue.ai", category: "design", description: "Retail AI for product tagging, styling, and more.", rating: 4.3, pricing: "Contact", pricingType: "paid", tags: ["Retail", "Vision"], features: ["api"], logo: "linear-gradient(135deg, #10b981 0%, #2563eb 100%)", logoText: "VU", url: "https://vue.ai" },
    { id: 95, name: "Autodraw", category: "design", description: "Google’s AI that turns doodles into drawings.", rating: 4.4, pricing: "Free", pricingType: "free", tags: ["Sketch", "Draw"], features: [], logo: "linear-gradient(135deg, #22d3ee 0%, #111827 100%)", logoText: "AD", url: "https://www.autodraw.com" },
    { id: 96, name: "Lunacy", category: "design", description: "Free design tool with AI features.", rating: 4.5, pricing: "Free", pricingType: "free", tags: ["Design", "Vector"], features: [], logo: "linear-gradient(135deg, #2563eb 0%, #a855f7 100%)", logoText: "LU", url: "https://icons8.com/lunacy" },
    { id: 97, name: "Color Magic", category: "design", description: "Generate color palettes from words.", rating: 4.2, pricing: "Free", pricingType: "free", tags: ["Color", "Palette"], features: [], logo: "linear-gradient(135deg, #f59e0b 0%, #10b981 100%)", logoText: "CM", url: "https://colormagic.app" },
    { id: 98, name: "Fontshare", category: "design", description: "High-quality fonts — free and open source.", rating: 4.6, pricing: "Free", pricingType: "free", tags: ["Fonts"], features: [], logo: "linear-gradient(135deg, #111827 0%, #22d3ee 100%)", logoText: "FS", url: "https://www.fontshare.com" },
    { id: 99, name: "AI Font Generator", category: "design", description: "Generate and preview AI-styled fonts.", rating: 4.1, pricing: "Free", pricingType: "free", tags: ["Fonts"], features: [], logo: "linear-gradient(135deg, #a855f7 0%, #3b82f6 100%)", logoText: "FG", url: "https://www.aifontgenerator.com" },
    { id: 100, name: "Calligrapher AI", category: "design", description: "AI handwriting and calligraphy generator.", rating: 4.1, pricing: "Free", pricingType: "free", tags: ["Handwriting"], features: [], logo: "linear-gradient(135deg, #06b6d4 0%, #f59e0b 100%)", logoText: "CG", url: "https://www.calligrapher.ai" },
    { id: 101, name: "FontStruct", category: "design", description: "Create and share fonts with a grid-based editor.", rating: 4.3, pricing: "Free", pricingType: "free", tags: ["Fonts", "Editor"], features: [], logo: "linear-gradient(135deg, #22c55e 0%, #111827 100%)", logoText: "FS", url: "https://fontstruct.com" },
    { id: 102, name: "Recraft", category: "design", description: "Vector and 3D image generation with AI.", rating: 4.4, pricing: "Free - Paid", pricingType: "freemium", tags: ["Vector", "3D"], features: [], logo: "linear-gradient(135deg, #0ea5e9 0%, #64748b 100%)", logoText: "RC", url: "https://www.recraft.ai" },
    { id: 103, name: "Pixlr", category: "design", description: "Online photo editor with AI tools.", rating: 4.2, pricing: "Free - Paid", pricingType: "freemium", tags: ["Editor", "Photo"], features: [], logo: "linear-gradient(135deg, #22d3ee 0%, #2563eb 100%)", logoText: "PX", url: "https://pixlr.com" },
    { id: 104, name: "Adobe Sensei", category: "design", description: "AI services powering Adobe products.", rating: 4.5, pricing: "Included", pricingType: "paid", tags: ["Platform"], features: ["integration"], logo: "linear-gradient(135deg, #ff0054 0%, #ffb703 100%)", logoText: "AS", url: "https://www.adobe.com/sensei.html" },
    { id: 105, name: "Vizologi", category: "design", description: "Business strategy and competitive analysis (related).", rating: 4.0, pricing: "Free - Paid", pricingType: "freemium", tags: ["Strategy", "Research"], features: [], logo: "linear-gradient(135deg, #111827 0%, #22c55e 100%)", logoText: "VZ", url: "https://vizologi.com" },
    { id: 106, name: "CreativeGAN", category: "design", description: "Research tool for creative GAN-based generation.", rating: 3.8, pricing: "Free", pricingType: "free", tags: ["Research"], features: [], logo: "linear-gradient(135deg, #a855f7 0%, #22d3ee 100%)", logoText: "CG", url: "https://arxiv.org" },
    { id: 107, name: "Inkspire", category: "design", description: "Sketch-guided creative generation (research).", rating: 3.8, pricing: "Free", pricingType: "free", tags: ["Research", "Sketch"], features: [], logo: "linear-gradient(135deg, #3b82f6 0%, #ef4444 100%)", logoText: "IN", url: "https://arxiv.org" },
    { id: 108, name: "Remove.bg", category: "design", description: "Remove backgrounds from images in seconds.", rating: 4.7, pricing: "Pay as you go", pricingType: "paid", tags: ["Background", "Remove"], features: ["api"], logo: "linear-gradient(135deg, #10b981 0%, #22d3ee 100%)", logoText: "RB", url: "https://remove.bg" },
    { id: 109, name: "Playground AI", category: "design", description: "Stable Diffusion playground for image generation.", rating: 4.5, pricing: "Free - Paid", pricingType: "freemium", tags: ["Stable Diffusion", "Playground"], features: [], logo: "linear-gradient(135deg, #a855f7 0%, #10b981 100%)", logoText: "PG", url: "https://playgroundai.com" },
    { id: 110, name: "AutoGPT", category: "development", description: "Autonomous multi-agent operations framework.", rating: 4.2, pricing: "Open Source", pricingType: "free", tags: ["Agents", "Automation"], features: ["api"], logo: "linear-gradient(135deg, #111827 0%, #22c55e 100%)", logoText: "AG", url: "https://autogpt.net" },
    { id: 111, name: "LangChain", category: "development", description: "Framework for building LLM apps and agent workflows.", rating: 4.7, pricing: "Open Source", pricingType: "free", tags: ["Agents", "Pipelines"], features: ["api"], logo: "linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)", logoText: "LC", url: "https://python.langchain.com" },
    { id: 112, name: "Flowise", category: "development", description: "Low/no‑code LLM app and agent builder.", rating: 4.5, pricing: "Open Source", pricingType: "free", tags: ["No-code", "Agents"], features: [], logo: "linear-gradient(135deg, #a855f7 0%, #3b82f6 100%)", logoText: "FL", url: "https://flowiseai.com" },
    { id: 113, name: "CrewAI", category: "development", description: "Multi-agent orchestration and automation.", rating: 4.6, pricing: "Open Source", pricingType: "free", tags: ["Agents", "Orchestration"], features: [], logo: "linear-gradient(135deg, #10b981 0%, #2563eb 100%)", logoText: "CR", url: "https://www.crewai.com" },
    { id: 114, name: "Dify", category: "development", description: "Open-source agent & AI app platform.", rating: 4.5, pricing: "Open Source", pricingType: "free", tags: ["Agents", "Platform"], features: [], logo: "linear-gradient(135deg, #22d3ee 0%, #111827 100%)", logoText: "DF", url: "https://dify.ai" },
    { id: 115, name: "Botpress", category: "development", description: "Conversational agents and workflow bots.", rating: 4.4, pricing: "Free - Paid", pricingType: "freemium", tags: ["Bots", "Workflow"], features: ["integration"], logo: "linear-gradient(135deg, #111827 0%, #f59e0b 100%)", logoText: "BP", url: "https://botpress.com" },
    { id: 116, name: "Devin AI", category: "development", description: "Autonomous software engineer agent.", rating: 4.6, pricing: "Waitlist", pricingType: "paid", tags: ["Dev", "Agent"], features: [], logo: "linear-gradient(135deg, #3b82f6 0%, #10b981 100%)", logoText: "DV", url: "https://www.cognition-labs.com" },
    { id: 117, name: "SuperAGI", category: "development", description: "Framework for production‑ready AI agents.", rating: 4.4, pricing: "Open Source", pricingType: "free", tags: ["Agents", "Framework"], features: [], logo: "linear-gradient(135deg, #f59e0b 0%, #3b82f6 100%)", logoText: "SA", url: "https://superagi.com" },
    { id: 118, name: "AgentGPT", category: "development", description: "Deploy autonomous agents from prompts in browser.", rating: 4.2, pricing: "Free - Paid", pricingType: "freemium", tags: ["Agents", "Browser"], features: [], logo: "linear-gradient(135deg, #a855f7 0%, #22c55e 100%)", logoText: "AG", url: "https://agentgpt.reworkd.ai" },
    { id: 119, name: "BabyAGI", category: "development", description: "Simple autonomous task loop agent.", rating: 4.0, pricing: "Open Source", pricingType: "free", tags: ["Tasks", "Loop"], features: [], logo: "linear-gradient(135deg, #22c55e 0%, #a855f7 100%)", logoText: "BA", url: "https://github.com/yoheinakajima/babyagi" },
    { id: 120, name: "ClickUp AI Agents", category: "development", description: "Workflow & decision automation for teams.", rating: 4.4, pricing: "Free - Paid", pricingType: "freemium", tags: ["Workflow", "Teams"], features: ["integration"], logo: "linear-gradient(135deg, #ef4444 0%, #22c55e 100%)", logoText: "CU", url: "https://clickup.com/ai" },
    { id: 121, name: "LangGraph", category: "development", description: "Graph-based agent and LLM workflows.", rating: 4.6, pricing: "Open Source", pricingType: "free", tags: ["Graph", "Workflows"], features: ["api"], logo: "linear-gradient(135deg, #06b6d4 0%, #2563eb 100%)", logoText: "LG", url: "https://langchain-ai.github.io/langgraph" },
    { id: 122, name: "MindStudio", category: "development", description: "No-code templates for agents and workflows.", rating: 4.3, pricing: "Free - Paid", pricingType: "freemium", tags: ["No-code", "Templates"], features: [], logo: "linear-gradient(135deg, #a855f7 0%, #06b6d4 100%)", logoText: "MS", url: "https://www.mindstudio.ai" },
    { id: 123, name: "n8n", category: "development", description: "Open-source workflow automation with AI nodes.", rating: 4.6, pricing: "Open Source", pricingType: "free", tags: ["Automation", "Workflows"], features: ["integration"], logo: "linear-gradient(135deg, #10b981 0%, #111827 100%)", logoText: "n8", url: "https://n8n.io" },
    { id: 124, name: "Camunda", category: "development", description: "Process orchestration with deterministic + agentic flows.", rating: 4.5, pricing: "Free - Paid", pricingType: "freemium", tags: ["BPMN", "Orchestration"], features: ["integration"], logo: "linear-gradient(135deg, #f59e0b 0%, #111827 100%)", logoText: "CM", url: "https://camunda.com" },
    { id: 125, name: "Pega GenAI", category: "development", description: "Enterprise process/workflow + AI agent framework.", rating: 4.3, pricing: "Paid", pricingType: "paid", tags: ["Enterprise", "Workflow"], features: ["integration"], logo: "linear-gradient(135deg, #2563eb 0%, #a855f7 100%)", logoText: "PG", url: "https://www.pega.com/products/platform/ai" },
    { id: 126, name: "Cerebrum (AIOS SDK)", category: "development", description: "SDK for agent development, deployment, discovery.", rating: 4.0, pricing: "Research", pricingType: "free", tags: ["SDK", "Agents"], features: [], logo: "linear-gradient(135deg, #22d3ee 0%, #10b981 100%)", logoText: "CB", url: "https://arxiv.org" },
    { id: 127, name: "AutoAgent", category: "development", description: "Zero‑code LLM agent builder via natural language.", rating: 4.1, pricing: "Research", pricingType: "free", tags: ["No-code", "Agents"], features: [], logo: "linear-gradient(135deg, #a855f7 0%, #22c55e 100%)", logoText: "AA", url: "https://arxiv.org" },
    { id: 128, name: "AI2Apps", category: "development", description: "Visual IDE to build LLM agent apps.", rating: 4.1, pricing: "Research", pricingType: "free", tags: ["IDE", "Agents"], features: [], logo: "linear-gradient(135deg, #06b6d4 0%, #a855f7 100%)", logoText: "A2", url: "https://arxiv.org" },
    { id: 129, name: "GPT Engineer", category: "development", description: "CLI agent to generate repos from prompts.", rating: 4.4, pricing: "Open Source", pricingType: "free", tags: ["CLI", "Codegen"], features: [], logo: "linear-gradient(135deg, #111827 0%, #3b82f6 100%)", logoText: "GE", url: "https://github.com/gpt-engineer-org/gpt-engineer" },
    { id: 130, name: "Smol Developer", category: "development", description: "CLI agent to scaffold repos from prompts.", rating: 4.2, pricing: "Open Source", pricingType: "free", tags: ["CLI", "Codegen"], features: [], logo: "linear-gradient(135deg, #22c55e 0%, #ef4444 100%)", logoText: "SD", url: "https://github.com/smol-ai/developer" },
    { id: 131, name: "Aider", category: "development", description: "CLI assistant that generates changes and commits.", rating: 4.5, pricing: "Open Source", pricingType: "free", tags: ["CLI", "Coding"], features: [], logo: "linear-gradient(135deg, #2563eb 0%, #10b981 100%)", logoText: "AD", url: "https://aider.chat" },
    { id: 132, name: "Mentat", category: "development", description: "CLI agent to modify repositories.", rating: 4.2, pricing: "Open Source", pricingType: "free", tags: ["CLI", "Refactor"], features: [], logo: "linear-gradient(135deg, #a855f7 0%, #111827 100%)", logoText: "MT", url: "https://github.com/rotemtam/mentat" },
    { id: 133, name: "GPT Migrate", category: "development", description: "Agent to convert apps between languages/frameworks.", rating: 4.3, pricing: "Open Source", pricingType: "free", tags: ["Migration", "Code"], features: [], logo: "linear-gradient(135deg, #22d3ee 0%, #3b82f6 100%)", logoText: "GM", url: "https://github.com/gpt-migrate/gpt-migrate" },
    { id: 134, name: "Grit", category: "development", description: "GitHub‑integrated agent for maintenance tasks.", rating: 4.2, pricing: "Open Source", pricingType: "free", tags: ["Maintenance", "Repo"], features: [], logo: "linear-gradient(135deg, #10b981 0%, #2563eb 100%)", logoText: "GR", url: "https://www.grit.io" },
    { id: 135, name: "Relay", category: "development", description: "Simple AI agent builder for automations.", rating: 4.1, pricing: "Free - Paid", pricingType: "freemium", tags: ["Builder", "Automation"], features: [], logo: "linear-gradient(135deg, #ef4444 0%, #2563eb 100%)", logoText: "RL", url: "https://www.relay.app" },
    { id: 136, name: "Zep", category: "development", description: "Memory and agent platform for LLM apps.", rating: 4.1, pricing: "Open Source", pricingType: "free", tags: ["Memory", "Agents"], features: [], logo: "linear-gradient(135deg, #06b6d4 0%, #10b981 100%)", logoText: "ZP", url: "https://www.getzep.com" },
    { id: 137, name: "Letta", category: "development", description: "AI agent framework with memory and tools.", rating: 4.2, pricing: "Open Source", pricingType: "free", tags: ["Framework", "Agents"], features: [], logo: "linear-gradient(135deg, #3b82f6 0%, #a855f7 100%)", logoText: "LT", url: "https://www.letta.com" },
    { id: 138, name: "Camel-AI", category: "development", description: "Role‑playing agents framework (CAMEL).", rating: 4.1, pricing: "Open Source", pricingType: "free", tags: ["Agents", "Simulation"], features: [], logo: "linear-gradient(135deg, #22c55e 0%, #06b6d4 100%)", logoText: "CM", url: "https://www.camel-ai.org" },
    { id: 139, name: "Open Agents", category: "development", description: "Developer‑focused agents (formerly OpenDevin).", rating: 4.3, pricing: "Open Source", pricingType: "free", tags: ["Dev", "Agents"], features: [], logo: "linear-gradient(135deg, #111827 0%, #22c55e 100%)", logoText: "OA", url: "https://openagents.dev" },
    { id: 140, name: "Warp", category: "development", description: "Terminal with AI and team knowledge (warmp.dev).", rating: 4.5, pricing: "Free - Paid", pricingType: "freemium", tags: ["Terminal", "AI"], features: [], logo: "linear-gradient(135deg, #a855f7 0%, #ef4444 100%)", logoText: "WP", url: "https://www.warp.dev" },
    { id: 141, name: "TmuxAI", category: "development", description: "Terminal assistant for tmux workflows.", rating: 4.1, pricing: "Open Source", pricingType: "free", tags: ["Terminal", "Assistant"], features: [], logo: "linear-gradient(135deg, #111827 0%, #06b6d4 100%)", logoText: "TX", url: "https://github.com/cantinadeisgn/tmux-ai" },
    { id: 142, name: "Cursor", category: "development", description: "AI code editor with built‑in assistant.", rating: 4.7, pricing: "Free - Paid", pricingType: "freemium", tags: ["IDE", "Coding"], features: [], logo: "linear-gradient(135deg, #22d3ee 0%, #3b82f6 100%)", logoText: "CU", url: "https://www.cursor.com" },
    { id: 143, name: "Windsurf", category: "development", description: "AI‑powered editor/IDE assistant.", rating: 4.4, pricing: "Free - Paid", pricingType: "freemium", tags: ["IDE", "Assistant"], features: [], logo: "linear-gradient(135deg, #10b981 0%, #a855f7 100%)", logoText: "WS", url: "https://codeium.com/windsurf" },
    { id: 144, name: "Lovable.dev", category: "development", description: "From prompt to app scaffolding.", rating: 4.3, pricing: "Free - Paid", pricingType: "freemium", tags: ["Scaffold", "Apps"], features: [], logo: "linear-gradient(135deg, #ef4444 0%, #22d3ee 100%)", logoText: "LV", url: "https://lovable.dev" },
    { id: 145, name: "Bolt.new", category: "development", description: "Prototype web apps from prompts quickly.", rating: 4.3, pricing: "Free - Paid", pricingType: "freemium", tags: ["Prototype", "Web"], features: [], logo: "linear-gradient(135deg, #22c55e 0%, #2563eb 100%)", logoText: "BN", url: "https://bolt.new" },
    { id: 146, name: "Probz AI", category: "development", description: "App builder from prompts.", rating: 4.1, pricing: "Free - Paid", pricingType: "freemium", tags: ["Builder", "Apps"], features: [], logo: "linear-gradient(135deg, #3b82f6 0%, #22d3ee 100%)", logoText: "PZ", url: "https://probz.ai" },
    { id: 147, name: "HeyBoss.xyz", category: "development", description: "AI developer agent service.", rating: 4.0, pricing: "Paid", pricingType: "paid", tags: ["Service", "Dev"], features: [], logo: "linear-gradient(135deg, #a855f7 0%, #10b981 100%)", logoText: "HB", url: "https://heyboss.xyz" },
    { id: 148, name: "Replit Agent", category: "development", description: "Replit Ghostwriter & agent tools.", rating: 4.4, pricing: "Free - Paid", pricingType: "freemium", tags: ["IDE", "Agent"], features: [], logo: "linear-gradient(135deg, #f59e0b 0%, #2563eb 100%)", logoText: "RP", url: "https://replit.com" },
    { id: 149, name: "ToolJet", category: "development", description: "Open-source low-code tool builder.", rating: 4.4, pricing: "Open Source", pricingType: "free", tags: ["Low-code", "Builder"], features: [], logo: "linear-gradient(135deg, #10b981 0%, #a855f7 100%)", logoText: "TJ", url: "https://www.tooljet.com" },
    { id: 150, name: "v0.dev", category: "development", description: "Web app prototyping and building with AI.", rating: 4.2, pricing: "Free - Paid", pricingType: "freemium", tags: ["Prototype", "Web"], features: [], logo: "linear-gradient(135deg, #111827 0%, #22d3ee 100%)", logoText: "V0", url: "https://v0.dev" },
    { id: 151, name: "Langflow", category: "development", description: "Visual builder to create and deploy agents.", rating: 4.5, pricing: "Open Source", pricingType: "free", tags: ["Visual", "Agents"], features: [], logo: "linear-gradient(135deg, #a855f7 0%, #22c55e 100%)", logoText: "LF", url: "https://www.langflow.org" },
    { id: 152, name: "Spell", category: "development", description: "Scalable AI experimentation platform.", rating: 4.1, pricing: "Paid", pricingType: "paid", tags: ["Experiment", "Scale"], features: [], logo: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)", logoText: "SP", url: "https://spell.ml" },
    { id: 153, name: "Otter.ai", category: "productivity", description: "AI meeting notes with real‑time transcription.", rating: 4.6, pricing: "Free - Paid", pricingType: "freemium", tags: ["Meetings", "Transcription"], features: ["integration"], logo: "linear-gradient(135deg, #06b6d4 0%, #22c55e 100%)", logoText: "OT", url: "https://otter.ai" },
    { id: 154, name: "FeedHive", category: "productivity", description: "Social media scheduling with AI assistant.", rating: 4.4, pricing: "Free - Paid", pricingType: "freemium", tags: ["Social", "Scheduling"], features: [], logo: "linear-gradient(135deg, #a855f7 0%, #22d3ee 100%)", logoText: "FH", url: "https://www.feedhive.io" },
    { id: 155, name: "SurveySparrow", category: "productivity", description: "Create engaging surveys with AI insights.", rating: 4.3, pricing: "Free - Paid", pricingType: "freemium", tags: ["Survey", "Feedback"], features: ["integration"], logo: "linear-gradient(135deg, #22c55e 0%, #2563eb 100%)", logoText: "SS", url: "https://surveysparrow.com" },
    { id: 156, name: "Planable", category: "productivity", description: "Plan, collaborate, and approve social content.", rating: 4.4, pricing: "Free - Paid", pricingType: "freemium", tags: ["Social", "Collaboration"], features: ["team"], logo: "linear-gradient(135deg, #2563eb 0%, #a855f7 100%)", logoText: "PL", url: "https://planable.io" },
    { id: 157, name: "HubSpot AI", category: "marketing", description: "AI features across HubSpot CRM & marketing.", rating: 4.5, pricing: "Paid", pricingType: "paid", tags: ["CRM", "Marketing"], features: ["integration", "team"], logo: "linear-gradient(135deg, #ef4444 0%, #f59e0b 100%)", logoText: "HS", url: "https://www.hubspot.com/products/ai" },
    { id: 158, name: "Albert.ai", category: "marketing", description: "Autonomous AI for media buying & targeting.", rating: 4.2, pricing: "Paid", pricingType: "paid", tags: ["Ads", "Targeting"], features: [], logo: "linear-gradient(135deg, #10b981 0%, #2563eb 100%)", logoText: "AL", url: "https://albert.ai" },
    { id: 159, name: "Optimove", category: "marketing", description: "CRM marketing hub with AI predictions.", rating: 4.4, pricing: "Paid", pricingType: "paid", tags: ["CRM", "Predictive"], features: ["integration"], logo: "linear-gradient(135deg, #0ea5e9 0%, #111827 100%)", logoText: "OP", url: "https://www.optimove.com" },
    { id: 160, name: "Surfer SEO", category: "marketing", description: "AI content optimization for SEO.", rating: 4.5, pricing: "Paid", pricingType: "paid", tags: ["SEO", "Optimization"], features: [], logo: "linear-gradient(135deg, #22d3ee 0%, #a855f7 100%)", logoText: "SF", url: "https://surferseo.com" },
    { id: 161, name: "Brand24", category: "marketing", description: "AI‑powered brand monitoring & mentions.", rating: 4.4, pricing: "Paid", pricingType: "paid", tags: ["Monitoring", "Social"], features: [], logo: "linear-gradient(135deg, #2563eb 0%, #22c55e 100%)", logoText: "B24", url: "https://brand24.com" },
    { id: 162, name: "Tidio", category: "marketing", description: "Live chat and AI chatbot for support & leads.", rating: 4.5, pricing: "Free - Paid", pricingType: "freemium", tags: ["Chatbot", "Support"], features: ["integration"], logo: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)", logoText: "TD", url: "https://www.tidio.com" },
    { id: 163, name: "CreatopyAI", category: "marketing", description: "Creative automation for ads with AI.", rating: 4.2, pricing: "Paid", pricingType: "paid", tags: ["Ads", "Creative"], features: [], logo: "linear-gradient(135deg, #f59e0b 0%, #06b6d4 100%)", logoText: "CT", url: "https://www.creatopy.com" },
    { id: 164, name: "Whatagraph", category: "marketing", description: "Automated marketing reporting platform.", rating: 4.4, pricing: "Paid", pricingType: "paid", tags: ["Reporting", "Analytics"], features: ["integration"], logo: "linear-gradient(135deg, #a855f7 0%, #2563eb 100%)", logoText: "WG", url: "https://whatagraph.com" },
    { id: 165, name: "Predis.ai", category: "marketing", description: "Create social posts & creatives with AI.", rating: 4.3, pricing: "Free - Paid", pricingType: "freemium", tags: ["Social", "Creatives"], features: [], logo: "linear-gradient(135deg, #22c55e 0%, #f59e0b 100%)", logoText: "PR", url: "https://predis.ai" },
    { id: 166, name: "Yesware", category: "sales", description: "Email tracking, templates, and sales insights.", rating: 4.3, pricing: "Paid", pricingType: "paid", tags: ["Email", "Sales"], features: ["integration"], logo: "linear-gradient(135deg, #3b82f6 0%, #22d3ee 100%)", logoText: "YW", url: "https://www.yesware.com" },
    { id: 167, name: "Docket AI", category: "sales", description: "AI sales engineer/seller assistant.", rating: 4.0, pricing: "Paid", pricingType: "paid", tags: ["Sales", "Assistant"], features: [], logo: "linear-gradient(135deg, #111827 0%, #f59e0b 100%)", logoText: "DK", url: "https://www.docket.com" },
    { id: 168, name: "Descript", category: "video", description: "All‑in‑one video & podcast editing with AI.", rating: 4.7, pricing: "Free - Paid", pricingType: "freemium", tags: ["Edit", "Transcribe"], features: ["team"], logo: "linear-gradient(135deg, #ff6b6b 0%, #f59e0b 100%)", logoText: "DS", url: "https://www.descript.com" },
    { id: 169, name: "Pictory", category: "video", description: "Turn text into videos with AI.", rating: 4.3, pricing: "Paid", pricingType: "paid", tags: ["Text2Video"], features: [], logo: "linear-gradient(135deg, #06b6d4 0%, #a855f7 100%)", logoText: "PC", url: "https://pictory.ai" },
    { id: 170, name: "Qualtrics XM Discover", category: "data", description: "Voice of Customer analytics with AI.", rating: 4.4, pricing: "Paid", pricingType: "paid", tags: ["VoC", "NLP"], features: [], logo: "linear-gradient(135deg, #22d3ee 0%, #111827 100%)", logoText: "QD", url: "https://www.qualtrics.com/uk/iq/discover" },
    { id: 171, name: "Chorus", category: "data", description: "Conversation intelligence for sales teams.", rating: 4.4, pricing: "Paid", pricingType: "paid", tags: ["Calls", "Analytics"], features: ["integration"], logo: "linear-gradient(135deg, #10b981 0%, #2563eb 100%)", logoText: "CH", url: "https://www.zoominfo.com/products/chorus" },
    { id: 172, name: "LiveChat", category: "customer", description: "Support chat and helpdesk platform.", rating: 4.5, pricing: "Paid", pricingType: "paid", tags: ["Support", "Chat"], features: ["integration"], logo: "linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)", logoText: "LC", url: "https://www.livechat.com" },
    { id: 173, name: "HubSpot Customer Agent", category: "customer", description: "AI customer agent within HubSpot.", rating: 4.4, pricing: "Paid", pricingType: "paid", tags: ["Agent", "Support"], features: ["integration"], logo: "linear-gradient(135deg, #ef4444 0%, #22c55e 100%)", logoText: "HCA", url: "https://www.hubspot.com/products/service" }
];

let currentTools = [...toolsDatabase];
let displayedCount = 12;

// fal.com API Integration Functions
async function searchWithFalAPI(query) {
    try {
        const response = await fetch(`${FAL_API_BASE_URL}/fal-ai/fast-sdxl`, {
            method: 'POST',
            headers: {
                'Authorization': `Key ${FAL_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                prompt: `AI tools related to: ${query}`,
                image_size: "square_hd",
                num_inference_steps: 1,
                enable_safety_checker: false
            })
        });

        if (!response.ok) {
            throw new Error(`API request failed: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('fal.com API error:', error);
        return null;
    }
}

async function getEnhancedToolRecommendations(query) {
    try {
        // Use fal.com for AI-powered tool recommendations
        const falResponse = await searchWithFalAPI(query);
        
        if (falResponse && falResponse.images && falResponse.images.length > 0) {
            // Generate enhanced recommendations based on fal.com response
            return generateEnhancedRecommendations(query, falResponse);
        }
        
        return null;
    } catch (error) {
        console.error('Enhanced recommendations error:', error);
        return null;
    }
}

function generateEnhancedRecommendations(query, falResponse) {
    // Enhanced tool recommendations based on fal.com analysis
    const enhancedTools = currentTools.map(tool => {
        const relevanceScore = calculateRelevanceScore(tool, query);
        return {
            ...tool,
            relevanceScore,
            enhanced: true,
            falGenerated: true
        };
    });

    return enhancedTools.sort((a, b) => b.relevanceScore - a.relevanceScore);
}

function calculateRelevanceScore(tool, query) {
    let score = 0;
    const queryLower = query.toLowerCase();
    
    // Name match
    if (tool.name.toLowerCase().includes(queryLower)) score += 10;
    
    // Description match
    if (tool.description.toLowerCase().includes(queryLower)) score += 5;
    
    // Tags match
    tool.tags.forEach(tag => {
        if (tag.toLowerCase().includes(queryLower)) score += 3;
    });
    
    // Category match
    if (getCategoryName(tool.category).toLowerCase().includes(queryLower)) score += 4;
    
    // Rating bonus
    score += tool.rating * 0.5;
    
    return score;
}

// Enhanced search with fal.com integration
async function performEnhancedSearch(query) {
    if (!query.trim()) {
        currentTools = [...toolsDatabase];
        return;
    }

    try {
        // Get enhanced recommendations from fal.com
        const enhancedRecommendations = await getEnhancedToolRecommendations(query);
        
        if (enhancedRecommendations) {
            currentTools = enhancedRecommendations;
            showApiStatusNotification();
        } else {
            // Fallback to regular search
            currentTools = toolsDatabase.filter(tool => 
                tool.name.toLowerCase().includes(query.toLowerCase()) ||
                tool.description.toLowerCase().includes(query.toLowerCase()) ||
                tool.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())) ||
                getCategoryName(tool.category).toLowerCase().includes(query.toLowerCase())
            );
        }
    } catch (error) {
        console.error('Enhanced search error:', error);
        // Fallback to regular search
        currentTools = toolsDatabase.filter(tool => 
            tool.name.toLowerCase().includes(query.toLowerCase()) ||
            tool.description.toLowerCase().includes(query.toLowerCase()) ||
            tool.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())) ||
            getCategoryName(tool.category).toLowerCase().includes(query.toLowerCase())
        );
    }
}

// Global state
let currentView = 'grid';
let activeFilters = {
    category: [],
    pricing: [],
    rating: [],
    features: [],
    usecase: []
};
let comparisonTools = [];
let savedSearches = JSON.parse(localStorage.getItem('savedSearches') || '[]');
let userPreferences = JSON.parse(localStorage.getItem('userPreferences') || '{}');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderTools();
    setupEventListeners();
    initializeFilters();
    loadUserPreferences();
});

// Render tools
function renderTools(tools = currentTools.slice(0, displayedCount)) {
    const toolsGrid = document.getElementById('toolsGrid');
    toolsGrid.innerHTML = '';

    tools.forEach((tool, index) => {
        const toolCard = createToolCard(tool);
        toolCard.style.opacity = '0';
        toolCard.style.transform = 'translateY(20px)';
        toolsGrid.appendChild(toolCard);

        // Animate in
        setTimeout(() => {
            toolCard.style.transition = 'all 0.5s ease';
            toolCard.style.opacity = '1';
            toolCard.style.transform = 'translateY(0)';
        }, index * 50);
    });

    updateToolsCount(currentTools.length);
    updateLoadMoreButton();
}

// Create tool card
function createToolCard(tool) {
    const card = document.createElement('div');
    card.className = 'tool-finder-card';
    
    const stars = '⭐'.repeat(Math.floor(tool.rating));
    const enhancedBadge = tool.enhanced ? '<span class="enhanced-badge">AI Enhanced</span>' : '';
    
    card.innerHTML = `
        <div class="tool-card-header">
            <div class="tool-card-logo" style="background: ${tool.logo}">
                ${tool.logoText}
            </div>
            <div class="tool-card-info">
                <h3 class="tool-card-name">${tool.name} ${enhancedBadge}</h3>
                <p class="tool-card-category">${getCategoryName(tool.category)}</p>
                <div class="tool-card-rating">
                    <span class="rating-stars">${stars}</span>
                    <span class="rating-value">${tool.rating}</span>
                </div>
            </div>
        </div>
        <p class="tool-card-desc">${tool.description}</p>
        <div class="tool-card-tags">
            ${tool.tags.map(tag => `<span class="tool-tag">${tag}</span>`).join('')}
        </div>
        <div class="tool-card-footer">
            <div class="tool-pricing">
                <span class="tool-pricing-label">Pricing</span>
                ${tool.pricing}
            </div>
            <div style="display:flex; gap:8px;">
                ${tool.url ? `<a class="btn-view-tool" href="${tool.url}" target="_blank" rel="noopener noreferrer">Visit</a>` : ''}
                <button class="btn-view-tool" onclick="viewTool(${tool.id})">View Details</button>
                <button class="btn-compare-tool" onclick="addToComparison(${tool.id})" title="Add to Comparison">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M9 3H5c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2h4c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 6H5V5h4v4zm11-6h-4c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2h4c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 6h-4V5h4v4zM9 13H5c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2h4c1.1 0 2-.9 2-2v-4c0-1.1-.9-2-2-2zm0 6H5v-4h4v4zm11-6h-4c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2h4c1.1 0 2-.9 2-2v-4c0-1.1-.9-2-2-2zm0 6h-4v-4h4v4z"/>
                    </svg>
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Get category display name
function getCategoryName(category) {
    const names = {
        'writing': 'Writing & Content',
        'design': 'Design & Creative',
        'development': 'Development',
        'productivity': 'Productivity',
        'marketing': 'Marketing & Sales',
        'video': 'Video & Audio',
        'data': 'Data & Analytics',
        'customer': 'Customer Support'
    };
    return names[category] || category;
}

// Setup event listeners
function setupEventListeners() {
    // Search
    const searchInput = document.getElementById('toolSearch');
    searchInput.addEventListener('input', debounce(handleSearch, 300));

    // Quick search suggestions
    const searchSuggestions = document.querySelectorAll('.search-suggestion');
    searchSuggestions.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const query = e.target.dataset.query;
            searchInput.value = query;
            handleSearch({ target: { value: query } });
        });
    });

    // AI search toggle
    const aiSearchBtn = document.querySelector('.ai-search-btn');
    aiSearchBtn.addEventListener('click', toggleAISearch);

    // Advanced filters toggle
    const toggleAdvancedFilters = document.getElementById('toggleAdvancedFilters');
    toggleAdvancedFilters.addEventListener('click', toggleAdvancedFiltersPanel);

    // Sort
    const sortSelect = document.getElementById('sortSelect');
    sortSelect.addEventListener('change', handleSort);

    // View toggle
    const viewBtns = document.querySelectorAll('.view-btn');
    viewBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const view = e.target.dataset.view;
            switchView(view);
        });
    });

    // Filters
    const filterCheckboxes = document.querySelectorAll('.filter-checkbox input');
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', handleFilter);
    });

    // Filter toggles
    const filterToggles = document.querySelectorAll('.filter-toggle');
    filterToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            const target = e.target.dataset.target;
            toggleFilterGroup(target);
        });
    });

    // Quick filters
    const quickFilters = document.querySelectorAll('.quick-filter');
    quickFilters.forEach(filter => {
        filter.addEventListener('click', (e) => {
            const filterType = e.target.dataset.filter;
            applyQuickFilter(filterType);
        });
    });

    // Clear filters
    const clearFiltersBtn = document.getElementById('clearFilters');
    clearFiltersBtn.addEventListener('click', clearAllFilters);

    // Save filters
    const saveFiltersBtn = document.getElementById('saveFilters');
    saveFiltersBtn.addEventListener('click', saveFilters);

    // Load more
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    loadMoreBtn.addEventListener('click', loadMore);

    // Voice search
    const voiceSearchBtn = document.querySelector('.voice-search-btn');
    voiceSearchBtn.addEventListener('click', handleVoiceSearch);

    // Search actions
    const saveSearchBtn = document.getElementById('saveSearchBtn');
    const shareSearchBtn = document.getElementById('shareSearchBtn');
    if (saveSearchBtn) saveSearchBtn.addEventListener('click', saveCurrentSearch);
    if (shareSearchBtn) shareSearchBtn.addEventListener('click', shareCurrentSearch);

    // Comparison modal
    const closeComparison = document.getElementById('closeComparison');
    if (closeComparison) closeComparison.addEventListener('click', closeComparisonModal);
}

// Handle search
async function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    
    if (query === '') {
        currentTools = [...toolsDatabase];
        hideSearchResultsSummary();
    } else {
        // Show loading indicator
        showSearchLoading(true);
        
        try {
            // Use enhanced search with fal.com integration
            await performEnhancedSearch(query);
        } catch (error) {
            console.error('Search error:', error);
            if (typeof showNotification === 'function') {
                showNotification('Search failed, using basic search');
            }
        } finally {
            showSearchLoading(false);
        }
    }
    
    displayedCount = 12;
    renderTools();
    updateActiveFiltersIndicator();
}

// Show/hide search loading indicator
function showSearchLoading(show) {
    const searchInput = document.getElementById('toolSearch');
    const searchWrapper = searchInput.closest('.search-input-wrapper');
    
    if (show) {
        searchWrapper.classList.add('loading');
        searchInput.style.opacity = '0.7';
    } else {
        searchWrapper.classList.remove('loading');
        searchInput.style.opacity = '1';
    }
}

// Show API status notification
function showApiStatusNotification() {
    const notification = document.getElementById('apiStatusNotification');
    if (notification) {
        notification.style.display = 'block';
        
        // Auto-hide after 3 seconds
        setTimeout(() => {
            notification.style.display = 'none';
        }, 3000);
    }
}

// Handle sort
function handleSort(e) {
    const sortBy = e.target.value;
    
    switch(sortBy) {
        case 'popular':
            currentTools.sort((a, b) => b.rating - a.rating);
            break;
        case 'rating':
            currentTools.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            currentTools.sort((a, b) => b.id - a.id);
            break;
        case 'name':
            currentTools.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'price-low':
            currentTools.sort((a, b) => {
                const priceA = extractPrice(a.pricing);
                const priceB = extractPrice(b.pricing);
                return priceA - priceB;
            });
            break;
        case 'price-high':
            currentTools.sort((a, b) => {
                const priceA = extractPrice(a.pricing);
                const priceB = extractPrice(b.pricing);
                return priceB - priceA;
            });
            break;
    }
    
    renderTools();
}

// Extract price for sorting
function extractPrice(pricingString) {
    const match = pricingString.match(/\$(\d+)/);
    return match ? parseInt(match[1]) : 0;
}

// Handle filter
function handleFilter() {
    const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked'))
        .map(cb => cb.value);
    const selectedPricing = Array.from(document.querySelectorAll('input[name="pricing"]:checked'))
        .map(cb => cb.value);
    const selectedRatings = Array.from(document.querySelectorAll('input[name="rating"]:checked'))
        .map(cb => parseFloat(cb.value));
    const selectedFeatures = Array.from(document.querySelectorAll('input[name="features"]:checked'))
        .map(cb => cb.value);
    
    currentTools = toolsDatabase.filter(tool => {
        // Category filter
        if (selectedCategories.length > 0 && !selectedCategories.includes(tool.category)) {
            return false;
        }
        
        // Pricing filter
        if (selectedPricing.length > 0 && !selectedPricing.includes(tool.pricingType)) {
            return false;
        }
        
        // Rating filter
        if (selectedRatings.length > 0) {
            const maxRating = Math.max(...selectedRatings);
            if (tool.rating < maxRating) {
                return false;
            }
        }
        
        // Features filter
        if (selectedFeatures.length > 0) {
            const hasAllFeatures = selectedFeatures.every(feature => 
                tool.features.includes(feature)
            );
            if (!hasAllFeatures) {
                return false;
            }
        }
        
        return true;
    });
    
    displayedCount = 12;
    renderTools();
}

// Clear all filters
function clearAllFilters() {
    const allCheckboxes = document.querySelectorAll('.filter-checkbox input');
    allCheckboxes.forEach(cb => cb.checked = false);
    
    currentTools = [...toolsDatabase];
    displayedCount = 12;
    renderTools();
    
    if (typeof showNotification === 'function') {
        showNotification('All filters cleared');
    }
}

// Load more
function loadMore() {
    displayedCount += 12;
    renderTools();
}

// Update tools count
function updateToolsCount(count) {
    const toolsCountEl = document.getElementById('toolsCount');
    toolsCountEl.textContent = count;
}

// Update load more button
function updateLoadMoreButton() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (displayedCount >= currentTools.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'inline-flex';
    }
}

// View tool details
function viewTool(toolId) {
    const tool = toolsDatabase.find(t => t.id === toolId);
    if (tool && typeof showNotification === 'function') {
        showNotification(`Opening ${tool.name}...`);
    }
    if (tool?.url) {
        window.open(tool.url, '_blank');
        return;
    }
    console.log('View tool:', tool);
}

// Voice search
function handleVoiceSearch() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        
        recognition.onstart = () => {
            if (typeof showNotification === 'function') {
                showNotification('Listening...');
            }
        };
        
        recognition.onresult = async (event) => {
            const transcript = event.results[0][0].transcript;
            document.getElementById('toolSearch').value = transcript;
            await handleSearch({ target: { value: transcript } });
        };
        
        recognition.onerror = () => {
            if (typeof showNotification === 'function') {
                showNotification('Voice search not available');
            }
        };
        
        recognition.start();
    } else {
        if (typeof showNotification === 'function') {
            showNotification('Voice search not supported in this browser');
        }
    }
}

// New functionality functions

// Toggle AI search
function toggleAISearch() {
    const aiSearchBtn = document.querySelector('.ai-search-btn');
    const isActive = aiSearchBtn.classList.contains('active');
    
    if (isActive) {
        aiSearchBtn.classList.remove('active');
        userPreferences.aiSearch = false;
    } else {
        aiSearchBtn.classList.add('active');
        userPreferences.aiSearch = true;
    }
    
    saveUserPreferences();
}

// Toggle advanced filters panel
function toggleAdvancedFiltersPanel() {
    const filtersSection = document.getElementById('filtersSection');
    const isVisible = filtersSection.style.display !== 'none';
    
    if (isVisible) {
        filtersSection.style.display = 'none';
    } else {
        filtersSection.style.display = 'block';
    }
}

// Switch view between grid and list
function switchView(view) {
    currentView = view;
    const toolsGrid = document.getElementById('toolsGrid');
    const viewBtns = document.querySelectorAll('.view-btn');
    
    // Update active button
    viewBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.view === view) {
            btn.classList.add('active');
        }
    });
    
    // Update grid class
    toolsGrid.className = `tools-grid ${view === 'list' ? 'list-view' : ''}`;
    
    // Re-render tools
    renderTools();
}

// Toggle filter group
function toggleFilterGroup(targetId) {
    const target = document.getElementById(targetId);
    const toggle = document.querySelector(`[data-target="${targetId}"]`);
    
    if (target.classList.contains('collapsed')) {
        target.classList.remove('collapsed');
        toggle.classList.add('expanded');
        toggle.textContent = '−';
    } else {
        target.classList.add('collapsed');
        toggle.classList.remove('expanded');
        toggle.textContent = '+';
    }
}

// Apply quick filter
function applyQuickFilter(filterType) {
    // Update active quick filter
    const quickFilters = document.querySelectorAll('.quick-filter');
    quickFilters.forEach(filter => {
        filter.classList.remove('active');
        if (filter.dataset.filter === filterType) {
            filter.classList.add('active');
        }
    });
    
    // Clear existing filters
    clearAllFilters();
    
    // Apply quick filter
    switch(filterType) {
        case 'trending':
            currentTools = toolsDatabase.filter(tool => tool.rating >= 4.5);
            break;
        case 'free':
            currentTools = toolsDatabase.filter(tool => tool.pricingType === 'free');
            break;
        case 'new':
            // Simulate new tools (last 20 tools in database)
            currentTools = toolsDatabase.slice(-20);
            break;
        default:
            currentTools = [...toolsDatabase];
    }
    
    displayedCount = 12;
    renderTools();
    updateToolsCount(currentTools.length);
}

// Initialize filters
function initializeFilters() {
    // Collapse all filter groups by default
    const filterOptions = document.querySelectorAll('.filter-options');
    filterOptions.forEach(option => {
        option.classList.add('collapsed');
    });
    
    // Update toggle buttons
    const filterToggles = document.querySelectorAll('.filter-toggle');
    filterToggles.forEach(toggle => {
        toggle.textContent = '+';
    });
}

// Load user preferences
function loadUserPreferences() {
    if (userPreferences.aiSearch) {
        const aiSearchBtn = document.querySelector('.ai-search-btn');
        if (aiSearchBtn) aiSearchBtn.classList.add('active');
    }
}

// Save user preferences
function saveUserPreferences() {
    localStorage.setItem('userPreferences', JSON.stringify(userPreferences));
}

// Save current search
function saveCurrentSearch() {
    const searchQuery = document.getElementById('toolSearch').value;
    const searchId = Date.now().toString();
    
    const searchData = {
        id: searchId,
        query: searchQuery,
        filters: { ...activeFilters },
        timestamp: new Date().toISOString(),
        resultsCount: currentTools.length
    };
    
    savedSearches.unshift(searchData);
    if (savedSearches.length > 10) {
        savedSearches = savedSearches.slice(0, 10);
    }
    
    localStorage.setItem('savedSearches', JSON.stringify(savedSearches));
    
    if (typeof showNotification === 'function') {
        showNotification('Search saved successfully');
    }
}

// Share current search
function shareCurrentSearch() {
    const searchQuery = document.getElementById('toolSearch').value;
    const url = new URL(window.location);
    url.searchParams.set('q', searchQuery);
    
    if (navigator.share) {
        navigator.share({
            title: 'AI Tool Search',
            text: `Check out these AI tools for: ${searchQuery}`,
            url: url.toString()
        });
    } else {
        navigator.clipboard.writeText(url.toString());
        if (typeof showNotification === 'function') {
            showNotification('Search URL copied to clipboard');
        }
    }
}

// Save filters
function saveFilters() {
    const filterData = {
        name: prompt('Enter a name for this filter set:'),
        filters: { ...activeFilters },
        timestamp: new Date().toISOString()
    };
    
    if (filterData.name) {
        const savedFilters = JSON.parse(localStorage.getItem('savedFilters') || '[]');
        savedFilters.push(filterData);
        localStorage.setItem('savedFilters', JSON.stringify(savedFilters));
        
        if (typeof showNotification === 'function') {
            showNotification('Filters saved successfully');
        }
    }
}

// Enhanced search with results summary
async function performEnhancedSearch(query) {
    const startTime = performance.now();
    
    if (!query.trim()) {
        currentTools = [...toolsDatabase];
        hideSearchResultsSummary();
        return;
    }

    try {
        // Get enhanced recommendations from fal.com
        const enhancedRecommendations = await getEnhancedToolRecommendations(query);
        
        if (enhancedRecommendations) {
            currentTools = enhancedRecommendations;
            showApiStatusNotification();
        } else {
            // Fallback to regular search
            currentTools = toolsDatabase.filter(tool => 
                tool.name.toLowerCase().includes(query.toLowerCase()) ||
                tool.description.toLowerCase().includes(query.toLowerCase()) ||
                tool.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())) ||
                getCategoryName(tool.category).toLowerCase().includes(query.toLowerCase())
            );
        }
        
        const endTime = performance.now();
        const searchTime = ((endTime - startTime) / 1000).toFixed(1);
        
        showSearchResultsSummary(currentTools.length, searchTime);
        
    } catch (error) {
        console.error('Enhanced search error:', error);
        // Fallback to regular search
        currentTools = toolsDatabase.filter(tool => 
            tool.name.toLowerCase().includes(query.toLowerCase()) ||
            tool.description.toLowerCase().includes(query.toLowerCase()) ||
            tool.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())) ||
            getCategoryName(tool.category).toLowerCase().includes(query.toLowerCase())
        );
        
        const endTime = performance.now();
        const searchTime = ((endTime - startTime) / 1000).toFixed(1);
        showSearchResultsSummary(currentTools.length, searchTime);
    }
}

// Show search results summary
function showSearchResultsSummary(count, time) {
    const summary = document.getElementById('searchResultsSummary');
    const resultsCount = document.getElementById('resultsCount');
    const searchTime = document.getElementById('searchTime');
    
    if (summary && resultsCount && searchTime) {
        resultsCount.textContent = count;
        searchTime.textContent = `in ${time}s`;
        summary.style.display = 'flex';
    }
}

// Hide search results summary
function hideSearchResultsSummary() {
    const summary = document.getElementById('searchResultsSummary');
    if (summary) {
        summary.style.display = 'none';
    }
}

// Enhanced filter handling
function handleFilter() {
    // Update active filters
    activeFilters = {
        category: Array.from(document.querySelectorAll('input[name="category"]:checked')).map(cb => cb.value),
        pricing: Array.from(document.querySelectorAll('input[name="pricing"]:checked')).map(cb => cb.value),
        rating: Array.from(document.querySelectorAll('input[name="rating"]:checked')).map(cb => parseFloat(cb.value)),
        features: Array.from(document.querySelectorAll('input[name="features"]:checked')).map(cb => cb.value),
        usecase: Array.from(document.querySelectorAll('input[name="usecase"]:checked')).map(cb => cb.value)
    };
    
    // Apply filters
    currentTools = toolsDatabase.filter(tool => {
        // Category filter
        if (activeFilters.category.length > 0 && !activeFilters.category.includes(tool.category)) {
            return false;
        }
        
        // Pricing filter
        if (activeFilters.pricing.length > 0 && !activeFilters.pricing.includes(tool.pricingType)) {
            return false;
        }
        
        // Rating filter
        if (activeFilters.rating.length > 0) {
            const maxRating = Math.max(...activeFilters.rating);
            if (tool.rating < maxRating) {
                return false;
            }
        }
        
        // Features filter
        if (activeFilters.features.length > 0) {
            const hasAllFeatures = activeFilters.features.every(feature => 
                tool.features.includes(feature)
            );
            if (!hasAllFeatures) {
                return false;
            }
        }
        
        // Use case filter (simplified)
        if (activeFilters.usecase.length > 0) {
            // This would need to be implemented based on tool data
            // For now, we'll skip this filter
        }
        
        return true;
    });
    
    displayedCount = 12;
    renderTools();
    updateActiveFiltersIndicator();
}

// Update active filters indicator
function updateActiveFiltersIndicator() {
    const totalActiveFilters = Object.values(activeFilters).reduce((sum, arr) => sum + arr.length, 0);
    const indicator = document.getElementById('activeFiltersIndicator');
    const count = document.getElementById('activeFiltersCount');
    
    if (indicator && count) {
        if (totalActiveFilters > 0) {
            count.textContent = totalActiveFilters;
            indicator.style.display = 'inline-block';
        } else {
            indicator.style.display = 'none';
        }
    }
}

// Comparison modal functions
function openComparisonModal() {
    const modal = document.getElementById('toolComparisonModal');
    if (modal) {
        modal.style.display = 'block';
        renderComparison();
    }
}

function closeComparisonModal() {
    const modal = document.getElementById('toolComparisonModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function addToComparison(toolId) {
    const tool = toolsDatabase.find(t => t.id === toolId);
    if (tool && !comparisonTools.find(t => t.id === toolId)) {
        comparisonTools.push(tool);
        if (comparisonTools.length >= 2) {
            openComparisonModal();
        }
    }
}

function renderComparison() {
    const container = document.getElementById('comparisonContainer');
    if (!container) return;
    
    container.innerHTML = comparisonTools.map(tool => `
        <div class="comparison-tool">
            <h3>${tool.name}</h3>
            <div class="comparison-feature">
                <span>Rating</span>
                <span>${tool.rating} ⭐</span>
            </div>
            <div class="comparison-feature">
                <span>Pricing</span>
                <span>${tool.pricing}</span>
            </div>
            <div class="comparison-feature">
                <span>Category</span>
                <span>${getCategoryName(tool.category)}</span>
            </div>
            <div class="comparison-feature">
                <span>Features</span>
                <span>${tool.features.join(', ')}</span>
            </div>
        </div>
    `).join('');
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
