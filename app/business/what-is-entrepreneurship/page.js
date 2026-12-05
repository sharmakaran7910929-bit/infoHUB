import {
  Lightbulb,
  Target,
  TrendingUp,
  Users,
  Wallet,
  ShieldCheck,
  Search,
  ClipboardCheck,
  Rocket,
  Store,
  ShoppingBag,
  Smartphone,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  CircleDollarSign,
  Handshake,
  ArrowRight,
  ArrowDown,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Package,
  Megaphone,
  Settings,
  Calculator,
  BadgeCheck,
  RefreshCw,
  Banknote,
  MapPin,
  MessageCircle,
  Coffee,
  GraduationCap,
  Building2,
  Boxes,
  Lightbulb as IdeaIcon,
  Scale,
  Eye,
  UsersRound,
  HeartHandshake,
  Zap,
  BarChart3,
  FileText,
  CircleCheck,
  CircleHelp,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title:
    "What Is Entrepreneurship? Meaning, Examples, Process & How It Works | PriceTag HUB",
  description:
    "Understand what entrepreneurship really means, how entrepreneurs identify opportunities, build businesses, manage risks, earn revenue, and turn ideas into real-world solutions.",
  keywords: [
    "what is entrepreneurship",
    "entrepreneurship meaning",
    "entrepreneur meaning",
    "how entrepreneurship works",
    "entrepreneurship examples",
    "starting a business",
    "business opportunities",
    "entrepreneurship process",
    "types of entrepreneurship",
    "entrepreneurship in real life",
  ],
  alternates: {
    canonical: "/business/entrepreneurship",
  },
};

