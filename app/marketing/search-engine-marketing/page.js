import Link from "next/link";
import {
    Download ,Gavel,
  Search,
  MousePointerClick,
  Target,
  Wallet,
  ChartNoAxesCombined,
  Settings2,
  Megaphone,
  Globe,
  MapPin,
  Smartphone,
  Clock,
  Users,
  ShoppingBag,
  Video,
  Image,
  Sparkles,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Layers,
  BarChart3,
  Gauge,
  FileText,
  HandCoins,
  Eye,
  Zap,
  ShieldCheck,
  SlidersHorizontal,
  Link2,
  Building2,
  CircleDollarSign,
  XCircle,
  CircleCheck,
  Flag,
  CalendarDays,
  Funnel,
  Activity,
  ChartLine,
  Crosshair,
  Calculator,
  Star,
  Play,
  Monitor,
  RefreshCw,
  SearchCheck,
  Package,
  LocateFixed,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

/* -------------------------------------------------------
   METADATA
------------------------------------------------------- */

export const metadata = {
  title: "Search Engine Marketing (SEM) | Google Ads, Campaigns & Strategy | PriceTag HUB",
  description:
    "Understand Search Engine Marketing and Google Ads in practice. Learn campaign types, keywords, bidding, budgets, targeting, ad assets, conversion tracking, optimization, and when to use each feature.",
};

/* -------------------------------------------------------
   HELPERS
------------------------------------------------------- */

function SectionHeading({ icon: Icon, eyebrow, title, description }) {
  return (
    <div className="mb-8 space-y-3">
      {eyebrow && (
        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-blue-600">
          {Icon && <Icon size={16} />}
          {eyebrow}
        </div>
      )}

      <h2 className="text-2xl font-bold leading-tight text-slate-900 sm:text-3xl lg:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children, color = "blue" }) {
  const styles = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    indigo: "bg-indigo-50 text-indigo-700 border-indigo-100",
    sky: "bg-sky-50 text-sky-700 border-sky-100",
    green: "bg-emerald-50 text-emerald-700 border-emerald-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
    rose: "bg-rose-50 text-rose-700 border-rose-100",
    purple: "bg-purple-50 text-purple-700 border-purple-100",
  };

  return (
    <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl border ${styles[color]}`}
      >
        <Icon size={21} />
      </div>

      <h3 className="mb-2 text-lg font-bold text-slate-900">{title}</h3>
      <div className="text-sm leading-7 text-slate-600">{children}</div>
    </div>
  );
}

function ExampleBox({ title = "Real-World Example", children }) {
  return (
    <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5">
      <div className="mb-3 flex items-center gap-2 font-bold text-blue-800">
        <Lightbulb size={18} />
        {title}
      </div>
      <div className="text-sm leading-7 text-slate-700">{children}</div>
    </div>
  );
}

function RealityBox({ children }) {
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
      <div className="mb-2 flex items-center gap-2 font-bold text-amber-800">
        <AlertTriangle size={18} />
        Reality Check
      </div>
      <div className="text-sm leading-7 text-amber-900">{children}</div>
    </div>
  );
}

function TipBox({ children }) {
  return (
    <div className="flex gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
      <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" size={20} />
      <div className="text-sm leading-7 text-emerald-900">{children}</div>
    </div>
  );
}

function UnderstandCard({ icon: Icon, title, description, href }) {
  return (
    <Link
      href={href}
      className="group flex h-full gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-blue-300 hover:bg-blue-50 hover:shadow-sm"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-100">
        <Icon size={19} />
      </div>

      <div className="min-w-0">
        <h3 className="font-bold text-slate-900 group-hover:text-blue-700">
          {title}
        </h3>
        <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
      </div>
    </Link>
  );
}

function MiniStep({ number, icon: Icon, title, description }) {
  return (
    <div className="relative rounded-2xl border border-slate-200 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
          {number}
        </span>
        <Icon size={20} className="text-blue-600" />
      </div>
      <h3 className="mb-1 font-bold text-slate-900">{title}</h3>
      <p className="text-sm leading-6 text-slate-600">{description}</p>
    </div>
  );
}

function ChannelCard({
  icon: Icon,
  title,
  subtitle,
  bestFor,
  example,
  reality,
  accent = "blue",
}) {
  const accents = {
    blue: "bg-blue-50 text-blue-700",
    green: "bg-emerald-50 text-emerald-700",
    purple: "bg-purple-50 text-purple-700",
    orange: "bg-orange-50 text-orange-700",
    indigo: "bg-indigo-50 text-indigo-700",
    sky: "bg-sky-50 text-sky-700",
    rose: "bg-rose-50 text-rose-700",
    amber: "bg-amber-50 text-amber-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-start gap-3">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${accents[accent]}`}
        >
          <Icon size={23} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">{title}</h3>
          <p className="mt-1 text-sm leading-6 text-slate-600">{subtitle}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="mb-1 text-sm font-bold text-slate-800">Best Used For</h4>
          <p className="text-sm leading-6 text-slate-600">{bestFor}</p>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <h4 className="mb-1 text-sm font-bold text-slate-800">Example</h4>
          <p className="text-sm leading-6 text-slate-600">{example}</p>
        </div>

        {reality && (
          <div className="flex gap-2 border-t border-slate-100 pt-3">
            <AlertTriangle size={16} className="mt-1 shrink-0 text-amber-600" />
            <p className="text-sm leading-6 text-amber-800">{reality}</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   WHAT YOU WILL UNDERSTAND DATA
   Cards and destination sections share these IDs.
------------------------------------------------------- */

const topics = [
  {
    id: "sem-basics",
    icon: Search,
    title: "SEM Fundamentals",
    description: "Understand paid search and how advertisers get visibility.",
  },
  {
    id: "google-ads-structure",
    icon: Layers,
    title: "Google Ads Structure",
    description: "Account, campaigns, ad groups, ads, and keywords.",
  },
  {
    id: "campaign-types",
    icon: Megaphone,
    title: "Campaign Types",
    description: "Choose Search, Display, Shopping, Video, and more.",
  },
  {
    id: "keywords",
    icon: Target,
    title: "Keywords & Search Intent",
    description: "Control which searches can trigger your advertisements.",
  },
  {
    id: "negative-keywords",
    icon: XCircle,
    title: "Negative Keywords",
    description: "Prevent spending on irrelevant searches.",
  },
  {
    id: "ads-creation",
    icon: FileText,
    title: "Creating Ads",
    description: "Build messages that attract relevant potential customers.",
  },
  {
    id: "ad-assets",
    icon: Sparkles,
    title: "Ad Assets",
    description: "Make ads more informative and useful to searchers.",
  },
  {
    id: "bidding-budget",
    icon: Wallet,
    title: "Bidding & Budget",
    description: "Decide how much you spend and what you optimize for.",
  },
  {
    id: "targeting",
    icon: Crosshair,
    title: "Targeting & Settings",
    description: "Control locations, schedules, devices, and audiences.",
  },
  {
    id: "landing-pages",
    icon: Globe,
    title: "Landing Pages",
    description: "Connect the advertisement to the page visitors need.",
  },
  {
    id: "conversion-tracking",
    icon: Activity,
    title: "Conversion Tracking",
    description: "Measure sales, calls, leads, and other meaningful actions.",
  },
  {
    id: "metrics-reports",
    icon: BarChart3,
    title: "Reports & Metrics",
    description: "Read results and identify what is really working.",
  },
  {
    id: "optimization",
    icon: SlidersHorizontal,
    title: "Optimization",
    description: "Improve campaigns using evidence instead of guessing.",
  },
  {
    id: "scenarios",
    icon: Building2,
    title: "Business Scenarios",
    description: "See which Google Ads tools fit real business situations.",
  },
  {
    id: "reality-check",
    icon: AlertTriangle,
    title: "Reality of SEM",
    description: "Understand risks, limitations, and common misconceptions.",
  },
  {
    id: "getting-started",
    icon: Flag,
    title: "Getting Started",
    description: "A practical approach for launching your first campaign.",
  },
];

/* -------------------------------------------------------
   PAGE
------------------------------------------------------- */

export default function SearchEngineMarketingPage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-14 px-4 pb-16 sm:px-6 sm:space-y-20 lg:px-8 m-4">

      {/* HERO */}
      <section className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:gap-12 lg:p-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm font-bold text-blue-700">
              <MousePointerClick size={16} />
              Paid Search & Advertising
            </div>

            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Search Engine
              <span className="block text-blue-600">Marketing (SEM)</span>
            </h1>

            <p className="max-w-xl text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
              When people search for something you sell, you do not always have to
              wait for your website to rank organically. Search Engine Marketing
              lets businesses compete for visibility through paid advertising,
              particularly using Google Ads.
            </p>

            <p className="max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
              Learn how ads are created, how Google decides when to show them, how
              budgets and bids work, and how to determine whether advertising is
              actually generating customers—or simply consuming money.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#campaign-types"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700"
              >
                Explore Google Ads <ArrowRight size={17} />
              </a>

              <a
                href="#getting-started"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 font-bold text-slate-800 transition hover:bg-blue-50"
              >
                Start Learning
              </a>
            </div>
          </div>

          {/* HERO DIAGRAM */}
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-blue-100 bg-white p-5 shadow-xl shadow-blue-100/60 sm:p-6">
              <div className="mb-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Search size={21} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-slate-500">
                    Customer Searches
                  </p>
                  <p className="truncate text-sm font-bold text-slate-900">
                    &quot;best website developer near me&quot;
                  </p>
                </div>
              </div>

              <div className="flex justify-center py-2">
                <div className="flex flex-col items-center gap-1">
                  <div className="h-5 w-px bg-blue-300" />
                  <ArrowRight className="rotate-90 text-blue-500" size={18} />
                </div>
              </div>

              <div className="rounded-2xl border-2 border-blue-200 bg-blue-50 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded bg-emerald-100 px-2 py-1 text-xs font-bold text-emerald-700">
                    Sponsored
                  </span>
                  <span className="text-xs font-semibold text-blue-600">
                    Google Ads
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="h-3 w-4/5 rounded-full bg-blue-200" />
                  <div className="h-3 w-full rounded-full bg-blue-100" />
                  <div className="h-3 w-2/3 rounded-full bg-blue-100" />
                </div>

                <div className="mt-4 flex gap-2">
                  <div className="flex h-8 items-center rounded-lg bg-blue-600 px-3 text-xs font-bold text-white">
                    Visit Website
                  </div>
                  <div className="flex h-8 items-center rounded-lg border border-blue-200 bg-white px-3 text-xs font-bold text-blue-700">
                    Call
                  </div>
                </div>
              </div>

              <div className="flex justify-center py-3">
                <ArrowRight className="rotate-90 text-blue-500" size={18} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
                  <MousePointerClick className="mx-auto mb-1 text-blue-600" size={20} />
                  <p className="text-xs font-bold text-slate-800">Click</p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center">
                  <TrendingUp className="mx-auto mb-1 text-emerald-600" size={20} />
                  <p className="text-xs font-bold text-slate-800">Conversion</p>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-slate-900 p-4 text-center">
                <p className="text-xs font-bold text-blue-200">
                  Business Outcome
                </p>
                <p className="mt-1 text-sm font-bold text-white">
                  Leads • Sales • Revenue
                </p>
              </div>
            </div>

            <p className="mt-4 text-center text-xs leading-5 text-slate-500">
              Advertising is a process—not just paying to appear in search results.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT YOU WILL UNDERSTAND — IMMEDIATELY AFTER HERO */}
      <section id="understand" className="scroll-mt-24">
        <SectionHeading
          icon={Target}
          eyebrow="Navigate This Guide"
          title="What You Will Understand"
          description="Explore the important parts of Search Engine Marketing and Google Ads. Select any topic to jump directly to its explanation."
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => (
            <UnderstandCard
              key={topic.id}
              icon={topic.icon}
              title={topic.title}
              description={topic.description}
              href={`#${topic.id}`}
            />
          ))}
        </div>
      </section>

      {/* SEM BASICS */}
      <section id="sem-basics" className="scroll-mt-24">
        <SectionHeading
          icon={Search}
          eyebrow="The Fundamentals"
          title="What Is Search Engine Marketing?"
          description="SEM helps businesses gain search visibility through paid advertisements. The business pays for advertising opportunities to reach potential customers who are searching for relevant products, services, or information."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4 text-slate-700">
            <p className="leading-7">
              Imagine someone in Ludhiana searches for{" "}
              <strong>&quot;website developer for small business&quot;</strong>.
              Several businesses may want to appear in front of that person. Paid
              search advertising gives businesses an opportunity to compete for
              placements in the search results.
            </p>

            <p className="leading-7">
              Advertisers do not simply buy a guaranteed position. Google runs an
              ad auction when eligible searches occur. The ads shown and their
              positions depend on factors such as bids, relevance, quality,
              competition, and the context of the search.
            </p>

            <p className="leading-7">
              SEM is useful because it can put a business in front of potential
              customers at the moment they are expressing an interest—without
              requiring the advertiser to wait for organic rankings.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Zap} title="Immediate Visibility" color="blue">
              A new campaign may begin appearing after setup, approval, and
              eligibility checks, instead of waiting for organic rankings.
            </InfoCard>

            <InfoCard icon={Target} title="Intent-Based Reach" color="indigo">
              Advertisers can target searches related to specific products,
              services, or customer needs.
            </InfoCard>

            <InfoCard icon={Wallet} title="Paid Advertising" color="amber">
              Advertising involves a cost. Clicks, impressions, or other
              interactions may be billed depending on the campaign and its
              pricing model.
            </InfoCard>

            <InfoCard icon={ChartNoAxesCombined} title="Measurable Results" color="green">
              Track visits, calls, leads, purchases, costs, and other performance
              signals.
            </InfoCard>
          </div>
        </div>

        <div className="mt-6">
          <ExampleBox>
            A local laptop repair shop wants more repair enquiries. Instead of
            waiting for its website to rank for &quot;laptop repair near me,&quot;
            it launches a Google Search campaign targeting relevant local
            searches. The ad links to a repair service page and offers a direct
            call option. The business pays for advertising activity and measures
            whether those visits turn into repair jobs.
          </ExampleBox>
        </div>

        <div className="mt-6">
          <RealityBox>
            Paid advertising does not automatically mean your business appears
            first. Your ads still compete in an auction, and a campaign can spend
            money without generating profitable customers. Visibility is purchased
            through an advertising system; success still depends on relevance,
            execution, and economics.
          </RealityBox>
        </div>
      </section>
