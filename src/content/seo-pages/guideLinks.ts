// Internal links to the SEO landing pages: the footer (every public page), the
// end of each article, and the static HTML from scripts/prerender.mjs.
// Google knew these pages only from the sitemap and left most of them out.
// The build fails if an href here is not a route in seoLandingPagesData.ts.

interface GuideLink {
  href: string;
  label: string;
}

export interface Guide {
  ar: GuideLink;
  en: GuideLink;
  /** Lowercase words that match an article (title + keywords) to this guide. */
  keywords: string[];
}

export const guides: Guide[] = [
  {
    ar: { href: "/ar/تقسيم-المصاريف-بين-الأصدقاء", label: "تقسيم المصاريف بين الأصدقاء" },
    en: { href: "/en/split-expenses-with-friends", label: "Split expenses with friends" },
    keywords: ["أصدقاء", "صديق", "friends", "friend"],
  },
  {
    ar: { href: "/ar/تقسيم-الفواتير-بين-السكن", label: "تقسيم فواتير السكن المشترك" },
    en: { href: "/en/split-bills-roommates", label: "Split bills with roommates" },
    keywords: ["سكن", "إيجار", "شقة", "roommate", "flatmate", "rent"],
  },
  {
    ar: { href: "/ar/تقسيم-تكاليف-الرحلات", label: "تقسيم تكاليف الرحلات" },
    en: { href: "/en/group-travel-expense-tracker", label: "Group travel expense tracker" },
    keywords: ["سفر", "رحلة", "رحلات", "طيران", "travel", "trip", "flight"],
  },
  {
    ar: { href: "/ar/إدارة-المصاريف-المشتركة", label: "إدارة المصاريف المشتركة" },
    en: { href: "/en/shared-expense-tracker", label: "Shared expense tracker" },
    keywords: ["عائلة", "عائلات", "إخوة", "أهل", "family", "families", "siblings", "couple"],
  },
  {
    ar: { href: "/ar/إنشاء-ميزانية-للمجموعة", label: "ميزانية المجموعة" },
    en: { href: "/en/group-budget-planner", label: "Group budget planner" },
    keywords: ["ميزانية", "budget"],
  },
  {
    ar: { href: "/ar/كيف-تقسم-المصاريف", label: "كيف تقسم المصاريف بعدل" },
    en: { href: "/en/how-to-split-bills", label: "How to split bills fairly" },
    keywords: ["فاتورة", "مطعم", "restaurant", "bill"],
  },
];

interface ArticleText {
  title: string;
  titleEn: string;
  keywords: string[];
  keywordsEn: string[];
}

/** Up to two guides for an article; the general "how to split" guide if none match. */
export const guidesForArticle = (article: ArticleText): Guide[] => {
  const text = [article.title, article.titleEn, ...article.keywords, ...article.keywordsEn]
    .join(" ")
    .toLowerCase();
  const matches = guides.filter((guide) => guide.keywords.some((word) => text.includes(word)));
  return matches.length ? matches.slice(0, 2) : [guides[guides.length - 1]];
};
