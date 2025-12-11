export type Post = {
  id: string;
  slug: string;
  title: string;
  date: string;
  summary: string;
  content: string;
};

const posts: Post[] = [
  {
    id: "1",
    slug: "launching-event-infrastructure-tools",
    title: "Launching our event infrastructure tools",
    date: "2024-12-15",
    summary: "We've launched a comprehensive suite of event technology tools including ticketing systems, access control, and attendee management platforms designed for seamless event operations.",
    content: "Full content for launching event infrastructure tools..."
  },
  {
    id: "2",
    slug: "operating-in-house-ecommerce-stack",
    title: "Operating our in-house e-commerce stack",
    date: "2024-11-20",
    summary: "Our custom e-commerce and payment infrastructure continues to power multiple in-house brands, handling transactions and storefront operations at scale.",
    content: "Full content for operating in-house e-commerce stack..."
  },
  {
    id: "3",
    slug: "building-internal-analytics-software",
    title: "Building internal analytics software",
    date: "2024-10-10",
    summary: "We've developed custom analytics and reporting tools to support data-driven decision making across our operations and product development efforts.",
    content: "Full content for building internal analytics software..."
  },
  {
    id: "4",
    slug: "scaling-cloud-infrastructure",
    title: "Scaling cloud infrastructure for growth",
    date: "2024-09-05",
    summary: "Our cloud-based application infrastructure has been optimized to handle increased load and support the expansion of our digital services portfolio.",
    content: "Full content for scaling cloud infrastructure..."
  },
  {
    id: "5",
    slug: "custom-software-development",
    title: "Custom software development initiatives",
    date: "2024-08-18",
    summary: "We're building purpose-built operational tools and preparing future SaaS products that address real business needs in the software and digital services space.",
    content: "Full content for custom software development..."
  }
];

export function getLatestPosts(limit: number): Post[] {
  return posts
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
}

