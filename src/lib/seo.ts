/** Fictional demonstration data for the reporting dashboard. Nothing here comes from a search engine. */

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const sessions = [8200, 8450, 8300, 9100, 9600, 10250, 10100, 11200, 11900, 12650, 12400, 13850];
const keywordsTotal = [612, 628, 641, 668, 702, 731, 745, 790, 826, 861, 874, 918];
const domains = [118, 121, 125, 131, 134, 141, 146, 150, 158, 163, 169, 176];
const gained = [34, 29, 41, 52, 38, 61, 47, 44, 66, 58, 49, 72];
const lost = [12, 15, 9, 18, 14, 11, 22, 16, 13, 19, 17, 15];
const position = [28.4, 27.9, 27.1, 25.8, 24.9, 23.6, 23.8, 22.1, 21.0, 19.9, 19.8, 18.6];
const indexed = [342, 348, 351, 360, 372, 381, 384, 396, 405, 412, 418, 427];
const visibility = [11.2, 11.6, 11.4, 12.8, 13.9, 14.7, 14.5, 16.2, 17.1, 18.4, 18.1, 19.8];

export const monthly = months.map((month, i) => ({
  month,
  sessions: sessions[i],
  keywords: keywordsTotal[i],
  domains: domains[i],
  gained: gained[i],
  lost: lost[i],
  backlinks: 1240 + gained.slice(0, i + 1).reduce((a, b) => a + b, 0) - lost.slice(0, i + 1).reduce((a, b) => a + b, 0),
  position: position[i],
  indexed: indexed[i],
  visibility: visibility[i],
  top3: Math.round(keywordsTotal[i] * (0.04 + i * 0.003)),
  top10: Math.round(keywordsTotal[i] * (0.11 + i * 0.004)),
  top20: Math.round(keywordsTotal[i] * 0.18),
  top50: Math.round(keywordsTotal[i] * 0.31),
}));

export type Keyword = { keyword: string; volume: number; current: number; previous: number; difficulty: number; custom?: boolean };

const k = (keyword: string, volume: number, current: number, previous: number, difficulty: number): Keyword => ({ keyword, volume, current, previous, difficulty });

export const baseKeywords: readonly Keyword[] = [
  k("ceramic dinner set", 5400, 6, 11, 48), k("handmade ceramic plates", 1900, 3, 5, 31), k("stoneware mugs pakistan", 880, 2, 2, 22),
  k("dinner set price in lahore", 3600, 9, 15, 39), k("table runner designs", 2400, 14, 12, 28), k("housewarming gift ideas", 8100, 23, 31, 57),
  k("serving platter large", 720, 8, 8, 25), k("microwave safe stoneware", 590, 4, 9, 19), k("wedding gift for couple", 12100, 38, 34, 68),
  k("blue pottery bowls", 1300, 5, 7, 34), k("tea set for guests", 2900, 17, 26, 44), k("how to remove tea stains from mugs", 1000, 1, 3, 14),
  k("eid table decoration", 6600, 19, 41, 36), k("kitchen storage jars", 4400, 46, 39, 52), k("unique home decor online", 9900, 52, 58, 73),
  k("ceramic care guide", 390, 2, 4, 12),
];

export const backlinks = [
  { domain: "longtable.example", type: "Guest post", target: "/guides/hosting-at-home", status: "Active", relevance: "Food and hosting" },
  { domain: "threadandseason.example", type: "Editorial", target: "/collections/eid-table", status: "Active", relevance: "Lifestyle" },
  { domain: "cartwise.example", type: "Guest post", target: "/guides/packing-fragile-orders", status: "New", relevance: "E-commerce" },
  { domain: "brickline.example", type: "Editorial", target: "/collections/new-home", status: "Active", relevance: "Home" },
  { domain: "city-list.example", type: "Directory", target: "/", status: "Needs update", relevance: "Local" },
  { domain: "potterycircle.example", type: "Editorial", target: "/guides/glaze-care", status: "New", relevance: "Craft" },
  { domain: "giftnotes.example", type: "Editorial", target: "/collections/gifts", status: "Lost", relevance: "Gifting" },
  { domain: "supplierhub.example", type: "Partner", target: "/about", status: "Active", relevance: "Trade" },
  { domain: "randomcoupons.example", type: "Directory", target: "/", status: "Under review", relevance: "Low relevance" },
  { domain: "homestylepk.example", type: "Guest post", target: "/collections/dinnerware", status: "Active", relevance: "Home" },
  { domain: "oldmarket.example", type: "Partner", target: "/shop/old-sale", status: "Lost", relevance: "Trade" },
] as const;

