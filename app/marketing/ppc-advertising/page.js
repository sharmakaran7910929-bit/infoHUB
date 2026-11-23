
import Link from "next/link";
import {
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  MousePointerClick,
  Target,
  Search,
  Wallet,
  TrendingUp,
  BarChart3,
  Megaphone,
  Users,
  ShoppingCart,
  Globe,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Lightbulb,
  Clock,
  Zap,
  DollarSign,
  Layers,
  Settings,
  Eye,
  Smartphone,
  Building2,
  Calculator,
  ShieldCheck,
  CircleHelp,
  Repeat,
  Gauge,
  MapPin,
  HandCoins,
  Workflow,
  Play,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "PPC Advertising | How It Works, Costs, Bidding & ROI",
  description:
    "Learn how PPC advertising works, including ad auctions, keyword targeting, bidding, budgets, CPC, conversions, ROI, campaign setup, advantages, limitations, and real-world examples.",
};

function SectionHeading({ icon: Icon, title, subtitle, dark = false }) {
  return (
    <div className="mb-6">
      <div className="flex items-start gap-3">
        <div
          className={`mt-1 shrink-0 rounded-xl p-2.5 ${
            dark
              ? "bg-blue-500/15 text-blue-300"
              : "bg-blue-50 text-blue-600"
          }`}
        >
          <Icon size={22} />
        </div>

        <div>
          <h2
            className={`text-2xl font-bold tracking-tight md:text-3xl ${
              dark ? "text-white" : "text-gray-900"
            }`}
          >
            {title}
          </h2>

          {subtitle && (
            <p
              className={`mt-2 text-sm leading-7 md:text-base ${
                dark ? "text-gray-300" : "text-gray-600"
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon: Icon, title, children })  {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
        <Icon size={20} />
      </div>

      <h3 className="text-base font-bold text-gray-900">{title}</h3>

      <div className="mt-2 text-sm leading-7 text-gray-600">{children}</div>
    </div>
  );
}

function ExampleBox({ title = "Real-World Example", children })  {
  return (
    <div className="my-5 rounded-2xl border border-blue-200 bg-blue-50/70 p-5">
      <div className="mb-2 flex items-center gap-2 text-sm font-bold text-blue-800">
        <Lightbulb size={17} />
        {title}
      </div>

      <div className="text-sm leading-7 text-gray-700">{children}</div>
    </div>
  );
}

function Note({ children, type = "info" })  {
  const styles = {
    info: "border-blue-200 bg-blue-50 text-blue-900",
    warning: "border-amber-200 bg-amber-50 text-amber-900",
    success: "border-green-200 bg-green-50 text-green-900",
  };

  const icons = {
    info: Lightbulb,
    warning: AlertTriangle,
    success: CheckCircle2,
  };

  const Icon = icons[type] || icons.info;

  return (
    <div className={`my-5 flex gap-3 rounded-xl border p-4 ${styles[type] || styles.info}`}>
      <Icon size={19} className="mt-0.5 shrink-0" />
      <div className="text-sm leading-7">{children}</div>
    </div>
  );
}

function MiniFlow({ items }) {
  return (
    <div className="my-6 flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:justify-center sm:gap-3">
      {items.map((item, index) => (
        <div key={item} className="flex flex-1 items-center gap-2">
          <div className="flex min-h-[70px] flex-1 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 px-3 py-3 text-center text-sm font-bold text-blue-900">
            {item}
          </div>

          {index < items.length - 1 && (
            <>
              <ArrowRight
                className="hidden shrink-0 text-blue-400 sm:block"
                size={18}
              />
              <ArrowDown
                className="mx-auto shrink-0 text-blue-400 sm:hidden"
                size={18}
              />
            </>
          )}
        </div>
      ))}
    </div>)
}

function StatCard({ label, value, description }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
        {label}
      </p>

      <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>

      <p className="mt-1 text-sm text-gray-600">{description}</p>
    </div>
  );
}

function SearchAdExample() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center gap-2 text-xs text-gray-500">
        <Search size={15} />
        Search Advertisement Example
      </div>

      <div className="max-w-xl rounded-xl border border-gray-100 bg-gray-50 p-4">
        <div className="mb-2 text-xs text-gray-500">Sponsored</div>

        <p className="text-sm font-bold text-blue-700">
          Nova Mobile | Smartphones With Great Cameras
        </p>

        <p className="mt-1 text-xs text-green-700">
          www.novamobile.example/phones
        </p>

        <p className="mt-2 text-sm leading-6 text-gray-600">
          Explore smartphones with powerful cameras, long battery life and
          practical features. Compare models and find the right phone for
          your needs.
        </p>
      </div>

      <p className="mt-4 rounded-lg bg-gray-50 p-3 text-xs text-gray-500">
        Illustrative advertisement. This is not an actual sponsored search result.
      </p>
    </div>)
}

function PPCJourney() {
  const items = [
    {
      title: "Advertiser",
      detail: "Sets campaign goals and budget",
      icon: Building2,
    },
    {
      title: "Ad Auction",
      detail: "Competes for eligible placement",
      icon: Target,
    },
    {
      title: "Ad Display",
      detail: "Potential customer sees the ad",
      icon: Eye,
    },
    {
      title: "Click",
      detail: "Visitor enters the website",
      icon: MousePointerClick,
    },
    {
      title: "Business Outcome",
      detail: "Purchase, enquiry or no action",
      icon: ShoppingCart,
    },
  ];

  return (
    <div className="my-7 rounded-2xl border border-gray-200 bg-white p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch sm:justify-between">
        {items.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex flex-1 items-center gap-2"
            >
              <div className="flex flex-1 flex-col items-center rounded-xl bg-blue-50 px-3 py-4 text-center">
                <Icon size={24} className="mb-2 text-blue-600" />

                <p className="text-sm font-bold text-gray-900">
                  {item.title}
                </p>

                <p className="mt-1 text-xs leading-5 text-gray-600">
                  {item.detail}
                </p>
              </div>

              {index < items.length - 1 && (
                <>
                  <ArrowRight
                    size={17}
                    className="hidden shrink-0 text-blue-400 sm:block"
                  />
                  <ArrowDown
                    size={17}
                    className="mx-auto shrink-0 text-blue-400 sm:hidden"
                  />
                </>
              )}
            </div>
          );
        })}
      </div>

      <p className="text-xs leading-5 text-gray-500">
        A click does not guarantee a sale. The campaign only creates an
        opportunity to reach a potential customer.
      </p>
    </div>)
}

function BudgetDiagram() {
  return (
    <div className="my-6 rounded-2xl border border-gray-200 bg-white p-5">
      <h3 className="mb-4 text-sm font-bold text-gray-800">
        Illustrative Daily Advertising Budget
      </h3>

      <div className="flex h-10 overflow-hidden rounded-lg">
        <div className="flex w-[60%] items-center justify-center bg-blue-600 text-xs font-bold text-white">
          ₹600 Spent
        </div>

        <div className="flex w-[40%] items-center justify-center bg-blue-100 text-xs font-bold text-blue-900">
          ₹400 Remaining
        </div>
      </div>

      <div className="mt-3 flex justify-between gap-2 text-xs text-gray-500">
        <span>₹1,000 Planned Daily Budget</span>
        <span>Illustrative</span>
      </div>
    </div>)
}

function ProfitExample() {
  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="border-b border-gray-200 bg-gray-50 p-4">
        <h3 className="font-bold text-gray-900">
          PPC Profitability Example
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          Simplified smartphone sales calculation.
        </p>
      </div>

      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-gray-600">Advertising Spend</span>
          <span className="font-bold text-gray-900">₹5,000</span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-gray-600">Attributed Sales Revenue</span>
          <span className="font-bold text-gray-900">₹20,000</span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-gray-600">
            Product Cost & Other Expenses
          </span>
          <span className="font-bold text-gray-900">₹12,000</span>
        </div>

        <div className="rounded-xl bg-green-50 p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-bold text-green-800">
              Remaining Profit
            </span>
            <span className="text-xl font-bold text-green-700">₹3,000</span>
          </div>
        </div>
      </div>

      <p className="px-5 pb-5 text-xs leading-5 text-gray-500">
        ₹20,000 − ₹5,000 − ₹12,000 = ₹3,000. This simplified example
        does not include every possible business expense.
      </p>
    </div>)
}

function TOCItem({ href, icon: Icon, title }) {
  return (
    <Link
      href={href}
      className="group flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 transition hover:border-blue-300 hover:bg-blue-50"
    >
      <Icon size={18} className="mt-0.5 shrink-0 text-blue-600" />

      <span className="text-sm font-bold text-gray-800 group-hover:text-blue-700">
        {title}
      </span>

      <ArrowUpRight size={15} className="ml-auto shrink-0 text-gray-400" />
    </Link>)
}

export default function PPCAdvertisingPage() {
  const toc = [
    { id: "what-is-ppc", title: "What Is PPC Advertising?", icon: CircleHelp },
    { id: "how-ppc-works", title: "How PPC Advertising Works", icon: Workflow },
    { id: "ppc-auction", title: "How The PPC Ad Auction Works", icon: Target },
    { id: "types-of-ppc", title: "Types Of PPC Advertising", icon: Layers },
    { id: "keywords", title: "Keywords And Search Intent", icon: Search },
    { id: "bidding", title: "Bidding And Budget", icon: HandCoins },
    { id: "cost", title: "How Much PPC Costs", icon: Wallet },
    { id: "landing-page", title: "Landing Pages And Conversions", icon: Globe },
    { id: "metrics", title: "PPC Metrics You Should Understand", icon: BarChart3 },
    { id: "roi", title: "ROI And Profitability", icon: TrendingUp },
    { id: "targeting", title: "Targeting The Right Audience", icon: Users },
    { id: "campaign-setup", title: "How To Set Up A PPC Campaign", icon: Settings },
    { id: "campaign-example", title: "Practical PPC Campaign Example", icon: Megaphone },
    { id: "mistakes", title: "Common PPC Mistakes", icon: AlertTriangle },
    { id: "advantages", title: "Advantages And Limitations", icon: CheckCircle2 },
    { id: "ppc-vs-seo", title: "PPC Vs SEO", icon: Repeat },
    { id: "when-to-use", title: "When Should A Business Use PPC?", icon: Clock },
    { id: "reality", title: "The Reality Of PPC Advertising", icon: AlertTriangle },
    { id: "takeaway", title: "Key Takeaway", icon: Lightbulb },
  ];

  return (
    <main className="min-h-screen bg-white text-gray-800">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* HERO SECTION */}
        <section className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-blue-100 px-5 py-8 md:px-10 md:py-12">
          <div className="grid items-center gap-8 lg:grid-cols-2">

            {/* Hero Text */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
                <MousePointerClick size={15} />
                Digital Advertising
              </div>

              <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
                PPC Advertising
              </h1>

              <p className="mt-4 text-lg font-bold leading-8 text-gray-700">
                Pay For Visits. Compete For Attention. Turn Clicks Into Customers.
              </p>

              <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
                PPC advertising allows businesses to pay for advertising
                interactions, commonly clicks, to reach potential customers
                through search engines, websites, social media and other
                digital platforms. It can generate traffic quickly, but
                every click costs money—and a click alone does not
                guarantee a sale.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="#what-is-ppc"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                >
                  Understand PPC
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="#campaign-example"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-blue-800 transition hover:bg-blue-50"
                >
                  See A Campaign Example
                </Link>
              </div>
            </div>

            {/* Hero Diagram */}
            <div className="rounded-2xl border border-blue-200 bg-white/80 p-4 shadow-sm sm:p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="text-sm font-bold text-gray-800">
                  How PPC Creates A Customer Journey
                </p>

                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <Megaphone size={19} />
                </div>
              </div>

              <div className="space-y-2">

                <div className="rounded-xl border border-gray-200 bg-gray-50 p-3">
                  <div className="flex items-center gap-3">
                    <Search size={20} className="shrink-0 text-gray-500" />

                    <div>
                      <p className="text-xs text-gray-500">Customer Searches</p>
                      <p className="text-sm font-bold text-gray-800">
                        Best Camera Phone Under ₹25,000
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <ArrowDown size={18} className="text-blue-400" />
                </div>

                <div className="rounded-xl border border-blue-200 bg-blue-50 p-3">
                  <div className="flex items-center gap-3">
                    <Target size={20} className="shrink-0 text-blue-600" />

                    <div>
                      <p className="text-xs text-blue-600">Advertising Auction</p>
                      <p className="text-sm font-bold text-gray-800">
                        Businesses Compete To Show Ads
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <ArrowDown size={18} className="text-blue-400" />
                </div>

                <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3">
                  <div className="flex items-center gap-3">
                    <MousePointerClick size={20} className="shrink-0 text-indigo-600" />

                    <div>
                      <p className="text-xs text-indigo-600">Potential Customer Clicks</p>
                      <p className="text-sm font-bold text-gray-800">
                        Advertiser May Pay For The Click
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <ArrowDown size={18} className="text-blue-400" />
                </div>

                <div className="rounded-xl border border-green-200 bg-green-50 p-3">
                  <div className="flex items-center gap-3">
                    <ShoppingCart size={20} className="shrink-0 text-green-600" />

                    <div>
                      <p className="text-xs text-green-700">Business Outcome</p>
                      <p className="text-sm font-bold text-gray-800">
                        Purchase, Enquiry, Signup—or No Conversion
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-xs leading-5 text-gray-500">
                PPC buys an opportunity to reach potential customers—not guaranteed customers.
              </p>
            </div>

          </div>
        </section>

        {/* WHAT YOU WILL UNDERSTAND */}
<section className="hidden sm:block mt-8">
  <div className="mb-4">
    <h2 className="text-xl font-bold text-gray-900">
      What You Will Understand
    </h2>

    <p className="mt-2 text-sm leading-6 text-gray-600">
      Explore the important parts of PPC advertising and how they
      connect in real business situations.
    </p>
  </div>

  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    {toc.map((item) => (
      <TOCItem
        key={item.id}
        href={`#${item.id}`}
        icon={item.icon}
        title={item.title}
      />
    ))}
  </div>
</section>

        {/* 1. WHAT IS PPC */}
        <section id="what-is-ppc" className="scroll-mt-24 mt-14">
          <SectionHeading
            icon={MousePointerClick}
            title="What Is PPC Advertising?"
            subtitle="A way for businesses to pay to attract potential customers through digital advertising."
          />

          <p className="text-sm leading-7 text-gray-700">
            <strong>PPC (Pay-Per-Click)</strong> is an online advertising
            model in which advertisers pay a fee when someone clicks on
            their advertisement, in campaigns using click-based billing.
            Instead of waiting for customers to discover a business
            naturally, advertisers can pay to place their ads in front of
            people who may be interested in a product, service or solution.
          </p>

          <p className="mt-4 text-sm leading-7 text-gray-700">
            PPC is commonly associated with search engines, but it is also
            used in social media, websites, shopping platforms and other
            digital advertising environments. Not every digital campaign
            uses click-based billing. Platforms may offer other pricing
            models depending on the campaign objective and ad format.
          </p>

          <ExampleBox>
            Someone searches for <strong>&quot;buy 5G phone with good camera&quot;</strong>.
            Nova Mobile wants to reach that person and runs a paid
            search campaign. Its advertisement may appear alongside
            organic search results. If the person clicks the ad, Nova
            Mobile may be charged for that click under its campaign
            pricing model.
          </ExampleBox>

          <SearchAdExample />

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <InfoCard icon={Zap} title="Paid Visibility">
              PPC can put a business in front of relevant audiences
              without waiting for its organic search ranking to improve.
            </InfoCard>

            <InfoCard icon={DollarSign} title="Paid Interactions">
              Advertising spend can increase with clicks or other billable
              interactions, depending on the campaign pricing model.
            </InfoCard>
          </div>
        </section>
<AdSlot />
        {/* 2. HOW PPC WORKS */}
        <section id="how-ppc-works" className="scroll-mt-24 mt-14">
          <SectionHeading
            icon={Workflow}
            title="How PPC Advertising Works"
            subtitle="The journey from creating an advertisement to measuring whether it generated business."
          />

          <PPCJourney />

          <div className="space-y-4 text-sm leading-7 text-gray-700">
            <p>
              <strong>1. The Advertiser Creates A Campaign.</strong>{" "}
              A business chooses what it wants to promote, who it wants
              to reach, where ads should appear and how much it plans to spend.
            </p>

            <p>
              <strong>2. The Advertiser Selects Targeting.</strong>{" "}
              Targeting may include keywords, locations, devices,
              audiences, interests, demographics or other criteria
              depending on the platform.
            </p>

            <p>
              <strong>3. The Platform Determines Ad Eligibility.</strong>{" "}
              When an advertising opportunity becomes available, eligible
              ads may enter an auction or ad-selection process.
            </p>

            <p>
              <strong>4. The Potential Customer Sees The Ad.</strong>{" "}
              A person may notice the ad, ignore it or choose to click it.
            </p>

            <p>
              <strong>5. A Click Takes The Person To A Destination.</strong>{" "}
              This may be a website, product page, landing page, app
              or another destination.
            </p>

            <p>
              <strong>6. The Business Measures The Result.</strong>{" "}
              The visit might become a purchase, enquiry, call,
              download, signup or nothing at all. The advertiser
              evaluates the result against its costs.
            </p>
          </div>

          <Note type="warning">
            A campaign can generate thousands of clicks and still fail.
            If those visitors do not become customers, the business
            may simply be paying to attract traffic that does not
            generate enough value.
          </Note>
        </section>

        {/* 3. PPC AUCTION */}
        <section id="ppc-auction" className="scroll-mt-24 mt-14">
          <SectionHeading
            icon={Target}
            title="How The PPC Ad Auction Works"
            subtitle="Why two businesses can bid for the same search without automatically getting the same ad position."
          />

          <p className="text-sm leading-7 text-gray-700">
            When a user performs a search or an advertising opportunity
            becomes available, platforms may run an auction to determine
            which ads are eligible to appear and how they are ordered.
            A bid is an important input, but platforms may also consider
            ad relevance, quality, expected performance, competition,
            context and other factors.
          </p>

          <div className="my-6 rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="mb-4 text-base font-bold text-gray-900">
              An Illustrative Ad Auction
            </h3>

            <div className="space-y-3">
              {[
                {
                  name: "Nova Mobile",
                  bid: "₹25",
                  quality: "High Ad Relevance",
                },
                {
                  name: "Phone World",
                  bid: "₹35",
                  quality: "Medium Ad Relevance",
                },
                {
                  name: "Smart Deals",
                  bid: "₹20",
                  quality: "High Ad Relevance",
                },
              ].map((item, index) => (
                <div
                  key={item.name}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-200 bg-gray-50 p-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                      {index + 1}
                    </div>

                    <div>
                      <p className="text-sm font-bold text-gray-800">
                        {item.name}
                      </p>

                      <p className="text-xs text-gray-500">{item.quality}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-gray-500">Illustrative Bid</p>
                    <p className="font-bold text-gray-900">{item.bid}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs leading-5 text-gray-500">
              Simplified illustration only. Actual ad auctions use
              platform-specific systems; bids and ad relevance alone
              do not determine placement.
            </p>
          </div>

          <h3 className="mt-6 text-lg font-bold text-gray-900">
            Why The Highest Bid Does Not Always Win
          </h3>

          <p className="mt-3 text-sm leading-7 text-gray-700">
            Advertising platforms aim to show useful advertisements while
            also generating revenue. An ad that is relevant, useful and
            likely to satisfy the user may be competitive even if another
            advertiser bids more. Ad quality, landing page experience,
            expected click behavior, auction context and other signals
            can influence outcomes.
          </p>

          <ExampleBox>
            Phone World bids ₹35, while Nova Mobile bids ₹25.
            However, Nova Mobile has a highly relevant ad and a useful
            page matching the customer&apos;s search. Depending on the
            platform&apos;s auction system, Nova Mobile could still
            achieve a competitive placement. The higher bid alone
            does not guarantee the best position.
          </ExampleBox>
        </section>

        {/* 4. TYPES OF PPC */}
        <section id="types-of-ppc" className="scroll-mt-24 mt-14">
          <SectionHeading
            icon={Layers}
            title="Types Of PPC Advertising"
            subtitle="PPC is not limited to text ads in search results. Different formats serve different business objectives."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Search} title="Search Advertising">
              Text ads shown in search results when people search for
              relevant products, services or information. Useful for
              reaching people actively looking for something.
            </InfoCard>

            <InfoCard icon={ShoppingCart} title="Shopping Advertising">
              Product-focused ads that can display product images,
              pricing and merchant details. Often used by ecommerce
              businesses to attract potential buyers.
            </InfoCard>

            <InfoCard icon={Globe} title="Display Advertising">
              Visual advertisements displayed across websites, apps and
              eligible advertising placements. Useful for awareness and
              remarketing, though the audience may not be actively
              searching to buy.
            </InfoCard>

            <InfoCard icon={Smartphone} title="Social Media Advertising">
              Ads delivered on social platforms, often using audience,
              interest, behavior, location and content-based targeting.
            </InfoCard>

            <InfoCard icon={Play} title="Video Advertising">
              Video ads shown on video platforms and other video
              placements. Useful for demonstrating products, building
              awareness and communicating visually.
            </InfoCard>

            <InfoCard icon={MapPin} title="Local Advertising">
              Campaigns designed to reach people in specific geographic
              areas. Useful for businesses that serve customers in a
              city, neighborhood or service region.
            </InfoCard>
          </div>

          <Note>
            These formats can use different billing methods. Search,
            display, video, shopping and social advertising are campaign
            types—not all necessarily billed only per click.
          </Note>
        </section>
<AdSlot />
        {/* 5. KEYWORDS */}
        <section id="keywords" className="scroll-mt-24 mt-14">
          <SectionHeading
            icon={Search}
            title="Keywords And Search Intent"
            subtitle="Choosing what people search for is one of the most important decisions in search-based PPC."
          />

          <p className="text-sm leading-7 text-gray-700">
            Keywords help advertisers connect campaigns with searches
            relevant to their products and services. But choosing a
            keyword only because it receives many searches can be
            a costly mistake. Advertisers need to understand what
            the person is trying to achieve.
          </p>

          <div className="my-6 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 font-bold text-gray-800">Search Query</th>
                  <th className="p-3 font-bold text-gray-800">Intent</th>
                  <th className="p-3 font-bold text-gray-800">PPC Opportunity</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="p-3 text-gray-700">What Is Smartphone RAM?</td>
                  <td className="p-3 text-blue-700">Informational</td>
                  <td className="p-3 text-gray-600">
                    May suit educational or awareness campaigns
                  </td>
                </tr>

                <tr>
                  <td className="p-3 text-gray-700">
                    Best Camera Phone Under ₹25,000
                  </td>
                  <td className="p-3 text-blue-700">Commercial Investigation</td>
                  <td className="p-3 text-gray-600">
                    May suit comparisons or product promotions
                  </td>
                </tr>

                <tr>
                  <td className="p-3 text-gray-700">Buy Nova Mobile X5</td>
                  <td className="p-3 text-blue-700">Transactional</td>
                  <td className="p-3 text-gray-600">
                    May suit purchase-focused campaigns
                  </td>
                </tr>

                <tr>
                  <td className="p-3 text-gray-700">
                    Nova Mobile Official Website
                  </td>
                  <td className="p-3 text-blue-700">Navigational</td>
                  <td className="p-3 text-gray-600">
                    May help capture branded searches
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="mt-6 text-lg font-bold text-gray-900">
            Understanding Keyword Match Types
          </h3>

          <p className="mt-3 text-sm leading-7 text-gray-700">
            Match types help control how closely a search query must
            relate to an advertiser&apos;s keyword before an ad can be
            eligible to show. Platforms have changed how match types
            work over time, and matching can include meaning-related
            queries rather than only exact wording.
          </p>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <InfoCard icon={CheckCircle2} title="Exact Match">
              Gives more control over closely related searches. Despite
              its name, it can still match searches with the same
              meaning or intent.
            </InfoCard>

            <InfoCard icon={Repeat} title="Phrase Match">
              Can reach searches that include the meaning of a keyword
              phrase, including variations before or after it.
            </InfoCard>

            <InfoCard icon={Globe} title="Broad Match">
              Can reach a wider range of related searches. It offers
              reach but may require monitoring and conversion data
              to avoid irrelevant traffic.
            </InfoCard>
          </div>

          <h3 className="mt-6 text-lg font-bold text-gray-900">
            Negative Keywords
          </h3>

          <p className="mt-3 text-sm leading-7 text-gray-700">
            Negative keywords help prevent ads from appearing for
            unwanted searches. They are particularly important when
            campaigns begin attracting clicks from people who are
            not potential customers.
          </p>

          <ExampleBox>
            Nova Mobile is promoting smartphones for sale. Its ads
            are repeatedly appearing for searches about free phone
            wallpaper, phone repair manuals and used phone donations.
            Depending on the campaign, it could add appropriate
            negative keywords to reduce irrelevant traffic and
            wasted spend.
          </ExampleBox>
        </section>

        {/* 6. BIDDING */}
        <section id="bidding" className="scroll-mt-24 mt-14">
          <SectionHeading
            icon={HandCoins}
            title="Bidding And Budget"
            subtitle="How much an advertiser is willing to spend, and what the platform is trying to achieve."
          />

          <p className="text-sm leading-7 text-gray-700">
            A bid is the amount or bidding signal an advertiser is
            willing to use for a particular advertising opportunity,
            depending on the bidding strategy. A budget is the spending
            control that helps limit campaign expenditure over time.
            They are related, but they are not the same thing.
          </p>

          <div className="my-6 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Target} title="Bid">
              Influences how competitive the campaign is for an
              advertising opportunity. It may be set manually or
              managed by an automated bidding strategy.
            </InfoCard>

            <InfoCard icon={Wallet} title="Budget">
              Controls how much the advertiser plans to allocate
              to a campaign. It helps control exposure to
              advertising costs.
            </InfoCard>
          </div>

          <ExampleBox>
            Nova Mobile sets a daily campaign budget of ₹1,000 and
            uses a bidding strategy designed to attract relevant
            website visits. Its bid settings and budget work together,
            but the daily budget is not a promise that every click
            will cost the same or that the campaign will spend
            exactly ₹1,000 every day.
          </ExampleBox>

          <BudgetDiagram />

          <h3 className="mt-6 text-lg font-bold text-gray-900">
            Common PPC Bidding Strategies
          </h3>

          <div className="mt-4 space-y-3">
            <div className="rounded-xl border border-gray-200 p-4">
              <p className="font-bold text-gray-900">Manual CPC</p>
              <p className="mt-1 text-sm leading-6 text-gray-600">
                The advertiser controls bids manually for eligible
                placements, depending on the platform and campaign settings.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-4">
              <p className="font-bold text-gray-900">Maximize Clicks</p>
              <p className="mt-1 text-sm leading-6 text-gray-600">
                Automated bidding aimed at generating as many clicks
                as possible within campaign constraints. More clicks
                do not necessarily mean more profitable customers.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-4">
              <p className="font-bold text-gray-900">Maximize Conversions</p>
              <p className="mt-1 text-sm leading-6 text-gray-600">
                Attempts to generate more conversions using the
                campaign&apos;s budget and available signals. Results
                depend on tracking, campaign data and market conditions.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-4">
              <p className="font-bold text-gray-900">Target CPA</p>
              <p className="mt-1 text-sm leading-6 text-gray-600">
                Aims to achieve conversions around a target average
                cost per acquisition. It does not guarantee every
                conversion will cost exactly the target amount.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-4">
              <p className="font-bold text-gray-900">Target ROAS</p>
              <p className="mt-1 text-sm leading-6 text-gray-600">
                Aims to achieve a target return on advertising spend
                based on conversion value data. It needs meaningful
                value tracking to guide optimization.
              </p>
            </div>
          </div>
        </section>

        {/* 7. COST */}
        <section id="cost" className="scroll-mt-24 mt-14">
          <SectionHeading
            icon={Wallet}
            title="How Much PPC Advertising Costs"
            subtitle="PPC does not have one fixed price. Costs vary depending on the market, competition, audience and campaign."
          />

          <p className="text-sm leading-7 text-gray-700">
            The cost of PPC depends on factors such as the industry,
            keyword, location, audience, platform, competition, ad
            quality, time and campaign strategy. Advertisers in
            competitive industries may pay substantially more for a
            click than advertisers in less competitive markets.
          </p>

          <div className="my-6 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={TrendingUp} title="Competition">
              More advertisers competing for the same audience or
              keyword can increase advertising costs.
            </InfoCard>

            <InfoCard icon={Search} title="Search Demand">
              High-intent or commercially valuable searches may
              attract more advertiser competition.
            </InfoCard>

            <InfoCard icon={ShieldCheck} title="Ad Quality And Relevance">
              Better relevance and landing page experiences may
              improve campaign efficiency and auction competitiveness.
            </InfoCard>

            <InfoCard icon={MapPin} title="Location">
              Targeting different regions can change demand,
              competition, purchasing behavior and cost.
            </InfoCard>
          </div>

          <h3 className="mt-6 text-lg font-bold text-gray-900">
            Example Of PPC Click Costs
          </h3>

          <p className="mt-3 text-sm leading-7 text-gray-700">
            Suppose Nova Mobile runs a campaign with an average cost
            of ₹12 per click. These figures are hypothetical and
            are not actual keyword market prices.
          </p>

          <div className="my-5 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[400px] text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 font-bold text-gray-800">Clicks</th>
                  <th className="p-3 font-bold text-gray-800">Average CPC</th>
                  <th className="p-3 font-bold text-gray-800">Total Cost</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="p-3">100</td>
                  <td className="p-3">₹12</td>
                  <td className="p-3 font-bold">₹1,200</td>
                </tr>

                <tr>
                  <td className="p-3">500</td>
                  <td className="p-3">₹12</td>
                  <td className="p-3 font-bold">₹6,000</td>
                </tr>

                <tr>
                  <td className="p-3">1,000</td>
                  <td className="p-3">₹12</td>
                  <td className="p-3 font-bold">₹12,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Note type="warning">
            The cost per click can fluctuate. A budget is not a
            fixed price list of clicks, and advertisers should
            regularly monitor actual campaign spending.
          </Note>
        </section>
<AdSlot />
        {/* 8. LANDING PAGE */}
        <section id="landing-page" className="scroll-mt-24 mt-14">
          <SectionHeading
            icon={Globe}
            title="Landing Pages And Conversions"
            subtitle="The ad gets attention, but the page that follows often determines whether that attention becomes business."
          />

          <p className="text-sm leading-7 text-gray-700">
            A landing page is the page a visitor reaches after clicking
            an ad. It should directly support the promise made in the
            advertisement. If the ad promotes a particular smartphone,
            sending users to an unrelated homepage with no clear path
            to that phone can create friction and reduce conversions.
          </p>

          <MiniFlow
            items={[
              "Relevant Ad",
              "Clear Landing Page",
              "Easy Action",
              "Conversion",
            ]}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon={CheckCircle2} title="A Good Landing Page">
              Matches the ad message, loads quickly, explains the
              offer clearly, builds trust and makes the next step easy.
            </InfoCard>

            <InfoCard icon={XCircle} title="A Poor Landing Page">
              Is slow, confusing, unrelated to the ad, difficult
              to use on mobile, or makes customers work to find
              the advertised product.
            </InfoCard>
          </div>

          <ExampleBox>
            A customer clicks Nova Mobile&apos;s ad for a phone with a
            powerful camera under ₹25,000. The landing page immediately
            shows the relevant phones, their prices, camera details,
            availability and purchase option. The visitor can make
            a decision without searching the entire website.
          </ExampleBox>

          <h3 className="mt-6 text-lg font-bold text-gray-900">
            What Is A PPC Conversion?
          </h3>

          <p className="mt-3 text-sm leading-7 text-gray-700">
            A conversion is a desired action that a business wants
            a visitor to complete. It could be a sale, form submission,
            phone call, app installation, subscription, appointment
            or another measurable outcome. A campaign&apos;s conversion
            goal should reflect what matters to the business.
          </p>
        </section>

        {/* 9. PPC METRICS */}
        <section id="metrics" className="scroll-mt-24 mt-14">
          <SectionHeading
            icon={BarChart3}
            title="PPC Metrics You Should Understand"
            subtitle="Campaign data helps businesses determine whether their advertising is attracting attention, generating customers and producing value."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Eye} title="Impressions">
              The number of times an ad is displayed. Impressions
              indicate visibility, not necessarily interest or sales.
            </InfoCard>

            <InfoCard icon={MousePointerClick} title="Clicks">
              The number of recorded clicks on an advertisement.
              Clicks indicate interaction, but not necessarily
              meaningful visits or customers.
            </InfoCard>

            <InfoCard icon={Calculator} title="CTR">
              Click-through rate measures the proportion of
              impressions that resulted in clicks.
            </InfoCard>

            <InfoCard icon={DollarSign} title="CPC">
              Cost per click indicates how much the advertiser
              pays on average for each click in a click-based campaign.
            </InfoCard>

            <InfoCard icon={ShoppingCart} title="Conversions">
              The number of tracked desired actions, such as
              purchases, leads or signups.
            </InfoCard>

            <InfoCard icon={TrendingUp} title="Conversion Rate">
              The proportion of measured ad interactions or visits
              that resulted in a conversion, based on the platform&apos;s
              calculation method.
            </InfoCard>

            <InfoCard icon={Wallet} title="CPA">
              Cost per acquisition or action measures the average
              cost to generate a tracked conversion.
            </InfoCard>

            <InfoCard icon={BarChart3} title="ROAS">
              Return on ad spend compares revenue attributed to
              advertising with the advertising cost.
            </InfoCard>

            <InfoCard icon={Gauge} title="Quality">
              Ad and landing page quality signals can help
              advertisers understand relevance and improve
              campaign performance.
            </InfoCard>
          </div>

          <h3 className="mt-8 text-lg font-bold text-gray-900">
            Click-Through Rate (CTR)
          </h3>

          <p className="mt-3 text-sm leading-7 text-gray-700">
            CTR measures how frequently people click an ad after
            it is shown. A higher CTR may indicate that the ad
            is relevant or attractive to the audience, but it
            does not guarantee sales.
          </p>

          <div className="my-5 rounded-2xl border border-gray-200 bg-gray-50 p-5">
            <p className="text-sm font-bold text-gray-800">CTR Formula</p>

            <div className="my-3 rounded-xl bg-white p-4 text-center text-lg font-bold text-blue-700">
              CTR = (Clicks ÷ Impressions) × 100
            </div>

            <ExampleBox title="CTR Calculation">
              If an ad receives 100 clicks from 5,000 impressions:
              <br />
              (100 ÷ 5,000) × 100 = <strong>2% CTR</strong>
            </ExampleBox>
          </div>

          <h3 className="mt-6 text-lg font-bold text-gray-900">
            Cost Per Click (CPC)
          </h3>

          <div className="my-5 rounded-2xl border border-gray-200 bg-gray-50 p-5">
            <p className="text-sm font-bold text-gray-800">
              Average CPC Formula
            </p>

            <div className="my-3 rounded-xl bg-white p-4 text-center text-lg font-bold text-blue-700">
              Average CPC = Total Click Cost ÷ Clicks
            </div>

            <ExampleBox title="CPC Calculation">
              Nova Mobile spends ₹1,200 and receives 100 clicks.
              <br />
              ₹1,200 ÷ 100 = <strong>₹12 Average CPC</strong>
            </ExampleBox>
          </div>

          <h3 className="mt-6 text-lg font-bold text-gray-900">
            Cost Per Acquisition (CPA)
          </h3>

          <div className="my-5 rounded-2xl border border-gray-200 bg-gray-50 p-5">
            <div className="my-3 rounded-xl bg-white p-4 text-center text-lg font-bold text-blue-700">
              CPA = Advertising Cost ÷ Conversions
            </div>

            <ExampleBox title="CPA Calculation">
              If Nova Mobile spends ₹6,000 and generates 20 purchases:
              <br />
              ₹6,000 ÷ 20 = <strong>₹300 Per Purchase</strong>
            </ExampleBox>
          </div>
        </section>

        {/* 10. ROI */}
        <section id="roi" className="scroll-mt-24 mt-14">
          <SectionHeading
            icon={TrendingUp}
            title="ROI And PPC Profitability"
            subtitle="Revenue from advertising is not the same as profit."
          />

          <p className="text-sm leading-7 text-gray-700">
            A business must evaluate advertising against the costs
            of the product or service, operating expenses, discounts,
            shipping, taxes and other relevant costs. A campaign
            that generates high revenue can still lose money if
            the cost of generating that revenue is too high.
          </p>

          <ProfitExample />

          <h3 className="mt-6 text-lg font-bold text-gray-900">
            ROAS Vs ROI
          </h3>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={BarChart3} title="ROAS">
              Measures attributed advertising revenue against
              advertising spend. In the example above, ₹20,000
              in attributed revenue divided by ₹5,000 in ad spend
              equals <strong>4× ROAS</strong>.
            </InfoCard>

            <InfoCard icon={Calculator} title="ROI">
              Evaluates profit relative to the investment, using
              the costs and returns included in the calculation.
              It gives a broader picture of financial performance.
            </InfoCard>
          </div>

          <Note type="warning">
            A 4× ROAS does not automatically mean a business earns
            a 4× profit. ROAS excludes many costs unless they
            are specifically included in the calculation.
          </Note>
        </section>
<AdSlot />
        {/* 11. TARGETING */}
        <section id="targeting" className="scroll-mt-24 mt-14">
          <SectionHeading
            icon={Users}
            title="Targeting The Right Audience"
            subtitle="Showing ads to the wrong people can waste budget even when the advertising itself is good."
          />

          <p className="text-sm leading-7 text-gray-700">
            Targeting determines which users may be eligible to see
            an ad. Depending on the platform, advertisers may target
            users based on their location, searches, interests,
            demographics, device, behavior, audiences or other signals.
          </p>

          <div className="my-6 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={MapPin} title="Location Targeting">
              A local business can limit ads to locations where
              it can actually serve customers.
            </InfoCard>

            <InfoCard icon={Smartphone} title="Device Targeting">
              Campaigns may adjust their targeting or experience
              based on desktop, mobile or other devices.
            </InfoCard>

            <InfoCard icon={Search} title="Keyword Targeting">
              Search campaigns can focus on relevant queries
              that reflect what potential customers are looking for.
            </InfoCard>

            <InfoCard icon={Repeat} title="Audience Targeting">
              Advertisers may reach audience segments based on
              available platform signals, interests, behaviors
              or previous interactions.
            </InfoCard>
          </div>

          <ExampleBox>
            A mobile phone shop in Chandigarh does not necessarily
            benefit from paying for clicks from people in locations
            where it cannot deliver or provide service. Proper
            geographic targeting can help focus the campaign on
            commercially relevant areas.
          </ExampleBox>
        </section>

        {/* 12. CAMPAIGN SETUP */}
        <section id="campaign-setup" className="scroll-mt-24 mt-14">
          <SectionHeading
            icon={Settings}
            title="How To Set Up A PPC Campaign"
            subtitle="A practical workflow for launching a campaign with a clear purpose and controlled spending."
          />

          <div className="space-y-4">
            {[
              {
                title: "1. Define The Business Goal",
                desc: "Decide what the campaign should achieve: purchases, enquiries, calls, bookings, downloads or awareness.",
              },
              {
                title: "2. Identify The Target Customer",
                desc: "Understand who is likely to need the product, where they are located and what problem they are trying to solve.",
              },
              {
                title: "3. Research Keywords And Intent",
                desc: "Find relevant searches, evaluate their intent, estimate competition and identify unwanted searches.",
              },
              {
                title: "4. Choose The Campaign Type",
                desc: "Select the ad format and platform that best match the goal, audience and product.",
              },
              {
                title: "5. Set Budget And Bidding",
                desc: "Decide how much you can afford to spend, how bidding will be managed and what results would justify that cost.",
              },
              {
                title: "6. Create Relevant Ads",
                desc: "Write clear ad messages that match the customer's search, need or interest. Make the offer and next step understandable.",
              },
              {
                title: "7. Build The Landing Page",
                desc: "Send visitors to a relevant, fast, mobile-friendly destination that supports the advertisement and makes action easy.",
              },
              {
                title: "8. Configure Conversion Tracking",
                desc: "Measure meaningful actions such as purchases, leads, calls or signups. Check that the tracking actually works.",
              },
              {
                title: "9. Launch And Monitor",
                desc: "Review search terms, clicks, costs, conversions, location, devices, campaign settings and the quality of traffic.",
              },
              {
                title: "10. Improve Based On Data",
                desc: "Adjust ads, targeting, bids, keywords and landing pages. Stop or reduce spending on areas that consistently produce poor results.",
              },
            ].map((step) => (
              <div
                key={step.title}
                className="rounded-2xl border border-gray-200 bg-white p-5"
              >
                <h3 className="font-bold text-gray-900">{step.title}</h3>

                <p className="mt-2 text-sm leading-7 text-gray-600">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 13. CAMPAIGN EXAMPLE */}
        <section id="campaign-example" className="scroll-mt-24 mt-14">
          <SectionHeading
            icon={Megaphone}
            title="A Practical PPC Campaign Example"
            subtitle="Follow a fictional smartphone business to see how the decisions work together."
          />

          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
            <div className="border-b border-gray-200 bg-gradient-to-r from-blue-50 to-white p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                  <Smartphone size={24} />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-blue-700">
                    Fictional Business
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">
                    Nova Mobile
                  </h3>
                </div>
              </div>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                Nova Mobile wants to sell a smartphone priced at ₹22,000.
                It decides to run a search campaign for people actively
                looking for a camera-focused smartphone.
              </p>
            </div>

            <div className="space-y-4 p-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
                  Campaign Goal
                </p>

                <p className="mt-1 font-bold text-gray-900">
                  Generate Smartphone Purchases
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
                  Target Search
                </p>

                <p className="mt-1 font-bold text-gray-900">
                  Best Camera Phone Under ₹25,000
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
                  Advertising Budget
                </p>

                <p className="mt-1 font-bold text-gray-900">
                  ₹1,000 Per Day (Planned)
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
                  Ad Message
                </p>

                <p className="mt-1 text-sm leading-6 text-gray-700">
                  Camera-focused smartphone with detailed
                  specifications, competitive pricing and easy online purchase.
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
                  Landing Page
                </p>

                <p className="mt-1 text-sm leading-6 text-gray-700">
                  A page showing the relevant phone, price, camera
                  information, warranty details, availability and
                  purchase button.
                </p>
              </div>
            </div>
          </div>

          <h3 className="mt-8 text-lg font-bold text-gray-900">
            What Happened After The Campaign Ran?
          </h3>

          <div className="my-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="Impressions"
              value="10,000"
              description="Ads displayed"
            />

            <StatCard
              label="Clicks"
              value="500"
              description="People clicked the ad"
            />

            <StatCard
              label="Spend"
              value="₹6,000"
              description="Actual illustrative spend"
            />

            <StatCard
              label="Purchases"
              value="15"
              description="Tracked sales"
            />
          </div>

          <div className="my-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <StatCard
              label="CTR"
              value="5%"
              description="500 ÷ 10,000 × 100"
            />

            <StatCard
              label="Average CPC"
              value="₹12"
              description="₹6,000 ÷ 500 clicks"
            />

            <StatCard
              label="CPA"
              value="₹400"
              description="₹6,000 ÷ 15 purchases"
            />
          </div>

          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
            <h3 className="font-bold text-gray-900">Campaign Outcome</h3>

            <div className="mt-3 space-y-2 text-sm leading-7 text-gray-700">
              <p>15 tracked purchases × ₹22,000 = ₹3,30,000 attributed sales.</p>

              <p>₹3,30,000 ÷ ₹6,000 = 55× attributed ROAS.</p>
            </div>

            <Note type="success">
              The campaign appears strong based on attributed revenue.
              However, Nova Mobile must still calculate product
              margins, delivery, returns, discounts, operating costs
              and whether these customers would have purchased
              without advertising.
            </Note>
          </div>

          <h3 className="mt-6 text-lg font-bold text-gray-900">
            What If The Campaign Generated Clicks But No Purchases?
          </h3>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <InfoCard icon={Search} title="Wrong Search Intent">
              Visitors may have been researching camera technology
              rather than looking to buy a phone.
            </InfoCard>

            <InfoCard icon={Wallet} title="Price Mismatch">
              Customers may click because the ad looks interesting
              but leave after seeing a price that is above their budget.
            </InfoCard>

            <InfoCard icon={Globe} title="Poor Landing Page">
              A slow, confusing or irrelevant page may prevent
              interested customers from completing the purchase.
            </InfoCard>

            <InfoCard icon={ShieldCheck} title="Trust Problems">
              Missing warranty details, unclear return policy,
              weak payment options or an unfamiliar brand can
              reduce purchase confidence.
            </InfoCard>
          </div>

          <p className="mt-5 text-sm leading-7 text-gray-700">
            The solution is not automatically to increase the budget.
            Nova Mobile should identify where customers are leaving,
            improve the campaign and website, and determine whether
            the product and offer are competitive.
          </p>
        </section>
<AdSlot />
        {/* 14. MISTAKES */}
        <section id="mistakes" className="scroll-mt-24 mt-14">
          <SectionHeading
            icon={AlertTriangle}
            title="Common PPC Advertising Mistakes"
            subtitle="A campaign can lose money because of poor decisions before, during or after it is launched."
          />

          <div className="space-y-3">
            {[
              {
                title: "Targeting Too Many Irrelevant Keywords",
                desc: "Broad targeting without monitoring can attract people who are not potential buyers.",
              },
              {
                title: "Optimizing For Clicks Instead Of Business Results",
                desc: "A high click count can look impressive while purchases, leads or revenue remain low.",
              },
              {
                title: "Ignoring Conversion Tracking",
                desc: "Without accurate measurement, advertisers may not know which campaigns produce meaningful outcomes.",
              },
              {
                title: "Sending Visitors To The Wrong Page",
                desc: "The landing page may not match the ad's offer or the visitor's expectations.",
              },
              {
                title: "Spending Without A Budget Plan",
                desc: "Uncontrolled campaign spending can become financially risky, especially when margins are low.",
              },
              {
                title: "Never Reviewing Search Terms",
                desc: "Unwanted queries can continue consuming budget if advertisers do not identify and exclude them.",
              },
              {
                title: "Expecting Instant Profit",
                desc: "A new campaign may need testing and improvement. Early performance is not a guarantee of future results.",
              },
              {
                title: "Blindly Trusting Automated Campaigns",
                desc: "Automation works with available signals, goals and constraints. Poor tracking or unrealistic targets can lead to poor outcomes.",
              },
              {
                title: "Ignoring Mobile Experience",
                desc: "Many ad visitors use phones. Difficult navigation, slow loading or broken checkout can waste otherwise valuable traffic.",
              },
              {
                title: "Not Calculating Actual Profit",
                desc: "Revenue and ROAS do not account for all business costs, so a campaign can look successful while losing money.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-gray-200 bg-white p-4"
              >
                <h3 className="text-sm font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm leading-6 text-gray-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 15. ADVANTAGES AND LIMITATIONS */}
        <section id="advantages" className="scroll-mt-24 mt-14">
          <SectionHeading
            icon={CheckCircle2}
            title="Advantages And Limitations Of PPC"
            subtitle="PPC is useful, but it is not a guaranteed way to grow a business."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-green-200 bg-green-50/50 p-5">
              <div className="mb-4 flex items-center gap-2 text-green-800">
                <CheckCircle2 size={21} />

                <h3 className="text-lg font-bold">Advantages</h3>
              </div>

              <ul className="space-y-3 text-sm leading-6 text-gray-700">
                <li>• Can generate visibility quickly after campaign eligibility and launch.</li>
                <li>• Reaches people actively searching for products or services.</li>
                <li>• Offers control over targeting, budgets and campaign settings.</li>
                <li>• Provides measurable advertising data.</li>
                <li>• Can target specific locations and audiences.</li>
                <li>• Allows campaigns to be adjusted based on results.</li>
                <li>• Can support launches, promotions and seasonal demand.</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-red-200 bg-red-50/50 p-5">
              <div className="mb-4 flex items-center gap-2 text-red-800">
                <XCircle size={21} />

                <h3 className="text-lg font-bold">Limitations</h3>
              </div>

              <ul className="space-y-3 text-sm leading-6 text-gray-700">
                <li>• Advertising costs can accumulate quickly.</li>
                <li>• Clicks do not guarantee customers or revenue.</li>
                <li>• Competitive markets can have expensive traffic.</li>
                <li>• Poor targeting may attract irrelevant visitors.</li>
                <li>• Results may decline when campaigns stop.</li>
                <li>• Requires monitoring, analysis and optimization.</li>
                <li>• Profitability depends on the business and its offer.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 16. PPC VS SEO */}
        <section id="ppc-vs-seo" className="scroll-mt-24 mt-14">
          <SectionHeading
            icon={Repeat}
            title="PPC Vs SEO"
            subtitle="Both can bring website visitors from search engines, but the way they earn visibility is different."
          />

          <div className="my-5 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-4 font-bold text-gray-800">Factor</th>
                  <th className="p-4 font-bold text-gray-800">PPC</th>
                  <th className="p-4 font-bold text-gray-800">SEO</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="p-4 font-bold text-gray-700">Visibility</td>
                  <td className="p-4 text-gray-600">Paid Placement</td>
                  <td className="p-4 text-gray-600">Organic Placement</td>
                </tr>

                <tr>
                  <td className="p-4 font-bold text-gray-700">Speed</td>
                  <td className="p-4 text-gray-600">Can Begin Relatively Quickly</td>
                  <td className="p-4 text-gray-600">Usually Takes Time</td>
                </tr>

                <tr>
                  <td className="p-4 font-bold text-gray-700">Cost</td>
                  <td className="p-4 text-gray-600">Paid Campaign Costs</td>
                  <td className="p-4 text-gray-600">
                    Content, Technical And Operational Investment
                  </td>
                </tr>

                <tr>
                  <td className="p-4 font-bold text-gray-700">Traffic After Stopping</td>
                  <td className="p-4 text-gray-600">
                    Paid Traffic Usually Stops Or Declines When Ads Stop
                  </td>
                  <td className="p-4 text-gray-600">
                    Rankings May Continue Generating Traffic
                  </td>
                </tr>

                <tr>
                  <td className="p-4 font-bold text-gray-700">Control</td>
                  <td className="p-4 text-gray-600">
                    More Control Over Campaign Settings
                  </td>
                  <td className="p-4 text-gray-600">
                    No Direct Control Over Ranking Positions
                  </td>
                </tr>

                <tr>
                  <td className="p-4 font-bold text-gray-700">Sustainability</td>
                  <td className="p-4 text-gray-600">
                    Requires Continued Budget For Paid Exposure
                  </td>
                  <td className="p-4 text-gray-600">
                    Can Build Long-Term Organic Visibility
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <Note>
            PPC and SEO are not necessarily competitors. A business
            can use PPC for immediate campaign visibility while
            building SEO to attract organic traffic over the long term.
          </Note>
        </section>

        {/* 17. WHEN TO USE PPC */}
        <section id="when-to-use" className="scroll-mt-24 mt-14">
          <SectionHeading
            icon={Clock}
            title="When Should A Business Use PPC?"
            subtitle="PPC is most useful when the business has a clear reason to pay for visibility and a realistic way to measure the results."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Zap} title="Launching A New Product">
              A new product may not have organic visibility yet.
              Paid ads can help introduce it to relevant potential customers.
            </InfoCard>

            <InfoCard icon={TrendingUp} title="Generating Leads">
              Service businesses can use campaigns to attract enquiries,
              appointments, phone calls or quote requests.
            </InfoCard>

            <InfoCard icon={ShoppingCart} title="Selling Online">
              Ecommerce businesses can promote products to people
              searching or browsing with purchasing interest.
            </InfoCard>

            <InfoCard icon={MapPin} title="Promoting Local Services">
              Businesses can target areas where they operate and
              customers can realistically visit or receive service.
            </InfoCard>

            <InfoCard icon={Clock} title="Time-Sensitive Offers">
              Paid campaigns can support seasonal sales, events,
              promotions or temporary offers.
            </InfoCard>

            <InfoCard icon={Calculator} title="Testing Market Demand">
              Campaigns can provide useful evidence about customer
              interest, search behavior and response to offers—though
              paid traffic alone does not prove long-term market demand.
            </InfoCard>
          </div>

          <h3 className="mt-8 text-lg font-bold text-gray-900">
            When PPC May Not Be A Good Choice
          </h3>

          <p className="mt-3 text-sm leading-7 text-gray-700">
            PPC may be a poor fit when the business cannot afford
            to test campaigns, has no clear customer demand, cannot
            fulfill orders, has an uncompetitive offer, or cannot
            measure whether advertising is generating worthwhile
            results. Paying for traffic does not fix a weak product,
            poor customer service or an unsuitable price.
          </p>
        </section>
<AdSlot />
        {/* 18. REALITY */}
        <section id="reality" className="scroll-mt-24 mt-14 overflow-hidden rounded-2xl bg-gray-950 p-6 text-white sm:p-8">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-amber-400/10 p-3 text-amber-300">
              <AlertTriangle size={23} />
            </div>

            <div>
              <h2 className="text-xl font-bold sm:text-2xl">
                The Reality Of PPC Advertising
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-300">
                Advertising platforms sell access to potential
                customers. They do not guarantee that those
                customers will purchase your product.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "You can pay for a click from someone who never intended to buy.",
              "A competitor can change bids and affect your campaign performance.",
              "A successful campaign can become less profitable as costs increase.",
              "Your website can lose sales even when your ads are performing well.",
              "Automated bidding cannot compensate for incorrect conversion data.",
              "High revenue does not automatically mean high profit.",
            ].map((text) => (
              <div
                key={text}
                className="flex items-start gap-3 rounded-xl border border-gray-800 bg-gray-900 p-4"
              >
                <AlertTriangle
                  size={17}
                  className="mt-0.5 shrink-0 text-amber-300"
                />

                <p className="text-sm leading-6 text-gray-300">{text}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 rounded-xl border border-blue-900 bg-blue-950/60 p-4 text-sm font-bold leading-7 text-blue-200">
            The goal of PPC is not to generate the maximum number
            of clicks. The goal is to attract the right traffic
            at a cost that makes business sense.
          </p>
        </section>

        {/* 19. KEY TAKEAWAY */}
        <section id="takeaway" className="scroll-mt-24 mt-14">
          <SectionHeading
            icon={Lightbulb}
            title="Key Takeaway"
            subtitle="Understand PPC as a business investment—not simply a way to buy website visitors."
          />

          <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-5 sm:p-7">
            <p className="text-sm leading-7 text-gray-700">
              PPC advertising allows businesses to pay for visibility
              and interactions across digital platforms. It can reach
              people quickly, target relevant audiences, and provide
              measurable campaign data. But the value of PPC depends
              on more than clicks or impressions.
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-700">
              A successful campaign combines the right audience,
              relevant advertising, a competitive offer, an effective
              landing page, accurate tracking and careful spending.
              Businesses must continuously evaluate whether the
              customers generated by advertising justify its cost.
            </p>

            <div className="mt-5 rounded-xl bg-blue-600 p-4 text-white">
              <p className="text-base font-bold leading-7">
                Paying For A Click Is Easy. Turning That Click
                Into A Profitable Customer Is The Real Work Of
                PPC Advertising.
              </p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
