
import Link from "next/link";
import {
  ArrowRight,
  Target,
  TrendingUp,
  Handshake,
  Network,
  Search,
  Lightbulb,
  Users,
  Globe2,
  ChartNoAxesCombined,
  Building2,
  Puzzle,
  ShieldCheck,
  Compass,
  MessageCircle,
  BriefcaseBusiness,
  Rocket,
  CircleDollarSign,
  Repeat2,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Store,
  Factory,
  ShoppingBag,
  Workflow,
  Scale,
  Eye,
  Flag,
  GitBranch,
  UserRoundCheck,
  Layers3,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "What Is Business Development? Meaning, Strategy & Real-World Examples | PriceTag HUB",
  description:
    "Understand business development, how businesses find growth opportunities, build strategic partnerships, enter new markets, and create long-term business value through practical examples.",
};

const learningTopics = [
  {
    title: "Meaning Of Business Development",
    href: "#meaning",
    description: "Understand what business development actually involves.",
  },
  {
    title: "Business Development Vs Sales",
    href: "#difference",
    description: "Discover how growth strategy differs from selling.",
  },
  {
    title: "How Business Development Works",
    href: "#process",
    description: "Follow the journey from identifying an opportunity to growth.",
  },
  {
    title: "Key Areas Of Development",
    href: "#areas",
    description: "Explore markets, partnerships, products and customers.",
  },
  {
    title: "Real-World Examples",
    href: "#examples",
    description: "See how different businesses create new opportunities.",
  },
  {
    title: "Challenges And Reality",
    href: "#reality",
    description: "Understand why business development does not always succeed.",
  },
];

const developmentAreas = [
  {
    icon: Globe2,
    title: "Market Expansion",
    description:
      "Finding new locations, customer groups or geographical markets where existing products or services can create value.",
    example:
      "A local food manufacturer starts supplying its products to neighbouring cities.",
    color: "bg-blue-50 text-blue-700",
  },
  {
    icon: Handshake,
    title: "Strategic Partnerships",
    description:
      "Building relationships with other businesses to access customers, capabilities, distribution or resources.",
    example:
      "A small clothing brand partners with an established retail store to reach more buyers.",
    color: "bg-violet-50 text-violet-700",
  },
  {
    icon: Lightbulb,
    title: "Product And Service Development",
    description:
      "Identifying customer needs and developing new offerings or improving existing ones to create additional value.",
    example:
      "A tuition centre introduces online classes to serve students outside its local area.",
    color: "bg-amber-50 text-amber-700",
  },
  {
    icon: Users,
    title: "Customer Relationships",
    description:
      "Understanding customer expectations and developing long-term relationships that encourage trust and repeat business.",
    example:
      "A software company creates a dedicated support and onboarding system for business customers.",
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: Network,
    title: "Distribution And Networks",
    description:
      "Finding better ways to make products and services available to customers through distributors, retailers or other channels.",
    example:
      "A manufacturer connects with regional distributors instead of depending on direct local sales.",
    color: "bg-cyan-50 text-cyan-700",
  },
  {
    icon: TrendingUp,
    title: "New Revenue Opportunities",
    description:
      "Exploring additional ways to generate income without relying entirely on the existing business model.",
    example:
      "A furniture manufacturer starts offering installation and maintenance services.",
    color: "bg-rose-50 text-rose-700",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand The Market",
    description:
      "Study customer problems, competitors, market demand and changes in the business environment.",
    icon: Search,
    color: "bg-blue-100 text-blue-700",
  },
  {
    number: "02",
    title: "Identify Opportunities",
    description:
      "Find a realistic opportunity where the business can solve a problem or serve an unmet need.",
    icon: Target,
    color: "bg-violet-100 text-violet-700",
  },
  {
    number: "03",
    title: "Build Connections",
    description:
      "Approach potential customers, suppliers, distributors or partners who can help make the opportunity possible.",
    icon: Handshake,
    color: "bg-amber-100 text-amber-700",
  },
  {
    number: "04",
    title: "Develop A Strategy",
    description:
      "Evaluate costs, resources, risks and expected benefits before deciding how to proceed.",
    icon: Compass,
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    number: "05",
    title: "Execute And Measure",
    description:
      "Test the opportunity, monitor results and improve the approach based on actual business performance.",
    icon: ChartNoAxesCombined,
    color: "bg-cyan-100 text-cyan-700",
  },
];