const learningTopics = [
  {
    title: "Meaning Of Entrepreneurship",
    description: "What entrepreneurship actually involves.",
    href: "#meaning",
    icon: Lightbulb,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    title: "How It Works In Reality",
    description: "How an idea becomes a working business.",
    href: "#how-it-works",
    icon: Rocket,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    title: "Finding Business Opportunities",
    description: "Recognizing problems people may pay to solve.",
    href: "#opportunities",
    icon: Search,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    title: "Types Of Entrepreneurship",
    description: "Different ways of building and operating businesses.",
    href: "#types",
    icon: Building2,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    title: "Money, Costs And Profit",
    description: "Understanding the financial side of a business.",
    href: "#money",
    icon: CircleDollarSign,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    title: "Risks And Challenges",
    description: "What can go wrong and why preparation matters.",
    href: "#risks",
    icon: ShieldCheck,
    color: "text-rose-600",
    bg: "bg-rose-50",
  },
  {
    title: "Starting A Business",
    description: "A practical path from idea to first customer.",
    href: "#starting",
    icon: ClipboardCheck,
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
  {
    title: "Real-Life Situation",
    description: "See how an everyday problem can become a business.",
    href: "#real-life-visualization",
    icon: Eye,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
];

const opportunitySteps = [
  {
    number: "01",
    title: "Observe",
    description:
      "Notice repeated problems, inconvenience, unmet needs, or wasted time.",
    icon: Eye,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    number: "02",
    title: "Investigate",
    description:
      "Talk to potential customers and understand whether the problem is important to them.",
    icon: Search,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    number: "03",
    title: "Test",
    description:
      "Try a small version of the solution before investing heavily in it.",
    icon: ClipboardCheck,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "Use customer feedback and actual results to refine the product or service.",
    icon: RefreshCw,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
];

const businessTypes = [
  {
    title: "Small Business Entrepreneurship",
    description:
      "Building a business that serves a local or specific customer base, often with a relatively small team.",
    examples: "A bakery, repair shop, local restaurant, or independent design studio.",
    icon: Store,
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
  {
    title: "Scalable Startup Entrepreneurship",
    description:
      "Creating a business designed to grow rapidly by serving a larger market, often through technology or a repeatable business model.",
    examples: "A software platform, technology startup, or digital service.",
    icon: Rocket,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    title: "Social Entrepreneurship",
    description:
      "Building an organization that addresses a social or environmental problem while developing a financially sustainable operating model.",
    examples: "Affordable learning services or businesses that reduce waste.",
    icon: HeartHandshake,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    title: "Corporate Entrepreneurship",
    description:
      "Developing new products, services, or business opportunities within an existing organization.",
    examples: "A large company creating a new digital service or entering a new market.",
    icon: Building2,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    title: "Innovative Entrepreneurship",
    description:
      "Introducing a new product, process, service, or business approach that creates a different way to solve a problem.",
    examples: "Developing a new payment method or a more efficient delivery system.",
    icon: Zap,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    title: "Lifestyle Entrepreneurship",
    description:
      "Creating a business around a particular skill, interest, or preferred way of working, rather than pursuing growth at any cost.",
    examples: "A photography studio, independent consultancy, or specialist craft business.",
    icon: Coffee,
    color: "text-rose-600",
    bg: "bg-rose-50",
  },
];

const challenges = [
  {
    title: "Uncertain Demand",
    description:
      "People may appreciate an idea but still may not be willing to pay for it.",
    icon: Users,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    title: "Limited Cash",
    description:
      "A business can face financial pressure when expenses arrive before sufficient revenue.",
    icon: Wallet,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    title: "Competition",
    description:
      "Other businesses may offer similar solutions, sometimes at lower prices or with stronger customer relationships.",
    icon: Scale,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    title: "Operational Problems",
    description:
      "Delivery delays, supplier issues, quality problems, and poor processes can affect customer satisfaction.",
    icon: Settings,
    color: "text-rose-600",
    bg: "bg-rose-50",
  },
  {
    title: "Changing Customer Needs",
    description:
      "A product that customers want today may become less relevant as preferences and circumstances change.",
    icon: RefreshCw,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    title: "Personal Pressure",
    description:
      "Entrepreneurs may have to manage uncertainty, long working hours, responsibility, and difficult decisions.",
    icon: Clock,
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
];

const startingSteps = [
  {
    number: "01",
    title: "Find A Real Problem",
    description:
      "Start with a problem that a particular group of people genuinely experiences.",
    icon: Search,
  },
  {
    number: "02",
    title: "Understand The Customer",
    description:
      "Learn who faces the problem, how frequently it occurs, and what they currently do about it.",
    icon: UsersRound,
  },
  {
    number: "03",
    title: "Design A Solution",
    description:
      "Create a product or service that addresses the problem in a practical way.",
    icon: Lightbulb,
  },
  {
    number: "04",
    title: "Check The Numbers",
    description:
      "Estimate costs, possible selling prices, demand, and the amount of money needed to operate.",
    icon: Calculator,
  },
  {
    number: "05",
    title: "Test On A Small Scale",
    description:
      "Serve a limited number of customers and observe their actual response.",
    icon: ClipboardCheck,
  },
  {
    number: "06",
    title: "Build And Improve",
    description:
      "Improve the offering, establish reliable operations, and grow when the business can support it.",
    icon: TrendingUp,
  },
];

export default function EntrepreneurshipPage() {
  return (
    <main className="w-full bg-white text-slate-800">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">

        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 px-5 py-8 sm:px-9 sm:py-11 lg:px-12">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-sky-200/40 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm font-bold text-blue-700 shadow-sm">
                <Lightbulb size={16} />
                Business & Entrepreneurship
              </div>

              <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
                What Is{" "}
                <span className="text-blue-600">EntrepreneurShip?</span>{" "}
                How Ideas Become <span className="text-blue-600">Real Businesses</span>{" "}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Every business begins somewhere. Sometimes it starts with an
                everyday inconvenience, sometimes with a new idea, and
                sometimes with a better way of doing something people already
                need. Entrepreneurship is the process of turning such
                opportunities into something valuable through action,
                experimentation, and responsibility.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-white/80 px-3 py-2 text-sm text-slate-700">
                  <Target size={17} className="text-blue-600" />
                  Solve Real Problems
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-white/80 px-3 py-2 text-sm text-slate-700">
                  <TrendingUp size={17} className="text-emerald-600" />
                  Create Value
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-white/80 px-3 py-2 text-sm text-slate-700">
                  <Rocket size={17} className="text-violet-600" />
                  Build Something
                </div>
              </div>
            </div>

            {/* Hero Diagram */}
            <div className="mx-auto w-full max-w-sm">
              <div className="rounded-3xl border border-white bg-white/80 p-5 shadow-xl shadow-blue-900/5 backdrop-blur-sm">
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-sm font-bold text-slate-800">
                    From Idea To Business
                  </p>
                  <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
                    The Journey
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 rounded-2xl border border-amber-100 bg-amber-50 p-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                      <Lightbulb size={23} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">An Idea</p>
                      <p className="text-xs text-slate-600">
                        Notice an opportunity
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowDown size={19} className="text-blue-500" />
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                      <ClipboardCheck size={23} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">A Solution</p>
                      <p className="text-xs text-slate-600">
                        Build and test the idea
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowDown size={19} className="text-blue-500" />
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-violet-100 bg-violet-50 p-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                      <ShoppingBag size={23} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Customers</p>
                      <p className="text-xs text-slate-600">
                        People receive value
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowDown size={19} className="text-blue-500" />
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                      <ChartNoAxesCombined size={23} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">A Business</p>
                      <p className="text-xs text-slate-600">
                        A model that can sustain itself
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-5 rounded-xl bg-slate-50 px-3 py-2.5 text-center text-xs leading-5 text-slate-600">
                  An idea becomes a business only when it works in the real
                  world.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What You Will Understand */}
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
                Follow these topics to understand entrepreneurship step by step.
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
                    <p className="text-sm font-bold text-slate-800 transition group-hover:text-blue-700">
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
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Lightbulb size={23} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Understanding The Concept
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                What Does Entrepreneurship Actually Mean?
              </h2>
            </div>
          </div>

          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>
              <strong className="text-slate-900">Entrepreneurship</strong> is
              the process of identifying an opportunity, organizing the
              resources needed to pursue it, and creating a business or
              initiative that delivers value to people. It involves making
              decisions, taking calculated risks, and accepting responsibility
              for the results.
            </p>

            <p>
              An entrepreneur is the person who takes the initiative to make
              this happen. That person may create a new product, open a local
              shop, develop software, provide a service, or introduce a better
              way of solving an existing problem.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                  <Lightbulb size={21} />
                </div>
                <h3 className="font-bold text-slate-900">Entrepreneur</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  The individual who identifies an opportunity and takes
                  responsibility for developing a solution or business.
                </p>
              </div>

              <div className="rounded-2xl border border-violet-100 bg-violet-50/70 p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm">
                  <Rocket size={21} />
                </div>
                <h3 className="font-bold text-slate-900">Entrepreneurship</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  The overall activity of discovering opportunities,
                  organizing resources, creating value, and building something
                  that can operate in the real world.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border-l-4 border-blue-500 bg-slate-50 p-5">
              <p className="font-bold text-slate-900">
                The important distinction
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Having an idea does not automatically make someone an
                entrepreneur. Entrepreneurship begins to take shape when a
                person acts on an opportunity, tests a solution, organizes
                resources, and works to create something people actually value.
              </p>
            </div>
          </div>
        </section>
<AdSlot />
        {/* How It Works */}
        <section id="how-it-works" className="mt-14 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Rocket size={23} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                From Thought To Action
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                How Does Entrepreneurship Work In Reality?
              </h2>
            </div>
          </div>

          <p className="mb-6 text-base leading-8 text-slate-600">
            Consider someone who notices that people in a residential area
            struggle to find fresh, affordable breakfast before going to work.
            The person sees a possible opportunity, but opening a food shop
            immediately would be a decision based on an assumption. A more
            thoughtful entrepreneur investigates first.
          </p>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="grid grid-cols-1 divide-y divide-slate-100 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              <div className="p-5">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                  <Eye size={24} />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
                  Step 01
                </p>
                <h3 className="mt-2 font-bold text-slate-900">
                  Notice A Need
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  People need breakfast but have limited time in the morning.
                </p>
              </div>

              <div className="p-5">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <MessageCircle size={24} />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  Step 02
                </p>
                <h3 className="mt-2 font-bold text-slate-900">
                  Understand Demand
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Talk to residents and find out what they would actually buy.
                </p>
              </div>

              <div className="p-5">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                  <Coffee size={24} />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-violet-600">
                  Step 03
                </p>
                <h3 className="mt-2 font-bold text-slate-900">
                  Test The Offer
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Start with a small breakfast menu and a limited number of
                  orders.
                </p>
              </div>

              <div className="p-5">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <TrendingUp size={24} />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                  Step 04
                </p>
                <h3 className="mt-2 font-bold text-slate-900">
                  Improve And Grow
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Improve the menu and operations based on actual customer
                  response.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">
            <div className="flex items-start gap-3">
              <BadgeCheck className="mt-1 shrink-0 text-emerald-600" size={21} />
              <div>
                <h3 className="font-bold text-slate-900">
                  What Makes This Entrepreneurship?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  The person is not simply selling breakfast. They are
                  identifying a customer need, testing whether a solution is
                  useful, organizing supplies and operations, and trying to
                  create a financially sustainable service.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Opportunities */}
        <section id="opportunities" className="mt-14 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <Search size={23} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Finding Possibilities
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                How Do Entrepreneurs Find Business Opportunities?
              </h2>
            </div>
          </div>

          <p className="mb-6 text-base leading-8 text-slate-600">
            Business opportunities are not always extraordinary inventions.
            Many come from everyday situations where people face unnecessary
            costs, delays, inconvenience, limited choices, or poor service.
            Entrepreneurs pay attention to these situations and investigate
            whether a better solution is possible.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {opportunitySteps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${step.bg} ${step.color}`}
                  >
                    <Icon size={23} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-400">
                        {step.number}
                      </span>
                      <h3 className="font-bold text-slate-900">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-5 sm:p-6">
            <h3 className="font-bold text-slate-900">
              An Everyday Example: A Local Repair Service
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Imagine that residents in a neighborhood have difficulty finding
              reliable technicians for small home repairs. A person could
              investigate the most common repair needs, speak with residents,
              connect with qualified technicians, and build a service that
              helps customers find dependable assistance.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              The opportunity is not simply that repairs are needed. It is
              that customers may value a more convenient and reliable way to
              arrange them.
            </p>
          </div>

          <div className="mt-5 rounded-2xl border border-amber-100 bg-amber-50/70 p-5">
            <div className="flex items-start gap-3">
              <CircleHelp className="mt-1 shrink-0 text-amber-600" size={21} />
              <div>
                <h3 className="font-bold text-slate-900">
                  An Idea Is Not Yet A Validated Opportunity
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  A problem may exist without being commercially attractive.
                  People may not want to pay for a solution, the market may be
                  too small, or the cost of providing the service may be too
                  high. Customer research and small experiments help reveal
                  these realities before major commitments are made.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Types */}
        <section id="types" className="mt-14 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Building2 size={23} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Different Business Approaches
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                Types Of Entrepreneurship
              </h2>
            </div>
          </div>

          <p className="mb-6 text-base leading-8 text-slate-600">
            Entrepreneurship does not follow one fixed structure. Some
            entrepreneurs focus on a local market, others aim to build
            technology businesses that can scale, and some prioritize solving
            social problems. These categories describe different approaches
            and are not necessarily mutually exclusive.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {businessTypes.map((type) => {
              const Icon = type.icon;

              return (
                <div
                  key={type.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${type.bg} ${type.color}`}
                  >
                    <Icon size={24} />
                  </div>
                  <h3 className="font-bold leading-6 text-slate-900">
                    {type.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {type.description}
                  </p>
                  <div className="mt-4 rounded-xl bg-slate-50 p-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Example
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-700">
                      {type.examples}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
<AdSlot />
        {/* Real World Examples */}
        <section id="examples" className="mt-14 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
              <Store size={23} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Entrepreneurship Around Us
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                Real-World Examples Of Entrepreneurship
              </h2>
            </div>
          </div>

          <p className="mb-6 text-base leading-8 text-slate-600">
            Entrepreneurship becomes easier to understand when we look at
            businesses people interact with in everyday life. Their business
            models may be different, but each creates value for a particular
            group of customers.
          </p>

          <div className="space-y-4">
            <div className="grid gap-4 rounded-2xl border border-slate-200 p-5 sm:grid-cols-[auto_1fr]">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                <Coffee size={27} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  1. A Local Bakery
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Someone notices that nearby residents want fresh bread and
                  snacks without travelling far. They establish a bakery,
                  arrange ingredients and equipment, hire or train staff, and
                  sell products to local customers.
                </p>
                <p className="mt-2 text-sm font-bold text-orange-700">
                  Entrepreneurial activity: Serving a local customer need
                  through a physical business.
                </p>
              </div>
            </div>

            <div className="grid gap-4 rounded-2xl border border-slate-200 p-5 sm:grid-cols-[auto_1fr]">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Smartphone size={27} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  2. A Digital Service Company
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  A developer identifies that small businesses struggle with
                  managing appointments. They build an online booking service
                  that helps customers schedule appointments and helps
                  businesses organize their work.
                </p>
                <p className="mt-2 text-sm font-bold text-blue-700">
                  Entrepreneurial activity: Using technology to solve an
                  operational problem.
                </p>
              </div>
            </div>

            <div className="grid gap-4 rounded-2xl border border-slate-200 p-5 sm:grid-cols-[auto_1fr]">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                <ShoppingBag size={27} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  3. An Online Retail Business
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  An entrepreneur creates an online store that sells useful
                  household products. They manage product selection, suppliers,
                  pricing, delivery, customer support, and online promotion.
                </p>
                <p className="mt-2 text-sm font-bold text-violet-700">
                  Entrepreneurial activity: Building a digital sales channel
                  around customer demand.
                </p>
              </div>
            </div>

            <div className="grid gap-4 rounded-2xl border border-slate-200 p-5 sm:grid-cols-[auto_1fr]">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <GraduationCap size={27} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  4. An Affordable Learning Centre
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  A teacher sees that students in a particular area need
                  affordable support in mathematics. They organize classes,
                  learning materials, a suitable space, and a fee structure
                  that can support the service.
                </p>
                <p className="mt-2 text-sm font-bold text-emerald-700">
                  Entrepreneurial activity: Turning professional knowledge
                  into a useful service.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
            <h3 className="font-bold text-slate-900">
              What These Examples Have In Common
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              None of these businesses needs to begin with a revolutionary
              invention. They need a customer group, a useful offering, a way
              to deliver it, and an operating model that makes financial sense.
            </p>
          </div>
        </section>

        {/* Money */}
        <section id="money" className="mt-14 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
              <CircleDollarSign size={23} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Business Economics
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                How Does An Entrepreneur Make Money?
              </h2>
            </div>
          </div>

          <p className="mb-5 text-base leading-8 text-slate-600">
            A business needs a way to receive money in exchange for the value
            it provides. This is its revenue model. The money received is not
            automatically profit because the business must also pay for
            materials, salaries, rent, technology, delivery, marketing, taxes,
            and other expenses.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                <Banknote size={23} />
              </div>
              <h3 className="font-bold text-slate-900">Revenue</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                The money a business earns from selling products, providing
                services, subscriptions, or other business activities.
              </p>
            </div>

            <div className="rounded-2xl border border-rose-100 bg-rose-50/60 p-5">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-rose-600 shadow-sm">
                <Wallet size={23} />
              </div>
              <h3 className="font-bold text-slate-900">Expenses</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                The costs involved in operating the business, such as
                ingredients, employee payments, rent, packaging, and
                transportation.
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 sm:p-6">
            <h3 className="font-bold text-slate-900">
              A Simple Business Calculation
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Suppose a small food business sells 100 meals in one day at ₹80
              each. Its sales revenue is ₹8,000. If the total expenses for
              producing and selling those meals are ₹5,500, the remaining
              amount is ₹2,500 before any other costs not included in that
              calculation.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-blue-100 bg-white p-4 text-center">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Sales Revenue
                </p>
                <p className="mt-2 text-2xl font-bold text-blue-700">
                  ₹8,000
                </p>
                <p className="mt-1 text-xs text-slate-500">100 × ₹80</p>
              </div>

              <div className="rounded-xl border border-rose-100 bg-white p-4 text-center">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Expenses
                </p>
                <p className="mt-2 text-2xl font-bold text-rose-600">
                  ₹5,500
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Operating costs
                </p>
              </div>

              <div className="rounded-xl border border-emerald-100 bg-white p-4 text-center">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Remaining Amount
                </p>
                <p className="mt-2 text-2xl font-bold text-emerald-700">
                  ₹2,500
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Before other costs
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-white/80 p-3 text-center">
              <p className="text-sm font-bold text-slate-800">
                Revenue − Expenses = Operating Surplus Before Other Costs
              </p>
            </div>
          </div>

          <h3 className="mt-7 text-lg font-bold text-slate-900">
            Common Ways Businesses Earn Revenue
          </h3>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="flex gap-3 rounded-xl border border-slate-200 p-4">
              <ShoppingBag className="mt-1 shrink-0 text-blue-600" size={21} />
              <div>
                <h4 className="font-bold text-slate-900">Product Sales</h4>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Customers pay to purchase physical or digital products.
                </p>
              </div>
            </div>

            <div className="flex gap-3 rounded-xl border border-slate-200 p-4">
              <BriefcaseBusiness
                className="mt-1 shrink-0 text-violet-600"
                size={21}
              />
              <div>
                <h4 className="font-bold text-slate-900">Service Fees</h4>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Customers pay for work, expertise, or assistance.
                </p>
              </div>
            </div>

            <div className="flex gap-3 rounded-xl border border-slate-200 p-4">
              <RefreshCw className="mt-1 shrink-0 text-emerald-600" size={21} />
              <div>
                <h4 className="font-bold text-slate-900">Subscriptions</h4>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Customers pay repeatedly for continued access or service.
                </p>
              </div>
            </div>

            <div className="flex gap-3 rounded-xl border border-slate-200 p-4">
              <Megaphone className="mt-1 shrink-0 text-orange-600" size={21} />
              <div>
                <h4 className="font-bold text-slate-900">Advertising</h4>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  A business earns money by providing advertising
                  opportunities to other organizations.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-slate-500">
            A business can use more than one revenue model. Its financial
            sustainability depends on the relationship between income,
            expenses, cash flow, and the resources required to serve customers.
          </p>
        </section>

        {/* Risks */}
        <section id="risks" className="mt-14 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <ShieldCheck size={23} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                The Reality Of Building A Business
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                Risks And Challenges Entrepreneurs Face
              </h2>
            </div>
          </div>

          <p className="mb-6 text-base leading-8 text-slate-600">
            Entrepreneurship can create opportunities, but it does not
            guarantee success. A business operates in an uncertain environment.
            Customers may not respond as expected, costs may rise, competitors
            may become stronger, and unexpected events may affect operations.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {challenges.map((challenge) => {
              const Icon = challenge.icon;

              return (
                <div
                  key={challenge.title}
                  className="rounded-2xl border border-slate-200 p-5"
                >
                  <div
                    className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl ${challenge.bg} ${challenge.color}`}
                  >
                    <Icon size={22} />
                  </div>
                  <h3 className="font-bold text-slate-900">
                    {challenge.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {challenge.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
            <div className="flex items-start gap-3">
              <AlertTriangle
                className="mt-1 shrink-0 text-amber-600"
                size={22}
              />
              <div>
                <h3 className="font-bold text-slate-900">
                  A Reality Worth Remembering
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Starting a business is not the same as building a successful
                  business. An entrepreneur may work hard and still discover
                  that customers do not want the offering or that the costs
                  make the business impractical. Testing assumptions,
                  controlling expenses, and adapting to evidence can reduce
                  avoidable mistakes, but they cannot remove every risk.
                </p>
              </div>
            </div>
          </div>
        </section>
<AdSlot />
        {/* Starting a Business */}
        <section id="starting" className="mt-14 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
              <Rocket size={23} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Turning Plans Into Action
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                How Can Someone Start An Entrepreneurial Journey?
              </h2>
            </div>
          </div>

          <p className="mb-6 text-base leading-8 text-slate-600">
            Starting does not always require a large office, a big team, or
            significant investment. Depending on the business, a person may
            begin with a small service, a basic product, or a limited test.
            What matters is understanding the customer, checking whether the
            idea is practical, and taking informed steps.
          </p>

          <div className="relative space-y-4">
            {startingSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="relative flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
                >
                  <div className="flex shrink-0 flex-col items-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                      <Icon size={23} />
                    </div>
                    {index !== startingSteps.length - 1 && (
                      <div className="mt-2 h-5 w-px bg-blue-200" />
                    )}
                  </div>

                  <div className="pt-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-blue-600">
                        STEP {step.number}
                      </span>
                      <h3 className="font-bold text-slate-900">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-5 sm:p-6">
            <h3 className="font-bold text-slate-900">
              Do You Always Need To Register A Company First?
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Not every early business experiment requires immediately
              establishing a large company structure. However, once someone
              starts conducting commercial activities, they must understand
              the legal, tax, licensing, consumer-protection, and other
              requirements that apply to their location and type of business.
              These requirements vary by jurisdiction and industry.
            </p>
          </div>
        </section>

        {/* Entrepreneurship vs Employment */}
        <section id="employment" className="mt-14 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Scale size={23} />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Understanding The Difference
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                Entrepreneurship Vs Employment
              </h2>
            </div>
          </div>

          <p className="mb-5 text-base leading-8 text-slate-600">
            Both entrepreneurship and employment contribute to the economy,
            but they involve different responsibilities and financial
            arrangements. One is not automatically better than the other.
            The right choice depends on a person's goals, circumstances,
            skills, and willingness to accept uncertainty.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-slate-50">
                  <th className="border-b border-slate-200 p-4 font-bold text-slate-900">
                    Factor
                  </th>
                  <th className="border-b border-slate-200 p-4 font-bold text-blue-700">
                    Entrepreneurship
                  </th>
                  <th className="border-b border-slate-200 p-4 font-bold text-emerald-700">
                    Employment
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="p-4 font-bold text-slate-800">Main Role</td>
                  <td className="p-4 text-slate-600">
                    Building or operating a business or initiative.
                  </td>
                  <td className="p-4 text-slate-600">
                    Performing a role within an organization.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-800">Income</td>
                  <td className="p-4 text-slate-600">
                    May come from business profits or other business
                    compensation.
                  </td>
                  <td className="p-4 text-slate-600">
                    Usually comes from salary or agreed compensation.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-800">
                    Responsibility
                  </td>
                  <td className="p-4 text-slate-600">
                    Business decisions, resources, customers, and outcomes.
                  </td>
                  <td className="p-4 text-slate-600">
                    Assigned duties and responsibilities within the role.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-800">
                    Financial Risk
                  </td>
                  <td className="p-4 text-slate-600">
                    May involve personal or business financial exposure.
                  </td>
                  <td className="p-4 text-slate-600">
                    Usually does not require financing the employer's business.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-800">
                    Decision-Making
                  </td>
                  <td className="p-4 text-slate-600">
                    Often has greater control over business direction.
                  </td>
                  <td className="p-4 text-slate-600">
                    Generally works within organizational policies and
                    authority.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-sm leading-7 text-slate-500">
            In practice, many people combine both paths. Someone can work in
            an organization while gradually testing a business idea, provided
            they follow applicable employment terms and legal requirements.
          </p>
        </section>

        {/* Final Visualization */}
        <section
          id="real-life-visualization"
          className="mt-16 scroll-mt-24 overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-50 p-5 sm:p-8 lg:p-9"
        >
          <div className="mb-7">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-blue-700">
              <Eye size={15} />
              Real-Life Visualization
            </div>

            <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
              Imagine You Notice A Problem In Your Neighbourhood
            </h2>

            <p className="mt-3 max-w-3xl text-base leading-8 text-slate-600">
              You observe that students living near a college often struggle
              to get affordable, freshly prepared lunch during short breaks.
              Instead of immediately renting a restaurant, you decide to
              investigate whether a small lunch service could solve the
              problem.
            </p>
          </div>

          <div className="rounded-2xl border border-white bg-white/90 p-4 shadow-sm sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-amber-600 shadow-sm">
                  <Eye size={23} />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                  Situation 01
                </p>
                <h3 className="mt-2 font-bold text-slate-900">
                  You Notice
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Students have limited time and few convenient lunch options.
                </p>
              </div>

              <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                  <MessageCircle size={23} />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  Situation 02
                </p>
                <h3 className="mt-2 font-bold text-slate-900">
                  You Investigate
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  You speak with students to understand their budget,
                  preferences, and actual demand.
                </p>
              </div>

              <div className="rounded-2xl border border-violet-100 bg-violet-50 p-4">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm">
                  <Package size={23} />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-violet-700">
                  Situation 03
                </p>
                <h3 className="mt-2 font-bold text-slate-900">
                  You Test
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  You offer a limited lunch menu and accept a small number of
                  orders.
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
                  <ChartNoAxesCombined size={23} />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Situation 04
                </p>
                <h3 className="mt-2 font-bold text-slate-900">
                  You Evaluate
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  You compare customer feedback, expenses, and sales before
                  deciding what to do next.
                </p>
              </div>
            </div>

            <div className="my-6 flex justify-center">
              <ArrowDown size={25} className="text-blue-500" />
            </div>

            <div className="rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-600 to-indigo-600 p-5 text-white sm:p-6">
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                  <Rocket size={29} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">
                    You Are Practising Entrepreneurship
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-blue-50">
                    You identified a potential opportunity, investigated a
                    customer problem, tested a solution, organized resources,
                    and evaluated the results. You are no longer just thinking
                    about an idea; you are working to turn it into a practical
                    business.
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
                Entrepreneurship is not simply about having money, opening a
                shop, or becoming your own boss. It is about recognizing an
                opportunity, creating something useful, and taking
                responsibility for making it work in the real world.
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
            Entrepreneurship is a practical process of turning opportunities
            into value. It brings together observation, creativity,
            decision-making, resource management, customer understanding, and
            financial responsibility. Successful entrepreneurship is not
            guaranteed by a good idea alone; it depends on how effectively
            that idea solves a real problem and how sustainably the solution
            can be delivered.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <Target className="shrink-0 text-blue-600" size={22} />
              <p className="text-sm font-bold text-slate-800">
                Identify Opportunities
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <Lightbulb className="shrink-0 text-amber-600" size={22} />
              <p className="text-sm font-bold text-slate-800">
                Create Useful Solutions
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <TrendingUp className="shrink-0 text-emerald-600" size={22} />
              <p className="text-sm font-bold text-slate-800">
                Build Sustainable Value
              </p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}