<AdSlot />
      {/* SEM VS SEO */}
      <section id="why-sem" className="scroll-mt-24">
        <SectionHeading
          icon={Layers}
          eyebrow="Organic & Paid Search"
          title="SEM vs SEO: Different Ways to Reach Searchers"
          description="Search marketing can use paid placements and organic results, but they work differently and should not be confused."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                <MousePointerClick size={22} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Paid Search / Google Ads
              </h3>
            </div>

            <ul className="space-y-3 text-sm leading-6 text-slate-700">
              <li>• Pay for advertising activity.</li>
              <li>• Visibility can start relatively quickly after launch.</li>
              <li>• Advertiser controls campaigns, budgets, targeting, and ads.</li>
              <li>• Traffic generally stops when advertising is paused.</li>
              <li>• Results can be measured through campaign data.</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <SearchCheck size={22} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Search Engine Optimization (SEO)
              </h3>
            </div>

            <ul className="space-y-3 text-sm leading-6 text-slate-700">
              <li>• Earn organic visibility without paying per ad click.</li>
              <li>• Requires useful content, accessible websites, and ongoing work.</li>
              <li>• Rankings may take time to develop.</li>
              <li>• Organic traffic can continue while pages remain competitive.</li>
              <li>• There is no guarantee of ranking or traffic.</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <h3 className="mb-2 font-bold text-blue-700">Use Paid Search When</h3>
              <p className="text-sm leading-6 text-slate-600">
                You need faster visibility, have a defined offer, want to test
                demand, or need leads within a particular period.
              </p>
            </div>
            <div>
              <h3 className="mb-2 font-bold text-emerald-700">Use SEO When</h3>
              <p className="text-sm leading-6 text-slate-600">
                You want to build long-term organic visibility and helpful pages
                that serve customers over time.
              </p>
            </div>
            <div>
              <h3 className="mb-2 font-bold text-slate-900">Use Both When</h3>
              <p className="text-sm leading-6 text-slate-600">
                You can afford to advertise while building organic search
                visibility, and both channels support your business strategy.
              </p>
            </div>
          </div>
        </div>

        <TipBox>
          SEO is covered separately on PriceTag HUB. This page focuses on
          advertising through Google Ads—how paid campaigns work, what the
          features do, and how to use them strategically.
        </TipBox>
      </section>

      {/* GOOGLE ADS STRUCTURE */}
      <section id="google-ads-structure" className="scroll-mt-24">
        <SectionHeading
          icon={Layers}
          eyebrow="Inside The Platform"
          title="Understanding Google Ads Structure"
          description="Before creating an ad, understand how the pieces fit together. This structure determines how your advertising is organized and managed."
        />

        <div className="mx-auto max-w-3xl">
          <div className="space-y-3">
            <div className="rounded-2xl border-2 border-blue-200 bg-blue-50 p-5 text-center">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                <Building2 size={20} />
              </div>
              <h3 className="font-bold text-slate-900">Google Ads Account</h3>
              <p className="mt-1 text-sm text-slate-600">
                The main advertising account
              </p>
            </div>

            <div className="flex justify-center">
              <ArrowRight className="rotate-90 text-slate-400" size={20} />
            </div>

            <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-5 text-center">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <Target size={20} />
              </div>
              <h3 className="font-bold text-slate-900">Campaign</h3>
              <p className="mt-1 text-sm text-slate-600">
                Objective, budget, bidding, locations, and campaign settings
              </p>
            </div>

            <div className="flex justify-center">
              <ArrowRight className="rotate-90 text-slate-400" size={20} />
            </div>

            <div className="rounded-2xl border border-sky-200 bg-sky-50 p-5 text-center">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-sky-600 text-white">
                <Layers size={20} />
              </div>
              <h3 className="font-bold text-slate-900">Ad Group</h3>
              <p className="mt-1 text-sm text-slate-600">
                A collection of related keywords, ads, and themes within a
                campaign, depending on campaign type
              </p>
            </div>

            <div className="flex justify-center">
              <ArrowRight className="rotate-90 text-slate-400" size={20} />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
                <Search size={23} className="mx-auto mb-2 text-emerald-600" />
                <h3 className="font-bold text-slate-900">Keywords</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Searches that may trigger your ads based on matching rules
                </p>
              </div>

              <div className="rounded-2xl border border-purple-200 bg-purple-50 p-5 text-center">
                <FileText size={23} className="mx-auto mb-2 text-purple-600" />
                <h3 className="font-bold text-slate-900">Ads</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Headlines, descriptions, and creative messages shown to people
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <InfoCard icon={Wallet} title="Campaign-Level Decisions">
            The budget, campaign type, bidding strategy, location targeting,
            and campaign-wide settings are generally controlled here.
          </InfoCard>

          <InfoCard icon={Layers} title="Ad Group-Level Organization">
            Groups help organize similar products, services, search themes,
            and advertisements.
          </InfoCard>

          <InfoCard icon={FileText} title="Ad-Level Communication">
            Ads are the messages users see. The ad must match the search and
            lead to a useful destination.
          </InfoCard>
        </div>

        <ExampleBox>
          A web-development company could create one Search campaign called
          &quot;Website Development Leads – Punjab&quot; and then create separate
          ad groups for &quot;Business Websites,&quot; &quot;E-commerce
          Websites,&quot; and &quot;Landing Page Development.&quot; Each group
          could have relevant keywords, ads, and landing pages rather than
          combining every service into one generic advertisement.
        </ExampleBox>
      </section>

      {/* CAMPAIGN TYPES */}
      <section id="campaign-types" className="scroll-mt-24">
        <SectionHeading
          icon={Megaphone}
          eyebrow="Choose The Right Campaign"
          title="Google Ads Campaign Types"
          description="Campaign type determines where your advertisements can appear, what format they use, and how Google Ads helps deliver them. You should select a type based on what you want customers to do—not simply because a format looks attractive."
        />

        <div className="space-y-5">
          <ChannelCard
            icon={Search}
            title="1. Search Campaigns"
            subtitle="Text advertisements shown alongside Google Search results for relevant queries."
            bestFor="Capturing demand from people actively searching for a product, service, solution, or provider."
            example="A person searches for 'accounting software for small business.' A software company can show an ad and direct the searcher to a product page or demo."
            reality="Search campaigns can capture existing demand, but they cannot guarantee that people will click or buy. Competition, search volume, relevance, and cost all matter."
            accent="blue"
          />

          <ChannelCard
            icon={Image}
            title="2. Display Campaigns"
            subtitle="Visual advertisements shown across eligible websites, apps, and placements in Google's Display Network."
            bestFor="Awareness, visual promotion, reaching audiences while browsing, and remarketing to people who previously interacted with your business."
            example="A furniture store can display images of a sofa collection to relevant audiences or reconnect with people who visited a product page."
            reality="Display traffic may be less purchase-ready than a person actively searching for a product. Impressions and clicks are not the same as sales."
            accent="green"
          />

          <ChannelCard
            icon={Video}
            title="3. Video Campaigns"
            subtitle="Video advertising across YouTube and eligible video placements."
            bestFor="Demonstrating products, building awareness, storytelling, product education, or driving measurable actions using video."
            example="A new smartphone brand uses a short video to demonstrate battery life, camera features, and design before directing viewers to its website."
            reality="Video requires creative work and a message suited to the format. Views alone do not prove that the audience became interested or purchased."
            accent="purple"
          />

          <ChannelCard
            icon={Sparkles}
            title="4. Demand Gen Campaigns"
            subtitle="Visual and discovery-oriented ads across eligible Google surfaces."
            bestFor="Creating interest and demand among audiences who may not be actively searching for your product yet."
            example="An online clothing brand uses lifestyle imagery and video to introduce a new collection to potential customers who are browsing visual content."
            reality="This is not the same as capturing a search query with strong buying intent. Creative quality and audience relevance can make a significant difference."
            accent="orange"
          />

          <ChannelCard
            icon={ShoppingBag}
            title="5. Shopping Campaigns"
            subtitle="Product-focused advertising using product data from Merchant Center."
            bestFor="E-commerce businesses that want to show products, prices, images, and store details to shoppers."
            example="Someone searches for 'wireless headphones under ₹3000.' Shopping ads can show product images, prices, and merchant information for eligible listings."
            reality="Product feed quality, pricing, availability, product eligibility, competition, and website experience matter. A product appearing in an ad does not guarantee a purchase."
            accent="indigo"
          />

          <ChannelCard
            icon={Zap}
            title="6. Performance Max"
            subtitle="Goal-based campaigns using automation across Google's advertising inventory."
            bestFor="Advertisers looking to optimize toward conversion goals across multiple Google channels with the help of automated bidding and asset combinations."
            example="An online store provides product information, images, headlines, videos, conversion goals, and a budget. Performance Max can use its automation to find opportunities across eligible channels."
            reality="Automation is not a substitute for good conversion data, strong assets, accurate product information, or sensible goals. Less manual control over some delivery decisions means monitoring results and understanding available reporting is important."
            accent="sky"
          />

          <ChannelCard
            icon={Smartphone}
            title="7. App Campaigns"
            subtitle="Promote mobile apps across Google's eligible advertising inventory."
            bestFor="Driving app installs, encouraging existing users to engage, or promoting app pre-registration when available."
            example="A fitness app advertises to potential users and optimizes its campaign toward app installs. Once users install, the company may use a separate engagement objective to encourage subscriptions or workouts."
            reality="Installs alone may not produce active users, subscriptions, or revenue. Measure the actions that matter after installation as well."
            accent="rose"
          />

          <ChannelCard
            icon={LocateFixed}
            title="8. Smart Campaigns"
            subtitle="Simplified campaign management for businesses using more automated setup and optimization."
            bestFor="Small businesses that want a simpler way to promote products or services without managing every keyword and setting manually."
            example="A neighbourhood salon creates a simplified campaign around haircuts, bridal services, and its local area, with Google helping automate parts of campaign delivery."
            reality="Simpler management means fewer granular controls and reporting options than some standard campaign setups. Businesses should still check targeting, spending, and the results they receive."
            accent="amber"
          />
        </div>

        <div className="mt-6">
          <TipBox>
            Campaign availability, features, subtypes, and setup options can vary
            by account, region, objective, eligibility, and Google's evolving
            interface. Always review the options presented inside your own Google
            Ads account.
          </TipBox>
        </div>
      </section>
