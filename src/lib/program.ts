import { siteConfig } from "@/lib/site-config";

export const topics = [
  "The Power of Storytelling in Business",
  "Know Your Audience",
  "Crafting a Compelling Story",
  "Creating a Powerful Opening",
  "Making Data Tell a Story",
  "Designing Slides That Support Your Story",
  "Presenting With Confidence and Authenticity",
  "Storytelling to Influence and Inspire Action",
  "Handling Questions and Engaging Your Audience",
  "Bringing It All Together: Remarkable Presentation Challenge",
];

export const outcomes = [
  "Demonstrate how storytelling connects people, and why it matters in their professional practice",
  "Identify different ways to craft stories strategically and tell them in engaging ways",
  "Use practical strategies to make storytelling part of the everyday culture on their team and in their organization",
];

export const steps = [
  ["Tell me about your group", "Who they are, when you need it, and what is not working today."],
  ["We talk", "Together we choose the format and shape it around your people."],
  ["You get a quote", "Pricing depends on the format, group size, and travel, so reach out and I will put it together."],
];

const inquiryBody = [
  "Hi Rebecca,",
  "",
  "I'd like to talk about booking you to teach The Remarkable Presentation.",
  "",
  "Organization or event:",
  "Date or timeframe:",
  "In person or virtual:",
  "Group size and who they are:",
  "Format (5-day program, workshop, or talk):",
  "What we'd like people to do differently afterward:",
  "",
].join("\r\n");

export const inquiryHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
  "Booking inquiry: The Remarkable Presentation",
)}&body=${encodeURIComponent(inquiryBody)}`;
