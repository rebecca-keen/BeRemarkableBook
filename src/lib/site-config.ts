export const siteConfig = {
  name: "Be Remarkable",
  url: "https://beremarkablebook.com",
  email: "hello@beremarkablebook.com",
  title: "Be Remarkable by Rebecca Keen | Storytelling & Presentation Skills",
  description:
    "Rebecca Keen teaches storytelling and presentation skills to students, new grads, and anyone who wants to be remembered at work. Book, workbooks, and workshops.",
  author: {
    name: "Rebecca Keen",
    initials: "RK",
    linkedin: "https://www.linkedin.com/in/rebeccakeen/",
    substack: "https://beremarkablebook.substack.com",
    title: "Storytelling and presentation coach, speaker, and author",
    bio: "Rebecca Keen is a storytelling and presentation coach, speaker, and author of the forthcoming book Be Remarkable. For more than 20 years she has coached and trained people, from interns to leaders in the C-suite.",
    expertise: [
      "Storytelling in business",
      "Presentation skills",
      "Public speaking",
      "Interview preparation",
      "Executive presence",
      "Early career development",
    ],
  },
  keywords: [
    "Rebecca Keen",
    "Be Remarkable book",
    "storytelling skills",
    "presentation skills",
    "presentation skills workshop",
    "storytelling workshop",
    "new grads",
    "interns",
    "early career",
    "interview stories",
  ],
  ogImageAlt:
    "Be Remarkable: say it so they remember you",
  ogImages: [
    {
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: "Be Remarkable: say it so they remember you",
    },
  ],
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
      "A book by Rebecca Keen on how to find your anchor, tell a story people remember, and present it with confidence, in interviews, presentations, and at work.",
  },
} as const;
