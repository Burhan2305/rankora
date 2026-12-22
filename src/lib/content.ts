export const expertise = [
  { name: "Technical SEO", href: "/services#technical", text: "Make sure search engines can crawl, understand and index the pages that matter.", outputs: "Crawl review, indexing fixes, speed priorities" },
  { name: "On-Page SEO", href: "/services#on-page", text: "Match every important page to what the searcher actually came to do.", outputs: "Page briefs, titles, internal linking" },
  { name: "Link Building", href: "/link-building", text: "Earn references from relevant sites by giving them something worth citing.", outputs: "Prospect research, outreach, link reviews" },
  { name: "Guest Posting", href: "/guest-posting", text: "Contribute useful articles to publications your audience already reads.", outputs: "Topic pitches, drafting, editorial follow-up" },
  { name: "Keyword Research", href: "/services#on-page", text: "Learn the language of demand, then choose the searches you can serve well.", outputs: "Intent groups, keyword map, priorities" },
  { name: "Content Strategy", href: "/services#content", text: "Plan connected content that builds depth on the subjects you want to own.", outputs: "Gap analysis, topic clusters, calendar" },
] as const;

export const process4 = [
  { title: "Discover", text: "Understand the business, its customers, the current site and who already shows up for the searches that matter." },
  { title: "Strategize", text: "Turn findings into a ranked plan: what to fix, what to publish and which relationships to pursue." },
  { title: "Execute", text: "Ship technical fixes, write and improve pages, and run personal outreach to relevant publications." },
  { title: "Optimize", text: "Watch what changed, keep what works, revise what doesn't and report it plainly." },
] as const;

export type Case = {
  slug: string;
  title: string;
  sector: string;
  business: string;
  summary: string;
  challenge: string;
  strategy: readonly string[];
  work: readonly (readonly [string, string])[];
  lessons: readonly string[];
  metric: string;
  series: readonly number[];
  stats: readonly (readonly [string, string, string])[];
  keywords: readonly (readonly [string, number, number])[];
};

