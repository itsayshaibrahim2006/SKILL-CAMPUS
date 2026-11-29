// Seed mock data for SkillCampus platform
export const initialCurrentUser = {
  id: "u1",
  name: "Aysha Khan",
  email: "aysha@skillcampus.edu",
  college: "National Institute of Technology",
  major: "Computer Science & Engineering",
  year: "3rd Year",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
  bio: "Passionate coder who loves Python programming, algorithms, and backend architectures. Looking to master UI/UX design and Figma to create stunning digital products!",
  rating: 4.95,
  totalReviews: 14,
  exchangesCompleted: 12,
  badges: ["Verified Student", "Top Mentor", "Python Pro", "5+ Swaps", "Quick Responder"],
  skillsTeaching: [
    {
      id: "st-1",
      name: "Python Programming",
      category: "Programming",
      level: "Advanced",
      desc: "Core Python, Object-Oriented Programming, scripts, algorithms, and problem solving."
    },
    {
      id: "st-2",
      name: "Data Structures & Algos",
      category: "Computer Science",
      level: "Advanced",
      desc: "Arrays, trees, graphs, dynamic programming, and interview problem practice."
    },
    {
      id: "st-3",
      name: "REST APIs & Backend",
      category: "Web Dev",
      level: "Intermediate",
      desc: "Creating APIs, endpoints, authentication, and database integration."
    }
  ],
  skillsLearning: [
    {
      id: "sl-1",
      name: "UI/UX & Figma",
      category: "Design",
      targetLevel: "Intermediate",
      priority: "High",
      goal: "Design high-fidelity wireframes, mobile app flows, and interactive design prototypes."
    },
    {
      id: "sl-2",
      name: "Graphic Designing",
      category: "Design",
      targetLevel: "Intermediate",
      priority: "High",
      goal: "Master vector illustrations, logo design, and marketing visuals."
    },
    {
      id: "sl-3",
      name: "Java Programming",
      category: "Programming",
      targetLevel: "Beginner",
      priority: "Medium",
      goal: "Understand Java syntax, JVM architecture, and enterprise patterns."
    }
  ]
};

