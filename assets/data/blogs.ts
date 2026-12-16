export interface BlogPost {
  slug: string;
  tag: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  content: string[];
}

/**
 * Add new blog posts at the top of `BLOG_POSTS`.
 * They will automatically appear on the Homepage (latest 3), `/blog`, and `/blog/[slug]`.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "blue-light-glasses-trend-or-real-need",
    tag: "OPTICAL SCIENCE",
    title: "Blue Light Glasses — Trend or Real Need.",
    excerpt:
      "Separating digital eye-strain myths from clinical Zeiss filter engineering for modern screen-heavy lifestyles.",
    date: "DEC 2026",
    readTime: "4 MIN READ",
    author: "House of Okkio Atelier",
    image: "/images/HomeGallery/8.jpeg",
    content: [
      "With daily screen exposure exceeding eight hours for most professionals, digital visual fatigue has become a defining optical challenge.",
      "While generic tinted lenses offer minimal optical clarity, precision-coated Zeiss BlueGuard lenses attenuate high-energy visible blue light directly within the lens substrate — eliminating distracting purple reflections.",
      "Paired with a proper binocular refraction test at our Sector 120 atelier, blue-light optics reduce accommodative strain and preserve crisp contrast throughout evening hours.",
    ],
  },
  {
    slug: "the-new-luxury-quiet-confident-minimal",
    tag: "DESIGN PHILOSOPHY",
    title: "The New Luxury: Quiet, Confident, Minimal",
    excerpt:
      "Why discerning collectors are trading loud logos for architectural proportions, balanced weight, and tonal restraint.",
    date: "NOV 2026",
    readTime: "5 MIN READ",
    author: "House of Okkio Atelier",
    image: "/images/HomeGallery/9.jpeg",
    content: [
      "True luxury rarely announces itself. Across Milan, Tokyo, and New Delhi, eyewear connoisseurs are gravitating toward frames defined by proportion, hinge integrity, and tactile finish rather than oversized monograms.",
      "Quiet luxury eyewear relies on millimetre-accurate bridge geometry and subtle bevels that catch light naturally — elevating your presence without competing with it.",
      "Every silhouette curated at House of Okkio is selected for balanced weight distribution so the frame feels effortless from morning meetings to late dinners.",
    ],
  },
  {
    slug: "eyewear-is-not-just-an-accessory",
    tag: "CRAFT & IDENTITY",
    title: "Eyewear is Not Just an Accessory",
    excerpt:
      "How the right frame architecture transforms facial harmony, posture, and everyday confidence.",
    date: "OCT 2026",
    readTime: "4 MIN READ",
    author: "House of Okkio Atelier",
    image: "/images/HomeGallery/10.jpeg",
    content: [
      "Unlike a watch or handbag, eyewear sits at the very centre of human expression. It frames the eyes, anchors your silhouette, and shapes every first impression.",
      "At House of Okkio, a consultation begins with facial proportion mapping — analysing bridge height, cheekbone width, and temple angle before recommending a single frame.",
      "When Italian cellulose acetate or Japanese beta-titanium is fitted to your exact geometry, glasses stop feeling like an add-on and become a signature.",
    ],
  },
];

export function getLatestBlogs(count = 3): BlogPost[] {
  return BLOG_POSTS.slice(0, count);
}

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getRelatedBlogs(currentSlug: string, count = 2): BlogPost[] {
  return BLOG_POSTS.filter((post) => post.slug !== currentSlug).slice(0, count);
}