export const cases: readonly Case[] = [
  {
    slug: "ecommerce-organic-growth",
    title: "E-commerce Organic Growth",
    sector: "Online retail",
    business: "A fictional homeware store selling across Pakistan",
    summary: "Turning a catalogue of thin, duplicated product pages into category pages worth finding.",
    challenge:
      "Filters created thousands of near-identical addresses, category pages had no useful copy and product descriptions were copied from suppliers. Search engines spent their attention on pages nobody needed.",
    strategy: ["Consolidate duplicate addresses before creating anything new.", "Treat category pages as the main landing pages.", "Publish buying guides that answer the questions shoppers ask first."],
    work: [
      ["Technical", "Set canonical rules for filtered pages, tidied the sitemap and added product structured data."],
      ["On-page", "Rewrote category titles, introductions and internal links around buying intent."],
      ["Content", "Planned six buying guides linked to the categories they support."],
      ["Links", "Pitched practical home-styling articles to relevant lifestyle publications."],
    ],
    lessons: ["Removing noise often has to come before adding content.", "Category pages deserve the care usually given to a homepage.", "A guide is only useful if it links shoppers onward."],
    metric: "Organic sessions",
    series: [4200, 4050, 4300, 4700, 5100, 5600, 6200, 6500, 7300, 7900, 8600, 9100],
    stats: [["Indexed pages", "6,400", "1,850"], ["Category keywords on page one", "7", "31"], ["Referring domains", "38", "71"]],
    keywords: [["ceramic dinner set", 18, 6], ["handmade table runner", 24, 9], ["kitchen storage ideas", 41, 12], ["cotton bedsheets online", 15, 8]],
  },
  {
    slug: "saas-search-visibility",
    title: "SaaS Search Visibility",
    sector: "Business software",
    business: "A fictional invoicing product for small service firms",
    summary: "Building search coverage around problems, not only the product's own feature names.",
    challenge:
      "The site ranked for its brand and little else. Feature pages used internal language, the blog covered unrelated topics and comparison searches had no page to land on.",
    strategy: ["Map searches to the stages of choosing a tool.", "Create use-case and comparison pages that stay factual.", "Group articles into clusters that point to the relevant use case."],
    work: [
      ["Research", "Grouped searches by problem, comparison and product intent."],
      ["Content", "Built three topic clusters and retired articles with no clear reader."],
      ["Technical", "Fixed client-side rendering gaps so key pages could be read reliably."],
      ["Links", "Offered original templates and explainers to finance and small-business writers."],
    ],
    lessons: ["Customers search for the problem long before the category.", "Pruning old content can clarify what a site is about.", "Useful templates give other sites a natural reason to link."],
    metric: "Non-brand clicks",
    series: [620, 640, 610, 760, 900, 1080, 1240, 1390, 1720, 1980, 2210, 2480],
    stats: [["Non-brand keywords", "140", "610"], ["Pages earning clicks", "12", "47"], ["Referring domains", "54", "96"]],
    keywords: [["how to send an invoice", 33, 7], ["invoice template for freelancers", 27, 5], ["late payment reminder email", 52, 11], ["invoicing software comparison", 46, 14]],
  },
  {
    slug: "local-business-seo",
    title: "Local Business SEO",
    sector: "Local services",
    business: "A fictional dental clinic with two branches in Lahore",
    summary: "Making two branches easy to find, tell apart and trust.",
    challenge:
      "Both branches shared one vague contact page, business details differed between listings and treatment information was a single long paragraph.",
    strategy: ["Give each branch its own accurate page.", "Make business details consistent everywhere.", "Explain each treatment on a page of its own, reviewed for accuracy."],
    work: [
      ["Local", "Aligned names, addresses and hours across profiles and directories."],
      ["On-page", "Created branch pages with directions, services and parking information."],
      ["Content", "Wrote plain-language treatment pages answering common questions."],
      ["Technical", "Improved mobile loading and added local business structured data."],
    ],
    lessons: ["Consistency of basic details matters more than clever tactics.", "Local pages need information only that branch can give.", "Most local searches happen on a phone, so mobile comes first."],
    metric: "Calls and direction requests",
    series: [110, 104, 118, 131, 149, 160, 178, 171, 196, 214, 229, 247],
    stats: [["Consistent listings", "5", "22"], ["Local searches on page one", "3", "19"], ["Mobile load time", "5.8s", "2.1s"]],
    keywords: [["dentist in gulberg", 21, 4], ["teeth cleaning lahore", 17, 6], ["root canal cost lahore", 29, 8], ["dental clinic dha lahore", 25, 7]],
  },
];

