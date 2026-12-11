export interface AuthorProfile {
  slug: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
  longBio: string;
  expertise: string[];
  education: string;
  experience: string;
  linkedin: string;
  twitter: string;
  email: string;
}

export const AUTHORS_DATA: Record<string, AuthorProfile> = {
  "wesley-dean": {
    slug: "wesley-dean",
    name: "Wesley Dean",
    role: "Senior Public Relations & Corporate Communications Editor",
    avatar: "/images/authors/wesley-dean.jpg",
    bio: "Wesley Dean covers corporate communications, crisis management, media relations, and regulatory disclosure strategy for enterprise leaders and PR agencies.",
    longBio:
      "Wesley Dean leads Public Relations coverage at PR Promotion Hub, examining how organizations manage reputation risk, algorithmic media cycles, and stakeholder trust. Previously an agency communications director advising Fortune 500 executives through high-stakes disclosures and crisis response, Wesley focuses on evidence-based messaging, media accountability, and corporate transparency.",
    expertise: [
      "Public Relations Strategy",
      "Crisis Communications",
      "Corporate Disclosures",
      "Media Relations",
      "Reputation Management",
    ],
    education: "M.S. in Strategic Communications, Columbia University",
    experience: "14+ years in corporate communications, crisis advisory, and media strategy.",
    linkedin: "https://www.linkedin.com/company/prpromotionhub",
    twitter: "https://x.com/promotionh77500",
    email: "wesley.dean@prpromotionhub.com",
  },
  "stella-vaughn": {
    slug: "stella-vaughn",
    name: "Stella Vaughn",
    role: "Senior Banking & Capital Markets Analyst",
    avatar: "/images/authors/stella-vaughn.jpg",
    bio: "Stella Vaughn reports on institutional banking, global capital markets, private wealth governance, and financial regulation.",
    longBio:
      "Stella Vaughn oversees Finance coverage at PR Promotion Hub, analyzing central bank policy, corporate bond markets, private banking stewardship, and cross-border regulatory developments. With a background in institutional equity research and financial journalism, Stella translates complex balance-sheet trends and sovereign market shifts into clear reporting for finance professionals.",
    expertise: [
      "Institutional Banking",
      "Capital Markets",
      "Wealth Governance",
      "Monetary Policy",
      "Financial Regulation",
    ],
    education: "B.S. in Finance & Economics, London School of Economics (LSE)",
    experience: "13+ years in financial journalism, capital markets research, and banking analysis.",
    linkedin: "https://www.linkedin.com/company/prpromotionhub",
    twitter: "https://x.com/promotionh77500",
    email: "stella.vaughn@prpromotionhub.com",
  },
  "cole-ramsey": {
    slug: "cole-ramsey",
    name: "Cole Ramsey",
    role: "Lead Technology & AI Systems Correspondent",
    avatar: "/images/authors/cole-ramsey.jpg",
    bio: "Cole Ramsey covers artificial intelligence, cybersecurity, cloud infrastructure, and enterprise software engineering.",
    longBio:
      "Cole Ramsey directs Technology reporting at PR Promotion Hub, tracking enterprise AI deployment, post-quantum cryptography, data-center energy demands, and digital infrastructure resilience. Drawing on years of systems engineering and tech journalism experience, Cole evaluates how emerging technologies reshape corporate operations and security posture.",
    expertise: [
      "Artificial Intelligence",
      "Cybersecurity & Cryptography",
      "Cloud Infrastructure",
      "Enterprise Software",
      "Tech Policy",
    ],
    education: "B.S. in Computer Science, Georgia Institute of Technology",
    experience: "12+ years in technology reporting, software architecture, and security analysis.",
    linkedin: "https://www.linkedin.com/company/prpromotionhub",
    twitter: "https://x.com/promotionh77500",
    email: "cole.ramsey@prpromotionhub.com",
  },
  "paige-kendall": {
    slug: "paige-kendall",
    name: "Paige Kendall",
    role: "Executive Leadership & Governance Editor",
    avatar: "/images/authors/paige-kendall.jpg",
    bio: "Paige Kendall writes on C-suite decision-making, boardroom governance, corporate succession, and organizational strategy.",
    longBio:
      "Paige Kendall heads Leadership coverage at PR Promotion Hub, focusing on how chief executives, founders, and legal counsel navigate transformation, institutional succession, and public accountability. Her reporting explores boardroom dynamics, operational discipline, and long-term executive stewardship across global enterprises.",
    expertise: [
      "Executive Leadership",
      "Boardroom Governance",
      "Corporate Succession",
      "Legal & Regulatory Strategy",
      "Organizational Resilience",
    ],
    education: "M.B.A., Northwestern University Kellogg School of Management",
    experience: "15+ years in executive leadership reporting and corporate governance analysis.",
    linkedin: "https://www.linkedin.com/company/prpromotionhub",
    twitter: "https://x.com/promotionh77500",
    email: "paige.kendall@prpromotionhub.com",
  },
  "connor-briggs": {
    slug: "connor-briggs",
    name: "Connor Briggs",
    role: "Senior Research & Data Journalism Analyst",
    avatar: "/images/authors/connor-briggs.jpg",
    bio: "Connor Briggs analyzes public opinion surveys, media consumption benchmarks, demographic projections, and empirical industry research.",
    longBio:
      "Connor Briggs leads Research & Guides at PR Promotion Hub, turning large-scale public opinion data, news discovery studies, and global demographic forecasts into structured briefings. Connor specializes in survey methodology, digital audience behavior, and long-term social and technology sentiment trends.",
    expertise: [
      "Survey Methodology",
      "Audience & Search Behavior",
      "Demographic Projections",
      "Public Opinion Research",
      "Data Journalism",
    ],
    education: "M.A. in Quantitative Social Research, University of Michigan",
    experience: "11+ years in empirical media research, polling analysis, and data journalism.",
    linkedin: "https://www.linkedin.com/company/prpromotionhub",
    twitter: "https://x.com/promotionh77500",
    email: "connor.briggs@prpromotionhub.com",
  },
  "maxwell-burke": {
    slug: "maxwell-burke",
    name: "Maxwell Burke",
    role: "Senior Founder & Executive Profiles Writer",
    avatar: "/images/authors/maxwell-burke.jpg",
    bio: "Maxwell Burke profiles founders, chief executives, and brand builders shaping modern business, media, and culture.",
    longBio:
      "Maxwell Burke oversees Profiles at PR Promotion Hub, chronicling the career inflection points, strategic bets, and brand-building lessons of entrepreneurs, creative directors, and business leaders. His long-form profiles examine how distinct founders scale ventures, build authentic influence, and sustain cultural relevance.",
    expertise: [
      "Founder Profiles",
      "Entrepreneurship",
      "Brand Building",
      "Creator & Influencer Economy",
      "Executive Storytelling",
    ],
    education: "B.A. in Journalism & Business Studies, New York University",
    experience: "12+ years in long-form business profiling and feature journalism.",
    linkedin: "https://www.linkedin.com/company/prpromotionhub",
    twitter: "https://x.com/promotionh77500",
    email: "maxwell.burke@prpromotionhub.com",
  },
};

export function getAuthorBySlug(slug: string): AuthorProfile {
  return AUTHORS_DATA[slug] || AUTHORS_DATA["wesley-dean"];
}