<AdSlot />
      {/* CAMPAIGN SELECTION */}
      <section id="choose-campaign" className="scroll-mt-24">
        <SectionHeading
          icon={Crosshair}
          eyebrow="Which One Should You Use?"
          title="Choosing A Campaign Based On Your Business Goal"
          description="The right campaign depends on customer intent, the product you sell, the available creative assets, and the action you want people to take."
        />

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 font-bold text-slate-800">Situation</th>
                  <th className="p-4 font-bold text-slate-800">Campaign Type</th>
                  <th className="p-4 font-bold text-slate-800">Why</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  [
                    "Customer is actively searching for your service",
                    "Search",
                    "Captures existing demand",
                  ],
                  [
                    "You want visual reach across websites",
                    "Display",
                    "Visual awareness and audience reach",
                  ],
                  [
                    "You have a video and want views or actions",
                    "Video",
                    "Uses video creative for reach or action",
                  ],
                  [
                    "You want to introduce a product to new audiences",
                    "Demand Gen",
                    "Visual discovery and demand creation",
                  ],
                  [
                    "You sell physical products online",
                    "Shopping / Performance Max",
                    "Product-led advertising with feed-based information where applicable",
                  ],
                  [
                    "You want automation across multiple Google channels",
                    "Performance Max",
                    "Automated cross-channel optimization toward goals",
                  ],
                  [
                    "You need app installs or app engagement",
                    "App",
                    "Designed for app-related conversion goals",
                  ],
                  [
                    "You want a simplified advertising experience",
                    "Smart Campaign",
                    "More automated and simplified campaign management",
                  ],
                ].map(([situation, type, why]) => (
                  <tr key={situation}>
                    <td className="p-4 text-slate-700">{situation}</td>
                    <td className="p-4 font-bold text-blue-700">{type}</td>
                    <td className="p-4 text-slate-600">{why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <ExampleBox>
          If you sell a specific service such as website development and customers
          already search for developers, begin by evaluating Search campaigns.
          If you sell a visually attractive product that people discover while
          browsing, Display or Demand Gen may be relevant. If you operate an
          e-commerce store with product feeds, Shopping or Performance Max may
          make sense. Do not choose a campaign type until you understand the
          customer journey and the result you want.
        </ExampleBox>
      </section>

      {/* KEYWORDS */}
      <section id="keywords" className="scroll-mt-24">
        <SectionHeading
          icon={Target}
          eyebrow="Search Targeting"
          title="Keywords: Tell Google What Searches Matter"
          description="Keywords are not just words you add to a campaign. They represent the types of searches you want to compete for."
        />

        <p className="mb-6 leading-7 text-slate-700">
          When someone searches Google, the platform considers eligible
          advertisements. In Search campaigns, advertisers use keywords and
          matching options to help determine which searches can trigger their ads.
          Understanding what a search means is often more important than
          collecting hundreds of keywords.
        </p>

        <div className="grid gap-4 md:grid-cols-3">
          <InfoCard icon={Search} title="High Intent">
            <strong>website developer for business</strong>
            <p className="mt-2">
              The searcher may be looking for a provider. This can be valuable
              for lead generation.
            </p>
          </InfoCard>

          <InfoCard icon={Lightbulb} title="Research Intent">
            <strong>how to create a website</strong>
            <p className="mt-2">
              The person may want to learn rather than purchase. A service ad
              might not be the best match.
            </p>
          </InfoCard>

          <InfoCard icon={ShoppingBag} title="Purchase Intent">
            <strong>buy website hosting plan</strong>
            <p className="mt-2">
              The person may be closer to purchasing a specific product or
              solution.
            </p>
          </InfoCard>
        </div>

        <div className="mt-8">
          <h3 className="mb-4 text-xl font-bold text-slate-900 sm:text-2xl">
            Three Keyword Match Types
          </h3>

          <p className="mb-5 leading-7 text-slate-700">
            Match types influence how closely a user's search must relate to
            your keyword for your ad to be eligible. Google also considers
            meaning and intent, so matching is not always a literal word-for-word
            process.
          </p>

          <div className="space-y-4">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-bold text-emerald-800">Broad Match</h4>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-emerald-700">
                  Wider Reach
                </span>
              </div>

              <div className="mb-3 rounded-xl bg-white p-3 font-mono text-sm text-slate-800">
                website developer
              </div>

              <p className="text-sm leading-7 text-slate-700">
                Can match searches related to the keyword, including searches
                that do not contain the same words. It can help discover
                additional search opportunities, especially when automated bidding
                has useful conversion signals.
              </p>

              <p className="mt-3 text-sm leading-6 text-emerald-800">
                <strong>Use when:</strong> You want to discover more relevant
                searches and have sufficient tracking and control to evaluate
                the traffic.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-bold text-blue-800">Phrase Match</h4>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-blue-700">
                  Balanced Reach
                </span>
              </div>

              <div className="mb-3 rounded-xl bg-white p-3 font-mono text-sm text-slate-800">
                &quot;website developer&quot;
              </div>

              <p className="text-sm leading-7 text-slate-700">
                Can match searches that include the meaning of the keyword.
                The user's wording may differ, and the meaning can be implied.
              </p>

              <p className="mt-3 text-sm leading-6 text-blue-800">
                <strong>Use when:</strong> You want broader reach than exact
                match while keeping your targeting aligned with a defined
                keyword theme.
              </p>
            </div>

            <div className="rounded-2xl border border-purple-200 bg-purple-50 p-5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-bold text-purple-800">Exact Match</h4>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-purple-700">
                  More Control
                </span>
              </div>

              <div className="mb-3 rounded-xl bg-white p-3 font-mono text-sm text-slate-800">
                [website developer]
              </div>

              <p className="text-sm leading-7 text-slate-700">
                Can match searches with the same meaning or intent as your
                keyword. It offers more steering over which searches your ad
                may appear for, but can reach fewer searches.
              </p>

              <p className="mt-3 text-sm leading-6 text-purple-800">
                <strong>Use when:</strong> You want more control over a
                specific search theme or want to carefully evaluate a defined
                search intent.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <ExampleBox>
            A web development business could test the keyword theme
            &quot;website developer&quot;. Broad match may discover related
            searches, phrase match can keep search meaning closer to the
            theme, and exact match can focus on searches with the same
            meaning or intent. The business should review actual search
            terms and conversions before deciding which matching approach
            deserves more budget.
          </ExampleBox>
        </div>

        <RealityBox>
          Exact match does not mean only the exact characters typed by the
          user. Google can match searches with the same meaning or intent.
          Broad match is also not automatically bad—but without useful
          conversion tracking and ongoing search-term review, it can make
          irrelevant traffic harder to identify.
        </RealityBox>
      </section>

      {/* NEGATIVE KEYWORDS */}
      <section id="negative-keywords" className="scroll-mt-24">
        <SectionHeading
          icon={XCircle}
          eyebrow="Waste Prevention"
          title="Negative Keywords: Stop Paying For Irrelevant Searches"
          description="A keyword can bring clicks that are technically related to your business but commercially useless. Negative keywords help exclude unwanted searches."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
            <div className="mb-3 flex items-center gap-2 text-rose-700">
              <XCircle size={20} />
              <h3 className="font-bold">Searches You May Want To Exclude</h3>
            </div>

            <div className="space-y-2">
              {[
                "website development jobs",
                "free website builder",
                "website developer course",
                "website development salary",
                "how to build a website yourself",
              ].map((term) => (
                <div
                  key={term}
                  className="rounded-lg border border-rose-100 bg-white p-3 text-sm text-slate-700"
                >
                  {term}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <div className="mb-3 flex items-center gap-2 text-emerald-700">
              <CheckCircle2 size={20} />
              <h3 className="font-bold">Potentially Valuable Searches</h3>
            </div>

            <div className="space-y-2">
              {[
                "website developer for business",
                "professional website development company",
                "e-commerce website developer",
                "website development services",
                "website developer quote",
              ].map((term) => (
                <div
                  key={term}
                  className="rounded-lg border border-emerald-100 bg-white p-3 text-sm text-slate-700"
                >
                  {term}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <InfoCard icon={Search} title="Search Term Review">
            Review what people actually searched for when your ad appeared.
            Identify irrelevant queries and add appropriate exclusions.
          </InfoCard>

          <InfoCard icon={ShieldCheck} title="Protect Your Budget">
            Exclude searches that indicate jobs, courses, free tools, or
            other intent that your business does not serve.
          </InfoCard>
        </div>

        <ExampleBox>
          Suppose you offer paid website development, but your advertisement
          receives clicks from people searching for &quot;website developer
          salary&quot; or &quot;free website creation course.&quot; Those
          visitors are probably not looking to hire you. Adding relevant
          negative keywords can help reduce unwanted traffic.
        </ExampleBox>

        <RealityBox>
          Negative keywords also require care. Excluding a term too broadly
          can prevent ads from reaching legitimate customers. Negative
          keyword matching does not behave exactly like positive keyword
          matching, so review exclusions rather than building a large list
          blindly.
        </RealityBox>
      </section>

      {/* AD CREATION */}
      <section id="ads-creation" className="scroll-mt-24">
        <SectionHeading
          icon={FileText}
          eyebrow="The Message Customers See"
          title="Creating Google Search Ads"
          description="Your keyword may make you eligible to appear, but your advertisement is what convinces a potential customer to choose your business."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900">
              Responsive Search Ads
            </h3>

            <p className="leading-7 text-slate-700">
              Responsive Search Ads allow advertisers to provide multiple
              headlines and descriptions. Google can combine these assets
              into different ad presentations based on the search and other
              signals.
            </p>

            <p className="leading-7 text-slate-700">
              Rather than creating only one fixed headline and description,
              you provide several relevant options. The system tests
              combinations and can show different variations.
            </p>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h4 className="mb-3 font-bold text-slate-900">
                Important Ad Elements
              </h4>

              <div className="space-y-3">
                {[
                  ["Headlines", "What you offer and why it matters."],
                  ["Descriptions", "More information, benefits, and reassurance."],
                  ["Final URL", "The destination page after the click."],
                  ["Display URL", "The visible URL information shown in the ad."],
                  ["Call To Action", "Encourage visitors to enquire, shop, call, or act."],
                ].map(([title, desc]) => (
                  <div key={title} className="flex gap-3">
                    <CircleCheck className="mt-1 shrink-0 text-blue-600" size={17} />
                    <div>
                      <p className="text-sm font-bold text-slate-800">{title}</p>
                      <p className="text-sm leading-6 text-slate-600">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SAMPLE AD */}
          
{/* SAMPLE AD */}
<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
  <div className="mb-3 flex items-center justify-between">
    <h3 className="font-bold text-slate-900">Example Search Ad</h3>
    <span className="text-xs font-bold text-slate-500">
      Interactive Example
    </span>
  </div>

  <a
    href="https://k2sinfotech.pricetag.co.in"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Visit K2S INFOTECH website"
    className="group block cursor-pointer rounded-xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:border-blue-400 hover:bg-blue-50/30 hover:shadow-lg"
  >
    <div className="mb-2 flex items-center gap-2">
      <span className="rounded border border-slate-300 px-1.5 py-0.5 text-xs text-slate-700">
        Sponsored
      </span>

      <span className="truncate text-xs text-slate-500">
        k2sinfotech.pricetag.co.in
      </span>
    </div>

    <h4 className="text-lg font-medium text-blue-700 group-hover:underline">
      Professional Website Development for Businesses
    </h4>

    <p className="mt-2 text-sm leading-6 text-slate-600">
      Business websites, custom solutions and online stores. Get
      a website designed around your business requirements.
    </p>

    <div className="mt-3 flex flex-wrap gap-2">
      {["Digital Marketing", "Organic Marketing", "Customized Coded Solutions",'SEO'].map((item) => (
        <span
          key={item}
          className="rounded-lg border border-blue-100 bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700"
        >
          {item}
        </span>
      ))}
    </div>
  </a>

  <p className="mt-3 text-center text-xs text-slate-400">
    Click anywhere on the advertisement to visit the website.
  </p>

  <div className="mt-5 space-y-2">
    <h4 className="font-bold text-slate-900">
      Why This Ad Works Better
    </h4>

    <ul className="space-y-2 text-sm leading-6 text-slate-600">
      <li>• Clearly communicates the service.</li>
      <li>• Gives a business-related reason to click.</li>
      <li>• Sets an expectation about the destination.</li>
      <li>• Avoids vague wording such as "Best Company Ever."</li>
    </ul>
  </div>
</div>

        </div>

        <ExampleBox>
          If someone searches &quot;custom ecommerce website developer,&quot;
          an ad saying only &quot;We Build Websites&quot; is vague. An ad
          that mentions e-commerce development, custom store design, and
          a clear enquiry action may be more relevant—provided the business
          actually delivers those services.
        </ExampleBox>

        <RealityBox>
          Google may combine headlines and descriptions in different ways.
          Each asset should make sense independently and in combination.
          Never promise prices, results, certifications, or services that
          the business cannot actually provide.
        </RealityBox>
      </section>
<AdSlot />
      {/* ASSETS */}
      <section id="ad-assets" className="scroll-mt-24">
        <SectionHeading
          icon={Sparkles}
          eyebrow="Make Ads More Useful"
          title="Google Ads Assets"
          description="Assets add useful information to your advertisement. They can help people call, visit specific pages, understand offers, see locations, or make decisions."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={Link2} title="Sitelink Assets">
            Add links to important pages such as pricing, services, product
            categories, contact pages, and offers.
          </InfoCard>

          <InfoCard icon={Megaphone} title="Callout Assets">
            Highlight useful details such as free consultation, warranty,
            delivery, or business benefits where applicable.
          </InfoCard>

          <InfoCard icon={FileText} title="Structured Snippets">
            Show categorized information such as service types or product
            categories using supported headings.
          </InfoCard>

          <InfoCard icon={Smartphone} title="Call Assets">
            Provide a phone-call option where supported and appropriate.
          </InfoCard>

          <InfoCard icon={MapPin} title="Location Assets">
            Help users find a physical business location when the business
            location information is eligible and connected.
          </InfoCard>

          <InfoCard icon={Image} title="Image Assets">
            Add relevant images to eligible ads to enhance presentation.
          </InfoCard>

          <InfoCard icon={HandCoins} title="Promotion Assets">
            Highlight specific promotional offers or discounts.
          </InfoCard>

          <InfoCard icon={CircleDollarSign} title="Price Assets">
            Display services or products with pricing information when
            supported and suitable.
          </InfoCard>

          <InfoCard icon={Users} title="Lead Form Assets">
            Allow potential customers to submit information through a
            supported lead form experience.
          </InfoCard>
        </div>

        <div className="mt-6">
          <ExampleBox>
            A local dental clinic might use sitelinks for &quot;Dental
            Treatments,&quot; &quot;Appointment Booking,&quot; and
            &quot;Contact Us,&quot; a call asset for patients who prefer
            calling, and location assets to help people find the clinic.
            These assets answer useful questions before the visitor even
            reaches the website.
          </ExampleBox>
        </div>

        <RealityBox>
          Assets are not all required for every campaign. Choose assets
          that genuinely help a potential customer. Adding every available
          asset without a purpose does not automatically improve results.
          Availability and presentation vary by campaign type, device,
          auction, and eligibility.
        </RealityBox>
      </section>

      {/* BUDGET AND BIDDING */}
      <section id="bidding-budget" className="scroll-mt-24">
        <SectionHeading
          icon={Wallet}
          eyebrow="Financial Control"
          title="Budgets & Bidding: How Advertising Spending Works"
          description="Budget controls how much you're willing to spend. Bidding determines how Google Ads participates in auctions and optimizes toward the selected objective."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
            <div className="mb-3 flex items-center gap-3">
              <Wallet className="text-blue-600" size={23} />
              <h3 className="text-xl font-bold text-slate-900">Budget</h3>
            </div>

            <p className="mb-4 text-sm leading-7 text-slate-700">
              Budget controls how much advertising spend you are willing
              to allocate to a campaign.
            </p>

            <div className="rounded-xl bg-white p-4">
              <p className="text-sm font-semibold text-slate-500">Illustrative Daily Budget</p>
              <p className="mt-1 text-3xl font-bold text-blue-700">₹500 / Day</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Your actual spend may vary day by day depending on the
                budget type, delivery rules, and campaign settings.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-6">
            <div className="mb-3 flex items-center gap-3">
              <Target className="text-indigo-600" size={23} />
              <h3 className="text-xl font-bold text-slate-900">Bidding</h3>
            </div>

            <p className="mb-4 text-sm leading-7 text-slate-700">
              Bidding controls what you optimize for and how the system
              competes in advertising auctions, depending on the selected
              strategy.
            </p>

            <div className="rounded-xl bg-white p-4">
              <p className="text-sm font-semibold text-slate-500">Illustrative Goal</p>
              <p className="mt-1 text-3xl font-bold text-indigo-700">
                Get More Leads
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Google can optimize bids toward tracked actions when
                conversion data and strategy settings support it.
              </p>
            </div>
          </div>
        </div>

        <h3 className="mb-5 mt-8 text-xl font-bold text-slate-900 sm:text-2xl">
          Common Bidding Strategies
        </h3>

        <div className="grid gap-4 md:grid-cols-2">
          <InfoCard icon={MousePointerClick} title="Maximize Clicks">
            Automatically set bids to help get as many clicks as possible
            within the budget. Useful when website traffic is the goal,
            but clicks alone do not guarantee valuable visitors.
          </InfoCard>

          <InfoCard icon={Activity} title="Maximize Conversions">
            Optimize for as many tracked conversions as possible within
            the available budget, subject to campaign conditions and
            auction opportunities.
          </InfoCard>

          <InfoCard icon={CircleDollarSign} title="Target CPA">
            Aim to get conversions at an average cost per acquisition
            target. Use when your conversion measurement is meaningful
            and you have enough performance data to guide optimization.
          </InfoCard>

          <InfoCard icon={TrendingUp} title="Maximize Conversion Value">
            Optimize toward the total value of conversions rather than
            simply the number of conversions, when meaningful values
            are tracked.
          </InfoCard>

          <InfoCard icon={Gauge} title="Target ROAS">
            Optimize toward a desired return on advertising spend using
            conversion values. This is more appropriate when value
            measurement is reliable.
          </InfoCard>

          <InfoCard icon={Eye} title="Target Impression Share">
            Focus on visibility in search results, such as aiming for a
            specific impression share or placement area when available.
          </InfoCard>
        </div>

        <div className="mt-6">
          <ExampleBox>
            A local web-development company has ₹500 per day and wants
            genuine business enquiries. If it chooses Maximize Clicks,
            Google is optimizing for click opportunities—not necessarily
            the most valuable enquiries. If the company has accurate
            conversion tracking and enough useful signals, a conversion
            focused strategy may be more suitable. The strategy should
            match the actual business goal.
          </ExampleBox>
        </div>

        <RealityBox>
          A low target CPA can restrict delivery if Google cannot
          realistically achieve it. A high target ROAS may reduce
          opportunities. Maximize Clicks may produce clicks that never
          become customers. A bidding strategy is not a guarantee of
          performance.
        </RealityBox>
      </section>

      {/* TARGETING */}
      <section id="targeting" className="scroll-mt-24">
        <SectionHeading
          icon={Crosshair}
          eyebrow="Reach The Right People"
          title="Targeting & Campaign Settings"
          description="Google Ads has more controls than keywords. You can decide where, when, and in some situations to whom your advertising is delivered—depending on campaign type and available settings."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={MapPin} title="Location Targeting">
            Target countries, states, cities, regions, or other eligible
            geographic areas. Refine location options based on whether
            you want people physically in an area or interested in it.
          </InfoCard>

          <InfoCard icon={CalendarDays} title="Ad Scheduling">
            Choose when ads are eligible to show, such as specific days
            or hours. Useful when your business has operating hours or
            sales staff available only during certain times.
          </InfoCard>

          <InfoCard icon={Smartphone} title="Device">
            Review mobile, desktop, and tablet performance. Device
            adjustments and controls vary by campaign type and bidding.
          </InfoCard>

          <InfoCard icon={Users} title="Audience Signals & Targeting">
            Use available audience segments, interests, behaviors, or
            data segments depending on the campaign type. Some campaign
            types use audiences as signals, while others allow more direct
            audience targeting.
          </InfoCard>

          <InfoCard icon={Globe} title="Networks">
            Depending on the campaign, choose or review eligible
            advertising networks and placements. Know where ads can
            appear before expanding reach.
          </InfoCard>

          <InfoCard icon={SlidersHorizontal} title="Demographic Controls">
            Review available demographic options where supported.
            These can help refine reach, but avoid excluding
            potentially valuable customers based on assumptions.
          </InfoCard>
        </div>

        <div className="mt-6">
          <ExampleBox>
            A plumber serving only Ludhiana should generally focus on
            the geographic area where service can actually be provided.
            Running ads across India would likely attract enquiries
            that the plumber cannot fulfil. A business that offers
            remote services, however, may reasonably target a much
            larger area.
          </ExampleBox>
        </div>

        <RealityBox>
          Targeting settings can behave differently across campaign
          types. Audience signals are not always hard restrictions,
          and location options can include people with different
          relationships to a selected location. Check the exact
          settings rather than assuming that a selected audience or
          location is a perfect filter.
        </RealityBox>
      </section>

      {/* LANDING PAGES */}
      <section id="landing-pages" className="scroll-mt-24">
        <SectionHeading
          icon={Globe}
          eyebrow="After The Click"
          title="Landing Pages: Where Your Advertisement Sends Visitors"
          description="An advertisement is only the beginning. After clicking, a potential customer should land on a page that directly answers their search and makes the next step easy."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900">
              Your Landing Page Should Match The Advertisement
            </h3>

            <p className="leading-7 text-slate-700">
              If the ad promises e-commerce website development, the
              destination should explain e-commerce website development.
              Sending every visitor to a generic homepage creates
              unnecessary friction.
            </p>

            <div className="space-y-3">
              {[
                "Clearly explain the advertised product or service.",
                "Show prices or pricing guidance when appropriate.",
                "Make contact, booking, purchase, or enquiry actions easy.",
                "Load properly on mobile devices.",
                "Provide trust signals and accurate information.",
                "Avoid confusing visitors with unrelated offers.",
              ].map((item) => (
                <div key={item} className="flex gap-2">
                  <CheckCircle2 size={17} className="mt-1 shrink-0 text-emerald-600" />
                  <p className="text-sm leading-6 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="mb-4 text-center font-bold text-slate-900">
              Search → Ad → Landing Page → Action
            </h3>

            <div className="space-y-3">
              {[
                { icon: Search, label: "User searches for a service" },
                { icon: Megaphone, label: "Sees a relevant advertisement" },
                { icon: Globe, label: "Visits a matching page" },
                { icon: CheckCircle2, label: "Enquires or purchases" },
              ].map((item, i) => (
                <div key={item.label}>
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <item.icon size={20} />
                    </div>
                    <p className="text-sm font-bold text-slate-800">
                      {item.label}
                    </p>
                  </div>

                  {i !== 3 && (
                    <div className="flex justify-center py-2">
                      <ArrowRight size={17} className="rotate-90 text-slate-400" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <ExampleBox>
          Someone clicks an ad for &quot;AC repair service in Ludhiana.&quot;
          If the website opens a page specifically about AC repair, with
          service coverage, common problems handled, and a call or booking
          option, the visitor has a clearer path. If it opens an unrelated
          homepage, the visitor may leave.
        </ExampleBox>

        <RealityBox>
          A high-quality ad cannot compensate for a slow, confusing,
          untrustworthy, or irrelevant landing page. You can pay for the
          click and still lose the customer after they arrive.
        </RealityBox>
      </section>
<AdSlot />
      {/* CONVERSION TRACKING */}
      <section id="conversion-tracking" className="scroll-mt-24">
        <SectionHeading
          icon={Activity}
          eyebrow="Measure What Matters"
          title="Conversion Tracking: Know What Happened After The Click"
          description="Clicks and impressions tell you about advertising activity. Conversion tracking helps you understand whether that activity led to meaningful outcomes."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={HandCoins} title="Purchases">
            Track completed orders or sales when the tracking setup
            accurately records them.
          </InfoCard>

          <InfoCard icon={Users} title="Lead Forms">
            Track valid form submissions from people interested in
            your products or services.
          </InfoCard>

          <InfoCard icon={Smartphone} title="Phone Calls">
            Track eligible calls from ads or website interactions,
            depending on the setup.
          </InfoCard>

          <InfoCard icon={CalendarDays} title="Bookings">
            Measure appointments or reservations that customers
            complete.
          </InfoCard>

          <InfoCard icon={Download} title="App Actions">
            Measure installs and valuable actions inside an app,
            where configured.
          </InfoCard>

          <InfoCard icon={ChartLine} title="Revenue & Value">
            Measure purchase values or other business values when
            correctly configured.
          </InfoCard>
        </div>

        <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 p-6">
          <h3 className="mb-4 text-lg font-bold text-slate-900">
            The Difference Between A Click And A Conversion
          </h3>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-4 text-center">
              <MousePointerClick className="mx-auto mb-2 text-blue-600" size={24} />
              <h4 className="font-bold text-slate-900">100 Clicks</h4>
              <p className="mt-1 text-sm text-slate-600">
                People visit your website.
              </p>
            </div>

            <div className="rounded-xl bg-white p-4 text-center">
              <Users className="mx-auto mb-2 text-indigo-600" size={24} />
              <h4 className="font-bold text-slate-900">8 Enquiries</h4>
              <p className="mt-1 text-sm text-slate-600">
                Some visitors submit a form or call.
              </p>
            </div>

            <div className="rounded-xl bg-white p-4 text-center">
              <CircleDollarSign className="mx-auto mb-2 text-emerald-600" size={24} />
              <h4 className="font-bold text-slate-900">3 Customers</h4>
              <p className="mt-1 text-sm text-slate-600">
                Some enquiries become actual sales.
              </p>
            </div>
          </div>
        </div>

        <ExampleBox>
          Suppose a campaign receives 100 clicks, 8 enquiries, and 3
          paying customers. If Google Ads only tracks the 100 clicks,
          you may not know whether those visitors became customers. With
          properly configured conversion tracking and business records,
          you can evaluate lead quality and actual sales more intelligently.
        </ExampleBox>

        <RealityBox>
          Tracking can be inaccurate. Duplicate events, broken tags,
          incorrect conversion actions, consent limitations, and unqualified
          leads can distort your data. Verify that conversions actually
          represent meaningful actions before allowing automated bidding
          to rely heavily on them.
        </RealityBox>
      </section>

      {/* METRICS */}
      <section id="metrics-reports" className="scroll-mt-24">
        <SectionHeading
          icon={BarChart3}
          eyebrow="Performance Data"
          title="Google Ads Reports & Important Metrics"
          description="Reports help you understand where your money goes, how people respond to ads, and whether campaigns are moving toward your business goal."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={Eye} title="Impressions">
            How many times your ads were shown. Impressions do not
            necessarily represent unique people.
          </InfoCard>

          <InfoCard icon={MousePointerClick} title="Clicks">
            The number of times users clicked your ads. Clicks are
            activity—not proof of business success.
          </InfoCard>

          <InfoCard icon={CircleDollarSign} title="Cost">
            The amount charged for advertising activity in the
            reporting period.
          </InfoCard>

          <InfoCard icon={Gauge} title="CTR">
            Click-through rate: the percentage of impressions that
            resulted in clicks.
          </InfoCard>

          <InfoCard icon={Calculator} title="CPC">
            Average cost per click. Helpful for understanding how
            expensive traffic is.
          </InfoCard>

          <InfoCard icon={Activity} title="Conversions">
            The number of tracked actions that were counted as
            conversions under your measurement settings.
          </InfoCard>

          <InfoCard icon={CircleDollarSign} title="CPA">
            Cost per conversion or acquisition. Useful when
            evaluating the cost of obtaining a lead or sale.
          </InfoCard>

          <InfoCard icon={TrendingUp} title="Conversion Rate">
            The proportion of relevant interactions that resulted
            in a tracked conversion, as defined in reporting.
          </InfoCard>

          <InfoCard icon={ChartNoAxesCombined} title="ROAS">
            Conversion value divided by advertising cost,
            when conversion values are tracked.
          </InfoCard>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 bg-slate-50 p-5">
            <h3 className="font-bold text-slate-900">
              Example Campaign Performance
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Illustrative numbers—not a real Google Ads report.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-white">
                <tr>
                  {["Metric", "Result", "What It Tells You"].map((head) => (
                    <th key={head} className="p-4 font-bold text-slate-800">
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {[
                  ["Impressions", "10,000", "Ad visibility"],
                  ["Clicks", "400", "Visitor interest"],
                  ["Cost", "₹8,000", "Advertising spend"],
                  ["CTR", "4%", "Click rate"],
                  ["Avg. CPC", "₹20", "Average cost per click"],
                  ["Conversions", "20", "Tracked actions"],
                  ["Cost / Conversion", "₹400", "Cost per tracked conversion"],
                ].map(([metric, result, meaning]) => (
                  <tr key={metric}>
                    <td className="p-4 font-semibold text-slate-800">{metric}</td>
                    <td className="p-4 font-bold text-blue-700">{result}</td>
                    <td className="p-4 text-slate-600">{meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <ExampleBox>
          If the average cost per conversion is ₹400, that does not
          automatically mean the campaign is profitable. If the business
          earns ₹150 from each customer, it may lose money. If it earns
          ₹2,000 from each customer and can fulfil the work profitably,
          ₹400 may be a reasonable acquisition cost. Business economics
          matters more than the metric alone.
        </ExampleBox>
      </section>

      {/* OPTIMIZATION */}
      <section id="optimization" className="scroll-mt-24">
        <SectionHeading
          icon={SlidersHorizontal}
          eyebrow="Continuous Improvement"
          title="Optimizing Google Ads Campaigns"
          description="A campaign should not be launched and forgotten. Optimization is the process of learning from results, identifying problems, and making deliberate improvements."
        />

        <div className="grid gap-4 md:grid-cols-2">
          <InfoCard icon={Search} title="Search Term Review">
            Find irrelevant queries, identify valuable searches, and
            adjust keywords and exclusions.
          </InfoCard>

          <InfoCard icon={FileText} title="Ad Improvement">
            Test clearer messages, stronger benefits, relevant headlines,
            and useful descriptions.
          </InfoCard>

          <InfoCard icon={Globe} title="Landing Page Improvement">
            Improve the destination page's relevance, speed, clarity,
            trust, and conversion experience.
          </InfoCard>

          <InfoCard icon={Wallet} title="Budget Allocation">
            Evaluate which campaigns deserve more or less budget based
            on their business results and opportunities.
          </InfoCard>

          <InfoCard icon={Target} title="Bidding Review">
            Assess whether your bidding strategy matches the goal and
            whether your data is reliable enough to guide automation.
          </InfoCard>

          <InfoCard icon={ChartNoAxesCombined} title="Performance Analysis">
            Look beyond total clicks. Review conversions, cost,
            revenue, lead quality, and trends.
          </InfoCard>
        </div>

        <h3 className="mb-5 mt-8 text-xl font-bold text-slate-900 sm:text-2xl">
          A Practical Optimization Cycle
        </h3>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <MiniStep
            number="1"
            icon={BarChart3}
            title="Measure"
            description="Collect accurate campaign and conversion data."
          />

          <MiniStep
            number="2"
            icon={Search}
            title="Diagnose"
            description="Find waste, weak results, and useful opportunities."
          />

          <MiniStep
            number="3"
            icon={SlidersHorizontal}
            title="Improve"
            description="Change a specific keyword, ad, setting, or page."
          />

          <MiniStep
            number="4"
            icon={RefreshCw}
            title="Evaluate"
            description="Give changes time and compare results before the next adjustment."
          />
        </div>

        <div className="mt-6">
          <RealityBox>
            Making frequent major changes to budgets, bidding, targeting,
            ads, and assets at the same time can make it difficult to
            understand what improved or worsened performance. Automated
            campaigns may also need time and data to adjust. Avoid
            reacting to every short-term fluctuation.
          </RealityBox>
        </div>
      </section>
<AdSlot />
      {/* QUALITY AND AUCTION */}
      <section id="ad-auction" className="scroll-mt-24">
        <SectionHeading
          icon={Gavel}
          eyebrow="Why Ads Show"
          title="Google Ads Auction: Why Your Ad May or May Not Appear"
          description="Advertising is not a simple system where the highest bidder always wins the top position. Ads compete, and eligibility and auction-time factors influence the result."
        />

        <div className="grid gap-4 md:grid-cols-2">
          <InfoCard icon={Wallet} title="Your Bid">
            The bid or bidding strategy influences how you compete
            in eligible auctions.
          </InfoCard>

          <InfoCard icon={FileText} title="Ad & Landing Page Quality">
            Relevance, expected usefulness, and experience can
            affect ad performance and auction outcomes.
          </InfoCard>

          <InfoCard icon={Target} title="Search Context">
            The search, device, location, and other auction-time
            signals can affect which ads are eligible and how they
            perform.
          </InfoCard>

          <InfoCard icon={Users} title="Competition">
            Other advertisers may compete for the same search
            audience and advertising opportunity.
          </InfoCard>
        </div>

        <div className="mt-6">
          <ExampleBox>
            Two advertisers target &quot;car insurance quote&quot;.
            Advertiser A bids more, but its ad and destination may
            be less relevant. Advertiser B has a more relevant ad
            and helpful page. The auction is not determined by the
            bid alone, and the result depends on auction-specific
            factors. Neither advertiser should assume a fixed
            position is guaranteed.
          </ExampleBox>
        </div>

        <RealityBox>
          You cannot simply pay Google to guarantee the same position
          for every search. Search results are dynamic, and your ad
          may not show for every query you target. Competitor bids,
          quality, relevance, eligibility, and auction conditions
          change.
        </RealityBox>
      </section>

      {/* BUSINESS SCENARIOS */}
      <section id="scenarios" className="scroll-mt-24">
        <SectionHeading
          icon={Building2}
          eyebrow="Apply The Tools"
          title="Which Google Ads Features Should A Business Use?"
          description="Different businesses need different campaigns. These scenarios show how to select features based on what the customer is doing and what the business needs."
        />

        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Building2 size={22} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Scenario 1: Website Development Business
              </h3>
            </div>

            <p className="mb-4 text-sm leading-7 text-slate-600">
              The company wants enquiries from businesses looking for website
              developers.
            </p>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Campaign", "Search"],
                ["Keywords", "Website development, business website, web developer"],
                ["Goal", "Qualified leads"],
                ["Measurement", "Forms, calls, and actual customers"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-blue-50 p-4">
                  <p className="text-xs font-bold text-blue-700">{label}</p>
                  <p className="mt-1 text-sm font-semibold leading-6 text-slate-800">{value}</p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-700">
              <strong>Priority:</strong> Search intent, negative keywords,
              relevant service pages, call/form conversion tracking, and
              cost per qualified lead.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <MapPin size={22} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Scenario 2: Local Restaurant
              </h3>
            </div>

            <p className="mb-4 text-sm leading-7 text-slate-600">
              The restaurant wants more nearby customers, reservations,
              and calls.
            </p>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Campaign", "Search and relevant local options"],
                ["Targeting", "Restaurant's actual service area"],
                ["Assets", "Location, call, and sitelinks where appropriate"],
                ["Goal", "Calls, bookings, and visits"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-emerald-50 p-4">
                  <p className="text-xs font-bold text-emerald-700">{label}</p>
                  <p className="mt-1 text-sm font-semibold leading-6 text-slate-800">{value}</p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-700">
              <strong>Priority:</strong> Local intent, mobile users,
              accurate location information, and making it easy to
              contact or visit.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-700">
                <ShoppingBag size={22} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Scenario 3: Online Store
              </h3>
            </div>

            <p className="mb-4 text-sm leading-7 text-slate-600">
              The store sells physical products and wants online purchases.
            </p>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Campaign", "Shopping or Performance Max"],
                ["Data", "Merchant Center product feed"],
                ["Goal", "Purchase and revenue"],
                ["Measurement", "Purchase value and ROAS"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-purple-50 p-4">
                  <p className="text-xs font-bold text-purple-700">{label}</p>
                  <p className="mt-1 text-sm font-semibold leading-6 text-slate-800">{value}</p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-700">
              <strong>Priority:</strong> Accurate product information,
              competitive pricing, inventory, product imagery,
              purchase tracking, and profitability.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                <Video size={22} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Scenario 4: New Product Brand
              </h3>
            </div>

            <p className="mb-4 text-sm leading-7 text-slate-600">
              The brand wants to introduce a product that customers
              may not know about yet.
            </p>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Campaign", "Video, Display, or Demand Gen"],
                ["Creative", "Product demonstration and visuals"],
                ["Goal", "Awareness, interest, or later purchase"],
                ["Measurement", "Reach, engagement, and conversions"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-amber-50 p-4">
                  <p className="text-xs font-bold text-amber-700">{label}</p>
                  <p className="mt-1 text-sm font-semibold leading-6 text-slate-800">{value}</p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-700">
              <strong>Priority:</strong> Creative quality, product
              storytelling, audience relevance, and measuring the
              outcome beyond video views or impressions.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                <Smartphone size={22} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Scenario 5: Mobile App
              </h3>
            </div>

            <p className="mb-4 text-sm leading-7 text-slate-600">
              The app developer wants more downloads and users who
              continue using the app.
            </p>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Campaign", "App campaign"],
                ["Goal", "Installs or in-app actions"],
                ["Tracking", "Install and engagement events"],
                ["Optimization", "Focus on valuable user activity"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-sky-50 p-4">
                  <p className="text-xs font-bold text-sky-700">{label}</p>
                  <p className="mt-1 text-sm font-semibold leading-6 text-slate-800">{value}</p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-700">
              <strong>Priority:</strong> Install quality, app
              experience, engagement, and tracking actions that
              matter after the download.
            </p>
          </div>
        </div>
      </section>

      {/* GOOGLE ADS FEATURES */}
      <section id="features" className="scroll-mt-24">
        <SectionHeading
          icon={Settings2}
          eyebrow="Beyond Campaign Creation"
          title="Other Important Google Ads Features"
          description="Google Ads is more than creating campaigns and writing ads. These features help you manage, evaluate, protect, and improve advertising over time."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={BarChart3} title="Reports">
            Analyze campaigns, ad groups, keywords, search terms,
            audiences, devices, locations, costs, and conversion results.
          </InfoCard>

          <InfoCard icon={Search} title="Search Terms">
            Review searches that triggered your ads and identify
            valuable opportunities or irrelevant traffic.
          </InfoCard>

          <InfoCard icon={SlidersHorizontal} title="Recommendations">
            Google may provide suggestions for campaign improvements,
            bidding, keywords, assets, and other settings. Review
            before applying.
          </InfoCard>

          <InfoCard icon={Activity} title="Experiments">
            Test selected changes when experiments are available,
            helping compare campaign variations more systematically.
          </InfoCard>

          <InfoCard icon={ShieldCheck} title="Policy & Approval">
            Monitor ad and asset approval, policy restrictions,
            account issues, and eligibility.
          </InfoCard>

          <InfoCard icon={CircleDollarSign} title="Billing">
            Review payments, costs, transactions, billing settings,
            and account financial information.
          </InfoCard>

          <InfoCard icon={Users} title="Data Segments">
            Use eligible website or app interaction data to reach
            relevant previous visitors or users in supported
            campaign types.
          </InfoCard>

          <InfoCard icon={Sparkles} title="Asset Studio & Tools">
            Access available creative tools to help produce or
            improve advertising assets.
          </InfoCard>

          <InfoCard icon={Settings2} title="Account Settings">
            Manage account-level settings, access, notifications,
            tracking, and other configuration.
          </InfoCard>
        </div>

        <div className="mt-6">
          <TipBox>
            Google Ads evolves frequently. Some options may be renamed,
            moved, automated, unavailable for certain campaigns, or
            offered only to eligible accounts. Treat this guide as a
            conceptual and practical map; use the actual interface
            and official documentation when configuring a live campaign.
          </TipBox>
        </div>
      </section>

      {/* REALITY CHECK */}
      <section id="reality-check" className="scroll-mt-24">
        <SectionHeading
          icon={AlertTriangle}
          eyebrow="What Advertising Does Not Guarantee"
          title="The Reality Of Search Engine Marketing"
          description="SEM can be powerful, but understanding its limitations is just as important as learning its features."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {[
            {
              title: "You Can Lose Money",
              description:
                "Clicks cost money even when visitors do not buy. If your business economics or campaign setup is weak, you can spend without making a profit.",
            },
            {
              title: "A High Budget Is Not A Strategy",
              description:
                "Increasing budget does not fix poor targeting, irrelevant ads, bad offers, or weak landing pages.",
            },
            {
              title: "Google Automation Is Not Perfect",
              description:
                "Automation uses signals and goals you provide. Bad data or incorrect goals can result in poor decisions.",
            },
            {
              title: "Clicks Are Not Customers",
              description:
                "People may click out of curiosity, compare options, leave quickly, or never contact you.",
            },
            {
              title: "Competition Changes",
              description:
                "Auction costs and competitors can change. A campaign that performs well today may perform differently later.",
            },
            {
              title: "Not Every Business Needs Every Campaign",
              description:
                "Search, Display, Video, Shopping, and Performance Max are not interchangeable. Choose based on customer behaviour and business objectives.",
            },
            {
              title: "Tracking Can Mislead You",
              description:
                "Incorrect conversion tracking can make a poor campaign appear successful—or a successful one appear ineffective.",
            },
            {
              title: "You Still Need To Deliver",
              description:
                "Advertising creates opportunities. Product quality, service, fulfilment, customer support, and pricing still determine the customer experience.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-5"
            >
              <AlertTriangle size={19} className="mt-1 shrink-0 text-amber-600" />
              <div>
                <h3 className="font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-slate-900 bg-slate-900 p-6 sm:p-8">
          <h3 className="text-xl font-bold text-white sm:text-2xl">
            The Most Important Reality
          </h3>

          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
            Google Ads can bring a potential customer to your business.
            It cannot make an uncompetitive product profitable,
            turn a poor service into a good one, or guarantee that
            every click becomes a sale. Advertising works best when
            the business has a clear offer, a suitable market,
            reliable measurement, and a plan to convert the traffic
            it receives.
          </p>
        </div>
      </section>
<AdSlot />
      {/* GETTING STARTED */}
      <section id="getting-started" className="scroll-mt-24">
        <SectionHeading
          icon={Flag}
          eyebrow="Practical Starting Point"
          title="How To Start With Google Ads"
          description="A beginner should not try to master every campaign and setting on day one. Start with a clear business objective and learn the features that directly support it."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <MiniStep
            number="1"
            icon={Target}
            title="Define The Goal"
            description="Decide whether you need sales, qualified leads, calls, traffic, awareness, or app users."
          />

          <MiniStep
            number="2"
            icon={Search}
            title="Understand Demand"
            description="Find out what people search for and whether those searches have genuine commercial intent."
          />

          <MiniStep
            number="3"
            icon={Megaphone}
            title="Choose A Campaign"
            description="Select a campaign type based on the customer journey and the goal."
          />

          <MiniStep
            number="4"
            icon={Wallet}
            title="Set A Manageable Budget"
            description="Decide how much you can afford to test without risking money you cannot lose."
          />

          <MiniStep
            number="5"
            icon={Globe}
            title="Prepare The Landing Page"
            description="Make sure the page is relevant, trustworthy, mobile-friendly, and easy to act on."
          />

          <MiniStep
            number="6"
            icon={Activity}
            title="Track Conversions"
            description="Configure and test the measurement of enquiries, purchases, calls, or other outcomes."
          />

          <MiniStep
            number="7"
            icon={SearchCheck}
            title="Review Search Terms"
            description="Find irrelevant traffic and add appropriate exclusions."
          />

          <MiniStep
            number="8"
            icon={ChartNoAxesCombined}
            title="Evaluate Results"
            description="Look at actual leads, customers, costs, and profitability—not just clicks."
          />

          <MiniStep
            number="9"
            icon={RefreshCw}
            title="Improve Gradually"
            description="Make deliberate changes, observe results, and improve the campaign over time."
          />
        </div>
      </section>

      {/* FINAL SUMMARY */}
      <section id="sem-summary" className="scroll-mt-24">
        <SectionHeading
          icon={CheckCircle2}
          eyebrow="The Big Picture"
          title="SEM Is About Buying Relevant Opportunities"
          description="Search Engine Marketing is not simply paying Google to show an advertisement. It is the process of selecting the right audience and opportunity, building relevant ads, controlling costs, measuring results, and improving how advertising contributes to business outcomes."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Target,
              title: "Choose",
              description: "Decide which customers and searches matter.",
            },
            {
              icon: Megaphone,
              title: "Advertise",
              description: "Create campaigns and relevant messages.",
            },
            {
              icon: Activity,
              title: "Measure",
              description: "Track clicks, leads, sales, and costs.",
            },
            {
              icon: TrendingUp,
              title: "Improve",
              description: "Optimize based on real business results.",
            },
          ].map((item) => (
            <InfoCard key={item.title} icon={item.icon} title={item.title}>
              {item.description}
            </InfoCard>
          ))}
        </div>

        <div className="mt-8 rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-sky-100 p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wide text-blue-600">
                Continue Exploring Marketing
              </p>

              <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Understand The Complete Digital Marketing Picture
              </h3>

              <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
                Paid search can generate visibility, but it works alongside
                organic search, content, social media, email, and other
                marketing channels.
              </p>
            </div>

            <Link
              href="/marketing/what-is-digital-marketing"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700"
            >
              Explore Digital Marketing <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}