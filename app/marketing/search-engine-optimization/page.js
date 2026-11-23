import Link from "next/link";
import {
  Search,
  Globe,
  FileText,
  ArrowRight,
  Eye,
  MousePointerClick,
  BarChart3,
  Link2,
  Bot,
  ShieldCheck,
  Clock,
  TrendingUp,
  Target,
  Smartphone,
  Layers,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  SearchCheck,
  Workflow,
  Gauge,
  MapPin,
  Code2,
  BookOpen,
  Users,
  Zap,
  XCircle,
  ShoppingBag,
  Star,
  Wrench,
  Store,
  Package,
  ChartNoAxesCombined,
} from "lucide-react";
import AdSlot from '../../../components/AdSlot'

export const metadata = {
  title: "Search Engine Optimization (SEO) | Complete Guide | PriceTag HUB",
  description:
    "Understand SEO from the ground up. Learn how search engines work, keyword research, search intent, on-page SEO, technical SEO, backlinks, local SEO, real-world examples, and practical SEO strategies.",
};

const toc = [
  ["seo-basics", "What SEO Actually Means", Search],
  ["search-process", "How Search Engines Work", Workflow],
  ["search-intent", "Understanding Search Intent", Target],
  ["keywords", "Keyword Research", SearchCheck],
  ["on-page", "On-Page SEO", FileText],
  ["technical", "Technical SEO", Code2],
  ["content-quality", "Content Quality & Trust", ShieldCheck],
  ["off-page", "Off-Page SEO & Backlinks", Link2],
  ["local-seo", "Local SEO", MapPin],
  ["mobile-performance", "Mobile Experience & Performance", Smartphone],
  ["real-example", "Complete Real-World SEO Example", Lightbulb],
  ["metrics", "Measuring SEO Performance", BarChart3],
  ["mistakes", "SEO Mistakes & Myths", AlertCircle],
  ["workflow", "Practical SEO Workflow", CheckCircle2],
];