export const initialStudents = [
  {
    id: "u2",
    name: "Rahul Sharma",
    email: "rahul.design@skillcampus.edu",
    college: "School of Planning & Architecture",
    major: "Interaction & Industrial Design",
    year: "3rd Year",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&auto=format&fit=crop&q=80",
    bio: "Design fanatic obsessed with micro-interactions, accessibility, and modern typography. Eager to learn Python for automating design exports and creative scripts!",
    rating: 4.88,
    totalReviews: 18,
    exchangesCompleted: 16,
    badges: ["Design Guru", "Super Responder", "Verified Student", "Community Star"],
    skillsTeaching: [
      {
        id: "st-201",
        name: "UI/UX & Figma",
        category: "Design",
        level: "Expert",
        desc: "End-to-end design thinking, component auto-layout, design tokens, and user research."
      },
      {
        id: "st-202",
        name: "Graphic Designing",
        category: "Design",
        level: "Advanced",
        desc: "Color psychology, Photoshop manipulation, Illustrator vector assets, and poster design."
      }
    ],
    skillsLearning: [
      {
        id: "sl-201",
        name: "Python Programming",
        category: "Programming",
        targetLevel: "Intermediate",
        priority: "High",
        goal: "Build scripts to manipulate data and generate generative algorithmic visuals."
      },
      {
        id: "sl-202",
        name: "Java Programming",
        category: "Programming",
        targetLevel: "Beginner",
        priority: "Medium",
        goal: "Understand object-oriented fundamentals for Android app architecture."
      }
    ]
  },
  {
    id: "u3",
    name: "Priya Patel",
    email: "priya.it@skillcampus.edu",
    college: "St. Xavier's Institute of Engineering",
    major: "Information Technology",
    year: "4th Year",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80",
    bio: "Backend developer and Java enthusiast. Working on distributed microservices. Wanting to learn Python for data science and AI models!",
    rating: 4.92,
    totalReviews: 22,
    exchangesCompleted: 19,
    badges: ["Java Specialist", "Top Rated", "Verified Student", "Honor Roll"],
    skillsTeaching: [
      {
        id: "st-301",
        name: "Java Programming",
        category: "Programming",
        level: "Expert",
        desc: "Core Java, JVM internals, Collections Framework, Multithreading, and Spring Boot basics."
      },
      {
        id: "st-302",
        name: "MySQL & Database Design",
        category: "Database",
        level: "Advanced",
        desc: "Schema design, relational queries, normalization, indexing, and transactions."
      }
    ],
    skillsLearning: [
      {
        id: "sl-301",
        name: "Python Programming",
        category: "Programming",
        targetLevel: "Intermediate",
        priority: "High",
        goal: "Learn NumPy, Pandas, and scripting for modern automation and AI projects."
      },
      {
        id: "sl-302",
        name: "UI/UX & Figma",
        category: "Design",
        targetLevel: "Beginner",
        priority: "Low",
        goal: "Learn how to make cleaner mockups for internal tools."
      }
    ]
  },
  {
    id: "u4",
    name: "Karan Verma",
    email: "karan.dev@skillcampus.edu",
    college: "Delhi Technological University",
    major: "Computer Engineering",
    year: "2nd Year",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
    bio: "Frontend engineer addicted to React, Tailwind, and glassmorphism UI. Needing a peer to guide me through Data Structures & LeetCode!",
    rating: 4.78,
    totalReviews: 10,
    exchangesCompleted: 8,
    badges: ["React Wizard", "Rising Star", "Verified Student"],
    skillsTeaching: [
      {
        id: "st-401",
        name: "React & Modern Web Dev",
        category: "Web Dev",
        level: "Advanced",
        desc: "Hooks, Context API, Tailwind CSS, clean architecture, and responsive layouts."
      },
      {
        id: "st-402",
        name: "JavaScript ES6+",
        category: "Web Dev",
        level: "Expert",
        desc: "Prototypes, event loop, promises, async/await, and functional programming."
      }
    ],
    skillsLearning: [
      {
        id: "sl-401",
        name: "Data Structures & Algos",
        category: "Computer Science",
        targetLevel: "Intermediate",
        priority: "High",
        goal: "Crack coding interviews, master binary search, trees, and backtracking."
      },
      {
        id: "sl-402",
        name: "Python Programming",
        category: "Programming",
        targetLevel: "Intermediate",
        priority: "Medium",
        goal: "Learn Python syntax and automation scripts."
      }
    ]
  },
  {
    id: "u5",
    name: "Ananya Sen",
    email: "ananya.sen@skillcampus.edu",
    college: "St. Stephen's Media & Arts",
    major: "Digital Media & Communication",
    year: "3rd Year",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80",
    bio: "Content creator, video editor, and storyteller. I teach Premiere Pro and motion graphics in exchange for Web Development!",
    rating: 4.89,
    totalReviews: 12,
    exchangesCompleted: 11,
    badges: ["Video Maestro", "Creative Mind", "Verified Student"],
    skillsTeaching: [
      {
        id: "st-501",
        name: "Video Editing & After Effects",
        category: "Media",
        level: "Expert",
        desc: "Cinematic cuts, color grading in DaVinci/Premiere, sound design, and kinetic typography."
      },
      {
        id: "st-502",
        name: "Public Speaking & Pitching",
        category: "Soft Skills",
        level: "Advanced",
        desc: "Deck presentations, body language, vocal modulation, and elevator pitch crafting."
      }
    ],
    skillsLearning: [
      {
        id: "sl-501",
        name: "React & Modern Web Dev",
        category: "Web Dev",
        targetLevel: "Beginner",
        priority: "High",
        goal: "Build my own portfolio website and interactive visual storytelling pages."
      }
    ]
  },
  {
    id: "u6",
    name: "Vikram Singhania",
    email: "vikram.ai@skillcampus.edu",
    college: "Indian Institute of Science & Tech",
    major: "Data Science & Statistics",
    year: "4th Year",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80",
    bio: "Machine learning researcher and math nerd. Love teaching statistics and SQL. Seeking someone to exchange for Graphic Design branding!",
    rating: 4.96,
    totalReviews: 25,
    exchangesCompleted: 23,
    badges: ["Math Prodigy", "Legendary Mentor", "Verified Student"],
    skillsTeaching: [
      {
        id: "st-601",
        name: "Data Science & Machine Learning",
        category: "Data Science",
        level: "Expert",
        desc: "Supervised learning, scikit-learn, regression models, feature engineering, and metrics."
      },
      {
        id: "st-602",
        name: "MySQL & Database Design",
        category: "Database",
        level: "Advanced",
        desc: "Complex analytics queries, window functions, and indexing strategies."
      }
    ],
    skillsLearning: [
      {
        id: "sl-601",
        name: "Graphic Designing",
        category: "Design",
        targetLevel: "Intermediate",
        priority: "High",
        goal: "Learn how to make academic posters and conference presentation graphics."
      }
    ]
  }
];

export const initialSwapRequests = [
  {
    id: "req-1",
    senderId: "u2",
    senderName: "Rahul Sharma",
    senderAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    senderCollege: "School of Planning & Architecture",
    receiverId: "u1",
    receiverName: "Aysha Khan",
    offeredSkill: "UI/UX & Figma",
    requestedSkill: "Python Programming",
    message: "Hey Aysha! I noticed you are an expert in Python and want to learn Figma. I run a campus design studio and would love to exchange 4 hours of Figma coaching for Python fundamentals!",
    proposedSchedule: "Tuesdays & Thursdays at 5:00 PM",
    status: "pending", // pending, accepted, rejected, completed
    timestamp: "2 hours ago",
    matchScore: 98
  },
  {
    id: "req-2",
    senderId: "u4",
    senderName: "Karan Verma",
    senderAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    senderCollege: "Delhi Technological University",
    receiverId: "u1",
    receiverName: "Aysha Khan",
    offeredSkill: "React & Modern Web Dev",
    requestedSkill: "Data Structures & Algos",
    message: "Hi Aysha! Would love to swap React frontend tips for DSA tree and graph problem solving sessions before campus placements start.",
    proposedSchedule: "Weekend mornings (10 AM)",
    status: "accepted",
    timestamp: "1 day ago",
    matchScore: 92
  },
  {
    id: "req-3",
    senderId: "u1",
    senderName: "Aysha Khan",
    senderAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    receiverId: "u3",
    receiverName: "Priya Patel",
    receiverAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    offeredSkill: "Python Programming",
    requestedSkill: "Java Programming",
    message: "Hello Priya, I'd like to learn Java OOP concepts and Spring Boot from you, and I can teach you Python data manipulation and scripting in return!",
    proposedSchedule: "Wednesdays at 4:00 PM",
    status: "pending",
    timestamp: "3 days ago",
    matchScore: 95
  }
];

