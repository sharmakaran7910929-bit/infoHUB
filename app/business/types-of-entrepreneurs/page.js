import {
  Lightbulb,
  Rocket,
  Store,
  HeartHandshake,
  Building2,
  BriefcaseBusiness,
  Globe,
  Users,
  Target,
  TrendingUp,
  ShieldCheck,
  Wallet,
  Handshake,
  Search,
  ClipboardCheck,
  ChartNoAxesCombined,
  ShoppingBag,
  Smartphone,
  GraduationCap,
  Coffee,
  Factory,
  Sprout,
  RefreshCw,
  Scale,
  Eye,
  CircleDollarSign,
  ArrowDown,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Package,
  Laptop,
  BadgeCheck,
  MapPin,
  UsersRound,
  Brain,
  Wrench,
  Calculator,
  Lightbulb as IdeaIcon,
  Network,
  Compass,
  Building,
  PiggyBank,
  HandCoins,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title:
    "Types Of Entrepreneurs | 10 Different Types With Real-World Examples | PriceTag HUB",
  description:
    "Explore the different types of entrepreneurs, including small business, scalable startup, social, innovative, lifestyle, corporate, and other entrepreneurial approaches, with practical examples and comparisons.",
  keywords: [
    "types of entrepreneurs",
    "different types of entrepreneurs",
    "types of entrepreneurship",
    "small business entrepreneur",
    "startup entrepreneur",
    "social entrepreneur",
    "innovative entrepreneur",
    "corporate entrepreneur",
    "lifestyle entrepreneur",
    "serial entrepreneur",
    "entrepreneur examples",
  ],
  alternates: {
    canonical: "/business/types-of-entrepreneurs",
  },
};