export const industries = [
  { name: "E-commerce", how: "Shoppers search by product, problem and comparison, often within the same week.", focus: ["Category page structure", "Duplicate and filtered URLs", "Product structured data", "Buying guides"], queries: ["leather office bag price", "best air fryer for family", "cotton kurta online"], watch: "Out-of-stock pages and supplier copy quietly weaken a catalogue." },
  { name: "SaaS", how: "Buyers research a problem for weeks before they compare tools by name.", focus: ["Use-case pages", "Comparison content", "Topic clusters", "Rendering and speed"], queries: ["payroll software for small team", "how to track project hours", "crm alternatives"], watch: "Feature names your team uses may not be words your buyer searches." },
  { name: "Real Estate", how: "People search by area, budget and property size, then look for a source they trust.", focus: ["Area guides", "Listing freshness", "Image performance", "Local signals"], queries: ["5 marla house in bahria town", "apartment for rent gulberg", "plot prices dha phase 9"], watch: "Expired listings need a plan, or they turn into dead ends." },
  { name: "Healthcare", how: "Patients want clear, careful answers and a nearby provider they can verify.", focus: ["Accurate, reviewed content", "Practitioner profiles", "Branch pages", "Appointment paths"], queries: ["skin specialist near me", "symptoms of low iron", "physiotherapy clinic lahore"], watch: "Health content must be reviewed by qualified people and never overpromise." },
  { name: "Education", how: "Students and parents compare programmes, fees, deadlines and outcomes.", focus: ["Programme pages", "Admission information", "Search-friendly FAQs", "Campus and local pages"], queries: ["bba admission requirements", "ielts preparation classes", "evening courses in karachi"], watch: "Old fee and deadline pages mislead applicants and compete with current ones." },
  { name: "Professional Services", how: "Clients look for evidence of expertise around a specific, often urgent, need.", focus: ["Service pages by problem", "Author expertise", "Editorial mentions", "Enquiry clarity"], queries: ["company registration consultant", "tax filing help for freelancers", "trademark lawyer lahore"], watch: "Generic service lists rarely show why this firm is the one to call." },
  { name: "Fashion & Lifestyle", how: "Discovery is seasonal and visual, with sharp peaks around occasions.", focus: ["Collection pages", "Seasonal planning", "Image search", "Lifestyle placements"], queries: ["eid collection unstitched", "wedding guest outfit ideas", "minimal gold earrings"], watch: "Seasonal pages should be updated in place, not rebuilt at a new address each year." },
  { name: "Hospitality", how: "Guests search by occasion and place, then check photos, menus and recent details.", focus: ["Local profiles", "Menu and room pages", "Occasion content", "Booking paths"], queries: ["family dinner restaurant lahore", "hotel near hunza viewpoint", "private dining room"], watch: "A menu locked inside an image or PDF is hard to search and hard to read." },
] as const;

export const publications = [
  { name: "The Ledger Desk", industry: "Business", audience: "Founders and finance leads", category: "Practical finance explainers", rules: "900 to 1,400 words, original examples, one author link", sample: "Contextual link within a how-to, reviewed by an editor", standard: "Named authors" },
  { name: "Stack Notebook", industry: "Technology", audience: "Product and software teams", category: "Tutorials and teardown articles", rules: "Working examples, disclosed affiliations, no product pitches", sample: "Reference link to supporting documentation", standard: "Technical review" },
  { name: "Brickline Journal", industry: "Real Estate", audience: "Home buyers and investors", category: "Area guides and market education", rules: "Local knowledge, dated facts, original photographs welcome", sample: "Author profile and one relevant resource link", standard: "Fact checking" },
  { name: "Well Measured", industry: "Health", audience: "Health-conscious general readers", category: "Reviewed wellbeing articles", rules: "Qualified reviewer, cited sources, no treatment promises", sample: "Citation link to a reviewed resource", standard: "Expert review" },
  { name: "Thread & Season", industry: "Fashion", audience: "Style-focused shoppers", category: "Styling and care features", rules: "Own imagery with rights, honest sponsorship labels", sample: "Brand mention with a labelled link where paid", standard: "Disclosure policy" },
  { name: "Cartwise Weekly", industry: "E-commerce", audience: "Online store owners", category: "Retail operations and growth", rules: "First-hand process detail, 1,000 words or more", sample: "In-text link to a tool or template", standard: "Originality check" },
  { name: "Campus Commons", industry: "Education", audience: "Students and parents", category: "Study and career guidance", rules: "Plain language, current dates, no admission guarantees", sample: "Resource link in a further-reading block", standard: "Editor review" },
  { name: "The Long Table", industry: "Hospitality", audience: "Diners and travellers", category: "Food and travel stories", rules: "Personal visit or interview, complimentary stays disclosed", sample: "Venue mention with a contextual link", standard: "Disclosure policy" },
  { name: "Operator's Margin", industry: "Business", audience: "Small business managers", category: "Management case notes", rules: "Specific lessons, no recycled listicles", sample: "One link where it genuinely supports the point", standard: "Originality check" },
  { name: "Signal & Syntax", industry: "Technology", audience: "Marketers and analysts", category: "Data and measurement essays", rules: "Method explained, data source shown", sample: "Link to the underlying method or dataset", standard: "Technical review" },
] as const;