export const initialSessions = [
  {
    id: "ses-1",
    title: "Python OOP & Project Setup with Rahul",
    partnerName: "Rahul Sharma",
    partnerAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    partnerId: "u2",
    teachingSkill: "Python Programming",
    learningSkill: "UI/UX & Figma",
    date: "2026-11-15",
    time: "16:00 - 17:30",
    platform: "Google Meet",
    meetLink: "https://meet.google.com/skc-peer-swap",
    status: "upcoming", // upcoming, ongoing, completed, cancelled
    agenda: "Aysha teaches Python classes, functions, and file I/O for 45 mins. Rahul covers Figma layout grids and auto-layout frames for 45 mins."
  },
  {
    id: "ses-2",
    title: "React State Management & DSA Trees with Karan",
    partnerName: "Karan Verma",
    partnerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    partnerId: "u4",
    teachingSkill: "Data Structures & Algos",
    learningSkill: "React & Modern Web Dev",
    date: "2026-11-18",
    time: "10:30 - 12:00",
    platform: "Campus Library Study Room B",
    meetLink: "Physical Meetup (Room B-204)",
    status: "upcoming",
    agenda: "Solve 3 Binary Search Tree LeetCode problems, then review React custom hook architecture."
  },
  {
    id: "ses-3",
    title: "Intro to Python Scripting with Vikram",
    partnerName: "Vikram Singhania",
    partnerAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    partnerId: "u6",
    teachingSkill: "Python Programming",
    learningSkill: "MySQL & Database Design",
    date: "2026-11-08",
    time: "15:00 - 16:30",
    platform: "Zoom Call",
    meetLink: "Completed",
    status: "completed",
    agenda: "Covered Python lists, dicts, and list comprehensions. Vikram taught advanced SQL window functions."
  }
];

export const initialReviews = [
  {
    id: "rev-1",
    authorName: "Rahul Sharma",
    authorAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80",
    authorCollege: "School of Planning & Architecture",
    rating: 5,
    date: "November 10, 2026",
    skill: "Python Programming",
    comment: "Aysha is an incredible peer mentor! She broke down Python object-oriented concepts into real world analogies that made immediate sense. Saved me thousands of rupees on online bootcamps!",
    tags: ["Punctual", "Crystal Clear Explanations", "Great Exercises"]
  },
  {
    id: "rev-2",
    authorName: "Vikram Singhania",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
    authorCollege: "Indian Institute of Science & Tech",
    rating: 5,
    date: "November 8, 2026",
    skill: "Python Programming",
    comment: "Super smooth skill swap session! We exchanged SQL database optimization for Python data structures. Highly recommend swapping skills with her.",
    tags: ["Patient", "Highly Skilled", "Recommended"]
  },
  {
    id: "rev-3",
    authorName: "Priya Patel",
    authorAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80",
    authorCollege: "St. Xavier's Institute of Engineering",
    rating: 5,
    date: "October 29, 2026",
    skill: "Data Structures & Algos",
    comment: "Helped me debug a recursive binary tree problem in 15 minutes. Very encouraging and patient teacher.",
    tags: ["Problem Solver", "Friendly"]
  }
];

export const initialNotifications = [
  {
    id: "notif-1",
    title: "New Swap Request Received!",
    message: "Rahul Sharma wants to swap 'UI/UX & Figma' for your 'Python Programming'.",
    time: "2 hours ago",
    read: false,
    type: "swap_request"
  },
  {
    id: "notif-2",
    title: "Upcoming Session Reminder",
    message: "Session with Rahul Sharma is scheduled for tomorrow at 4:00 PM.",
    time: "5 hours ago",
    read: false,
    type: "session"
  },
  {
    id: "notif-3",
    title: "New 5-Star Review!",
    message: "Rahul Sharma left you a 5-star review for Python Programming.",
    time: "2 days ago",
    read: true,
    type: "review"
  },
  {
    id: "notif-4",
    title: "Badge Unlocked 🏆",
    message: "Congratulations! You earned the 'Top Mentor' badge for 10+ completed skill swaps.",
    time: "3 days ago",
    read: true,
    type: "badge"
  }
];

export const skillCategories = [
  "All Categories",
  "Programming",
  "Design",
  "Web Dev",
  "Computer Science",
  "Database",
  "Data Science",
  "Media",
  "Soft Skills"
];