const learningTopics = [
  {
    title: "Meaning And Classification",
    description: "Why entrepreneurs are classified into different types.",
    href: "#meaning",
    icon: Compass,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    title: "Small Business Entrepreneurs",
    description: "People who build and operate smaller businesses.",
    href: "#small-business",
    icon: Store,
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
  {
    title: "Scalable Startup Entrepreneurs",
    description: "Founders aiming to build rapidly growing businesses.",
    href: "#startup",
    icon: Rocket,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    title: "Social Entrepreneurs",
    description: "People combining social impact with sustainable operations.",
    href: "#social",
    icon: HeartHandshake,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    title: "Other Types Of Entrepreneurs",
    description: "Innovative, corporate, lifestyle, and other approaches.",
    href: "#other-types",
    icon: Network,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    title: "Entrepreneurial Comparisons",
    description: "Understand how different approaches compare.",
    href: "#comparison",
    icon: Scale,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    title: "Choosing An Approach",
    description: "What influences the type of business someone builds.",
    href: "#choosing",
    icon: Target,
    color: "text-rose-600",
    bg: "bg-rose-50",
  },
  {
    title: "Real-Life Visualization",
    description: "See how one problem can lead to different business paths.",
    href: "#visualization",
    icon: Eye,
    color: "text-cyan-600",
    bg: "bg-cyan-50",
  },
];

const entrepreneurTypes = [
  {
    id: "small-business",
    number: "01",
    title: "Small Business Entrepreneur",
    subtitle: "Building A Business Around A Specific Market",
    description:
      "A small business entrepreneur establishes and operates a business that generally serves a local or defined customer base. The business may be independently owned and managed, with a relatively small team and a focus on steady operations.",
    example:
      "Someone opening a neighbourhood bakery, tailoring shop, grocery store, repair centre, or independent consultancy.",
    reality:
      "A small business can be profitable and valuable without becoming a national brand. Its success may depend on repeat customers, cost control, service quality, and a strong local reputation.",
    icon: Store,
    color: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-100",
    tag: "Local Market",
  },
  {
    id: "startup",
    number: "02",
    title: "Scalable Startup Entrepreneur",
    subtitle: "Building A Business Designed For Rapid Growth",
    description:
      "A scalable startup entrepreneur develops a business model intended to serve a much larger market. Technology, repeatable processes, and investment may help the business expand without increasing costs at exactly the same rate as its customer base.",
    example:
      "A founder creating an online learning platform, software service, digital marketplace, or technology-based financial service.",
    reality:
      "Rapid growth is an objective, not a guarantee. Many startups struggle with customer acquisition, competition, funding, product-market fit, and operating costs before achieving sustainable growth.",
    icon: Rocket,
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
    tag: "Scalable Growth",
  },
  {
    id: "social",
    number: "03",
    title: "Social Entrepreneur",
    subtitle: "Solving Social Or Environmental Problems",
    description:
      "A social entrepreneur builds an organization or business initiative to address a social or environmental challenge. Financial sustainability may be important because the organization needs resources to continue delivering its intended impact.",
    example:
      "An organization providing affordable educational resources, improving access to clean water, or creating employment opportunities for underserved communities.",
    reality:
      "Social impact and financial sustainability both matter. A good intention alone does not make an initiative effective; its outcomes, operating model, and long-term ability to serve people must also be considered.",
    icon: HeartHandshake,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
    tag: "Social Impact",
  },
];

const otherTypes = [
  {
    id: "innovative",
    title: "Innovative Entrepreneur",
    description:
      "Introduces a new product, service, process, or business method, or significantly improves an existing one.",
    example:
      "A person developing a new low-cost water purification system or a more efficient delivery process.",
    reality:
      "Innovation does not always mean inventing something completely new. A meaningful improvement can also create value.",
    icon: Lightbulb,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    id: "imitative",
    title: "Imitative Entrepreneur",
    description:
      "Adopts an existing business idea, product, or operating model and adapts it to a different market, location, or customer group.",
    example:
      "A business owner introducing a proven food-delivery model to a town where the service is not widely available.",
    reality:
      "Copying an idea without understanding the local market is risky. Adaptation, execution, quality, and customer needs determine whether the approach works.",
    icon: RefreshCw,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    id: "corporate",
    title: "Corporate Entrepreneur",
    description:
      "Develops new products, services, or business opportunities within an existing company. This approach is also commonly associated with intrapreneurship.",
    example:
      "An employee leading the development of a new digital service inside an established bank or technology company.",
    reality:
      "The person may behave entrepreneurially, but they usually work within the organization's resources, authority, and policies rather than independently owning the entire business.",
    icon: Building2,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    id: "lifestyle",
    title: "Lifestyle Entrepreneur",
    description:
      "Builds a business around personal interests, professional skills, or a preferred way of working, with lifestyle goals playing an important role.",
    example:
      "A photographer running an independent studio, a travel consultant, or a specialist online educator.",
    reality:
      "The goal may be independence and a preferred lifestyle rather than maximum company size. The business still needs customers, reliable delivery, and financial discipline.",
    icon: Coffee,
    color: "text-rose-600",
    bg: "bg-rose-50",
  },
  {
    id: "serial",
    title: "Serial Entrepreneur",
    description:
      "Starts multiple businesses or ventures over time. They may sell, transfer, close, or continue operating earlier ventures while pursuing new opportunities.",
    example:
      "A person who builds a retail company, later starts a software business, and then launches another venture.",
    reality:
      "Experience from earlier ventures can be useful, but each new business brings different customers, costs, competition, and risks.",
    icon: RefreshCw,
    color: "text-cyan-600",
    bg: "bg-cyan-50",
  },
  {
    id: "opportunity",
    title: "Opportunity-Driven Entrepreneur",
    description:
      "Starts a business after recognizing a specific market opportunity, customer need, or potential gap in existing solutions.",
    example:
      "A founder notices demand for affordable home maintenance services and creates a business to organize reliable service providers.",
    reality:
      "An opportunity must be tested. Market interest does not always translate into paying customers or a sustainable business.",
    icon: Target,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    id: "necessity",
    title: "Necessity-Driven Entrepreneur",
    description:
      "Starts a business because suitable employment or income opportunities are limited, or because self-employment is a practical way to earn a living.",
    example:
      "A person starts a home-based food service or repair activity after struggling to find suitable paid work.",
    reality:
      "Necessity-driven businesses can become successful, but the initial decision may be shaped more by immediate income needs than by a planned growth opportunity.",
    icon: HandCoins,
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
  {
    id: "digital",
    title: "Digital Entrepreneur",
    description:
      "Builds a business primarily through digital products, online services, platforms, or internet-based distribution.",
    example:
      "A developer creating a subscription software product, an online marketplace, or a digital productivity service.",
    reality:
      "A digital business may reduce the need for physical premises, but it still requires customer acquisition, maintenance, support, security, and operating expenses.",
    icon: Laptop,
    color: "text-sky-600",
    bg: "bg-sky-50",
  },
];

const comparisonRows = [
  {
    factor: "Primary Focus",
    small: "Serving a defined customer base",
    startup: "Building a scalable business",
    social: "Creating social or environmental impact",
  },
  {
    factor: "Typical Market",
    small: "Local or specialized",
    startup: "Potentially large or international",
    social: "A community or social cause",
  },
  {
    factor: "Growth Approach",
    small: "Steady and controlled",
    startup: "Designed for rapid expansion",
    social: "Growth linked to sustainable impact",
  },
  {
    factor: "Main Success Measure",
    small: "Customer loyalty and financial health",
    startup: "Growth and business sustainability",
    social: "Meaningful impact and sustainability",
  },
  {
    factor: "Possible Example",
    small: "A neighbourhood bakery",
    startup: "A software platform",
    social: "An affordable learning initiative",
  },
];

const selectionFactors = [
  {
    title: "Your Main Objective",
    description:
      "Do you want to serve a local market, build a high-growth company, solve a social problem, or create an independent professional business?",
    icon: Target,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    title: "Available Resources",
    description:
      "Consider your savings, skills, equipment, team, time, and access to finance before selecting a business model.",
    icon: Wallet,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    title: "Customer Demand",
    description:
      "The approach must match a real customer or community need. An attractive idea is not enough without demand.",
    icon: Users,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    title: "Risk And Growth Expectations",
    description:
      "Think about how much uncertainty you can manage and whether you prefer controlled growth or a more ambitious expansion plan.",
    icon: TrendingUp,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
];

export default function TypesOfEntrepreneursPage() {
  return (
    <main className="w-full bg-white text-slate-800">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">

        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 px-5 py-8 sm:px-9 sm:py-11 lg:px-12">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-sky-200/40 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm font-bold text-blue-700 shadow-sm">
                <Network size={16} />
                Business & Entrepreneurship
              </div>

              <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
                Types Of{" "}
                <span className="text-blue-600">Entrepreneurs:</span>{" "}
                Different People,  <span className="text-blue-600">Different Business</span>{" "} Paths
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Not every entrepreneur wants to build a large company. Some
                create local businesses, some develop technology startups, and
                others focus on solving social problems. Understanding these
                different types helps explain why people start businesses and
                how their goals influence the way they operate.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-white/80 px-3 py-2 text-sm text-slate-700">
                  <Store size={17} className="text-orange-600" />
                  Small Businesses
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-white/80 px-3 py-2 text-sm text-slate-700">
                  <Rocket size={17} className="text-violet-600" />
                  Startups
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-white/80 px-3 py-2 text-sm text-slate-700">
                  <HeartHandshake size={17} className="text-emerald-600" />
                  Social Impact
                </div>
              </div>
            </div>

            {/* Hero Iconic Diagram */}
            <div className="mx-auto w-full max-w-sm">
              <div className="rounded-3xl border border-white bg-white/85 p-5 shadow-xl shadow-blue-900/5 backdrop-blur-sm">
                <div className="mb-5 flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-slate-800">
                    Different Entrepreneurial Paths
                  </p>
                  <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
                    Overview
                  </span>
                </div>

                <div className="flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 shadow-sm">
                    <Lightbulb size={31} />
                  </div>
                </div>

                <div className="my-3 flex justify-center">
                  <ArrowDown size={21} className="text-blue-500" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-orange-100 bg-orange-50 p-3 text-center">
                    <Store className="mx-auto text-orange-600" size={24} />
                    <p className="mt-2 text-xs font-bold text-slate-800">
                      Small Business
                    </p>
                  </div>

                  <div className="rounded-2xl border border-violet-100 bg-violet-50 p-3 text-center">
                    <Rocket className="mx-auto text-violet-600" size={24} />
                    <p className="mt-2 text-xs font-bold text-slate-800">
                      Scalable Startup
                    </p>
                  </div>

                  <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-3 text-center">
                    <HeartHandshake
                      className="mx-auto text-emerald-600"
                      size={24}
                    />
                    <p className="mt-2 text-xs font-bold text-slate-800">
                      Social Impact
                    </p>
                  </div>

                  <div className="rounded-2xl border border-amber-100 bg-amber-50 p-3 text-center">
                    <Building2
                      className="mx-auto text-amber-600"
                      size={24}
                    />
                    <p className="mt-2 text-xs font-bold text-slate-800">
                      Corporate
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-xl bg-slate-50 p-3 text-center">
                  <p className="text-xs leading-5 text-slate-600">
                    Different goals and approaches can all lead to
                    entrepreneurship.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Learning Guide */}
        <section className="mt-8 hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:block">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <ClipboardCheck size={21} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-950">
                What You Will Understand
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">
                Explore each entrepreneurial approach and understand how it
                works in real life.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {learningTopics.map((topic) => {
              const Icon = topic.icon;

              return (
                <a
                  key={topic.href}
                  href={topic.href}
                  className="group flex gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3 transition hover:border-blue-200 hover:bg-blue-50/60"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${topic.bg} ${topic.color}`}
                  >
                    <Icon size={19} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-800 group-hover:text-blue-700">
                      {topic.title}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {topic.description}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {/* Meaning */}
        <section id="meaning" className="mt-12 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Compass size={23} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Understanding The Classification
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                Why Are Entrepreneurs Divided Into Different Types?
              </h2>
            </div>
          </div>

          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>
              An entrepreneur is someone who takes the initiative to create or
              develop a business or venture by identifying an opportunity,
              organizing resources, and accepting responsibility for the
              outcome. However, entrepreneurs do not all have the same
              objectives, resources, markets, or growth plans.
            </p>

            <p>
              One person may want to run a profitable neighbourhood shop.
              Another may want to develop a technology platform used by
              millions of people. A third may want to improve access to
              education or healthcare. All three can be entrepreneurs, but
              their approaches are different.
            </p>

            <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-5 sm:p-6">
              <h3 className="font-bold text-slate-900">
                Think Of Entrepreneur Types As Different Business Directions
              </h3>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-orange-100 bg-white p-4 text-center">
                  <Store className="mx-auto text-orange-600" size={27} />
                  <p className="mt-2 font-bold text-slate-900">
                    Local Success
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Serve a specific market.
                  </p>
                </div>

                <div className="rounded-xl border border-violet-100 bg-white p-4 text-center">
                  <Rocket className="mx-auto text-violet-600" size={27} />
                  <p className="mt-2 font-bold text-slate-900">
                    Large-Scale Growth
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Expand a repeatable model.
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-100 bg-white p-4 text-center">
                  <HeartHandshake
                    className="mx-auto text-emerald-600"
                    size={27}
                  />
                  <p className="mt-2 font-bold text-slate-900">
                    Social Change
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Address a wider problem.
                  </p>
                </div>
              </div>
            </div>

            <p>
              These classifications help us understand the primary direction
              of a venture. They are not rigid boxes: one entrepreneur may fit
              several categories at the same time or move between them as the
              business develops.
            </p>
          </div>
        </section>
<AdSlot />
        {/* Small Business */}
        <section id="small-business" className="mt-14 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
              <Store size={23} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Type 01
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                Small Business Entrepreneurs
              </h2>
            </div>
          </div>

          <p className="text-base leading-8 text-slate-600">
            Small business entrepreneurs create businesses that generally
            operate within a local area or a defined customer segment. Their
            businesses may include shops, restaurants, workshops, service
            providers, and independent professional practices.
          </p>

          <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_0.9fr]">
            <div className="rounded-2xl border border-orange-100 bg-orange-50/60 p-5">
              <h3 className="font-bold text-slate-900">
                How This Entrepreneur Operates
              </h3>
              <div className="mt-4 space-y-3">
                {[
                  "Identifies a local customer need.",
                  "Arranges premises, equipment, supplies, or skills.",
                  "Provides products or services to customers.",
                  "Manages daily expenses and customer relationships.",
                  "Works toward stable revenue and repeat business.",
                ].map((item, index) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 shrink-0 text-orange-600"
                      size={18}
                    />
                    <p className="text-sm leading-6 text-slate-700">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                <Coffee size={25} />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
                Real-World Example
              </p>
              <h3 className="mt-2 font-bold text-slate-900">
                A Neighbourhood Bakery
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                A person opens a bakery near a residential area. Customers
                visit for bread, cakes, and snacks. The owner focuses on
                freshness, reasonable pricing, cleanliness, and familiar
                customer relationships.
              </p>
              <div className="mt-4 rounded-xl bg-slate-50 p-3">
                <p className="text-sm font-bold text-slate-800">
                  What Matters Most?
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Product quality, daily sales, cost control, location, and
                  repeat customers.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-amber-100 bg-amber-50/70 p-5">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-1 shrink-0 text-amber-600" size={21} />
              <div>
                <h3 className="font-bold text-slate-900">
                  The Reality
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  A small business is not necessarily easy to operate.
                  Customers may be seasonal, rent and wages can rise, and the
                  owner may need to manage several responsibilities personally.
                  A business can remain small by choice and still be successful
                  if it meets its objectives and remains financially healthy.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Scalable Startup */}
        <section id="startup" className="mt-14 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <Rocket size={23} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Type 02
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                Scalable Startup Entrepreneurs
              </h2>
            </div>
          </div>

          <p className="text-base leading-8 text-slate-600">
            These entrepreneurs build ventures with the intention of reaching
            a much larger market. They often develop products or services that
            can be delivered repeatedly to many customers through technology,
            standardized processes, or a scalable distribution model.
          </p>

          <div className="mt-5 rounded-2xl border border-violet-100 bg-violet-50/60 p-5 sm:p-6">
            <h3 className="font-bold text-slate-900">
              How A Scalable Business Can Grow
            </h3>

            <div className="mt-5 grid gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-violet-100 bg-white p-4 text-center">
                <Lightbulb className="mx-auto text-amber-600" size={25} />
                <p className="mt-2 text-sm font-bold text-slate-900">
                  Product Idea
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Identify a repeatable need.
                </p>
              </div>

              <div className="rounded-xl border border-violet-100 bg-white p-4 text-center">
                <Laptop className="mx-auto text-blue-600" size={25} />
                <p className="mt-2 text-sm font-bold text-slate-900">
                  Build
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Develop the product or service.
                </p>
              </div>

              <div className="rounded-xl border border-violet-100 bg-white p-4 text-center">
                <Users className="mx-auto text-emerald-600" size={25} />
                <p className="mt-2 text-sm font-bold text-slate-900">
                  Find Customers
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Validate demand and usability.
                </p>
              </div>

              <div className="rounded-xl border border-violet-100 bg-white p-4 text-center">
                <ChartNoAxesCombined
                  className="mx-auto text-violet-600"
                  size={25}
                />
                <p className="mt-2 text-sm font-bold text-slate-900">
                  Expand
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Grow through repeatable operations.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-5">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Smartphone size={23} />
              </div>
              <h3 className="font-bold text-slate-900">
                Example: A Digital Learning Platform
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                A founder develops an online platform where students can
                access learning resources. Instead of opening a separate
                physical classroom for every location, the platform can serve
                users across different regions through digital delivery.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <Globe size={23} />
              </div>
              <h3 className="font-bold text-slate-900">
                Example: A Software Platform
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                A team creates appointment-management software for clinics.
                The same core product can be offered to many clinics, with
                suitable configuration and support.
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-rose-100 bg-rose-50/60 p-5">
            <h3 className="font-bold text-slate-900">
              The Reality Of Startup Growth
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              A startup may attract users without generating enough revenue to
              cover its costs. More customers can also create new expenses,
              technical demands, and support requirements. Growth is useful
              only when the business can manage it sustainably. External
              investment can support expansion, but it also comes with
              expectations and possible ownership dilution.
            </p>
          </div>
        </section>

        {/* Social Entrepreneurs */}
        <section id="social" className="mt-14 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <HeartHandshake size={23} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Type 03
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                Social Entrepreneurs
              </h2>
            </div>
          </div>

          <p className="text-base leading-8 text-slate-600">
            Social entrepreneurs focus on addressing problems that affect
            communities or the environment. Their ventures may operate as
            businesses, nonprofit organizations, or hybrid structures,
            depending on their mission, funding, and legal model.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">
              <GraduationCap className="text-emerald-600" size={27} />
              <h3 className="mt-3 font-bold text-slate-900">
                Education Access
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Creating affordable learning opportunities for students who
                have limited access to educational resources.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
              <Sprout className="text-blue-600" size={27} />
              <h3 className="mt-3 font-bold text-slate-900">
                Environmental Solutions
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Developing practical ways to reduce waste, reuse materials, or
                improve resource efficiency.
              </p>
            </div>

            <div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-5">
              <Handshake className="text-amber-600" size={27} />
              <h3 className="mt-3 font-bold text-slate-900">
                Community Livelihoods
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Creating market opportunities and income-generating activities
                for underserved groups.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-emerald-200 bg-white p-5 sm:p-6">
            <h3 className="font-bold text-slate-900">
              Social Impact And Financial Sustainability
            </h3>

            <div className="mt-5 grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
              <div className="rounded-xl bg-emerald-50 p-4 text-center">
                <HeartHandshake
                  className="mx-auto text-emerald-600"
                  size={27}
                />
                <p className="mt-2 font-bold text-slate-900">
                  Social Mission
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Address a meaningful problem.
                </p>
              </div>

              <div className="flex justify-center">
                <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-bold text-slate-600">
                  Together
                </span>
              </div>

              <div className="rounded-xl bg-blue-50 p-4 text-center">
                <CircleDollarSign
                  className="mx-auto text-blue-600"
                  size={27}
                />
                <p className="mt-2 font-bold text-slate-900">
                  Financial Model
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Secure resources to continue.
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              A social venture must consider whether it can continue delivering
              its mission. Depending on its structure, it may receive revenue
              from customers, grants, donations, partnerships, or a combination
              of funding sources.
            </p>
          </div>
        </section>

        {/* Other Types */}
        <section id="other-types" className="mt-14 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Network size={23} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                More Entrepreneurial Approaches
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                Other Important Types Of Entrepreneurs
              </h2>
            </div>
          </div>

          <p className="mb-6 text-base leading-8 text-slate-600">
            Beyond the three broad categories above, entrepreneurs can also be
            described by how they create value, where they work, how they enter
            a market, or how they approach business ownership.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {otherTypes.map((type) => {
              const Icon = type.icon;

              return (
                <article
                  key={type.id}
                  id={type.id}
                  className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${type.bg} ${type.color}`}
                    >
                      <Icon size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">
                        {type.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        {type.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl bg-slate-50 p-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Example
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-700">
                      {type.example}
                    </p>
                  </div>

                  <div className="mt-3 flex items-start gap-2">
                    <Eye
                      size={17}
                      className="mt-1 shrink-0 text-blue-600"
                    />
                    <p className="text-sm leading-6 text-slate-600">
                      <strong className="text-slate-800">Reality:</strong>{" "}
                      {type.reality}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
            <h3 className="font-bold text-slate-900">
              One Person Can Fit More Than One Category
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              For example, a person may start a digital business that is both
              innovative and scalable. If its main purpose is to address a
              social problem, it may also be described as a social enterprise.
              These labels explain different dimensions of the same venture,
              rather than always representing separate groups.
            </p>
          </div>
        </section>

        {/* Comparison */}
        <section id="comparison" className="mt-14 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Scale size={23} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Compare The Main Approaches
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                Small Business Vs Startup Vs Social Entrepreneur
              </h2>
            </div>
          </div>

          <p className="mb-5 text-base leading-8 text-slate-600">
            These three approaches are useful to compare because they show how
            business objectives can change the way a venture is designed and
            managed.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-slate-50">
                  <th className="border-b border-slate-200 p-4 font-bold text-slate-900">
                    Factor
                  </th>
                  <th className="border-b border-slate-200 p-4 font-bold text-orange-700">
                    Small Business
                  </th>
                  <th className="border-b border-slate-200 p-4 font-bold text-violet-700">
                    Scalable Startup
                  </th>
                  <th className="border-b border-slate-200 p-4 font-bold text-emerald-700">
                    Social Entrepreneur
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparisonRows.map((row) => (
                  <tr key={row.factor}>
                    <td className="p-4 font-bold text-slate-800">
                      {row.factor}
                    </td>
                    <td className="p-4 leading-6 text-slate-600">
                      {row.small}
                    </td>
                    <td className="p-4 leading-6 text-slate-600">
                      {row.startup}
                    </td>
                    <td className="p-4 leading-6 text-slate-600">
                      {row.social}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-orange-100 bg-orange-50 p-4">
              <p className="font-bold text-orange-800">
                Local Customer Focus
              </p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                A neighbourhood business can prioritize stable local demand.
              </p>
            </div>
            <div className="rounded-xl border border-violet-100 bg-violet-50 p-4">
              <p className="font-bold text-violet-800">
                Growth Potential
              </p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                A startup may prioritize a repeatable model for expansion.
              </p>
            </div>
            <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
              <p className="font-bold text-emerald-800">
                Mission-Driven Value
              </p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                A social venture may prioritize measurable community impact.
              </p>
            </div>
          </div>
        </section>
<AdSlot />
        {/* Choosing */}
        <section id="choosing" className="mt-14 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <Target size={23} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Applying The Knowledge
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                How Do You Decide Which Entrepreneurial Path Fits?
              </h2>
            </div>
          </div>

          <p className="mb-6 text-base leading-8 text-slate-600">
            There is no universally best type of entrepreneur. The right
            approach depends on the problem being solved, the people being
            served, available resources, personal objectives, and the level of
            uncertainty someone is prepared to manage.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {selectionFactors.map((factor) => {
              const Icon = factor.icon;

              return (
                <div
                  key={factor.title}
                  className="flex gap-4 rounded-2xl border border-slate-200 p-5"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${factor.bg} ${factor.color}`}
                  >
                    <Icon size={23} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">
                      {factor.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {factor.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-5 sm:p-6">
            <h3 className="font-bold text-slate-900">
              A Practical Way To Think About It
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              If you want to serve a nearby community, a small business model
              may be suitable. If you have a solution that can be delivered to
              a much larger market, a scalable startup model may be worth
              exploring. If your central objective is to address a social
              problem, a social enterprise approach may be appropriate.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              The category should follow the actual purpose and operating
              model of the venture, not simply the label that sounds most
              impressive.
            </p>
          </div>
        </section>

        {/* Final Visualization */}
        <section
          id="visualization"
          className="mt-16 scroll-mt-24 overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-50 p-5 sm:p-8 lg:p-9"
        >
          <div className="mb-7">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-blue-700">
              <Eye size={15} />
              Real-Life Visualization
            </div>

            <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
              Imagine You Notice A Lack Of Affordable Food In Your Area
            </h2>

            <p className="mt-3 max-w-3xl text-base leading-8 text-slate-600">
              You discover that people in your town struggle to find
              affordable, convenient meals. You have an idea to solve this
              problem. But the same problem can lead to different
              entrepreneurial paths depending on your goals and approach.
            </p>
          </div>

          <div className="rounded-2xl border border-white bg-white/90 p-4 shadow-sm sm:p-6">
            <div className="mx-auto max-w-sm rounded-2xl border border-blue-100 bg-blue-50 p-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                <UtensilsIcon />
              </div>
              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-blue-700">
                The Shared Problem
              </p>
              <h3 className="mt-1 font-bold text-slate-900">
                People Need Affordable Meals
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                You identify a real customer need and decide to explore a
                possible solution.
              </p>
            </div>

            <div className="my-5 flex justify-center">
              <ArrowDown size={25} className="text-blue-500" />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-orange-100 bg-orange-50 p-4">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-orange-600 shadow-sm">
                  <Store size={23} />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-orange-700">
                  Path A
                </p>
                <h3 className="mt-2 font-bold text-slate-900">
                  Small Business Entrepreneur
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  You open a local food shop and focus on serving customers in
                  your neighbourhood.
                </p>
              </div>

              <div className="rounded-2xl border border-violet-100 bg-violet-50 p-4">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm">
                  <Rocket size={23} />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-violet-700">
                  Path B
                </p>
                <h3 className="mt-2 font-bold text-slate-900">
                  Scalable Startup Entrepreneur
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  You build a digital meal-ordering platform that could serve
                  multiple towns.
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
                  <HeartHandshake size={23} />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Path C
                </p>
                <h3 className="mt-2 font-bold text-slate-900">
                  Social Entrepreneur
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  You create an initiative focused on affordable meals for
                  people who need additional support.
                </p>
              </div>
            </div>

            <div className="my-5 flex justify-center">
              <ArrowDown size={25} className="text-blue-500" />
            </div>

            <div className="rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-600 to-indigo-600 p-5 text-white sm:p-6">
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                  <Target size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">
                    Same Problem, Different Entrepreneurial Paths
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-blue-50">
                    The original problem is the same, but the objective,
                    customer group, operating model, and growth strategy change.
                    This is why entrepreneurs can be classified into different
                    types.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-blue-100 bg-white/80 p-5">
            <Lightbulb className="mt-1 shrink-0 text-blue-600" size={22} />
            <div>
              <h3 className="font-bold text-slate-900">
                The Main Lesson
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Different types of entrepreneurs are not simply different
                job titles. They represent different ways of identifying
                opportunities, organizing resources, creating value, and
                defining what success means for a business.
              </p>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mt-12 border-t border-slate-200 pt-8">
          <h2 className="text-2xl font-bold text-slate-950">
            Final Understanding
          </h2>

          <p className="mt-4 text-base leading-8 text-slate-600">
            Entrepreneurs can be classified by their goals, market focus,
            business models, and approach to innovation. Small business
            entrepreneurs may prioritize stable local operations, scalable
            startup founders may aim for rapid expansion, and social
            entrepreneurs may focus on solving community problems. Other
            approaches include innovative, imitative, corporate, lifestyle,
            serial, necessity-driven, and digital entrepreneurship.
          </p>

          <p className="mt-4 text-base leading-8 text-slate-600">
            These categories can overlap. Understanding them helps explain
            that entrepreneurship is not one fixed journey: people can build
            different kinds of ventures based on the opportunities they see
            and the value they want to create.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <Store className="shrink-0 text-orange-600" size={22} />
              <p className="text-sm font-bold text-slate-800">
                Different Business Goals
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <Rocket className="shrink-0 text-violet-600" size={22} />
              <p className="text-sm font-bold text-slate-800">
                Different Growth Paths
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <HeartHandshake className="shrink-0 text-emerald-600" size={22} />
              <p className="text-sm font-bold text-slate-800">
                Different Ways To Create Value
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function UtensilsIcon() {
  return <Coffee size={27} />;
}