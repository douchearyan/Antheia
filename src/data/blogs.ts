export type BlogPost = {
  id: string;
  title: string;
  url: string;
  category: string;
  excerpt: string;
  coverImage: string;
  readTime: number;
  date: string;
};

export const blogPosts: BlogPost[] = [
  {
    id: "precision-beauty-microblading",
    title: "Precision Beauty: A Comprehensive Exploration of Microblading",
    url: "https://antheiaaesthetics.com/precision-beauty-a-comprehensive-exploration-of-microblading-at-antheia-aesthetics-in-dehradun/",
    category: "Skin Care",
    excerpt: "Discover how microblading creates beautifully defined brows through precise pigment implantation — a semi-permanent technique that transforms your look for years.",
    coverImage: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&auto=format&fit=crop&q=80",
    readTime: 6,
    date: "2024-03-15",
  },
  {
    id: "transformative-wellness-weight-loss",
    title: "Transformative Wellness: Full-Body Weight Loss Treatments",
    url: "https://antheiaaesthetics.com/transformative-wellness-a-comprehensive-exploration-of-full-body-weight-loss-treatments-at-antheia-aesthetics-in-dehradun/",
    category: "Weight Loss",
    excerpt: "From CoolSculpting to RF Contouring — explore our medically-guided, non-surgical approaches to fat reduction that fit seamlessly into your lifestyle.",
    coverImage: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&auto=format&fit=crop&q=80",
    readTime: 7,
    date: "2024-02-28",
  },
  {
    id: "reclaiming-scalp-harmony-dandruff",
    title: "Reclaiming Scalp Harmony: Anti-Dandruff Treatments",
    url: "https://antheiaaesthetics.com/reclaiming-scalp-harmony-a-comprehensive-exploration-of-anti-dandruff-treatments-at-antheia-aesthetics-in-dehradun/",
    category: "Hair Care",
    excerpt: "Persistent dandruff is more than a cosmetic concern. Learn how our targeted scalp therapies address root causes for long-term relief and healthier hair.",
    coverImage: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=800&auto=format&fit=crop&q=80",
    readTime: 5,
    date: "2024-02-10",
  },
  {
    id: "revitalizing-tresses-hairfall",
    title: "Revitalizing Tresses: Anti-Hairfall Treatments Explained",
    url: "https://antheiaaesthetics.com/revitalizing-tresses-a-comprehensive-exploration-of-anti-hairfall-treatments-at-antheia-aesthetics-in-dehradun/",
    category: "Hair Care",
    excerpt: "From PRP to GFC therapy, understand the science behind modern hair restoration techniques and how they stimulate regrowth at the follicular level.",
    coverImage: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=800&auto=format&fit=crop&q=80",
    readTime: 8,
    date: "2024-01-22",
  },
  {
    id: "nourishing-radiance-iv-drip",
    title: "Nourishing Radiance: IV Drip Therapy for Skin",
    url: "https://antheiaaesthetics.com/nourishing-radiance-a-comprehensive-exploration-of-iv-drip-therapy-for-skin-at-antheia-aesthetics-in-dehradun/",
    category: "Skin Care",
    excerpt: "Intravenous vitamin therapy delivers nutrients directly into the bloodstream for rapid, visible skin improvements — radiance, hydration, and anti-aging benefits combined.",
    coverImage: "https://images.unsplash.com/photo-1585909695284-32d2985ac9c0?w=800&auto=format&fit=crop&q=80",
    readTime: 5,
    date: "2024-01-08",
  },
  {
    id: "embracing-timeless-radiance-anti-aging",
    title: "Embracing Timeless Radiance: A Deep Dive into Anti-Aging",
    url: "https://antheiaaesthetics.com/embracing-timeless-radiance-a-deep-dive-into-anti-aging-treatments-at-antheia-aesthetics-in-dehradun/",
    category: "Anti-Aging",
    excerpt: "Age gracefully with science-backed treatments — from HIFU and RF Contouring to Botox and Dermal Fillers — personalised to your unique skin journey.",
    coverImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&auto=format&fit=crop&q=80",
    readTime: 9,
    date: "2023-12-19",
  },
  {
    id: "rediscovering-youth-botox-fillers",
    title: "Rediscovering Youth: Botox and Fillers Explained",
    url: "https://antheiaaesthetics.com/rediscovering-youth-a-comprehensive-exploration-of-botox-and-fillers-at-antheia-aesthetics-in-dehradun/",
    category: "Anti-Aging",
    excerpt: "Botox and fillers are among the most-requested aesthetic treatments worldwide. Here's everything you need to know before your first appointment.",
    coverImage: "https://images.unsplash.com/photo-1629909615284-c68c0b32a38d?w=800&auto=format&fit=crop&q=80",
    readTime: 7,
    date: "2023-12-05",
  },
  {
    id: "navigating-acne-free-skies",
    title: "Navigating Acne-Free Skies: Anti-Acne Treatments",
    url: "https://antheiaaesthetics.com/navigating-acne-free-skies-a-deep-dive-into-anti-acne-treatments-at-antheia-aesthetics-in-dehradun/",
    category: "Skin Care",
    excerpt: "Stubborn acne demands more than a topical cream. Explore clinical-grade treatments like chemical peels, MNRF, and laser therapies that deliver lasting clarity.",
    coverImage: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&auto=format&fit=crop&q=80",
    readTime: 6,
    date: "2023-11-20",
  },
  {
    id: "illuminating-beauty-glutathione",
    title: "Illuminating Beauty: Glutathione and Glycolic Peels Guide",
    url: "https://antheiaaesthetics.com/illuminating-beauty-a-comprehensive-guide-to-glutathione-and-glycolic-peel-skin-fairness-treatments-in-dehradun/",
    category: "Skin Care",
    excerpt: "Glutathione and glycolic acid are two powerhouse ingredients in skin brightening. Discover how combining them creates transformative results for dull, uneven skin.",
    coverImage: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&auto=format&fit=crop&q=80",
    readTime: 5,
    date: "2023-11-04",
  },
  {
    id: "art-of-body-sculpting-coolsculpting",
    title: "Unveiling the Art of Body Sculpting: CoolSculpting Guide",
    url: "https://antheiaaesthetics.com/unveiling-the-art-of-body-sculpting-a-comprehensive-guide-to-coolsculpting-at-antheia-aesthetics-dehradun/",
    category: "Weight Loss",
    excerpt: "CoolSculpting uses controlled cooling to freeze and permanently eliminate stubborn fat cells — no surgery, no downtime. Learn if you're the right candidate.",
    coverImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&auto=format&fit=crop&q=80",
    readTime: 8,
    date: "2023-10-15",
  },
];
