export const siteConfig = {
  name: "Be Remarkable",
  url: "https://beremarkablebook.com",
  email: "hello@beremarkablebook.com",
  title: "Be Remarkable | Professional Development for the AI Age",
  description:
    "Professional development for the AI age: build the storytelling, leadership, executive presence, and critical thinking skills AI can't replace. The book, workshops, and guides for standing out with substance at every career stage.",
  author: {
    name: "Rebecca Keen",
    initials: "RK",
    image: "/rebecca-keen.jpg",
    linkedin: "https://www.linkedin.com/in/rebeccakeen/",
    substack: "https://beremarkablebook.substack.com",
    title:
      "Professional development coach and author of the forthcoming Be Remarkable",
    bio: "For more than 15 years, Rebecca Keen has helped professionals at every career stage build storytelling, leadership, executive presence, and the human skills that AI cannot replace.",
    expertise: [
      "Professional development",
      "Storytelling for professionals",
      "Leadership through AI",
      "Executive presence",
      "Critical thinking",
      "Emerging leader development",
    ],
  },
  keywords: [
    "professional development",
    "storytelling skills",
    "leadership development",
    "leadership through AI",
    "executive presence",
    "critical thinking",
    "emerging leaders",
    "job changers",
    "early career",
    "experienced professionals",
    "AI age",
    "skill development",
    "communication skills",
    "career coaching",
  ],
  ogImageAlt:
    "Be Remarkable: professional development for standing out with substance in the AI age",
  latestPost: {
    title: "The skills AI can't fake",
    url: "https://beremarkablebook.substack.com/p/the-skills-ai-cant-fake",
  },
  app: {
    // Paste the live web address of the practice app here. The site shows its
    // links to the app only once this is filled in.
    url: "" as string,
  },
  book: {
    // Paste the Amazon or Stripe link here when the book is on sale. Every
    // book button on the site then switches to "Buy the book".
    buyUrl: "" as string,
    name: "Be Remarkable",
    description:
      "A practical guide for standing out with substance through storytelling, leadership, executive presence, and critical thinking in the age of AI.",
  },
} as const;
