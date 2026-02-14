export const sampleBlogs = [
    {
        id: 1,
        title: "The Future of Artificial Intelligence in Everyday Life",
        excerpt: "AI is no longer confined to research labs — it's transforming how we work, communicate, and live. Explore what's next.",
        content: `<p>Artificial intelligence has made remarkable strides in recent years, moving from a niche research topic to a technology that touches nearly every aspect of our daily lives. From voice assistants like Siri and Alexa to recommendation engines on Netflix and Spotify, AI is everywhere.</p>
    <h2>How AI is Changing Work</h2>
    <p>The workplace is undergoing a profound transformation. AI-powered tools are automating routine tasks, enabling professionals to focus on creative and strategic work. Machine learning algorithms can now analyze vast datasets in seconds, providing insights that would take humans weeks to uncover.</p>
    <h2>AI in Healthcare</h2>
    <p>Perhaps one of the most exciting applications of AI is in healthcare. From early disease detection through medical imaging analysis to personalized treatment plans based on genetic data, AI is revolutionizing how we approach medicine.</p>
    <h2>The Ethical Considerations</h2>
    <p>As AI becomes more pervasive, we must grapple with important ethical questions. How do we ensure AI systems are fair and unbiased? How do we protect privacy while leveraging data for AI training? These are questions that society must address collectively.</p>
    <p>The future of AI is bright, but it requires thoughtful development and deployment to ensure it benefits everyone.</p>`,
        category: "Technology",
        author: "Aisha Patel",
        authorAvatar: "AP",
        date: "Feb 8, 2026",
        readTime: "6 min read",
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop"
    },
    {
        id: 2,
        title: "Mastering React Hooks: A Comprehensive Guide",
        excerpt: "Dive deep into React Hooks and learn patterns that will make your components cleaner and more efficient.",
        content: `<p>React Hooks revolutionized how we write React components when they were introduced in React 16.8. They allow you to use state and other React features without writing class components.</p>
    <h2>Understanding useState</h2>
    <p>The useState hook is the most basic hook. It lets you add state to functional components. The pattern is simple: you call useState with an initial value, and it returns an array with the current state and a function to update it.</p>
    <h2>The Power of useEffect</h2>
    <p>useEffect is used for side effects in your components — things like data fetching, subscriptions, or DOM manipulation. It runs after every render by default, but you can control when it runs by passing a dependency array.</p>
    <h2>Custom Hooks</h2>
    <p>One of the most powerful features of hooks is the ability to create custom hooks. Custom hooks let you extract component logic into reusable functions. They follow a simple convention: their name starts with "use".</p>
    <h2>Best Practices</h2>
    <p>Always call hooks at the top level of your component. Never call hooks inside loops, conditions, or nested functions. This ensures hooks are called in the same order each time a component renders.</p>`,
        category: "Development",
        author: "Marcus Chen",
        authorAvatar: "MC",
        date: "Feb 5, 2026",
        readTime: "8 min read",
        gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop"
    },
    {
        id: 3,
        title: "Design Systems: Building for Scale and Consistency",
        excerpt: "Learn how to create a design system that ensures visual consistency across your entire product ecosystem.",
        content: `<p>A design system is more than just a style guide or component library — it's a comprehensive set of standards, documentation, and principles that guide the design and development of products.</p>
    <h2>Why Design Systems Matter</h2>
    <p>As products grow, maintaining consistency becomes increasingly challenging. A design system provides a single source of truth for design decisions, ensuring that whether a user interacts with your web app, mobile app, or any other touchpoint, the experience feels cohesive.</p>
    <h2>Core Components</h2>
    <p>Every design system should include design tokens (colors, spacing, typography), component specifications, interaction patterns, and accessibility guidelines. These building blocks form the foundation of your product's visual language.</p>
    <h2>Implementation Strategy</h2>
    <p>Start small. Begin with the most commonly used components and patterns. Document everything thoroughly. Make it easy for developers to use the system. Automate where possible to reduce friction.</p>`,
        category: "Design",
        author: "Sofia Rodriguez",
        authorAvatar: "SR",
        date: "Feb 3, 2026",
        readTime: "5 min read",
        gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop"
    },
    {
        id: 4,
        title: "The Rise of Remote Work: Productivity Beyond the Office",
        excerpt: "How companies and individuals are thriving in the era of distributed teams and flexible work arrangements.",
        content: `<p>Remote work has evolved from a rare perk to a mainstream working model. The global shift forced by recent events accelerated a trend that was already underway, and now many companies are embracing distributed work as a permanent strategy.</p>
    <h2>Building Remote Culture</h2>
    <p>Creating a strong company culture without a physical office requires intentional effort. Regular virtual team-building activities, transparent communication, and shared rituals help maintain connection and belonging among remote team members.</p>
    <h2>Productivity Tips</h2>
    <p>Successful remote workers often establish dedicated workspaces, maintain consistent schedules, and use time-blocking techniques to manage their day. The key is finding a rhythm that works for your lifestyle and role.</p>
    <h2>Tools of the Trade</h2>
    <p>From Slack and Zoom to Notion and Figma, the right tools can make remote collaboration seamless. The best teams choose tools that integrate well together and reduce context-switching.</p>`,
        category: "Lifestyle",
        author: "James O'Brien",
        authorAvatar: "JO",
        date: "Jan 30, 2026",
        readTime: "4 min read",
        gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
        image: "https://images.unsplash.com/photo-1521898284481-a5ec348cb555?w=600&h=400&fit=crop"
    },
    {
        id: 5,
        title: "Understanding Blockchain Beyond Cryptocurrency",
        excerpt: "Blockchain's potential extends far beyond Bitcoin — from supply chain to healthcare, discover its transformative use cases.",
        content: `<p>When most people hear "blockchain," they immediately think of Bitcoin or cryptocurrency. But the underlying technology has applications that extend far beyond digital currencies.</p>
    <h2>Supply Chain Transparency</h2>
    <p>Blockchain can provide unprecedented visibility into supply chains. Every step in a product's journey — from raw materials to the consumer's hands — can be recorded on an immutable ledger, ensuring authenticity and accountability.</p>
    <h2>Healthcare Records</h2>
    <p>Patient medical records could be stored on a blockchain, giving patients control over their data while ensuring that healthcare providers have access to accurate, up-to-date information when they need it.</p>
    <h2>Decentralized Identity</h2>
    <p>Blockchain enables self-sovereign identity, where individuals control their own digital identities without relying on centralized authorities. This has profound implications for privacy and data ownership.</p>`,
        category: "Technology",
        author: "Priya Sharma",
        authorAvatar: "PS",
        date: "Jan 28, 2026",
        readTime: "7 min read",
        gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&h=400&fit=crop"
    },
    {
        id: 6,
        title: "Clean Code Principles Every Developer Should Know",
        excerpt: "Writing code is easy. Writing clean, maintainable code is an art. Master the principles that separate good from great.",
        content: `<p>Writing clean code is one of the most important skills a developer can cultivate. Clean code is not just about making things work — it's about making things work in a way that other developers (including your future self) can understand and maintain.</p>
    <h2>Meaningful Names</h2>
    <p>Variable and function names should reveal intent. A name like 'processUserData' is infinitely better than 'doStuff'. Invest time in choosing names that make your code self-documenting.</p>
    <h2>Small Functions</h2>
    <p>Functions should do one thing and do it well. If a function is longer than 20 lines, it's probably doing too much. Break it down into smaller, focused functions with descriptive names.</p>
    <h2>The DRY Principle</h2>
    <p>Don't Repeat Yourself. Every piece of knowledge should have a single, unambiguous representation in your codebase. Duplication is the enemy of maintainability.</p>`,
        category: "Development",
        author: "Alex Kim",
        authorAvatar: "AK",
        date: "Jan 25, 2026",
        readTime: "5 min read",
        gradient: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop"
    },
    {
        id: 7,
        title: "Minimalist Design: The Art of Doing More with Less",
        excerpt: "Explore how minimalist design principles can create more impactful and user-friendly digital experiences.",
        content: `<p>Minimalism in design is not about stripping everything away — it's about being intentional with every element. Every pixel should earn its place on the screen.</p>
    <h2>White Space is Your Friend</h2>
    <p>White space (or negative space) is one of the most powerful tools in a designer's arsenal. It gives content room to breathe, improves readability, and creates a sense of elegance and sophistication.</p>
    <h2>Typography as Design</h2>
    <p>In minimalist design, typography often takes center stage. Choosing the right typeface, size, weight, and spacing can communicate volumes without the need for decorative elements.</p>
    <h2>Color Restraint</h2>
    <p>A limited color palette forces you to be more creative with how you use color. A single accent color against a neutral background can be more striking than a rainbow of colors competing for attention.</p>`,
        category: "Design",
        author: "Emma Watson",
        authorAvatar: "EW",
        date: "Jan 22, 2026",
        readTime: "4 min read",
        gradient: "linear-gradient(135deg, #c3cfe2 0%, #f5f7fa 100%)",
        image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop"
    },
    {
        id: 8,
        title: "Sustainable Technology: Building a Greener Digital Future",
        excerpt: "How the tech industry is addressing its environmental impact and pioneering sustainable practices.",
        content: `<p>The technology industry's environmental impact is significant and growing. Data centers consume enormous amounts of energy, electronic waste is a mounting problem, and the carbon footprint of our digital lives is substantial.</p>
    <h2>Green Data Centers</h2>
    <p>Leading tech companies are investing in renewable energy to power their data centers. Google, for example, has been carbon-neutral since 2007 and aims to run entirely on carbon-free energy by 2030.</p>
    <h2>Sustainable Software</h2>
    <p>Software engineers can contribute to sustainability by writing efficient code that requires less processing power, designing systems that scale intelligently, and choosing hosting providers committed to renewable energy.</p>
    <h2>Circular Economy</h2>
    <p>The concept of a circular economy — where products are designed for reuse, repair, and recycling — is gaining traction in the tech industry. Companies like Fairphone are leading the way with modular, repairable devices.</p>`,
        category: "Technology",
        author: "Liam Foster",
        authorAvatar: "LF",
        date: "Jan 18, 2026",
        readTime: "6 min read",
        gradient: "linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)",
        image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=600&h=400&fit=crop"
    },
    {
        id: 9,
        title: "The Psychology of Habit Formation for Developers",
        excerpt: "Understand the science behind habits and apply it to become a more effective and productive developer.",
        content: `<p>Building good habits is crucial for long-term success as a developer. Whether it's writing tests, documenting code, or learning new technologies, the habits you form shape your career trajectory.</p>
    <h2>The Habit Loop</h2>
    <p>Every habit consists of three components: a cue, a routine, and a reward. Understanding this loop is the key to both building new habits and breaking unwanted ones. For developers, the cue might be opening your IDE, the routine is writing tests before code, and the reward is the confidence that your code works correctly.</p>
    <h2>Start Small</h2>
    <p>The biggest mistake people make when trying to form new habits is starting too big. Instead of committing to learning a new language for two hours every day, start with 15 minutes. The important thing is consistency, not intensity.</p>
    <h2>Environment Design</h2>
    <p>Your environment significantly impacts your habits. Set up your development environment to encourage good practices — configure linters, enable auto-formatting, and keep documentation templates handy.</p>`,
        category: "Lifestyle",
        author: "Nina Kowalski",
        authorAvatar: "NK",
        date: "Jan 15, 2026",
        readTime: "5 min read",
        gradient: "linear-gradient(135deg, #fddb92 0%, #d1fdff 100%)",
        image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600&h=400&fit=crop"
    }
];

export const categories = [
    { name: "Technology", icon: "💻", description: "Latest in tech, AI, blockchain, and more", color: "#3b82f6" },
    { name: "Development", icon: "🛠️", description: "Programming tutorials, tips, and best practices", color: "#8b5cf6" },
    { name: "Design", icon: "🎨", description: "UI/UX, design systems, and visual storytelling", color: "#ec4899" },
    { name: "Lifestyle", icon: "🌿", description: "Productivity, remote work, and personal growth", color: "#10b981" },
    { name: "Science", icon: "🔬", description: "Discoveries, research, and scientific thinking", color: "#f59e0b" },
    { name: "Business", icon: "📈", description: "Startups, entrepreneurship, and market trends", color: "#ef4444" }
];

export const userProfile = {
    name: "Alex Johnson",
    username: "@alexj",
    avatar: "AJ",
    bio: "Full-stack developer & tech writer. Passionate about building beautiful web experiences and sharing knowledge with the community.",
    location: "San Francisco, CA",
    joinedDate: "January 2024",
    followers: 2450,
    following: 180
};
