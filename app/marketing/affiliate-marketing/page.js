
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  BookOpen,
  CheckCircle2,
  CircleDollarSign,
  Click,
  Clock3,
  Eye,
  FileText,
  Gift,
  Globe,
  Handshake,
  Heart,
  Lightbulb,
  Link2,
  Megaphone,
  MousePointerClick,
  Package,
  Search,
  ShoppingBag,
  Smartphone,
  Target,
  TrendingUp,
  Users,
  Wallet,
  AlertTriangle,
  XCircle,
  Calculator,
  Share2,
  Facebook,
  Video,
  ChartNoAxesCombined,Building2 ,UserRound,MessageCircle,Mail,Laptop,BriefcaseBusiness,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Affiliate Marketing | How It Works, Examples and How to Start",
  description:
    "Learn how affiliate marketing works with practical examples. Create a Facebook Page, promote Amazon products, understand affiliate links, advertising costs, commissions and tracking.",
};

const topics = [
  { id: "how-it-works", label: "How Affiliate Marketing Works" },
  { id: "facebook-amazon-example", label: "Facebook And Amazon Example" },
  { id: "choose-a-product", label: "Choosing The Right Product" },
  { id: "create-a-page", label: "Creating A Facebook Page" },
  { id: "publish-a-post", label: "Publishing An Affiliate Post" },
  { id: "paid-advertising", label: "Running Facebook Ads" },
  { id: "commission-calculation", label: "Understanding Commissions" },
  { id: "tracking-results", label: "Tracking Results" },
  { id: "mistakes", label: "Mistakes To Avoid" },
  { id: "reality", label: "The Reality Of Affiliate Marketing" },
];

const steps = [
  {
    number: "01",
    title: "Choose A Product",
    description: "Find a product that people genuinely need and that suits your audience.",
    icon: Search,
  },
  {
    number: "02",
    title: "Create Content",
    description: "Make a useful post, comparison, demonstration or buying guide.",
    icon: FileText,
  },
  {
    number: "03",
    title: "Share Your Link",
    description: "Place your tracked affiliate link where people can easily find it.",
    icon: Link2,
  },
  {
    number: "04",
    title: "Generate A Purchase",
    description: "A visitor clicks the link and may purchase the product.",
    icon: ShoppingBag,
  },
  {
    number: "05",
    title: "Earn Commission",
    description: "You earn a commission if the purchase qualifies under the program rules.",
    icon: CircleDollarSign,
  },
];

const productChecks = [
  "Does this product solve a real problem?",
  "Would someone in your target audience actually buy it?",
  "Are the price, features and product details accurate?",
  "Are there enough genuine reviews to evaluate it?",
  "Can you explain why someone should consider buying it?",
  "Does the affiliate program allow your intended promotion method?",
];

