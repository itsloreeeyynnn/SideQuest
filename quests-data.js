const quests = [
    {
        title: "URGENT: Edit Thesis Chapter in 24 Hours",
        difficulty: "Hard",
        type: "Risky",
        category: "Writing",
        author: "Dr. Elena Park",
        image: "https://i.pravatar.cc/100?img=32",
        description: "A PhD student needs their final thesis chapter edited and formatted in APA style within 24 hours.",
        tags: ["Academic Editing", "APA Format", "Proofreading"],
        budget: 2500,
        xp: 200,
        applicants: 1
    },

    {
        title: "Design a Gaming Poster",
        difficulty: "Medium",
        type: "Normal",
        category: "Design",
        author: "Luna Reyes",
        image: "https://i.pravatar.cc/100?img=15",
        description: "Create a fantasy-themed esports poster for a campus tournament.",
        tags: ["Photoshop", "Poster", "Gaming"],
        budget: 1200,
        xp: 120,
        applicants: 4
    },

    {
        title: "Fix Responsive Navbar",
        difficulty: "Easy",
        type: "Party",
        category: "Code",
        author: "Ken Morales",
        image: "https://i.pravatar.cc/100?img=12",
        description: "Need help making a navbar responsive for all devices.",
        tags: ["HTML", "CSS", "JavaScript"],
        budget: 800,
        xp: 75,
        applicants: 2
    },

    {
        title: "Campus Event Photographer",
        difficulty: "Medium",
        type: "Normal",
        category: "Photography",
        author: "Mika Santos",
        image: "https://i.pravatar.cc/100?img=5",
        description: "Take photos during a university cultural event.",
        tags: ["Photography", "Editing", "Events"],
        budget: 1500,
        xp: 100,
        applicants: 5
    },

    {
        title: "Translate Japanese Manga Pages",
        difficulty: "Hard",
        type: "Risky",
        category: "Translation",
        author: "Hiro Tanaka",
        image: "https://i.pravatar.cc/100?img=44",
        description: "Translate manga dialogue from Japanese to English.",
        tags: ["Japanese", "Translation", "Manga"],
        budget: 3000,
        xp: 250,
        applicants: 3
    },

    {
        title: "Math Tutor for Calculus",
        difficulty: "Medium",
        type: "Party",
        category: "Tutoring",
        author: "Aira Mendoza",
        image: "https://i.pravatar.cc/100?img=24",
        description: "Looking for someone to tutor freshmen in calculus.",
        tags: ["Math", "Tutoring", "Calculus"],
        budget: 1000,
        xp: 90,
        applicants: 6
    },

    {
        title: "Discord Server Setup",
        difficulty: "Easy",
        type: "Normal",
        category: "Tech",
        author: "Rin Cruz",
        image: "https://i.pravatar.cc/100?img=19",
        description: "Setup channels, bots, and permissions for a gaming server.",
        tags: ["Discord", "Bots", "Community"],
        budget: 500,
        xp: 50,
        applicants: 2
    },

    {
        title: "Voice Acting for Indie Game",
        difficulty: "Medium",
        type: "Party",
        category: "Voice Acting",
        author: "Kai Villanueva",
        image: "https://i.pravatar.cc/100?img=8",
        description: "Need voice actors for fantasy RPG NPC characters.",
        tags: ["Voice Acting", "RPG", "Audio"],
        budget: 2200,
        xp: 140,
        applicants: 9
    },

    {
        title: "Create TikTok Promo Video",
        difficulty: "Easy",
        type: "Normal",
        category: "Video Editing",
        author: "Nina Lopez",
        image: "https://i.pravatar.cc/100?img=30",
        description: "Edit a short promo video for a local café.",
        tags: ["TikTok", "Editing", "Social Media"],
        budget: 700,
        xp: 60,
        applicants: 4
    },

    {
        title: "Fantasy Character Illustration",
        difficulty: "Hard",
        type: "Risky",
        category: "Art",
        author: "Yuki Flores",
        image: "https://i.pravatar.cc/100?img=9",
        description: "Draw a detailed fantasy knight character concept.",
        tags: ["Illustration", "Fantasy", "Character Design"],
        budget: 3500,
        xp: 280,
        applicants: 7
    },

    {
        title: "Build Personal Portfolio Website",
        difficulty: "Medium",
        type: "Normal",
        category: "Code",
        author: "Jared Lim",
        image: "https://i.pravatar.cc/100?img=17",
        description: "Need a modern portfolio website for job applications.",
        tags: ["Portfolio", "Frontend", "Responsive"],
        budget: 4000,
        xp: 180,
        applicants: 3
    },

    {
        title: "Research Assistant Needed",
        difficulty: "Hard",
        type: "Party",
        category: "Research",
        author: "Prof. Clara Yu",
        image: "https://i.pravatar.cc/100?img=22",
        description: "Assist in collecting and organizing academic data.",
        tags: ["Research", "Data", "Academic"],
        budget: 2700,
        xp: 210,
        applicants: 5
    },

    {
        title: "Logo for Startup Brand",
        difficulty: "Easy",
        type: "Normal",
        category: "Design",
        author: "Theo Ramos",
        image: "https://i.pravatar.cc/100?img=11",
        description: "Create a clean minimalist logo for a startup.",
        tags: ["Logo", "Branding", "Illustrator"],
        budget: 1300,
        xp: 80,
        applicants: 6
    },

    {
        title: "Organize Study Notes",
        difficulty: "Easy",
        type: "Normal",
        category: "Errands",
        author: "Mia Gonzales",
        image: "https://i.pravatar.cc/100?img=27",
        description: "Need someone to organize digital lecture notes.",
        tags: ["Organization", "Notes", "Productivity"],
        budget: 400,
        xp: 40,
        applicants: 1
    },

    {
        title: "Minecraft Server Builder",
        difficulty: "Medium",
        type: "Party",
        category: "Gaming",
        author: "Zed Navarro",
        image: "https://i.pravatar.cc/100?img=14",
        description: "Build a fantasy town spawn area for a server.",
        tags: ["Minecraft", "Building", "Creative"],
        budget: 2000,
        xp: 130,
        applicants: 8
    },

    {
        title: "Write Product Descriptions",
        difficulty: "Easy",
        type: "Normal",
        category: "Writing",
        author: "Sofia Lee",
        image: "https://i.pravatar.cc/100?img=31",
        description: "Need engaging descriptions for online shop products.",
        tags: ["Copywriting", "Ecommerce", "SEO"],
        budget: 950,
        xp: 70,
        applicants: 2
    },

    {
        title: "Mobile App UI Mockup",
        difficulty: "Hard",
        type: "Risky",
        category: "UI/UX",
        author: "Aiden Cruz",
        image: "https://i.pravatar.cc/100?img=41",
        description: "Design sleek UI mockups for a budgeting app.",
        tags: ["Figma", "UI Design", "Mobile"],
        budget: 5000,
        xp: 300,
        applicants: 10
    },

    {
        title: "Genshin Impact Stream Overlay",
        difficulty: "Medium",
        type: "Normal",
        category: "Streaming",
        author: "Lia Fernandez",
        image: "https://i.pravatar.cc/100?img=29",
        description: "Create anime-inspired Twitch overlays and alerts.",
        tags: ["Streaming", "OBS", "Overlay"],
        budget: 1600,
        xp: 110,
        applicants: 4
    },

    {
        title: "Data Entry for Survey Results",
        difficulty: "Easy",
        type: "Normal",
        category: "Admin",
        author: "Nathan Uy",
        image: "https://i.pravatar.cc/100?img=6",
        description: "Input survey responses into spreadsheets.",
        tags: ["Excel", "Data Entry", "Admin"],
        budget: 600,
        xp: 55,
        applicants: 3
    },

    {
        title: "Compose Background Music",
        difficulty: "Hard",
        type: "Party",
        category: "Music",
        author: "Eli Ramirez",
        image: "https://i.pravatar.cc/100?img=35",
        description: "Need orchestral background music for a short film.",
        tags: ["Music", "Composition", "Orchestra"],
        budget: 4500,
        xp: 260,
        applicants: 6
    }
];