export default function BusinessDevelopmentPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">

    
{/* HERO */}
<section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100">
  <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">

    <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 lg:gap-12">

      {/* LEFT: HEADING AND DESCRIPTION */}
      <div className="min-w-0">

        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm font-bold text-blue-700">
          <TrendingUp size={15} />
          Business & Growth Concepts
        </div>

        <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl xl:text-6xl">
          What Is{" "}
          <span className="text-blue-600">
            Business Development
          </span>
          ?
        </h1>

        <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 lg:text-lg">
          A business does not grow simply because it sells more.
          It grows when it discovers new opportunities, builds
          valuable relationships, reaches new customers and
          continuously develops the way it creates value.
          This is where business development plays an important role.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#meaning"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            Understand The Concept
            <ArrowRight size={17} />
          </a>

          <a
            href="#examples"
            className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-blue-400"
          >
            Explore Examples
          </a>
        </div>

        <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-500">
          <span className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-blue-600" />
            Practical Understanding
          </span>

          <span className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-blue-600" />
            Real-World Applications
          </span>
        </div>
      </div>

      {/* RIGHT: HERO DIAGRAM */}
      <div className="relative mx-auto w-full min-w-0 max-w-lg md:max-w-none">

        <div className="absolute inset-8 rounded-full bg-blue-300/20 blur-3xl" />

        <div className="relative rounded-3xl border border-blue-100 bg-white/90 p-4 shadow-xl shadow-blue-900/5 sm:p-6 lg:p-7">

          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Business Growth Model
              </p>

              <p className="mt-1 text-base font-bold text-slate-900 sm:text-lg">
                Creating New Possibilities
              </p>
            </div>

            <div className="shrink-0 rounded-xl bg-blue-50 p-3 text-blue-600">
              <Rocket size={24} />
            </div>
          </div>

          {/* EXISTING BUSINESS */}
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-sky-50 p-3 text-center sm:p-4">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Building2 size={23} />
            </div>

            <p className="mt-2 text-sm font-bold text-slate-900">
              Existing Business
            </p>

            <p className="text-xs text-slate-500">
              Products • Services • Capabilities
            </p>
          </div>

          <div className="flex justify-center py-2">
            <ArrowRight
              className="rotate-90 text-blue-400"
              size={21}
            />
          </div>

          {/* DEVELOPMENT OPPORTUNITIES */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">

            {[
              {
                icon: Search,
                name: "Opportunities",
                color: "text-violet-600 bg-violet-50",
              },
              {
                icon: Handshake,
                name: "Partnerships",
                color: "text-emerald-600 bg-emerald-50",
              },
              {
                icon: Globe2,
                name: "New Markets",
                color: "text-cyan-700 bg-cyan-50",
              },
              {
                icon: Lightbulb,
                name: "Innovation",
                color: "text-amber-600 bg-amber-50",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.name}
                  className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-100 bg-white p-2.5 sm:p-3"
                >
                  <div className={`shrink-0 rounded-lg p-2 ${item.color}`}>
                    <Icon size={17} />
                  </div>

                  <span className="text-xs font-bold text-slate-700 sm:text-sm">
                    {item.name}
                  </span>
                </div>
              );
            })}

          </div>

          <div className="flex justify-center py-2">
            <ArrowRight
              className="rotate-90 text-blue-400"
              size={21}
            />
          </div>

          {/* FINAL OUTCOME */}
          <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-3 text-center text-white sm:p-4">
            <div className="flex items-center justify-center gap-2">
              <TrendingUp size={20} />
              <span className="text-sm font-bold sm:text-base">
                Sustainable Business Growth
              </span>
            </div>

            <p className="mt-1 text-xs text-blue-100">
              Greater Reach • New Value • Long-Term Opportunities
            </p>
          </div>

        </div>

        {/* FLOATING GROWTH CARD */}
        <div className="absolute -bottom-3 right-2 rounded-xl border border-blue-100 bg-white px-3 py-2.5 shadow-lg sm:-right-3 sm:px-4 sm:py-3">
          <div className="flex items-center gap-2">
            <ChartNoAxesCombined
              className="shrink-0 text-emerald-600"
              size={20}
            />

            <div>
              <p className="text-xs font-bold text-slate-900">
                Growth Mindset
              </p>

              <p className="text-[10px] text-slate-500">
                Think Beyond Today
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  </div>
</section>


      {/* WHAT YOU WILL UNDERSTAND */}
      <section className="hidden border-b border-slate-100 bg-white md:block">
        <div className="mx-auto max-w-6xl px-8 py-9">
          <div className="mb-5">
            <p className="text-sm font-bold text-blue-600">
              YOUR LEARNING GUIDE
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              What You Will Understand
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Follow these concepts to understand how businesses create
              opportunities and develop long-term growth.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {learningTopics.map((topic, index) => (
              <a
                href={topic.href}
                key={topic.title}
                className="group rounded-xl border border-slate-100 bg-slate-50/70 p-4 transition hover:border-blue-200 hover:bg-blue-50"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-blue-600">
                    0{index + 1}
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="text-slate-400 transition group-hover:text-blue-600"
                  />
                </div>
                <h3 className="mt-2 text-sm font-bold text-slate-800">
                  {topic.title}
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {topic.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">

        {/* MEANING */}
        <section id="meaning" className="scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Target size={23} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Understanding The Foundation
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                What Is Business Development?
              </h2>
            </div>
          </div>

          <p className="leading-8 text-slate-600">
            Business development is the process of identifying, creating
            and pursuing opportunities that help a business grow over time.
            It involves understanding the market, finding potential
            customers, establishing partnerships, exploring new markets
            and developing strategies that improve the business's
            long-term position.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            The purpose is not limited to increasing immediate revenue.
            A business may develop by entering a new location, connecting
            with a powerful distributor, introducing a new service,
            improving its market position or establishing a relationship
            that creates future opportunities.
          </p>

          <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <Lightbulb className="mt-1 shrink-0 text-blue-600" size={22} />
              <div>
                <h3 className="font-bold text-slate-900">
                  Understand It Through A Simple Situation
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Imagine a small furniture manufacturer that sells
                  products only within its city. The owner discovers
                  demand in nearby cities, connects with local retailers
                  and arranges a distribution partnership.
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  The business has not necessarily invented a new product.
                  It has discovered a new way to reach customers and
                  increase its potential market. This is business
                  development in practice.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 leading-8 text-slate-600">
            In simple terms, business development asks an important
            question: <strong className="text-slate-900">
            What new opportunity can make this business more valuable
            and capable of growing?</strong>
          </p>
        </section>
<AdSlot />
        {/* DIFFERENCE */}
        <section id="difference" className="mt-16 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
              <Puzzle size={23} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                A Common Confusion
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                Business Development Vs Sales
              </h2>
            </div>
          </div>

          <p className="leading-8 text-slate-600">
            Business development and sales are closely connected,
            but they do not perform exactly the same function.
            Sales generally focuses on converting potential buyers
            into customers and generating revenue. Business development
            focuses on creating and developing opportunities that
            can expand the business.
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
            <div className="grid sm:grid-cols-2">
              <div className="bg-blue-50 p-5 sm:p-6">
                <div className="mb-4 flex items-center gap-2">
                  <Target className="text-blue-600" size={22} />
                  <h3 className="font-bold text-slate-900">
                    Business Development
                  </h3>
                </div>
                <ul className="space-y-3 text-sm leading-6 text-slate-600">
                  <li>• Finds new business opportunities.</li>
                  <li>• Builds strategic partnerships.</li>
                  <li>• Explores new markets.</li>
                  <li>• Creates long-term growth possibilities.</li>
                  <li>• Develops relationships with potential partners.</li>
                </ul>
              </div>

              <div className="border-t border-slate-200 bg-slate-50 p-5 sm:border-l sm:border-t-0 sm:p-6">
                <div className="mb-4 flex items-center gap-2">
                  <CircleDollarSign className="text-emerald-600" size={22} />
                  <h3 className="font-bold text-slate-900">
                    Sales
                  </h3>
                </div>
                <ul className="space-y-3 text-sm leading-6 text-slate-600">
                  <li>• Finds and approaches potential buyers.</li>
                  <li>• Explains products and services.</li>
                  <li>• Handles pricing and negotiations.</li>
                  <li>• Converts leads into paying customers.</li>
                  <li>• Works towards revenue targets.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 shrink-0 text-amber-600" size={20} />
              <p className="text-sm leading-7 text-slate-700">
                <strong className="text-slate-900">Real Business Reality:</strong>{" "}
                In small businesses, the same person may handle business
                development and sales. In larger organisations, these
                responsibilities are often divided between specialised
                teams. The distinction is about the work, not necessarily
                the job title.
              </p>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" className="mt-16 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <Workflow size={23} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                From Thinking To Execution
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                How Business Development Works
              </h2>
            </div>
          </div>

          <p className="leading-8 text-slate-600">
            Business development usually follows a series of connected
            activities. The process helps a business move from identifying
            a possible opportunity to testing whether that opportunity
            can produce meaningful results.
          </p>

          <div className="relative mt-8 space-y-4 sm:ml-3">
            <div className="absolute bottom-8 left-[23px] top-8 hidden w-px bg-blue-200 sm:block" />

            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="relative flex gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:border-blue-200 sm:gap-5 sm:p-5"
                >
                  <div className="relative z-10 flex shrink-0 flex-col items-center gap-1">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${step.color}`}>
                      <Icon size={23} />
                    </div>
                    <span className="text-xs font-bold text-slate-400">
                      {step.number}
                    </span>
                  </div>
                  <div className="min-w-0 pt-1">
                    <h3 className="font-bold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 p-5 text-white sm:p-6">
            <div className="flex items-center gap-3">
              <Repeat2 size={24} />
              <h3 className="font-bold">Growth Is A Continuous Process</h3>
            </div>
            <p className="mt-3 text-sm leading-7 text-blue-100">
              An opportunity that works today may become less effective
              tomorrow. Businesses must continue studying customer needs,
              evaluating results and adapting their strategies.
              Development is not a one-time activity.
            </p>
          </div>
        </section>

        {/* AREAS */}
        <section id="areas" className="mt-16 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
              <Layers3 size={23} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Where Growth Opportunities Exist
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                Key Areas Of Business Development
              </h2>
            </div>
          </div>

          <p className="leading-8 text-slate-600">
            A business does not have to grow in only one direction.
            Depending on its capabilities, customer demand and available
            resources, it can explore several development opportunities.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {developmentAreas.map((area) => {
              const Icon = area.icon;
              return (
                <div
                  key={area.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-900/5"
                >
                  <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${area.color}`}>
                    <Icon size={23} />
                  </div>
                  <h3 className="font-bold text-slate-900">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {area.description}
                  </p>
                  <div className="mt-4 rounded-lg bg-slate-50 p-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      Practical Example
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {area.example}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
<AdSlot />
        {/* EXAMPLES */}
        <section id="examples" className="mt-16 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-cyan-50 p-3 text-cyan-700">
              <Eye size={23} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Beyond Definitions
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                Business Development In Real Life
              </h2>
            </div>
          </div>

          <p className="leading-8 text-slate-600">
            Different businesses develop in different ways. A strategy
            that works for a manufacturer may not work for a software
            company. The following situations show how development
            opportunities emerge from practical business problems.
          </p>

          <div className="mt-7 space-y-5">

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="grid sm:grid-cols-[180px_1fr]">
                <div className="flex min-h-36 items-center justify-center bg-blue-50 p-6">
                  <Factory size={62} strokeWidth={1.4} className="text-blue-600" />
                </div>
                <div className="p-5 sm:p-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    Example 01 • Manufacturing
                  </div>
                  <h3 className="mt-2 font-bold text-slate-900">
                    A Local Manufacturer Wants To Reach More Customers
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    A manufacturer produces packaged food and sells it
                    through a few local shops. Instead of immediately
                    building new factories, the owner identifies retailers
                    in other cities and negotiates distribution
                    partnerships.
                  </p>
                  <div className="mt-3 rounded-lg bg-emerald-50 p-3 text-sm leading-6 text-emerald-800">
                    <strong>Development Outcome:</strong> Wider distribution
                    and access to new customers without immediately
                    establishing physical outlets everywhere.
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="grid sm:grid-cols-[180px_1fr]">
                <div className="flex min-h-36 items-center justify-center bg-violet-50 p-6">
                  <BriefcaseBusiness size={62} strokeWidth={1.4} className="text-violet-600" />
                </div>
                <div className="p-5 sm:p-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-violet-600">
                    Example 02 • Software Business
                  </div>
                  <h3 className="mt-2 font-bold text-slate-900">
                    A Software Company Finds A New Customer Segment
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    A company initially develops software for large
                    organisations. Through customer research, it discovers
                    that smaller businesses also need a simpler version
                    at a lower price.
                  </p>
                  <div className="mt-3 rounded-lg bg-emerald-50 p-3 text-sm leading-6 text-emerald-800">
                    <strong>Development Outcome:</strong> A new market
                    segment and an additional source of potential revenue.
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="grid sm:grid-cols-[180px_1fr]">
                <div className="flex min-h-36 items-center justify-center bg-amber-50 p-6">
                  <Store size={62} strokeWidth={1.4} className="text-amber-600" />
                </div>
                <div className="p-5 sm:p-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
                    Example 03 • Retail
                  </div>
                  <h3 className="mt-2 font-bold text-slate-900">
                    A Retail Shop Develops An Online Sales Channel
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    A clothing shop receives most of its customers from
                    its local neighbourhood. The owner recognises that
                    potential customers in other areas cannot easily
                    access the products, so the business explores online
                    ordering and delivery.
                  </p>
                  <div className="mt-3 rounded-lg bg-emerald-50 p-3 text-sm leading-6 text-emerald-800">
                    <strong>Development Outcome:</strong> An additional
                    customer acquisition channel beyond the physical shop.
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ROLE */}
        <section className="mt-16">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-rose-50 p-3 text-rose-600">
              <UserRoundCheck size={23} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                People Behind The Strategy
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                What Does A Business Development Professional Do?
              </h2>
            </div>
          </div>

          <p className="leading-8 text-slate-600">
            A business development professional works on finding and
            developing opportunities for an organisation. Their work
            often involves market research, identifying potential
            partners, conducting business discussions, preparing
            proposals and coordinating with sales, marketing,
            operations and management teams.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              [Search, "Researching markets", "Understanding customer demand, competitors and industry changes."],
              [MessageCircle, "Building relationships", "Connecting with potential clients, distributors and partners."],
              [Scale, "Evaluating opportunities", "Assessing commercial value, investment, risk and feasibility."],
              [GitBranch, "Coordinating teams", "Working with internal departments to turn opportunities into practical plans."],
            ].map(([Icon, title, description]) => (
              <div key={title} className="flex gap-3 rounded-xl border border-slate-200 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* REALITY */}
        <section id="reality" className="mt-16 scroll-mt-24">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
              <ShieldCheck size={23} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Beyond The Ideal Picture
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                Challenges And Reality Of Business Development
              </h2>
            </div>
          </div>

          <p className="leading-8 text-slate-600">
            Identifying an opportunity does not guarantee that it will
            become profitable. A business may discover demand in another
            city, but reaching those customers could require additional
            investment, logistics, marketing and management capabilities.
          </p>

          <div className="mt-6 space-y-3">
            {[
              {
                title: "An Opportunity May Not Be Profitable",
                text: "A new market can have customers but still be difficult to serve profitably because of delivery costs, competition or low purchasing power.",
              },
              {
                title: "Partnerships Require Trust",
                text: "A promising business relationship can fail when partners have different expectations, unclear responsibilities or conflicting interests.",
              },
              {
                title: "Growth Can Increase Financial Pressure",
                text: "Expanding operations may require hiring, inventory, technology and working capital before the additional revenue actually arrives.",
              },
              {
                title: "Customer Demand Can Change",
                text: "A product that attracts attention today may lose demand as customer preferences, technology and competition evolve.",
              },
              {
                title: "Not Every Opportunity Deserves Investment",
                text: "Businesses must sometimes reject attractive-looking opportunities because they do not match their resources, capabilities or long-term direction.",
              },
            ].map((item, index) => (
              <div key={item.title} className="flex gap-3 rounded-xl border border-slate-200 p-4">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-sm font-bold text-orange-700">
                  {index + 1}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Flag className="text-blue-600" size={22} />
              <h3 className="font-bold text-slate-900">
                An Important Business Lesson
              </h3>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              Growth is not always about doing more. Sometimes the smartest
              development decision is to avoid an unsuitable market,
              reject an expensive partnership or improve the existing
              business before expanding further.
            </p>
          </div>
        </section>

        {/* VISUALIZATION */}
        <section className="mt-16">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <Compass size={23} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Apply Your Understanding
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
                Visualization: You Are Developing A Business
              </h2>
            </div>
          </div>

          <p className="leading-8 text-slate-600">
            Imagine that you own a small manufacturing business.
            Your products sell consistently in your city, but you
            want to build a business that can reach a larger market.
            A distributor approaches you with an offer to supply
            products in three new cities.
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-slate-900 to-blue-950 p-5 text-white sm:p-6">
              <div className="flex items-center gap-2 text-blue-200">
                <BriefcaseBusiness size={19} />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Your Business Situation
                </span>
              </div>
              <h3 className="mt-3 text-xl font-bold">
                An Opportunity To Expand
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                You have a potential distributor, but entering three
                cities requires additional inventory, transportation
                and working capital.
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <div className="space-y-0">
                <div className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Eye size={20} />
                  </div>
                  <div className="pb-6">
                    <h4 className="font-bold text-slate-900">
                      First, Understand The Opportunity
                    </h4>
                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      Study customer demand, competitors and the
                      distributor's existing market reach.
                    </p>
                  </div>
                </div>

                <div className="ml-5 h-6 border-l-2 border-dashed border-blue-200" />

                <div className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                    <Scale size={20} />
                  </div>
                  <div className="pb-6">
                    <h4 className="font-bold text-slate-900">
                      Evaluate The Business Reality
                    </h4>
                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      Calculate production costs, delivery expenses,
                      payment terms and the financial risk involved.
                    </p>
                  </div>
                </div>

                <div className="ml-5 h-6 border-l-2 border-dashed border-blue-200" />

                <div className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <Handshake size={20} />
                  </div>
                  <div className="pb-6">
                    <h4 className="font-bold text-slate-900">
                      Develop The Partnership
                    </h4>
                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      Negotiate responsibilities, pricing, delivery
                      conditions and payment arrangements.
                    </p>
                  </div>
                </div>

                <div className="ml-5 h-6 border-l-2 border-dashed border-blue-200" />

                <div className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Rocket size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">
                      Start With A Controlled Expansion
                    </h4>
                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      Test the arrangement in one city, measure actual
                      performance and expand further only when the
                      results justify it.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 rounded-xl bg-gradient-to-r from-emerald-50 to-blue-50 p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="text-emerald-600" size={21} />
                  <h4 className="font-bold text-slate-900">
                    What Have You Actually Done?
                  </h4>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  You have not simply tried to sell more products.
                  You have identified a market opportunity, evaluated
                  its feasibility, developed a partnership and created
                  a controlled path for business expansion.
                </p>
                <p className="mt-3 text-sm font-bold text-blue-700">
                  That is business development in action.
                </p>
              </div>
            </div>
          </div>
        </section>
<AdSlot />
        {/* CONCLUSION */}
        <section className="mt-16 rounded-2xl border border-blue-100 bg-blue-50/60 p-5 sm:p-7">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white p-3 text-blue-600 shadow-sm">
              <TrendingUp size={23} />
            </div>
            <h2 className="text-xl font-bold text-slate-950 sm:text-2xl">
              Final Understanding
            </h2>
          </div>
          <p className="mt-4 leading-8 text-slate-700">
            Business development is about looking beyond the current
            position of a business and discovering realistic ways
            to create future value. It combines market understanding,
            relationships, strategic thinking and practical execution.
          </p>
          <p className="mt-3 leading-8 text-slate-700">
            A business that develops intelligently does not chase
            every opportunity. It identifies the right opportunities,
            understands their risks and builds the capabilities needed
            to turn them into sustainable growth.
          </p>
        </section>

      </div>
    </main>
  );
}