function IconBox({ icon: Icon, color = "blue" }) {
  const styles = {
    blue: "bg-blue-50 text-blue-600",
    indigo: "bg-indigo-50 text-indigo-600",
    sky: "bg-sky-50 text-sky-600",
    green: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
  };

  return (
    <div
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${styles[color]}`}
    >
      <Icon size={21} />
    </div>
  );
}

function SectionHeading({ eyebrow, title, description })  {
  return (
    <div className="mb-7 text-left">
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children })  {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <IconBox icon={Icon} />
      <h3 className="mt-4 text-base font-bold text-slate-900">{title}</h3>
      <div className="mt-2 text-sm leading-7 text-slate-600">{children}</div>
    </div>
  );
}

function ExampleBox({ title, children, variant = "blue" })  {
  const styles = {
    blue: "border-blue-200 bg-blue-50/70",
    green: "border-emerald-200 bg-emerald-50/70",
    amber: "border-amber-200 bg-amber-50/70",
    slate: "border-slate-200 bg-slate-50",
  };

  return (
    <div className={`rounded-2xl border p-5 sm:p-6 ${styles[variant]}`}>
      <h3 className="font-bold text-slate-900">{title}</h3>
      <div className="mt-3 text-sm leading-7 text-slate-700">{children}</div>
    </div>
  );
}

function Note({ children, variant = "blue" }) {
  const styles = {
    blue: "border-blue-200 bg-blue-50 text-blue-900",
    amber: "border-amber-200 bg-amber-50 text-amber-900",
    green: "border-emerald-200 bg-emerald-50 text-emerald-900",
  };

  return (
    <div className={`rounded-xl border p-4 text-sm leading-7 ${styles[variant]}`}>
      {children}
    </div>
  );
}

function MiniFlow({ items }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-4"
          >
            <div className="mb-3 flex items-center justify-between">
              <IconBox icon={Icon} />
              <span className="text-xs font-bold text-blue-600">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="font-bold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {item.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function SEOProcess() {
  const steps = [
    {
      title: "Crawling",
      icon: Bot,
      description:
        "Automated crawlers discover and fetch website pages by following links and other discovery methods.",
    },
    {
      title: "Indexing",
      icon: Layers,
      description:
        "Search engines analyze information and decide whether and how a page should be stored in their index.",
    },
    {
      title: "Ranking",
      icon: ChartNoAxesCombined,
      description:
        "For a search, systems evaluate many factors to determine which results are most relevant and useful.",
    },
    {
      title: "Showing Results",
      icon: Search,
      description:
        "Search engines present selected pages and other search features in response to the user's query.",
    },
  ];

  return <MiniFlow items={steps} />;
}

function SearchResultMockup() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5">
        <Search size={17} className="text-slate-400" />
        <span className="text-sm text-slate-600">
          best smartphone under 20000
        </span>
      </div>

      <div className="mt-4 space-y-4">
        <div>
          <div className="mb-1 text-xs text-slate-500">Sponsored</div>
          <div className="rounded-xl border border-slate-200 p-3">
            <p className="text-sm font-semibold text-blue-700">
              Nova Mobile — New Smartphones & Offers
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Example paid search listing
            </p>
          </div>
        </div>

        <div>
          <div className="mb-2 text-xs font-semibold text-slate-500">
            Organic Results
          </div>

          {[
            {
              title: "Best Smartphones Under ₹20,000",
              url: "novamobile.example/best-phones-under-20000",
              description:
                "Compare battery life, cameras, display, performance, and features before choosing a phone.",
            },
            {
              title: "Smartphone Buying Guide",
              url: "mobileguide.example/buying-guide",
              description:
                "Understand what specifications matter for gaming, photography, daily use, and battery life.",
            },
          ].map((result) => (
            <div key={result.title} className="mb-3 rounded-xl bg-slate-50 p-3">
              <p className="text-xs text-emerald-700">{result.url}</p>
              <p className="mt-1 text-sm font-semibold text-blue-700">
                {result.title}
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                {result.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Illustrative mockup only. These are not live search results.
      </p>
    </div>)
}

export default function SEOPage() {
  return (
    <main className="w-full overflow-hidden text-left">

      {/* HERO */}
      <section className="bg-gradient-to-br from-white via-blue-50 to-blue-100">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-12">
            <div className="text-left">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
                <Globe size={15} />
                Search · Websites · Visibility
              </div>

              <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Search Engine Optimization (SEO)
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
                Why do some websites appear when you search Google while others
                remain almost invisible? Learn how search engines discover,
                understand, and rank pages — and what website owners can
                realistically do to improve their visibility.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="#seo-basics"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                >
                  Start Learning SEO
                  <ArrowRight size={17} />
                </Link>
                <Link
                  href="#real-example"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
                >
                  See A Practical Example
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-600">
                {["Practical Understanding", "Real Examples", "No SEO Myths"].map(
                  (item) => (
                    <span key={item} className="flex items-center gap-1.5">
                      <CheckCircle2 size={15} className="text-blue-600" />
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* HERO VISUAL */}
            <div className="mx-auto w-full max-w-md lg:ml-auto lg:mr-0">
              <div className="rounded-3xl border border-blue-100 bg-white/90 p-4 shadow-xl shadow-blue-100/60 sm:p-5">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <Search size={22} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Search Engine</p>
                    <p className="text-xs text-slate-500">
                      A customer looking for a phone
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center gap-2 rounded-lg border border-blue-200 bg-white px-3 py-3 shadow-sm">
                    <Search size={16} className="text-blue-500" />
                    <span className="text-sm text-slate-600">
                      best smartphone for photography
                    </span>
                  </div>
                </div>

                <div className="my-3 flex justify-center">
                  <div className="flex flex-col items-center text-blue-400">
                    <div className="h-4 w-px bg-blue-200" />
                    <ArrowRight size={18} className="rotate-90" />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 p-3">
                    <FileText size={20} className="text-blue-600" />
                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        Useful Content
                      </p>
                      <p className="text-xs text-slate-500">
                        Helpful comparisons and answers
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-indigo-100 bg-indigo-50 p-3">
                    <ShieldCheck size={20} className="text-indigo-600" />
                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        Search Systems
                      </p>
                      <p className="text-xs text-slate-500">
                        Evaluate relevance and many signals
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-sky-100 bg-sky-50 p-3">
                    <Globe size={20} className="text-sky-600" />
                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        Search Visibility
                      </p>
                      <p className="text-xs text-slate-500">
                        Relevant pages can be discovered
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-center text-sm font-bold text-white">
                  <TrendingUp size={17} className="text-blue-300" />
                  SEO Helps Pages Compete For Visibility
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU WILL UNDERSTAND */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <SectionHeading
            eyebrow="On This Page"
            title="What You Will Understand"
            description="Explore the complete SEO process. Select a topic to jump to its explanation below — everything is covered on this page."
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {toc.map(([id, title, Icon], index) => (
              <Link
                key={id}
                href={`#${id}`}
                className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-300 hover:bg-blue-50/50"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-100">
                  <Icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-blue-600">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-0.5 text-sm font-bold leading-5 text-slate-800">
                    {title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 01 - SEO BASICS */}
      <section id="seo-basics" className="scroll-mt-24 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <SectionHeading
            eyebrow="01 · The Foundation"
            title="What SEO Actually Means"
            description="SEO stands for Search Engine Optimization — the practice of improving a website so search engines can discover, understand, and potentially show its pages to people searching for relevant information."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="space-y-4 text-sm leading-7 text-slate-700">
              <p>
                Imagine a mobile company named Nova Mobile sells smartphones
                through its website. The company offers phones for photography,
                gaming, everyday use, and different budgets.
              </p>
              <p>
                A customer looking for a phone may search Google for
                “best phone for photography under ₹25,000.” Nova Mobile has a
                page that compares suitable phones, but the customer cannot
                find it in search results.
              </p>
              <p>
                SEO is the work of improving the website's ability to be
                discovered through search engines. It includes the content
                the company publishes, the structure of its website, whether
                search engines can access its pages, how helpful its
                information is, and how its website is perceived.
              </p>
              <p>
                SEO does not mean paying Google to place a page in organic
                results. It also does not give a business direct control over
                the position its page receives.
              </p>

              <Note>
                <strong>In simple terms:</strong> SEO helps the right people
                discover a website when they search for products, services,
                information, answers, or solutions that the website genuinely
                provides.
              </Note>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <InfoCard icon={Search} title="The Searcher">
                A person has a need and uses a search engine to find a phone,
                compare prices, check specifications, or learn something.
              </InfoCard>
              <InfoCard icon={FileText} title="The Website">
                Nova Mobile creates useful product pages, comparisons,
                buying guides, and answers to customer questions.
              </InfoCard>
              <InfoCard icon={Globe} title="The Search Engine">
                Search systems discover and evaluate pages across the web
                and return results for different queries.
              </InfoCard>
              <InfoCard icon={TrendingUp} title="The Goal">
                Increase qualified organic visibility — reaching people who
                genuinely need the products or information the company offers.
              </InfoCard>
            </div>
          </div>
        </div>
      </section>
<AdSlot />
      {/* 02 - HOW SEARCH WORKS */}
      <section id="search-process" className="scroll-mt-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <SectionHeading
            eyebrow="02 · Behind Search"
            title="How Search Engines Work"
            description="Search engines use automated systems to discover pages, process information, and return relevant results when people search."
          />

          <SEOProcess />

          <div className="mt-8 space-y-6">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 p-5">
                <h3 className="flex items-center gap-2 font-bold text-slate-900">
                  <Bot size={19} className="text-blue-600" />
                  Crawling
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Search engine crawlers visit pages, retrieve content, and
                  discover URLs through links, sitemaps, and other sources.
                  Website owners can make crawling easier, but discovery and
                  crawling are not guaranteed.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 p-5">
                <h3 className="flex items-center gap-2 font-bold text-slate-900">
                  <Layers size={19} className="text-blue-600" />
                  Indexing
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Search engines analyze the page's content, information,
                  relationships, and other aspects. They may choose to store
                  information about the page in their index, making it eligible
                  for search results.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 p-5">
                <h3 className="flex items-center gap-2 font-bold text-slate-900">
                  Ranking & Serving
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  When someone searches, the search engine evaluates which
                  available results best fit that particular query and context.
                  The results can vary depending on the search and information
                  available.
                </p>
              </div>
            </div>

            <ExampleBox title="Real Example — Why Publishing A Page Isn't Enough">
              Nova Mobile publishes a new buying guide today titled
              “Best Smartphones For Photography.” The page is live and the
              company can open it in its browser. However, Google may not
              have discovered it yet. Even if Google crawls it, the page
              may not be indexed. Even if indexed, it may not appear
              prominently for the target search.

              <p className="mt-2 font-semibold">
                Live Page ≠ Crawled Page ≠ Indexed Page ≠ Ranking Page
              </p>
            </ExampleBox>

            <Note variant="amber">
              <strong>Important reality:</strong> You can submit a sitemap,
              request indexing through Google Search Console, and improve
              internal linking, but Google still decides whether and when
              to crawl, index, and show a page.
            </Note>
          </div>
        </div>
      </section>

      {/* 03 - SEARCH INTENT */}
      <section id="search-intent" className="scroll-mt-24 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <SectionHeading
            eyebrow="03 · Understand The User"
            title="Understanding Search Intent"
            description="Search intent is the reason behind a search. Understanding what the user wants helps a business create the right type of page instead of publishing content that doesn't satisfy the query."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InfoCard icon={BookOpen} title="Informational Intent">
              The person wants to learn something or get an answer.

              <p className="mt-2 font-semibold text-slate-800">
                Example: “What is AMOLED display?”
              </p>
              <p className="mt-1">
                An explanation of how the display works, its benefits,
                limitations, and comparisons may satisfy the search.
              </p>
            </InfoCard>

            <InfoCard icon={Target} title="Commercial Investigation">
              The person is researching and comparing options before making
              a decision.

              <p className="mt-2 font-semibold text-slate-800">
                Example: “Best phone under ₹25,000”
              </p>
              <p className="mt-1">
                They may need a comparison, specifications, advantages,
                disadvantages, and buying recommendations.
              </p>
            </InfoCard>

            <InfoCard icon={ShoppingBag} title="Transactional Intent">
              The person is ready or close to taking an action.

              <p className="mt-2 font-semibold text-slate-800">
                Example: “Buy Nova X5 smartphone”
              </p>
              <p className="mt-1">
                Product availability, price, delivery information, and
                purchasing options may be most useful.
              </p>
            </InfoCard>

            <InfoCard icon={Globe} title="Navigational Intent">
              The person wants to reach a particular website, brand,
              or destination.

              <p className="mt-2 font-semibold text-slate-800">
                Example: “Nova Mobile customer support”
              </p>
              <p className="mt-1">
                The user is looking for a specific service or destination,
                rather than a general explanation.
              </p>
            </InfoCard>
          </div>

          <div className="mt-6">
            <ExampleBox title="Why Search Intent Matters">
              Suppose Nova Mobile targets the phrase “best phone under
              ₹25,000.” A customer searching this phrase likely wants to
              compare phones and decide which one to buy.

              <p className="mt-3">
                If Nova Mobile publishes only an article explaining the
                history of smartphones, it may not satisfy the search.
                A comparison page with cameras, battery, performance,
                display, price, and trade-offs would likely be more suitable.
              </p>

              <p className="mt-3 font-semibold">
                Same industry. Different searches. Different customer needs.
              </p>
            </ExampleBox>
          </div>
        </div>
      </section>

      {/* 04 - KEYWORDS */}
      <section id="keywords" className="scroll-mt-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <SectionHeading
            eyebrow="04 · Search Demand"
            title="Keyword Research & Keyword Selection"
            description="Keywords are the words and phrases people use in searches. Research helps businesses understand demand, customer language, competition, and what type of page they should create."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="space-y-4 text-sm leading-7 text-slate-700">
              <p>
                Nova Mobile may know its phones' specifications very well,
                but it may not know exactly how customers search for them.
                Keyword research bridges this gap.
              </p>
              <p>
                The company may describe a product as “low-light imaging
                optimization,” while customers search for “best camera phone
                at night” or “phone with good night photography.”
              </p>
              <p>
                Research can reveal these differences before the company
                creates its page. It can also help prevent multiple pages
                from targeting the same search purpose.
              </p>

              <h3 className="pt-2 text-base font-bold text-slate-900">
                What To Evaluate
              </h3>
              <ul className="space-y-2">
                {[
                  "Search volume — an estimate of how frequently a phrase is searched.",
                  "Search intent — what users expect to accomplish.",
                  "Competition — other pages already targeting or satisfying the query.",
                  "Relevance — whether the company can genuinely answer the search.",
                  "Opportunity — whether it can create a better or more suitable page.",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckCircle2
                      size={17}
                      className="mt-1 shrink-0 text-blue-600"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
              <h3 className="font-bold text-slate-900">
                Example Keyword Group
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Nova Mobile researches searches related to camera phones:
              </p>

              <div className="mt-4 space-y-2">
                {[
                  ["best camera phone", "Comparison intent"],
                  ["best camera phone under 25000", "Budget comparison"],
                  ["phone with best night camera", "Specific feature"],
                  ["smartphone camera megapixels explained", "Learning intent"],
                  ["camera phone for video recording", "Use-case comparison"],
                ].map(([keyword, intent]) => (
                  <div
                    key={keyword}
                    className="flex flex-col gap-1 rounded-xl border border-slate-200 bg-white p-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <p className="text-sm font-semibold text-slate-800">
                      {keyword}
                    </p>
                    <span className="text-xs text-blue-600">{intent}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <ExampleBox title="A Common Keyword Mistake" variant="amber">
              Nova Mobile creates four pages: “best camera phone,”
              “best camera smartphones,” “smartphones with best camera,”
              and “best mobile phone camera.” Each page provides nearly
              the same comparison.

              <p className="mt-2">
                These pages may overlap heavily in intent and compete
                unnecessarily with one another.
              </p>
            </ExampleBox>

            <ExampleBox title="A Better Approach" variant="green">
              The company studies the search phrases first. If they
              represent the same need, it creates one strong comparison
              page that naturally covers them. Separate pages are created
              only when the user need is genuinely different.
            </ExampleBox>
          </div>

          <Note variant="blue">
            <strong>Keyword reality:</strong> A keyword is not a command to
            repeat a phrase 20 times. It is research evidence that helps
            you understand what people need and how to build a useful page.
          </Note>
        </div>
      </section>
<AdSlot />
      {/* 05 - ON-PAGE SEO */}
      <section id="on-page" className="scroll-mt-24 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <SectionHeading
            eyebrow="05 · Improve Individual Pages"
            title="On-Page SEO"
            description="On-page SEO involves improving the content and elements of an individual web page so its subject, purpose, and value are clear to visitors and search engines."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={FileText} title="Title Tag">
              A descriptive title that communicates the page's subject
              and helps users decide whether the result is relevant.
            </InfoCard>

            <InfoCard icon={BookOpen} title="Headings & Structure">
              Use headings to organize the page logically. They should
              help readers understand the content, not merely insert keywords.
            </InfoCard>

            <InfoCard icon={Target} title="Relevant Content">
              Cover the topic, answer the main question, explain important
              details, and address related questions that genuinely belong.
            </InfoCard>

            <InfoCard icon={Link2} title="Internal Links">
              Link to relevant pages on the website where they provide
              additional explanation, context, or useful next steps.
            </InfoCard>

            <InfoCard icon={Eye} title="Images & Alt Text">
              Use meaningful images where they help. Provide appropriate
              alternative text for images that convey information.
            </InfoCard>

            <InfoCard icon={MousePointerClick} title="User Experience">
              Make information easy to find and understand. Avoid intrusive
              elements, confusing layouts, and unnecessary obstacles.
            </InfoCard>
          </div>

          <div className="mt-6">
            <ExampleBox title="Real Example — Improving A Weak Page">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-white p-4">
                  <p className="flex items-center gap-2 font-bold text-red-700">
                    <XCircle size={17} />
                    Weak Page
                  </p>
                  <p className="mt-2">
                    Title: “Nova Phones”
                  </p>
                  <p className="mt-1">
                    A few product images, repeated promotional statements,
                    no specifications comparison, and no clear answer
                    about which phone suits which customer.
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-200 bg-white p-4">
                  <p className="flex items-center gap-2 font-bold text-emerald-700">
                    Improved Page
                  </p>
                  <p className="mt-2">
                    Title: “Nova Smartphones — Compare Camera, Battery
                    & Performance”
                  </p>
                  <p className="mt-1">
                    Clear product differences, specifications, useful
                    comparisons, pricing, genuine limitations, and
                    information to help the customer make a decision.
                  </p>
                </div>
              </div>

              <p className="mt-3">
                The improvement is not simply adding keywords. The page
                now provides more useful information for the customer
                deciding which phone to buy.
              </p>
            </ExampleBox>
          </div>
        </div>
      </section>

      {/* 06 - TECHNICAL SEO */}
      <section id="technical" className="scroll-mt-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <SectionHeading
            eyebrow="06 · Website Infrastructure"
            title="Technical SEO"
            description="Technical SEO deals with the conditions that affect how search engines and visitors access, process, and use your website."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InfoCard icon={Bot} title="Crawlability">
              Can search engines access the pages they need to discover?
              Check robots directives, server responses, links, and
              crawl-related barriers.
            </InfoCard>

            <InfoCard icon={Layers} title="Indexability">
              Are important pages eligible for indexing? Look for accidental
              noindex directives, canonical issues, and other indexing
              restrictions.
            </InfoCard>

            <InfoCard icon={Zap} title="Loading Performance">
              Does the website load and respond well? Optimize unnecessarily
              large resources, images, scripts, and rendering bottlenecks.
            </InfoCard>

            <InfoCard icon={Smartphone} title="Mobile Usability">
              Does the website work comfortably on a phone? Check text size,
              spacing, menus, layout, and interactive controls.
            </InfoCard>

            <InfoCard icon={ShieldCheck} title="HTTPS & Security">
              Secure connections are expected for modern websites. HTTPS
              protects the connection and helps establish basic trust.
            </InfoCard>

            <InfoCard icon={Globe} title="URL & Site Structure">
              Use understandable URLs and a logical structure. Avoid
              unnecessarily complicated navigation or confusing page
              relationships.
            </InfoCard>
          </div>

          <div className="mt-6">
            <ExampleBox title="Real Example — A Page Google Cannot Access">
              Nova Mobile creates a page at
              <code className="mx-1 rounded bg-slate-100 px-1.5 py-0.5 text-blue-700">
                /phones/nova-x5
              </code>
              with detailed specifications and product images. But an
              accidental robots directive or noindex configuration
              prevents the intended search visibility.

              <p className="mt-3">
                In this case, rewriting the product description may not fix
                the actual problem. The company needs to investigate the
                technical barrier first.
              </p>
            </ExampleBox>
          </div>
        </div>
      </section>

      {/* 07 - CONTENT QUALITY */}
      <section id="content-quality" className="scroll-mt-24 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <SectionHeading
            eyebrow="07 · The Value Of A Page"
            title="Content Quality, Helpfulness & Trust"
            description="A technically accessible page still needs a reason to exist. Content should help a reader accomplish something, not just fill a website with words."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">
                What Helpful Content Should Do
              </h3>
              {[
                "Answer the main question without making the reader search through unnecessary filler.",
                "Explain confusing concepts using practical examples or visual explanations.",
                "Use correct, verifiable information and make important limitations clear.",
                "Provide enough detail for the reader's actual need.",
                "Show meaningful effort, experience, analysis, or value where the topic requires it.",
                "Keep content current when facts, processes, or technology change.",
              ].map((item) => (
                <div
                  key={item}
                  className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4"
                >
                  <CheckCircle2 size={18} className="mt-1 shrink-0 text-blue-600" />
                  <p className="text-sm leading-7 text-slate-700">{item}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <ExampleBox title="Content That Adds Little Value" variant="amber">
                Nova Mobile publishes 40 articles about smartphone camera
                specifications. Each article has a slightly changed title
                but repeats the same information about megapixels, night
                mode, and camera quality without offering meaningful
                differences or helping customers make a decision.

                <p className="mt-2">
                  Having 40 URLs does not mean having 40 valuable resources.
                </p>
              </ExampleBox>

              <ExampleBox title="Content That Has A Genuine Purpose" variant="green">
                Nova Mobile creates fewer, stronger resources. One page
                compares camera phones, another explains camera
                specifications, and another helps users choose a phone
                for video recording. Each page serves a genuinely
                different need and provides useful information.
              </ExampleBox>
            </div>
          </div>

          <Note variant="blue">
            <strong>Reality:</strong> There is no universal ideal word count
            that makes a page rank. Write as much as necessary to satisfy
            the user's need — not to hit an arbitrary word target.
          </Note>
        </div>
      </section>
<AdSlot />
      {/* 08 - OFF-PAGE SEO */}
      <section id="off-page" className="scroll-mt-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <SectionHeading
            eyebrow="08 · Beyond Your Website"
            title="Off-Page SEO & Backlinks"
            description="Off-page SEO refers to activities and signals outside your website that can contribute to its reputation, awareness, and search visibility."
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <InfoCard icon={Link2} title="Backlinks">
              Links from other websites to yours. Relevant, editorially
              earned links can help search engines discover pages and
              understand relationships or reputation.
            </InfoCard>

            <InfoCard icon={Users} title="Brand Mentions">
              People may discuss, reference, recommend, or cite a business
              or website across the web, even without a link.
            </InfoCard>

            <InfoCard icon={Globe} title="Reputation">
              Build credibility through genuinely useful resources,
              reliable products, good services, and real recognition.
            </InfoCard>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <ExampleBox title="A Natural Backlink">
              A technology reviewer writes a detailed comparison of
              smartphones and references Nova Mobile's specification
              page because it contains accurate and easy-to-use
              information.

              <p className="mt-2">
                The reference is relevant and exists because the
                resource provides value.
              </p>
            </ExampleBox>

            <ExampleBox title="A Risky Backlink Practice" variant="amber">
              Nova Mobile purchases hundreds of irrelevant links from
              unrelated websites solely to manipulate search rankings.

              <p className="mt-2">
                Manipulative link schemes can violate search engine
                spam policies and may result in ranking or manual
                action risks.
              </p>
            </ExampleBox>
          </div>

          <Note>
            <strong>Backlink reality:</strong> Do not judge SEO success
            only by the number of backlinks. Relevance, natural
            acquisition, quality, context, and the overall website matter.
            You cannot reliably buy your way to a stable ranking.
          </Note>
        </div>
      </section>

      {/* 09 - LOCAL SEO */}
      <section id="local-seo" className="scroll-mt-24 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <SectionHeading
            eyebrow="09 · Location-Based Visibility"
            title="Local SEO"
            description="Local SEO helps businesses improve visibility when people search for products or services in a particular area."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="space-y-4 text-sm leading-7 text-slate-700">
              <p>
                Suppose Nova Mobile operates a physical store in Chandigarh.
                A person searching for “mobile phone shop near me” or
                “smartphone store in Chandigarh” may see local businesses,
                map results, business profiles, reviews, and websites.
              </p>
              <p>
                Local visibility is not exactly the same as ranking a
                national knowledge article. Location, business relevance,
                distance, prominence, and the type of search can influence
                which local results appear.
              </p>

              <h3 className="text-base font-bold text-slate-900">
                What A Local Business Should Work On
              </h3>
              <ul className="space-y-2">
                {[
                  "Accurate business name, address, phone, and operating information.",
                  "A properly maintained Google Business Profile, where eligible.",
                  "Clear service descriptions and genuine location relevance.",
                  "Authentic customer reviews and responsible review management.",
                  "Useful website pages that explain services, locations, and customer needs.",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckCircle2 size={17} className="mt-1 shrink-0 text-blue-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-3">
                <IconBox icon={MapPin} color="green" />
                <div>
                  <h3 className="font-bold text-slate-900">
                    Local Search Example
                  </h3>
                  <p className="text-xs text-slate-500">
                    Illustrative business listing
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-4">
                <p className="text-base font-bold text-slate-900">
                  Nova Mobile Store
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Smartphones & Accessories · Chandigarh
                </p>
                <div className="mt-3 flex items-center gap-1 text-sm text-amber-600">
                  ★★★★☆
                  <span className="ml-1 text-slate-500">
                    Illustrative rating only
                  </span>
                </div>
                <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">
                  <MapPin size={17} />
                  Store location and directions
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Relevant store details, a legitimate business profile,
                  accurate location information, and customer trust help
                  people evaluate the business.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10 - MOBILE & PERFORMANCE */}
      <section id="mobile-performance" className="scroll-mt-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <SectionHeading
            eyebrow="10 · User Experience"
            title="Mobile Experience & Website Performance"
            description="SEO is not only about what search engines read. Visitors must be able to use the website comfortably after they arrive."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Smartphone} title="Responsive Layout">
              Content should adapt to phones, tablets, and desktop screens
              without forcing users to zoom or scroll sideways.
            </InfoCard>

            <InfoCard icon={Zap} title="Loading Speed">
              Avoid unnecessary delays. Optimize images, scripts, fonts,
              rendering, and server response where bottlenecks exist.
            </InfoCard>

            <InfoCard icon={MousePointerClick} title="Interaction">
              Buttons, navigation, forms, and controls should be easy to
              use and should work reliably.
            </InfoCard>
          </div>

          <div className="mt-6">
            <ExampleBox title="Real Example — A Customer Leaves Before Shopping">
              A customer searches for a phone and clicks Nova Mobile's
              result. The product page takes 10 seconds to become usable
              on their mobile network, a pop-up covers the specifications,
              and the text is difficult to read.

              <p className="mt-2">
                Even if the page is indexed and appears in search, the
                experience is poor. Customers may leave frustrated.
                Improving usability benefits real people and supports
                the company's broader website goals.
              </p>
            </ExampleBox>
          </div>
        </div>
      </section>

      {/* 11 - COMPLETE REAL WORLD EXAMPLE */}
      <section id="real-example" className="scroll-mt-24 bg-gradient-to-br from-blue-50 via-white to-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <SectionHeading
            eyebrow="11 · Putting Everything Together"
            title="A Real-World SEO Example — Nova Mobile"
            description="Follow a fictional mobile company as it tries to make a smartphone comparison page discoverable through Google. This demonstrates how SEO decisions connect from research to measurement."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              {[
                {
                  title: "Step 1 — Identify A Genuine Need",
                  text: "Nova Mobile discovers that customers are searching for smartphones with good cameras at different price ranges. The company researches the questions customers commonly ask before buying.",
                },
                {
                  title: "Step 2 — Research Search Terms",
                  text: "The team explores phrases such as best camera phone, best camera phone under ₹25,000, phone with good night camera, and camera phone for video recording. They determine which searches have similar intent and which require different pages.",
                },
                {
                  title: "Step 3 — Create The Right Page",
                  text: "They build a comparison page with suitable phones, real specifications, camera performance, battery life, price ranges, trade-offs, and advice for different types of users.",
                },
                {
                  title: "Step 4 — Check Technical Accessibility",
                  text: "They confirm that the page loads correctly, is mobile friendly, is not unintentionally blocked, has an appropriate canonical, and can be discovered through internal links and the sitemap.",
                },
                {
                  title: "Step 5 — Publish & Monitor",
                  text: "They use Google Search Console to check whether the URL is discovered, indexed, receiving impressions, and which search queries bring it into results.",
                },
                {
                  title: "Step 6 — Improve Based On Evidence",
                  text: "After collecting real search data, they identify missing information, confusing sections, or mismatches between the page and what customers are actually searching for.",
                },
              ].map((step, index) => (
                <div
                  key={step.title}
                  className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{step.title}</h3>
                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-5">
              <SearchResultMockup />

              <ExampleBox title="What Success Could Look Like">
                Over time, the page may start appearing for relevant
                searches. It may first receive impressions, later
                receive some clicks, and gradually improve or decline
                depending on competition, quality, search changes,
                and other factors.

                <p className="mt-2">
                  This is a possible journey — not a guaranteed
                  timeline or ranking outcome.
                </p>
              </ExampleBox>
            </div>
          </div>
        </div>
      </section>
<AdSlot />
      {/* 12 - METRICS */}
      <section id="metrics" className="scroll-mt-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <SectionHeading
            eyebrow="12 · Evidence & Measurement"
            title="Measuring SEO Performance"
            description="SEO without measurement can turn into guesswork. Data helps a business understand whether its pages are appearing in search, attracting visitors, and achieving their purpose."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Eye} title="Impressions">
              How many times a search result was shown within the reporting
              context. Impressions help measure search visibility.
            </InfoCard>

            <InfoCard icon={MousePointerClick} title="Clicks">
              How many clicks the search result received. Clicks show
              whether visibility translated into website visits.
            </InfoCard>

            <InfoCard icon={BarChart3} title="CTR">
              Click-through rate is clicks divided by impressions.
              It helps evaluate how often impressions lead to clicks.
            </InfoCard>

            <InfoCard icon={TrendingUp} title="Average Position">
              A Search Console metric summarizing result position under
              its reporting rules. It is not a fixed rank every user sees.
            </InfoCard>

            <InfoCard icon={Layers} title="Indexing">
              Review which URLs are indexed or excluded, and understand
              why important pages may not be appearing in search.
            </InfoCard>

            <InfoCard icon={Target} title="Conversions">
              Measure whether search visitors complete valuable actions,
              such as viewing a product, adding to cart, purchasing,
              or contacting the business.
            </InfoCard>
          </div>

          <div className="mt-6">
            <ExampleBox title="How To Interpret Data — Nova Mobile">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-300">
                      <th className="p-3 font-bold text-slate-800">
                        Observation
                      </th>
                      <th className="p-3 font-bold text-slate-800">
                        Possible Meaning
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      [
                        "No impressions",
                        "Page may not be indexed, may have little demand, or may not be visible for tracked queries yet.",
                      ],
                      [
                        "Impressions but no clicks",
                        "Position, title, snippet, query intent, or SERP competition may be limiting clicks.",
                      ],
                      [
                        "Clicks but no purchases",
                        "The page may attract the wrong audience, or price, trust, availability, or the buying experience may be an issue.",
                      ],
                      [
                        "Traffic increases",
                        "Visibility may be improving; evaluate whether the traffic is relevant and valuable.",
                      ],
                    ].map(([observation, meaning]) => (
                      <tr key={observation} className="border-b border-slate-100">
                        <td className="p-3 font-semibold text-slate-700">
                          {observation}
                        </td>
                        <td className="p-3 leading-6 text-slate-600">
                          {meaning}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ExampleBox>
          </div>

          <Note variant="blue">
            Google Search Console is especially useful for organic search
            visibility. Analytics tools can help understand what visitors do
            after they reach your website. Use both when you need the full
            picture.
          </Note>
        </div>
      </section>

      {/* 13 - MISTAKES */}
      <section id="mistakes" className="scroll-mt-24 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <SectionHeading
            eyebrow="13 · Avoid Misleading Advice"
            title="SEO Mistakes & Myths"
            description="A lot of SEO advice is oversimplified, outdated, or presented as a guaranteed shortcut. Understand what to avoid."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              {
                myth: "“Just repeat the keyword many times.”",
                reality:
                  "Keyword stuffing makes content unnatural. Focus on clarity, relevance, and satisfying the user's need.",
              },
              {
                myth: "“More pages always means more traffic.”",
                reality:
                  "More pages create more URLs, not guaranteed traffic. Thin, overlapping, or unnecessary pages can waste effort.",
              },
              {
                myth: "“SEO guarantees the top position.”",
                reality:
                  "No one can legitimately guarantee a specific organic ranking. Search systems, competition, and results change.",
              },
              {
                myth: "“SEO is done once the page is published.”",
                reality:
                  "SEO may involve ongoing monitoring, updates, technical maintenance, and improvement based on actual data.",
              },
              {
                myth: "“Backlinks can simply be bought in bulk.”",
                reality:
                  "Manipulative link practices can violate search spam policies and risk your website's performance.",
              },
              {
                myth: "“If Google indexed my page, it will rank.”",
                reality:
                  "Indexing makes a page eligible to appear, not guaranteed to rank prominently for any particular query.",
              },
              {
                myth: "“SEO is only metadata.”",
                reality:
                  "Metadata is just one part. Content, accessibility, technical health, relevance, reputation, and competition all matter.",
              },
              {
                myth: "“You need to publish every day.”",
                reality:
                  "There is no universal daily publishing requirement. Create and improve content according to genuine demand and quality.",
              },
            ].map((item) => (
              <div
                key={item.myth}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <p className="font-bold text-red-700">{item.myth}</p>
                <div className="mt-3 flex gap-2">
                  <CheckCircle2 size={17} className="mt-1 shrink-0 text-emerald-600" />
                  <p className="text-sm leading-7 text-slate-600">
                    {item.reality}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14 - WORKFLOW */}
      <section id="workflow" className="scroll-mt-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <SectionHeading
            eyebrow="14 · Put It Into Practice"
            title="A Practical SEO Workflow"
            description="A sensible approach you can use for a new website, an individual article, an online store, or a business website."
          />

          <div className="space-y-3">
            {[
              {
                title: "Identify A Genuine Search Need",
                text: "Find a real question, problem, product need, or service people search for.",
              },
              {
                title: "Research Search Demand & Intent",
                text: "Understand search phrases, the results already shown, the audience, and what type of page satisfies the intent.",
              },
              {
                title: "Choose A Page Purpose",
                text: "Define exactly what this page will help the visitor accomplish. Avoid creating another page for the same purpose.",
              },
              {
                title: "Create Useful & Accurate Content",
                text: "Explain the topic clearly, use examples, include necessary detail, and avoid repetition or filler.",
              },
              {
                title: "Optimize The Page Naturally",
                text: "Use descriptive titles and headings, logical structure, relevant links, and helpful images where appropriate.",
              },
              {
                title: "Check Technical Accessibility",
                text: "Confirm the page can be accessed, isn't accidentally blocked, is mobile-friendly, and has appropriate index and canonical settings.",
              },
              {
                title: "Connect & Publish",
                text: "Add useful internal links, include the page in your sitemap where appropriate, and ensure visitors can navigate to it.",
              },
              {
                title: "Monitor Actual Search Data",
                text: "Track indexing, queries, impressions, clicks, CTR, performance, and useful outcomes using appropriate tools.",
              },
              {
                title: "Improve Instead Of Blindly Rewriting",
                text: "Use evidence to find what is missing, confusing, outdated, technically broken, or mismatched with search intent.",
              },
            ].map((step, index) => (
              <div
                key={step.title}
                className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white">
                  {index + 1}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-slate-600">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-5 sm:p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <CheckCircle2 size={21} className="text-blue-600" />
              SEO Checklist Before Publishing
            </h3>

            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {[
                "The page has a genuine purpose",
                "The search intent is understood",
                "The content answers the main question",
                "The title is descriptive and relevant",
                "Headings create a clear structure",
                "Information is accurate and useful",
                "The page is mobile-friendly",
                "Important links work correctly",
                "The page can be crawled appropriately",
                "Indexing directives are correct",
                "Internal links are relevant",
                "The URL is included in the sitemap where appropriate",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2 rounded-xl bg-white p-3"
                >
                  <CheckCircle2 size={16} className="mt-1 shrink-0 text-blue-600" />
                  <p className="text-sm leading-6 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL TAKEAWAY */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
              <Lightbulb size={24} />
            </div>

            <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              The Real Purpose Of SEO
            </h2>

            <div className="mt-4 max-w-3xl space-y-4 text-base leading-8 text-slate-700">
              <p>
                SEO is not about tricking Google into placing your website
                first. It is about creating a website that can be discovered,
                understood, trusted, and considered useful for relevant searches.
              </p>
              <p>
                Keyword research helps you understand what people need.
                Content helps you provide the answer. Technical SEO makes
                your website accessible. Internal links connect your
                information. Reputation and relevance help your website
                compete. Measurement helps you learn what is working
                and what needs improvement.
              </p>
              <p>
                Nova Mobile can do everything responsibly and still not
                rank first. Search visibility is competitive and not fully
                under the company's control. But building a genuinely useful,
                accessible, well-organized website is a meaningful
                foundation for long-term organic growth.
              </p>
            </div>

            <div className="mt-6 rounded-2xl bg-slate-900 p-5 text-white sm:p-6">
              <p className="text-sm font-bold uppercase tracking-wider text-blue-300">
                Remember
              </p>
              <p className="mt-2 text-lg font-bold leading-8">
                Do Not Build Pages For Search Engines Alone. Build Pages
                That Deserve To Be Found By The People Searching.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}