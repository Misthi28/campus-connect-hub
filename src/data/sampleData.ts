export const samplePosts = [
  {
    id: "1",
    author: {
      name: "Marcus Chen",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=marcus",
      branch: "Computer Science",
      year: "Junior",
    },
    content:
      "Looking for 2 more teammates for the upcoming HackMIT! We need a backend dev and a UI/UX designer. Our project idea: AI-powered campus navigation for accessibility. DM if interested! 🚀",
    tags: ["hackathon", "team-finder", "AI", "accessibility"],
    likes: 47,
    comments: 12,
    timestamp: "2h ago",
    isLiked: false,
  },
  {
    id: "2",
    author: {
      name: "Aisha Patel",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=aisha",
      branch: "Data Science",
      year: "Senior",
    },
    content:
      "Just finished organizing the Machine Learning study group session! Thanks everyone who joined. Next week we're covering transformers and attention mechanisms. See you there! 📚✨",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop",
    tags: ["ML", "study-group", "learning"],
    likes: 89,
    comments: 23,
    timestamp: "4h ago",
    isLiked: true,
  },
  {
    id: "3",
    author: {
      name: "Jake Morrison",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=jake",
      branch: "Business",
      year: "Sophomore",
    },
    content:
      "Anyone down for a pickup basketball game this Saturday at the rec center? Planning to start at 4 PM. All skill levels welcome! 🏀",
    tags: ["sports", "basketball", "weekend"],
    likes: 34,
    comments: 18,
    timestamp: "5h ago",
    isLiked: false,
  },
];

export const sampleCommunities = [
  {
    id: "1",
    name: "AI/ML Enthusiasts",
    description:
      "A community for students passionate about artificial intelligence and machine learning. Share projects, papers, and collaborate on research.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
    members: 2847,
    posts: 156,
    events: 8,
    category: "Tech",
    gradient: "gradient-primary",
  },
  {
    id: "2",
    name: "Campus Cricket Club",
    description:
      "Official cricket community! Join us for matches, practice sessions, and tournaments. All skill levels welcome.",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&h=400&fit=crop",
    members: 1523,
    posts: 89,
    events: 12,
    category: "Sports",
    gradient: "gradient-coral",
  },
  {
    id: "3",
    name: "Startup Founders Hub",
    description:
      "Connect with fellow student entrepreneurs, share ideas, find co-founders, and get feedback on your startup journey.",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=400&fit=crop",
    members: 986,
    posts: 67,
    events: 5,
    category: "Business",
    gradient: "gradient-teal",
  },
  {
    id: "4",
    name: "Adventure & Trekking",
    description:
      "For outdoor enthusiasts! Plan treks, camping trips, and weekend adventures with fellow explorers.",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=400&fit=crop",
    members: 1234,
    posts: 45,
    events: 15,
    category: "Activities",
    gradient: "bg-gradient-to-r from-emerald-500 to-teal-500",
  },
];

export const sampleEvents = [
  {
    id: "1",
    title: "Full-Stack Web Dev Workshop",
    description:
      "Learn to build modern web applications with React, Node.js, and MongoDB. Hands-on coding session with industry mentors.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop",
    date: "Feb 10",
    time: "3:00 PM - 6:00 PM",
    location: "Technology Hall, Room 201",
    attendees: 45,
    maxAttendees: 60,
    category: "Workshop",
    host: {
      name: "Tech Society",
      avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=tech",
    },
  },
  {
    id: "2",
    title: "Campus Futsal Tournament",
    description:
      "Inter-department futsal championship! Register your team and compete for the trophy. Prizes worth $500!",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=400&fit=crop",
    date: "Feb 15",
    time: "4:00 PM onwards",
    location: "Sports Complex Arena",
    attendees: 128,
    maxAttendees: 200,
    category: "Sports",
    host: {
      name: "Sports Council",
      avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=sports",
    },
  },
  {
    id: "3",
    title: "Startup Pitch Night",
    description:
      "Present your startup idea to a panel of investors and mentors. Top 3 ideas get seed funding and mentorship!",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&h=400&fit=crop",
    date: "Feb 18",
    time: "6:00 PM - 9:00 PM",
    location: "Innovation Hub Auditorium",
    attendees: 67,
    maxAttendees: 100,
    category: "Business",
    host: {
      name: "E-Cell",
      avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=ecell",
    },
  },
];

export const sampleProfiles = [
  {
    id: "1",
    name: "Elena Rodriguez",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=elena",
    branch: "Computer Science",
    year: "Senior",
    bio: "Full-stack developer passionate about building products that matter. Looking for co-founders for my EdTech startup idea.",
    interests: ["Startups", "Web Dev", "AI", "Music", "Travel"],
    skills: ["React", "Node.js", "Python", "UI/UX", "Leadership"],
    matchPercentage: 94,
  },
  {
    id: "2",
    name: "Raj Malhotra",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=raj",
    branch: "Data Science",
    year: "Junior",
    bio: "ML researcher exploring NLP and computer vision. Always up for hackathons and coding competitions!",
    interests: ["Machine Learning", "Research", "Hackathons", "Gaming"],
    skills: ["Python", "TensorFlow", "PyTorch", "SQL", "Statistics"],
    matchPercentage: 87,
  },
  {
    id: "3",
    name: "Sophie Kim",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sophie",
    branch: "Design",
    year: "Sophomore",
    bio: "UI/UX designer crafting beautiful and accessible experiences. Let's collaborate on something amazing!",
    interests: ["Design", "Art", "Photography", "Sustainability"],
    skills: ["Figma", "Adobe XD", "Illustration", "Prototyping", "Research"],
    matchPercentage: 79,
  },
];