export const auditIssues = [
  { id: "t1", group: "Technical issues", severity: "High", title: "Filtered category pages are indexable", where: "38 addresses", fix: "Add canonical tags pointing to the main category and keep filtered URLs out of the sitemap." },
  { id: "t2", group: "Technical issues", severity: "Medium", title: "Sitemap lists redirected pages", where: "11 addresses", fix: "Regenerate the sitemap so it only lists pages that load directly." },
  { id: "m1", group: "Missing metadata", severity: "Medium", title: "Product pages without a meta description", where: "24 pages", fix: "Write descriptions for the highest-traffic products first, then template the rest carefully." },
  { id: "m2", group: "Missing metadata", severity: "High", title: "Duplicate title tags", where: "9 pages", fix: "Give each page a title that names what is different about it." },
  { id: "b1", group: "Broken links", severity: "High", title: "Internal links to removed products", where: "7 links", fix: "Redirect to the closest replacement or remove the link." },
  { id: "b2", group: "Broken links", severity: "Low", title: "Outbound links returning errors", where: "3 links", fix: "Update or remove the references in older guides." },
  { id: "a1", group: "Image alt text", severity: "Low", title: "Images missing alternative text", where: "63 images", fix: "Describe what each meaningful image shows; leave decorative images with empty alt text." },
  { id: "p1", group: "Performance", severity: "Medium", title: "Oversized hero images on mobile", where: "5 templates", fix: "Serve resized, modern-format images and set width and height." },
  { id: "p2", group: "Performance", severity: "Low", title: "Unused scripts load on every page", where: "2 scripts", fix: "Load them only where they are used." },
  { id: "l1", group: "Internal linking", severity: "Medium", title: "Buying guides don't link to categories", where: "6 guides", fix: "Add contextual links from each guide to the category it supports." },
  { id: "l2", group: "Internal linking", severity: "Low", title: "Pages more than four clicks deep", where: "19 pages", fix: "Surface them from hub pages or related-item blocks." },
] as const;

/** Deterministic simulated scores: the same inputs always give the same report. */
export function simulate(url: string, objective: string) {
  let h = 2166136261;
  for (const c of url.toLowerCase() + objective) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const score = (shift: number) => 46 + ((h >>> shift) % 45);
  return [
    { key: "technical", label: "Technical SEO", score: score(0) },
    { key: "onpage", label: "On-page SEO", score: score(6) },
    { key: "content", label: "Content", score: score(12) },
    { key: "links", label: "Link profile", score: score(18) },
  ] as const;
}

export const advice: Record<ReturnType<typeof simulate>[number]["key"], { weak: readonly string[]; strong: string }> = {
  technical: { weak: ["Check which pages are indexed and resolve duplicate addresses.", "Test mobile loading on your most visited templates and compress large images."], strong: "Keep a monthly crawl check so new errors are caught early." },
  onpage: { weak: ["Give each important page a distinct title and a clear single purpose.", "Link related pages to each other with descriptive text."], strong: "Revisit top pages for search intent as results change." },
  content: { weak: ["List the questions customers ask that your site doesn't answer yet.", "Merge or improve thin pages before publishing new ones."], strong: "Refresh your most useful pages with current information." },
  links: { weak: ["Review existing backlinks for relevance and outdated targets.", "Create one asset worth citing and pitch it to a short list of relevant publications."], strong: "Maintain relationships with publications that already reference you." },
};