const mistakes = [
  {
    title: "Promoting Everything",
    text: "Posting unrelated products makes it difficult to build an audience that trusts your recommendations.",
  },
  {
    title: "Copying Product Descriptions",
    text: "A copied list of specifications gives people little reason to follow your page or trust your recommendation.",
  },
  {
    title: "Ignoring The Audience",
    text: "A product can be excellent and still fail if it is irrelevant to the people seeing your post.",
  },
  {
    title: "Spending On Ads Too Early",
    text: "Paid promotion can increase reach and clicks, but it cannot automatically create purchase intent.",
  },
  {
    title: "Hiding Affiliate Disclosure",
    text: "People should understand that you may earn a commission when they use your link.",
  },
  {
    title: "Expecting Guaranteed Income",
    text: "Affiliate programs do not guarantee clicks, sales, commissions or a particular monthly income.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-7 max-w-3xl">
      {eyebrow && (
        <p className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-7 text-slate-600">{description}</p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
        <Icon size={21} />
      </div>
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <div className="mt-2 text-sm leading-6 text-slate-600">{children}</div>
    </div>
  );
}

function Note({ children, type = "info" }) {
  const styles =
    type === "warning"
      ? "border-amber-200 bg-amber-50 text-amber-950"
      : type === "success"
        ? "border-emerald-200 bg-emerald-50 text-emerald-950"
        : "border-blue-200 bg-blue-50 text-blue-950";

  return (
    <div className={`rounded-xl border p-4 text-sm leading-6 ${styles}`}>
      {children}
    </div>
  );
}

export default function AffiliateMarketingPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100">
          <div className="grid items-center gap-8 px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="text-left">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
                <CircleDollarSign size={15} />
                DIGITAL MARKETING
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Affiliate Marketing
                <span className="mt-2 block text-blue-700">
                  Earn By Recommending Products
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                You do not need to manufacture a product or manage its delivery
                to earn from online recommendations. Affiliate marketing lets
                you promote another company's products and earn a commission
                when people make qualifying purchases through your tracked
                links.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#facebook-amazon-example"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
                >
                  See Practical Example
                  <ArrowRight size={17} />
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-blue-800 transition hover:bg-blue-50"
                >
                  Understand The Process
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  No product manufacturing
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  Performance-based income
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  Trackable links
                </span>
              </div>
            </div>

            {/* Hero Diagram */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-blue-200 bg-white/80 p-5 shadow-lg shadow-blue-100/70 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-800">
                    How Money Flows
                  </span>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                    Example
                  </span>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div className="flex w-full items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700">
                      <Users size={23} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Your Audience</p>
                      <p className="text-xs text-slate-500">People looking for a product</p>
                    </div>
                  </div>

                  <ArrowRight className="rotate-90 text-blue-500" size={20} />

                  <div className="flex w-full items-center gap-3 rounded-2xl border border-blue-100 bg-white p-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Megaphone size={23} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Your Recommendation</p>
                      <p className="text-xs text-slate-500">Post, video or product guide</p>
                    </div>
                  </div>

                  <ArrowRight className="rotate-90 text-blue-500" size={20} />

                  <div className="flex w-full items-center gap-3 rounded-2xl border border-blue-100 bg-white p-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <ShoppingBag size={23} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Customer Purchase</p>
                      <p className="text-xs text-slate-500">A qualifying order is recorded</p>
                    </div>
                  </div>

                  <ArrowRight className="rotate-90 text-blue-500" size={20} />

                  <div className="flex w-full items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700">
                      <Wallet size={23} />
                    </div>
                    <div>
                      <p className="font-bold text-emerald-900">Your Commission</p>
                      <p className="text-xs text-emerald-700">Earn according to program rules</p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                  A simplified illustration. A click alone does not earn a commission.
                </p>
              </div>
              <div className="absolute -right-2 -top-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-700 text-white shadow-lg sm:-right-4">
                <TrendingUp size={23} />
              </div>
            </div>
          </div>
        </section>

        {/* What You Will Understand - Hidden on Mobile */}
        <section className="mt-8 hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 text-left md:block">
          <div className="mb-4 flex items-center gap-2">
            <BookOpen size={19} className="text-blue-700" />
            <h2 className="text-lg font-bold text-slate-900">
              What You Will Understand
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {topics.map((topic) => (
              <a
                key={topic.id}
                href={`#${topic.id}`}
                className="flex items-center gap-2 text-sm text-slate-600 transition hover:text-blue-700"
              >
                <ArrowUpRight size={15} className="shrink-0 text-blue-600" />
                {topic.label}
              </a>
            ))}
          </div>
        </section>

        {/* Introduction */}
        <section className="mt-14 text-left" id="how-it-works">
          <SectionHeading
            eyebrow="Start With The Business Model"
            title="What Is Affiliate Marketing?"
            description="Affiliate marketing is a performance-based marketing arrangement. A business rewards an affiliate for generating a qualifying sale or another agreed action through a tracked referral."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <Users size={20} className="text-blue-700" />
                The Affiliate
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                The person, publisher, creator or business that recommends a
                product using a special tracking link. They may use a website,
                Facebook Page, YouTube channel, blog, email or another
                permitted platform.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <Package size={20} className="text-blue-700" />
                The Merchant
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                The company that owns or sells the product. It provides the
                affiliate program, tracks qualifying referrals and pays
                commissions according to its terms.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h3 className="text-lg font-bold text-slate-900">
              A Simple Real-World Example
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Imagine you run a Facebook Page about useful kitchen products.
              You publish a helpful post about an electric chopper and include
              your Amazon affiliate link. A reader clicks the link, visits
              Amazon and purchases an eligible product. If the order qualifies
              under the program's rules, Amazon records a commission for you.
            </p>
            <Note type="success">
              You did not manufacture the chopper, pack the order or deliver
              it. Your role was to introduce a potential customer to the
              merchant. The merchant handles the transaction and product
              fulfilment.
            </Note>
          </div>
        </section>
<AdSlot />
        {/* Business Model */}
        <section className="mt-14 text-left">
          <SectionHeading
            eyebrow="Understand The Parties"
            title="Who Does What In Affiliate Marketing?"
            description="The model works because each participant has a different responsibility."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <InfoCard icon={Building2} title="Merchant">
              Provides the product, affiliate program, tracking system and
              commission rules.
            </InfoCard>
            <InfoCard icon={UserRound} title="Affiliate">
              Finds an audience, creates useful recommendations and shares
              tracked links.
            </InfoCard>
            <InfoCard icon={Users} title="Customer">
              Discovers the recommendation, evaluates the product and decides
              whether to buy.
            </InfoCard>
            <InfoCard icon={BarChart3} title="Affiliate Network">
              In some programs, a third-party network manages tracking,
              reporting and payments between merchants and affiliates.
            </InfoCard>
          </div>
        </section>

        {/* Practical Example */}
        <section className="mt-14 text-left" id="facebook-amazon-example">
          <SectionHeading
            eyebrow="Practical Example"
            title="How To Promote An Amazon Product Through A Facebook Page"
            description="Let's walk through a realistic example. Suppose you want to promote a useful home or kitchen product to people who may be interested in buying it."
          />

          <div className="mb-6 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-white p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white">
                <Lightbulb size={22} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  Example Business Idea
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Create a Facebook Page that shares useful household
                  products, kitchen accessories, small appliances and
                  practical buying suggestions. Your audience follows the
                  Page because it helps them discover products worth
                  considering.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200 p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Search size={23} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    Step 1
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">
                    Choose A Product People Actually Need
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Visit Amazon and explore products in a category you
                    understand. For example, an electric chopper may be useful
                    for people who regularly prepare meals and want to reduce
                    manual chopping.
                  </p>
                  <div className="mt-4 rounded-xl bg-slate-50 p-4">
                    <p className="text-sm font-bold text-slate-800">
                      Example Product Evaluation
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-600">
                      <li className="flex gap-2">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                        Check product features and capacity.
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                        Read customer feedback and look for recurring complaints.
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                        Check the current price and availability.
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                        Decide whether the product fits your Page's audience.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5 sm:p-6" id="create-a-page">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Users size={23} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    Step 2
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">
                    Create A Facebook Page
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Create a Facebook Page around a clear subject instead of
                    publishing random products. For example, a Page called
                    "Smart Home Finds" could focus on kitchen tools, home
                    organisation and useful appliances.
                  </p>

                  <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
                    <div className="flex items-center gap-3 bg-blue-700 p-4 text-white">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                        <ShoppingBag size={22} />
                      </div>
                      <div>
                        <p className="font-bold">Smart Home Finds</p>
                        <p className="text-xs text-blue-100">
                          Example Facebook Page
                        </p>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-sm leading-6 text-slate-600">
                        Useful home products, kitchen accessories and
                        practical everyday finds. Discover products, compare
                        features and make informed buying decisions.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">Kitchen Products</span>
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">Home Essentials</span>
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">Useful Gadgets</span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-slate-600">
                    Add a profile image, cover image, description and contact
                    details. Publish useful original posts before expecting
                    people to follow the Page or respond to product
                    recommendations.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Link2 size={23} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    Step 3
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">
                    Join An Affiliate Program And Create A Tracked Link
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    If accepted into Amazon Associates India, use its
                    authorised link-generation tools to create a special
                    affiliate link for the product. The link contains tracking
                    information that helps Amazon attribute eligible purchases
                    to your account.
                  </p>
                  <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                      <Link2 size={17} className="text-blue-700" />
                      Ordinary Product Link Versus Affiliate Link
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl bg-white p-3">
                        <p className="text-xs font-bold text-slate-500">ORDINARY LINK</p>
                        <p className="mt-1 break-all text-sm text-slate-700">
                          amazon.in/product-page
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                          Does not identify your affiliate referral.
                        </p>
                      </div>
                      <div className="rounded-xl bg-blue-50 p-3">
                        <p className="text-xs font-bold text-blue-700">TRACKED AFFILIATE LINK</p>
                        <p className="mt-1 break-all text-sm text-slate-700">
                          amazon.in/product-page?tag=yourtrackingid
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                          Contains affiliate tracking information.
                        </p>
                      </div>
                    </div>
                  </div>
                  <Note type="warning">
                    The links above are simplified illustrations, not working
                    product links. Always generate your own link through the
                    affiliate program. Do not manually add or alter tracking
                    parameters.
                  </Note>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5 sm:p-6" id="publish-a-post">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <FileText size={23} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    Step 4
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">
                    Publish A Useful Product Post
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Do not simply paste a product name, price and link. Explain
                    what the product does, who may find it useful and what
                    buyers should check before purchasing.
                  </p>

                  <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <div className="flex items-center gap-3 border-b border-slate-100 p-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                        <ShoppingBag size={19} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">Smart Home Finds</p>
                        <p className="text-xs text-slate-500">Example Facebook Post</p>
                      </div>
                    </div>
                    <div className="space-y-3 p-4">
                      <p className="text-sm font-bold text-slate-900">
                        #Ad | Looking For A Faster Way To Prepare Vegetables?
                      </p>
                      <p className="text-sm leading-6 text-slate-600">
                        An electric chopper can be useful for everyday kitchen
                        preparation. Before choosing one, compare its motor
                        power, bowl capacity, blade design and cleaning
                        requirements.
                      </p>
                      <p className="text-sm leading-6 text-slate-600">
                        This type of product may be worth considering if you
                        regularly chop onions, vegetables or other ingredients
                        at home.
                      </p>
                      <div className="rounded-xl bg-slate-50 p-3">
                        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                          Check The Current Product Details
                        </p>
                        <p className="mt-1 text-sm font-semibold text-blue-700">
                          View Product On Amazon
                        </p>
                        <p className="mt-1 break-all text-xs text-slate-500">
                          [Your authorised Amazon affiliate link]
                        </p>
                      </div>
                      <p className="text-xs leading-5 text-slate-500">
                        Example copy only. Product claims, features and prices
                        must be checked before publishing. This post contains
                        an affiliate link and may earn a commission from
                        qualifying purchases.
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><Heart size={15} /> Like</span>
                      <span className="flex items-center gap-1"><MessageCircle size={15} /> Comment</span>
                      <span className="flex items-center gap-1"><Share2 size={15} /> Share</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5 sm:p-6" id="paid-advertising">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Megaphone size={23} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    Step 5
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">
                    Promote The Post With Facebook Ads
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Organic posts reach people who already follow or discover
                    your Page. Paid advertising can expose your content to a
                    wider audience, but it introduces an additional cost.
                  </p>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl bg-slate-50 p-4">
                      <div className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-900">
                        <Users size={18} className="text-blue-700" />
                        Organic Reach
                      </div>
                      <p className="text-sm leading-6 text-slate-600">
                        People discover your content through followers,
                        shares, recommendations and other unpaid distribution.
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-4">
                      <div className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-900">
                        <Megaphone size={18} className="text-blue-700" />
                        Paid Reach
                      </div>
                      <p className="text-sm leading-6 text-slate-600">
                        You pay the advertising platform to show an approved
                        advertisement to a selected audience.
                      </p>
                    </div>
                  </div>

                  <h4 className="mt-5 font-bold text-slate-900">
                    A Sensible Small-Test Approach
                  </h4>
                  <ol className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
                    <li className="flex gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-700">1</span>
                      Publish several useful posts and identify which ones
                      attract genuine interest.
                    </li>
                    <li className="flex gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-700">2</span>
                      Check whether your affiliate program permits the exact
                      paid traffic source, ad format and destination URL.
                    </li>
                    <li className="flex gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-700">3</span>
                      Check Meta's advertising policies and the required
                      disclosure before creating the campaign.
                    </li>
                    <li className="flex gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-700">4</span>
                      Start with a small test budget you can afford to lose.
                    </li>
                    <li className="flex gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-700">5</span>
                      Compare ad spend with actual qualifying commissions, not just likes or clicks.
                    </li>
                  </ol>

                  <Note type="warning">
                    Important: Do not assume that every affiliate program allows
                    paid Facebook traffic directly to affiliate links. Check
                    the current Amazon Associates terms and Meta ad policies
                    before launching. If direct promotion is not permitted,
                    use an approved destination and traffic method instead.
                    Never disguise or redirect affiliate links to bypass
                    program rules.
                  </Note>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700">
                  <BarChart3 size={22} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Step 6
                  </p>
                  <h3 className="text-lg font-bold text-emerald-950">
                    Check Whether The Campaign Actually Worked
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-emerald-900">
                    Review the affiliate dashboard for clicks, ordered items,
                    shipped items and qualifying commissions. Review the
                    advertising dashboard separately for money spent and
                    campaign performance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product selection */}
        <section className="mt-14 text-left" id="choose-a-product">
          <SectionHeading
            eyebrow="Before You Share A Link"
            title="How To Choose The Right Affiliate Product"
            description="A product with a high commission rate is not automatically a good product to promote. Relevance and customer demand matter."
          />

          <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
            <div className="rounded-2xl border border-slate-200 p-5 sm:p-6">
              <h3 className="text-lg font-bold text-slate-900">
                Product Selection Checklist
              </h3>
              <div className="mt-4 space-y-3">
                {productChecks.map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-slate-900 p-5 text-white sm:p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                <Target size={22} />
              </div>
              <h3 className="mt-4 text-lg font-bold">Match The Product To The Audience</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                If your Page attracts people interested in kitchen
                improvements, kitchen products are a natural fit. Promoting
                unrelated products simply because they offer a higher
                commission can weaken audience trust.
              </p>
              <div className="mt-5 space-y-3">
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-sm font-bold">Kitchen Products Page</p>
                  <p className="mt-1 text-xs text-slate-300">
                    Choppers, storage containers, cookware and appliances
                  </p>
                </div>
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-sm font-bold">Technology Products Page</p>
                  <p className="mt-1 text-xs text-slate-300">
                    Computer accessories, chargers, keyboards and useful gadgets
                  </p>
                </div>
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-sm font-bold">Home Essentials Page</p>
                  <p className="mt-1 text-xs text-slate-300">
                    Organisers, cleaning tools, lighting and everyday essentials
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
<AdSlot />
        {/* Commission */}
        <section className="mt-14 text-left" id="commission-calculation">
          <SectionHeading
            eyebrow="Understand The Money"
            title="How Much Can You Earn From Affiliate Marketing?"
            description="Your commission depends on the affiliate program, product category, qualifying order value and its commission rules. There is no universal commission rate."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <Calculator size={20} className="text-blue-700" />
                <h3 className="text-lg font-bold text-slate-900">
                  Example Commission Calculation
                </h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Suppose a qualifying product purchase is worth ₹2,000 and the
                illustrative commission rate is 4%.
              </p>
              <div className="my-5 rounded-xl bg-blue-50 p-5 text-center">
                <p className="text-sm font-semibold text-blue-800">
                  ₹2,000 × 4%
                </p>
                <p className="mt-2 text-3xl font-bold text-blue-900">₹80</p>
                <p className="mt-1 text-xs text-blue-700">
                  Illustrative commission from one qualifying purchase
                </p>
              </div>
              <p className="text-sm leading-6 text-slate-600">
                This is a calculation example, not an actual Amazon
                commission rate. Real rates and qualifying purchase rules vary
                by category and program terms.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <Wallet size={20} className="text-blue-700" />
                <h3 className="text-lg font-bold text-slate-900">
                  Example Monthly Outcome
                </h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Imagine a campaign generates 20 qualifying purchases, with an
                illustrative average commission of ₹80 each.
              </p>
              <div className="my-5 rounded-xl bg-emerald-50 p-5 text-center">
                <p className="text-sm font-semibold text-emerald-800">
                  20 Purchases × ₹80
                </p>
                <p className="mt-2 text-3xl font-bold text-emerald-900">₹1,600</p>
                <p className="mt-1 text-xs text-emerald-700">
                  Illustrative gross commission
                </p>
              </div>
              <p className="text-sm leading-6 text-slate-600">
                This is before advertising expenses, other operating costs,
                taxes or any adjustments under the program. It is not a
                forecast or guaranteed earning.
              </p>
            </div>
          </div>
        </section>

        {/* Advertising economics */}
        <section className="mt-14 text-left">
          <SectionHeading
            eyebrow="The Most Important Reality"
            title="Can You Spend On Facebook Ads And Still Make A Profit?"
            description="Yes, it is possible, but the numbers must work. Paying for traffic does not guarantee that visitors will buy."
          />

          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="bg-slate-900 p-5 text-white sm:p-6">
              <h3 className="text-lg font-bold">Illustrative Advertising Experiment</h3>
              <p className="mt-1 text-sm text-slate-300">
                Imagine spending ₹500 to promote an approved campaign.
              </p>
            </div>
            <div className="grid gap-0 sm:grid-cols-2">
              <div className="space-y-4 p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-sm text-slate-600">Facebook ad spend</span>
                  <span className="font-bold text-slate-900">₹500</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-sm text-slate-600">Qualifying purchases</span>
                  <span className="font-bold text-slate-900">5</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-sm text-slate-600">Commission per purchase</span>
                  <span className="font-bold text-slate-900">₹80</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Total commission</span>
                  <span className="font-bold text-emerald-700">₹400</span>
                </div>
              </div>
              <div className="flex flex-col justify-center bg-rose-50 p-5 sm:p-6">
                <p className="text-sm font-bold text-rose-800">Illustrative Result</p>
                <p className="mt-2 text-3xl font-bold text-rose-900">-₹100</p>
                <p className="mt-2 text-sm leading-6 text-rose-800">
                  ₹400 commission minus ₹500 advertising spend. The campaign
                  loses ₹100 before other costs.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={CheckCircle2} title="When It Can Work">
              The audience is relevant, the product converts, the commission
              covers acquisition costs and the campaign complies with program
              rules.
            </InfoCard>
            <InfoCard icon={AlertTriangle} title="When It Can Fail">
              People click out of curiosity, the product does not meet their
              needs, the purchase does not qualify or advertising costs exceed
              commissions.
            </InfoCard>
          </div>
        </section>

        {/* Tracking */}
        <section className="mt-14 text-left" id="tracking-results">
          <SectionHeading
            eyebrow="Measure What Matters"
            title="How To Track Affiliate Marketing Performance"
            description="Do not judge a campaign only by likes, followers or reach. The important question is whether the campaign produces valuable actions and qualifying commissions."
          />

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="px-4 py-3 font-bold">Metric</th>
                  <th className="px-4 py-3 font-bold">What It Tells You</th>
                  <th className="px-4 py-3 font-bold">Where To Check</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Reach</td>
                  <td className="px-4 py-3">How many people saw the content</td>
                  <td className="px-4 py-3">Meta Insights</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Link Clicks</td>
                  <td className="px-4 py-3">How many people clicked the link</td>
                  <td className="px-4 py-3">Meta Ads / Affiliate Dashboard</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Orders</td>
                  <td className="px-4 py-3">How many orders were attributed</td>
                  <td className="px-4 py-3">Affiliate Dashboard</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Commission</td>
                  <td className="px-4 py-3">How much qualifying income was recorded</td>
                  <td className="px-4 py-3">Affiliate Dashboard</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Ad Spend</td>
                  <td className="px-4 py-3">How much money the campaign consumed</td>
                  <td className="px-4 py-3">Meta Ads Manager</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-5 rounded-2xl border border-blue-200 bg-blue-50 p-5">
            <h3 className="font-bold text-blue-950">The Basic Profit Calculation</h3>
            <p className="mt-2 text-sm leading-6 text-blue-900">
              Campaign Profit = Qualifying Affiliate Commission − Advertising
              Cost − Other Campaign Costs
            </p>
            <p className="mt-2 text-xs leading-5 text-blue-800">
              Use actual qualifying commissions rather than assuming every
              click or reported order will become payable income.
            </p>
          </div>
        </section>

        {/* Affiliate Models */}
        <section className="mt-14 text-left">
          <SectionHeading
            eyebrow="Different Ways To Earn"
            title="Common Types Of Affiliate Marketing"
            description="The basic idea is similar, but the way you promote products and earn commissions can differ."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={FileText} title="Content-Based Affiliate Marketing">
              Publish articles, product comparisons, reviews and buying
              guides on a website or blog.
            </InfoCard>
            <InfoCard icon={Users} title="Social Media Affiliate Marketing">
              Share recommendations through Facebook Pages, Instagram
              accounts, groups where permitted and other social platforms.
            </InfoCard>
            <InfoCard icon={Video} title="Video Affiliate Marketing">
              Demonstrate products, explain features or compare alternatives
              in videos and include permitted affiliate links.
            </InfoCard>
            <InfoCard icon={Mail} title="Email Affiliate Marketing">
              Share relevant product recommendations with an opted-in
              audience while following program and email rules.
            </InfoCard>
            <InfoCard icon={Search} title="Search-Based Affiliate Marketing">
              Build pages that answer product-related search queries and
              help visitors compare options.
            </InfoCard>
            <InfoCard icon={Handshake} title="Influencer Affiliate Marketing">
              Creators recommend products to their audience and may earn
              commissions through tracked links or codes.
            </InfoCard>
          </div>
        </section>
<AdSlot />
        {/* Other examples */}
        <section className="mt-14 text-left">
          <SectionHeading
            eyebrow="More Practical Situations"
            title="Real-World Affiliate Marketing Examples"
            description="Affiliate marketing is not limited to Amazon or physical products. Many businesses run affiliate programs for services and digital products too."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <InfoCard icon={ShoppingBag} title="Fashion And Clothing">
              A fashion-focused creator shares outfit ideas and links to
              clothing products. A customer buys through a qualifying link,
              and the creator may earn a commission.
            </InfoCard>
            <InfoCard icon={Laptop} title="Technology Products">
              A technology website compares keyboards, laptops or accessories.
              Readers use the links to visit retailers and make purchases.
            </InfoCard>
            <InfoCard icon={Globe} title="Travel Services">
              A travel publisher recommends eligible hotel or booking
              services through an affiliate program and earns according to
              completed qualifying transactions.
            </InfoCard>
            <InfoCard icon={BookOpen} title="Online Courses">
              An education creator recommends an eligible learning platform
              or course and receives a referral commission when the required
              action is completed.
            </InfoCard>
            <InfoCard icon={Heart} title="Beauty And Personal Care">
              A creator explains product features and suitability, then
              shares tracked links to products that fit their audience.
            </InfoCard>
            <InfoCard icon={BriefcaseBusiness} title="Business Software">
              A business-focused publisher recommends eligible software
              subscriptions and may earn recurring or one-time referral
              commissions, depending on the program.
            </InfoCard>
          </div>
        </section>

        {/* Mistakes */}
        <section className="mt-14 text-left" id="mistakes">
          <SectionHeading
            eyebrow="Avoid Costly Errors"
            title="Common Affiliate Marketing Mistakes"
            description="Many beginners focus on finding links and publishing posts. Sustainable results require much more attention to the audience, content and numbers."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {mistakes.map((item) => (
              <div key={item.title} className="flex gap-3 rounded-2xl border border-slate-200 p-5">
                <XCircle size={20} className="mt-0.5 shrink-0 text-rose-600" />
                <div>
                  <h3 className="font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Reality */}
        <section className="mt-14 text-left" id="reality">
          <SectionHeading
            eyebrow="What Beginners Should Know"
            title="The Reality Of Affiliate Marketing"
            description="Affiliate marketing is a genuine business model, but online income claims often leave out the work, costs and uncertainty involved."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <h3 className="flex items-center gap-2 font-bold text-emerald-900">
                <CheckCircle2 size={19} />
                What Is Possible
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-emerald-900">
                <li>Start without manufacturing your own products.</li>
                <li>Build an audience around a specific product category.</li>
                <li>Earn commissions from qualifying referrals.</li>
                <li>Use content that can continue attracting visitors over time.</li>
                <li>Test different products and improve based on real data.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <h3 className="flex items-center gap-2 font-bold text-amber-950">
                <AlertTriangle size={19} />
                What Is Not Guaranteed
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-amber-950">
                <li>Instant income after creating a Facebook Page.</li>
                <li>Sales simply because a post receives many views.</li>
                <li>Profit from every paid advertising campaign.</li>
                <li>Permanent commission rates or program availability.</li>
                <li>Approval or continued participation in an affiliate program.</li>
              </ul>
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-slate-900 p-5 text-white sm:p-6">
            <h3 className="text-xl font-bold">A Better Way To Begin</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              Start with one audience and a small number of relevant products.
              Publish helpful content consistently. Observe which posts
              attract meaningful interest. Learn how affiliate tracking works
              and measure actual qualifying commissions. Only consider paid
              advertising after checking the rules and understanding your
              numbers.
            </p>
          </div>
        </section>

        {/* Compliance */}
        <section className="mt-14 text-left">
          <SectionHeading
            eyebrow="Trust And Compliance"
            title="Affiliate Disclosure And Advertising Rules"
            description="If you earn a commission from a recommendation, your audience should be able to understand that relationship. Transparency is part of responsible affiliate marketing."
          />

          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <BadgeCheck size={19} className="text-blue-700" />
                Disclose Affiliate Relationships
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Use a clear disclosure near the affiliate link or
                recommendation. For example, use an appropriate label such as
                "Affiliate" or "#Ad" where required. Do not hide the disclosure
                at the bottom of a long post or make it difficult to notice.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <FileText size={19} className="text-blue-700" />
                Follow Amazon Associates Requirements
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Amazon requires appropriate disclosure with affiliate links
                and identification as an Amazon Associate in the locations
                specified by its agreement. Check the latest rules for
                approved social networks, link placement and promotional
                methods before publishing.
              </p>
              <a
                href="https://affiliate-program.amazon.in/help/operating/agreement"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-blue-700 hover:underline"
              >
                Read Amazon Associates Operating Agreement
                <ArrowUpRight size={15} />
              </a>
              <br />
              <a
                href="https://affiliate-program.amazon.in/help/node/topic/GPXFHVYZMTGPUMPE"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-blue-700 hover:underline"
              >
                Read Amazon Social Media Disclosure Guidance
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <Globe size={19} className="text-blue-700" />
                Follow Indian Advertising Guidelines
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                ASCI's influencer advertising guidelines recognise labels
                such as Advertisement, Ad, Sponsored, Collaboration,
                Partnership and Affiliate, as well as relevant platform
                disclosure tools. The correct format depends on the
                circumstances and the applicable guidance.
              </p>
              <a
                href="https://www.ascionline.in/social/tools/"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-blue-700 hover:underline"
              >
                Read ASCI Disclosure Guidance
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <Note type="warning">
            This page is educational, not legal advice. Affiliate program
            agreements and platform advertising policies can change. Read the
            current terms before running a campaign, and do not make
            unsupported claims about a product.
          </Note>
        </section>

        {/* Beginner Action Plan */}
        <section className="mt-14 text-left">
          <SectionHeading
            eyebrow="Take Action"
            title="A Practical Beginner Action Plan"
            description="Instead of trying to promote dozens of products immediately, build a small, measurable experiment."
          />

          <div className="space-y-3">
            {[
              ["Day 1", "Choose one product category and define the audience you want to help."],
              ["Day 2", "Research products, compare their features and check the affiliate program requirements."],
              ["Day 3", "Create your Facebook Page with a clear name, description and relevant visuals."],
              ["Day 4", "Prepare useful original posts, product comparisons and buying tips."],
              ["Day 5", "Apply to the affiliate program if you are eligible and create authorised tracking links."],
              ["Day 6", "Publish a transparent product recommendation with the required disclosure."],
              ["Day 7", "Review reach, clicks, orders and commissions. Decide what to improve before spending on ads."],
            ].map(([day, task]) => (
              <div key={day} className="flex items-start gap-4 rounded-xl border border-slate-200 p-4">
                <span className="min-w-16 rounded-lg bg-blue-50 px-3 py-2 text-center text-sm font-bold text-blue-700">
                  {day}
                </span>
                <p className="text-sm leading-6 text-slate-600">{task}</p>
              </div>
            ))}
          </div>
        </section>

      

        {/* Final Takeaway */}
        <section className="mt-10 rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6 text-left sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-700 text-white">
            <Lightbulb size={24} />
          </div>
          <h2 className="mt-5 text-2xl font-bold text-slate-950">
            Affiliate Marketing Is About More Than Sharing Links
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
            The real work is understanding what people need, finding relevant
            products, explaining their value honestly and building enough
            trust for people to consider your recommendation. A tracked link
            helps measure referrals, but useful content and sound economics
            determine whether the business model can work.
          </p>
        </section>
      </div>
    </main>
  );
}
