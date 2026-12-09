
import Link from "next/link";
import {
  Lightbulb,
  Target,
  Users,
  Search,
  FlaskConical,
  Rocket,
  Wallet,
  TrendingUp,
  ShieldCheck,
  ChartNoAxesCombined,
  CircleDollarSign,
  Store,
  Puzzle,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Building2,
  Brain,
  MessageSquare,
  ClipboardCheck,
  Layers3,
  Handshake,
  RefreshCw,
  Globe,
  Compass,
  BriefcaseBusiness,
  Package,
  ChartPie,
  XCircle,
  Check,
  CircleHelp,
  Route,
  Zap,
  Flag,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "How To Start A Startup | From Idea To Launch | PriceTag HUB",
  description:
    "Learn how to start a startup from scratch. Understand problem identification, market research, customer validation, MVP development, business models, funding, launch strategies and sustainable growth.",
};

const sections = [
  { id: "startup-basics", label: "Understand Startups" },
  { id: "find-problem", label: "Find A Real Problem" },
  { id: "market-research", label: "Research Your Market" },
  { id: "validate-idea", label: "Validate Your Idea" },
  { id: "build-mvp", label: "Build Your MVP" },
  { id: "business-model", label: "Create A Business Model" },
  { id: "financial-planning", label: "Plan Your Finances" },
  { id: "team-and-legal", label: "Team And Legal Setup" },
  { id: "launch", label: "Launch Your Startup" },
  { id: "growth", label: "Measure And Grow" },
  { id: "mistakes", label: "Avoid Common Mistakes" },
];

const IconBox = ({ children, color = "blue" }) => {
  const styles = {
    blue: "bg-blue-100 text-blue-700",
    purple: "bg-purple-100 text-purple-700",
    green: "bg-green-100 text-green-700",
    orange: "bg-orange-100 text-orange-700",
    cyan: "bg-cyan-100 text-cyan-700",
    pink: "bg-pink-100 text-pink-700",
  };

  return (
    <div
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${styles[color]}`}
    >
      {children}
    </div>
  );
};

const SectionHeading = ({ icon: Icon, eyebrow, title, blueTitle }) => (
  <div className="mb-6">
    {eyebrow && (
      <div className="mb-2 flex items-center gap-2 text-sm font-bold text-blue-700">
        <Icon size={16} />
        {eyebrow}
      </div>
    )}
    <h2 className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">
      {title}{" "}
      {blueTitle && <span className="text-blue-700">{blueTitle}</span>}
    </h2>
  </div>
);

const InfoCard = ({ icon: Icon, title, children, color = "blue" }) => (
  <div className="rounded-2xl border border-gray-200 bg-white p-5">
    <IconBox color={color}>
      <Icon size={21} />
    </IconBox>
    <h3 className="mt-4 text-lg font-bold text-gray-900">{title}</h3>
    <div className="mt-2 text-sm leading-7 text-gray-600">{children}</div>
  </div>
);

const ExampleBox = ({ title = "Real-World Example", children }) => (
  <div className="my-6 rounded-2xl border border-blue-200 bg-blue-50/70 p-5">
    <div className="mb-3 flex items-center gap-2 text-sm font-bold text-blue-800">
      <Lightbulb size={18} />
      {title}
    </div>
    <div className="text-sm leading-7 text-gray-700">{children}</div>
  </div>
);

const RealityBox = ({ children }) => (
  <div className="my-5 rounded-xl border-l-4 border-orange-400 bg-orange-50 p-4">
    <div className="mb-2 flex items-center gap-2 text-sm font-bold text-orange-800">
      <AlertTriangle size={17} />
      Startup Reality
    </div>
    <p className="text-sm leading-7 text-gray-700">{children}</p>
  </div>
);

const FlowStep = ({ number, icon: Icon, title, description, color }) => (
  <div className="flex min-w-0 flex-1 flex-col items-center rounded-xl border border-gray-200 bg-white p-3 text-center">
    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
      <Icon size={21} />
    </div>
    <span className="mt-3 text-xs font-bold text-gray-400">
      STEP {number}
    </span>
    <p className="mt-1 text-sm font-bold text-gray-900">{title}</p>
    <p className="mt-1 text-xs leading-5 text-gray-500">{description}</p>
  </div>
);

export default function Page() {
  return (
    <main className="w-full overflow-hidden bg-white text-gray-800">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">

        {/* HERO SECTION */}

        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 p-6 sm:p-9 lg:p-11">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-cyan-200/30 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.35fr_0.85fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
                <Rocket size={15} />
                STARTUP FUNDAMENTALS
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-gray-950 sm:text-5xl lg:text-[54px]">
                How To Start A{" "}
                <span className="text-blue-700">Startup</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-gray-700 sm:text-lg">
                Every successful business begins with an idea, but not every
                idea becomes a successful business. Learn how to identify
                real problems, understand customers, test your solution,
                build a business model and turn an idea into a sustainable
                venture.
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-sm text-gray-700">
                <span className="flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-2">
                  <Target size={16} className="text-blue-600" />
                  Problem First
                </span>
                <span className="flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-2">
                  <Users size={16} className="text-blue-600" />
                  Customer Focus
                </span>
                <span className="flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-2">
                  <TrendingUp size={16} className="text-blue-600" />
                  Sustainable Growth
                </span>
              </div>
            </div>

            {/* HERO ICONIC DIAGRAM */}

            <div className="relative mx-auto w-full max-w-sm">
              <div className="rounded-3xl border border-blue-200 bg-white/80 p-5 shadow-lg shadow-blue-900/5 backdrop-blur-sm">
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-sm font-bold text-gray-800">
                    From Idea To Reality
                  </p>
                  <Lightbulb size={21} className="text-amber-500" />
                </div>

                <div className="space-y-3">
                  {[
                    {
                      icon: Lightbulb,
                      label: "Business Idea",
                      detail: "An initial opportunity",
                      color: "bg-amber-100 text-amber-600",
                    },
                    {
                      icon: Search,
                      label: "Problem Discovery",
                      detail: "Find customer needs",
                      color: "bg-blue-100 text-blue-600",
                    },
                    {
                      icon: FlaskConical,
                      label: "Testing & Validation",
                      detail: "Check real demand",
                      color: "bg-purple-100 text-purple-600",
                    },
                    {
                      icon: Rocket,
                      label: "Launch & Growth",
                      detail: "Build a real business",
                      color: "bg-green-100 text-green-600",
                    },
                  ].map((item, index) => (
                    <div key={item.label}>
                      <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}>
                          <item.icon size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">
                            {item.label}
                          </p>
                          <p className="text-xs text-gray-500">
                            {item.detail}
                          </p>
                        </div>
                        {index === 3 && (
                          <CheckCircle2 className="ml-auto text-green-600" size={19} />
                        )}
                      </div>
                      {index !== 3 && (
                        <div className="ml-7 h-3 border-l-2 border-dashed border-blue-300" />
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-xl bg-blue-50 p-3 text-center">
                  <p className="text-xs font-bold text-blue-800">
                    Build Something People Actually Need
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LEARNING GUIDE - HIDDEN ON MOBILE */}

        <section className="my-9 hidden rounded-2xl border border-gray-200 bg-gray-50 p-6 md:block">
          <div className="mb-5 flex items-center gap-2">
            <Compass size={20} className="text-blue-700" />
            <h2 className="text-lg font-bold text-gray-900">
              What You Will Understand
            </h2>
          </div>

          <p className="mb-5 text-sm leading-6 text-gray-600">
            Use this learning guide to navigate the complete startup journey.
            Each topic takes you to its corresponding explanation.
          </p>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {sections.map((section, index) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="group flex items-center gap-3 rounded-lg p-2 text-sm text-gray-700 transition hover:bg-blue-100 hover:text-blue-800"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-bold text-blue-700 shadow-sm group-hover:bg-blue-200">
                  {index + 1}
                </span>
                <span>{section.label}</span>
                <ArrowRight size={14} className="ml-auto opacity-0 transition group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </section>

        {/* INTRODUCTION */}

        <section className="mb-12">
          <SectionHeading
            icon={Rocket}
            eyebrow="BEFORE YOU BEGIN"
            title="Starting A Startup Is About"
            blueTitle="Solving A Real Problem"
          />

          <div className="space-y-4 text-[15px] leading-8 text-gray-700">
            <p>
              Imagine you notice that people in your city struggle to find
              reliable home repair professionals. Electricians, plumbers
              and technicians are available, but customers often struggle
              with availability, trust and transparent pricing.
            </p>

            <p>
              You consider creating a platform that connects customers with
              verified professionals. That idea could become the foundation
              of a startup. However, having the idea is only the beginning.
            </p>

            <p>
              You still need to understand whether people actually face this
              problem, whether they are willing to use your solution, how
              you will earn money and whether the business can operate
              sustainably.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <InfoCard icon={Target} title="A Real Problem" color="blue">
              Identify something people genuinely struggle with.
            </InfoCard>
            <InfoCard icon={Users} title="Real Customers" color="purple">
              Understand who experiences the problem and why.
            </InfoCard>
            <InfoCard icon={CircleDollarSign} title="A Viable Business" color="green">
              Create a solution that customers value and can support
              financially.
            </InfoCard>
          </div>
        </section>

        {/* 1. UNDERSTAND STARTUPS */}

        <section id="startup-basics" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={Building2}
            eyebrow="01 — FOUNDATION"
            title="What Exactly Is A"
            blueTitle="Startup?"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            A startup is a newly established business created to solve a
            problem through a product, service or business model, often
            while testing whether its solution can become scalable and
            sustainable.
          </p>

          <p className="mt-4 text-[15px] leading-8 text-gray-700">
            Unlike an established business with a proven operating model,
            a startup usually begins with uncertainty. Its founders must
            discover what customers want, how to deliver it and how the
            business can grow.
          </p>

          <div className="my-7 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="flex items-center gap-3">
                <IconBox color="blue">
                  <Store size={21} />
                </IconBox>
                <h3 className="text-lg font-bold text-gray-900">
                  Traditional Small Business
                </h3>
              </div>
              <p className="mt-4 text-sm leading-7 text-gray-600">
                A person opens a neighbourhood grocery store. The objective
                is to serve local customers, earn a profit and maintain
                stable operations.
              </p>
              <p className="mt-3 text-sm font-bold text-blue-700">
                Usually focused on a defined market and steady operations.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5">
              <div className="flex items-center gap-3">
                <IconBox color="purple">
                  <TrendingUp size={21} />
                </IconBox>
                <h3 className="text-lg font-bold text-gray-900">
                  Scalable Startup
                </h3>
              </div>
              <p className="mt-4 text-sm leading-7 text-gray-600">
                A team develops a digital grocery ordering platform that
                could serve customers across multiple cities without
                establishing a separate traditional store for every
                customer.
              </p>
              <p className="mt-3 text-sm font-bold text-blue-700">
                Designed to test and potentially expand a repeatable model.
              </p>
            </div>
          </div>

          <RealityBox>
            A startup does not automatically become successful or scalable
            simply because it uses technology. A technology-based business
            can fail, while a simple service business can become highly
            profitable. The difference lies in its customers, economics,
            operating model and growth potential.
          </RealityBox>

          <ExampleBox>
            <p>
              <strong>Airbnb:</strong> The company created a platform that
              connected people who had accommodation to offer with travellers
              looking for places to stay. Its model demonstrated how a
              platform could connect two groups of customers.
            </p>
            <p className="mt-2">
              <strong>Zerodha:</strong> It built a technology-driven
              brokerage business around making stock trading more accessible
              and reducing traditional brokerage costs.
            </p>
          </ExampleBox>
        </section>

        {/* 2. FIND A PROBLEM */}
<AdSlot />
        <section id="find-problem" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={Target}
            eyebrow="02 — OPPORTUNITY DISCOVERY"
            title="Find A Problem Before"
            blueTitle="Searching For An Idea"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            Many aspiring founders begin by asking, "What business should
            I start?" A more useful question is, "What problem do people
            repeatedly experience that I could solve better?"
          </p>

          <p className="mt-4 text-[15px] leading-8 text-gray-700">
            Problems can exist in everyday activities, professional
            services, transportation, healthcare access, education,
            financial services and almost every industry.
          </p>

          <h3 className="mb-4 mt-7 text-lg font-bold text-gray-900">
            Where Can You Discover Business Problems?
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon={MessageSquare} title="Customer Complaints" color="orange">
              Read genuine reviews, complaints and feedback. Repeated
              complaints often reveal unresolved customer needs.
            </InfoCard>
            <InfoCard icon={Search} title="Everyday Observations" color="blue">
              Observe delays, unnecessary expenses, inconvenient processes
              and activities that people find difficult.
            </InfoCard>
            <InfoCard icon={BriefcaseBusiness} title="Industry Experience" color="purple">
              Professional experience can expose inefficiencies that
              outsiders might not notice.
            </InfoCard>
            <InfoCard icon={Globe} title="Changing Market Needs" color="green">
              New technologies, customer habits and regulations can create
              opportunities for different solutions.
            </InfoCard>
          </div>

          <ExampleBox>
            Suppose working professionals in a particular area struggle
            to find affordable, hygienic lunch options near their offices.

            <p className="mt-2">
              Instead of immediately building a food delivery application,
              investigate the actual difficulty. Is it availability, price,
              food quality, delivery time or lack of variety?
            </p>
          </ExampleBox>

          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
            <h3 className="text-lg font-bold text-gray-900">
              The Problem Discovery Test
            </h3>
            <div className="mt-4 space-y-3">
              {[
                "Does this problem genuinely exist?",
                "Who experiences it most frequently?",
                "How are people solving it currently?",
                "What makes existing solutions inconvenient?",
                "Would people consider paying for a better solution?",
              ].map((question) => (
                <div key={question} className="flex items-start gap-3 text-sm leading-6 text-gray-700">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-green-600" />
                  {question}
                </div>
              ))}
            </div>
          </div>

          <RealityBox>
            A problem that appears interesting to you might not be important
            enough for customers to spend money solving it. Personal
            frustration is a starting point for research, not proof of a
            business opportunity.
          </RealityBox>
        </section>

        {/* 3. MARKET RESEARCH */}

        <section id="market-research" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={Search}
            eyebrow="03 — MARKET UNDERSTANDING"
            title="Understand Your"
            blueTitle="Market And Customers"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            Once you identify a problem, you need to understand the market
            in which you intend to operate. Market research helps you
            estimate demand, identify potential customers, study competitors
            and understand existing alternatives.
          </p>

          <div className="my-6 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Users} title="Target Audience" color="blue">
              Who will use your solution? Consider location, age group,
              profession, purchasing behaviour and specific requirements.
            </InfoCard>
            <InfoCard icon={ChartPie} title="Market Size" color="purple">
              Estimate how many potential customers exist and how much
              demand you can realistically reach.
            </InfoCard>
            <InfoCard icon={Building2} title="Competitor Research" color="orange">
              Study businesses offering similar products or solving the
              same problem through different methods.
            </InfoCard>
            <InfoCard icon={Wallet} title="Customer Spending" color="green">
              Understand how much customers currently spend and whether
              they can afford your proposed solution.
            </InfoCard>
          </div>

          <h3 className="mb-3 mt-7 text-lg font-bold text-gray-900">
            Understand The Three Market Levels
          </h3>

          <div className="space-y-3">
            <div className="rounded-xl border border-purple-200 bg-purple-50 p-4">
              <p className="font-bold text-purple-800">TAM — Total Addressable Market</p>
              <p className="mt-1 text-sm leading-6 text-gray-700">
                The entire potential market if your solution could serve
                everyone who needs it.
              </p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
              <p className="font-bold text-blue-800">SAM — Serviceable Available Market</p>
              <p className="mt-1 text-sm leading-6 text-gray-700">
                The portion of the market your business can realistically
                target based on its product, location and operating model.
              </p>
            </div>
            <div className="rounded-xl border border-green-200 bg-green-50 p-4">
              <p className="font-bold text-green-800">SOM — Serviceable Obtainable Market</p>
              <p className="mt-1 text-sm leading-6 text-gray-700">
                The realistic share of that market you could capture
                considering competition, resources and execution.
              </p>
            </div>
          </div>

          <ExampleBox>
            Imagine you want to provide office lunch subscriptions.

            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li><strong>TAM:</strong> All potential office lunch customers in the broader market.</li>
              <li><strong>SAM:</strong> Office workers in the specific cities and locations you can serve.</li>
              <li><strong>SOM:</strong> The customers you can realistically acquire and retain during your initial operations.</li>
            </ul>
            These are market-planning concepts, not guaranteed revenue
            forecasts.
          </ExampleBox>

          <RealityBox>
            A large market does not guarantee success. You may enter a
            market worth billions but still struggle to acquire even your
            first 100 paying customers. Start with a reachable customer
            segment rather than relying on impressive market-size figures.
          </RealityBox>
        </section>

        {/* 4. VALIDATE IDEA */}

        <section id="validate-idea" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={FlaskConical}
            eyebrow="04 — TEST BEFORE INVESTING"
            title="Validate Your Startup"
            blueTitle="Idea"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            Idea validation means checking whether customers actually need
            your proposed solution before investing substantial money,
            time and resources in building it.
          </p>

          <p className="mt-4 text-[15px] leading-8 text-gray-700">
            People may appreciate your idea when you explain it, but
            appreciation is not the same as purchasing intent. You need
            evidence of actual customer behaviour.
          </p>

          <h3 className="mb-4 mt-7 text-lg font-bold text-gray-900">
            Four Practical Ways To Validate An Idea
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon={MessageSquare} title="Customer Interviews" color="blue">
              Talk to potential customers about their existing problems,
              current alternatives and purchasing decisions.
            </InfoCard>
            <InfoCard icon={ClipboardCheck} title="Surveys" color="purple">
              Collect structured responses to understand customer
              preferences and identify common patterns.
            </InfoCard>
            <InfoCard icon={Globe} title="Landing Page Test" color="cyan">
              Create a simple webpage describing the proposed service.
              Measure genuine enquiries, sign-ups or purchase interest.
            </InfoCard>
            <InfoCard icon={Package} title="Preorders Or Pilot" color="green">
              Offer a limited trial or a transparent preorder arrangement
              to measure actual commitment.
            </InfoCard>
          </div>

          <ExampleBox>
            Instead of spending ₹5 lakh developing a complete lunch
            subscription application, approach 30–50 relevant office
            workers and test a small paid pilot with a local food provider.

            <p className="mt-2">
              If people repeatedly order, provide useful feedback and
              continue using the service, you have stronger evidence than
              simply receiving positive survey responses.
            </p>
            <p className="mt-2 text-xs text-gray-500">
              These figures are illustrative testing choices, not universal
              validation requirements.
            </p>
          </ExampleBox>

          <RealityBox>
            Validation can also prove that your original idea is wrong.
            That is valuable information. It is usually better to discover
            weak demand through a small experiment than after spending
            months building an unwanted product.
          </RealityBox>
        </section>

        {/* 5. BUILD MVP */}
<AdSlot />
        <section id="build-mvp" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={Layers3}
            eyebrow="05 — PRODUCT DEVELOPMENT"
            title="Build An MVP, Not A"
            blueTitle="Perfect Product"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            MVP stands for Minimum Viable Product. It is the simplest
            usable version of a product that allows you to deliver its
            central value and learn from real customers.
          </p>

          <p className="mt-4 text-[15px] leading-8 text-gray-700">
            The purpose is not to launch an incomplete or unreliable
            product. It is to avoid developing unnecessary features before
            understanding what customers actually value.
          </p>

          <div className="my-7 rounded-2xl border border-gray-200 bg-gray-50 p-5 sm:p-6">
            <h3 className="mb-5 text-lg font-bold text-gray-900">
              From Basic Solution To Mature Product
            </h3>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-blue-200 bg-white p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Package size={21} />
                </div>
                <p className="mt-3 font-bold text-gray-900">MVP</p>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Core functionality that solves the main customer problem.
                </p>
              </div>

              <div className="rounded-xl border border-purple-200 bg-white p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <Puzzle size={21} />
                </div>
                <p className="mt-3 font-bold text-gray-900">Improved Product</p>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Additional features based on actual user feedback.
                </p>
              </div>

              <div className="rounded-xl border border-green-200 bg-white p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-700">
                  <Rocket size={21} />
                </div>
                <p className="mt-3 font-bold text-gray-900">Mature Product</p>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  More complete systems, reliability and operational
                  capabilities.
                </p>
              </div>
            </div>
          </div>

          <ExampleBox>
            For the office lunch service, your MVP might be a simple
            ordering webpage, a limited menu, a small delivery area and
            manual order coordination.

            <p className="mt-2">
              You do not initially need a sophisticated mobile application,
              automated delivery tracking, loyalty points and dozens of
              payment integrations.
            </p>
          </ExampleBox>

          <RealityBox>
            An MVP should test the most important business assumption.
            Building a cheap version of a product that does not solve the
            central problem is not meaningful validation.
          </RealityBox>
        </section>

        {/* 6. BUSINESS MODEL */}

        <section id="business-model" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={CircleDollarSign}
            eyebrow="06 — REVENUE STRATEGY"
            title="Create A Sustainable"
            blueTitle="Business Model"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            A business model explains how your startup creates value,
            delivers that value to customers and generates revenue.
            A useful idea must eventually become an economically workable
            business.
          </p>

          <h3 className="mb-4 mt-7 text-lg font-bold text-gray-900">
            Common Ways Startups Make Money
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon={ShoppingCartIcon} title="Direct Sales" color="blue">
              Sell products directly to customers. Revenue comes from
              selling individual products or services.
            </InfoCard>
            <InfoCard icon={RefreshCw} title="Subscription" color="purple">
              Charge customers regularly, such as monthly or annually,
              for continued access to a service.
            </InfoCard>
            <InfoCard icon={Handshake} title="Commission" color="green">
              Earn a percentage or fixed fee when a transaction takes place
              through your platform.
            </InfoCard>
            <InfoCard icon={Globe} title="Advertising" color="orange">
              Generate revenue by offering advertising opportunities to
              businesses that want to reach your audience.
            </InfoCard>
          </div>

          <div className="my-7 rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-5 sm:p-6">
            <h3 className="text-lg font-bold text-gray-900">
              Understand The Revenue Flow
            </h3>

            <div className="mt-5 flex flex-col items-center gap-2">
              <div className="w-full max-w-xs rounded-xl border border-blue-200 bg-white p-4 text-center">
                <Users className="mx-auto text-blue-700" size={25} />
                <p className="mt-2 text-sm font-bold text-gray-900">Customer</p>
                <p className="text-xs text-gray-500">Pays for value received</p>
              </div>
              <ArrowRight className="rotate-90 text-blue-500" size={21} />
              <div className="w-full max-w-xs rounded-xl border border-purple-200 bg-white p-4 text-center">
                <Building2 className="mx-auto text-purple-700" size={25} />
                <p className="mt-2 text-sm font-bold text-gray-900">Startup</p>
                <p className="text-xs text-gray-500">Delivers the product or service</p>
              </div>
              <ArrowRight className="rotate-90 text-blue-500" size={21} />
              <div className="w-full max-w-xs rounded-xl border border-green-200 bg-white p-4 text-center">
                <CircleDollarSign className="mx-auto text-green-700" size={25} />
                <p className="mt-2 text-sm font-bold text-gray-900">Revenue</p>
                <p className="text-xs text-gray-500">Income generated by transactions</p>
              </div>
            </div>
          </div>

          <ExampleBox>
            Suppose a lunch subscription service charges customers ₹2,500
            per month.

            <p className="mt-2">
              The startup may receive ₹2,500 in monthly revenue per
              subscription, but that does not mean it earns ₹2,500 in
              profit. Food, packaging, delivery, support and other expenses
              must still be deducted.
            </p>
          </ExampleBox>

          <RealityBox>
            Revenue is not profit, and profit is not the same as available
            cash. A startup can generate substantial sales and still face
            financial difficulties when expenses, credit periods or delayed
            payments consume its cash.
          </RealityBox>
        </section>

        {/* 7. FINANCIAL PLANNING */}

        <section id="financial-planning" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={Wallet}
            eyebrow="07 — FINANCIAL PREPARATION"
            title="Plan Your Startup"
            blueTitle="Finances"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            Financial planning helps you understand how much money is
            required to start, operate and develop your business. It also
            helps you identify how long your available funds can support
            operations.
          </p>

          <div className="my-6 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Building2} title="Startup Costs" color="blue">
              Initial expenses such as equipment, registration, product
              development, website creation and initial inventory.
            </InfoCard>
            <InfoCard icon={RefreshCw} title="Operating Expenses" color="purple">
              Recurring costs such as salaries, rent, internet, logistics,
              software and customer support.
            </InfoCard>
            <InfoCard icon={TrendingUp} title="Revenue Forecast" color="green">
              Estimate realistic sales and expected income using customer
              numbers, pricing and purchasing frequency.
            </InfoCard>
            <InfoCard icon={ShieldCheck} title="Emergency Reserve" color="orange">
              Maintain a financial buffer for unexpected expenses, delayed
              revenue and operational difficulties.
            </InfoCard>
          </div>

          <h3 className="mb-4 mt-7 text-lg font-bold text-gray-900">
            Understand Three Important Financial Concepts
          </h3>

          <div className="space-y-4">
            <div className="rounded-xl border border-gray-200 p-5">
              <h4 className="font-bold text-gray-900">Profit</h4>
              <p className="mt-2 text-sm leading-7 text-gray-600">
                The amount remaining after subtracting applicable business
                expenses from revenue.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 p-5">
              <h4 className="font-bold text-gray-900">Cash Flow</h4>
              <p className="mt-2 text-sm leading-7 text-gray-600">
                The movement of money into and out of the business.
                Positive accounting profit does not guarantee sufficient
                cash is available when bills become due.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 p-5">
              <h4 className="font-bold text-gray-900">Burn Rate And Runway</h4>
              <p className="mt-2 text-sm leading-7 text-gray-600">
                Burn rate measures how quickly a startup consumes its
                available cash. Runway estimates how long that cash can
                support operations at the current burn rate.
              </p>
            </div>
          </div>

          <ExampleBox title="A Simple Financial Scenario">
            Suppose your startup has ₹6,00,000 available and spends
            approximately ₹1,00,000 more each month than it receives.

            <div className="my-4 rounded-xl bg-white p-4">
              <p className="text-xs font-bold text-gray-500">ILLUSTRATIVE MONTHLY BURN</p>
              <p className="mt-1 text-2xl font-bold text-blue-700">₹1,00,000</p>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-gray-100">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
              </div>
              <p className="mt-3 text-sm text-gray-600">
                ₹6,00,000 available ÷ ₹1,00,000 monthly net burn = 6 months
                of estimated runway.
              </p>
            </div>
            This assumes a constant burn rate and no additional funding,
            income changes or unexpected expenses.
          </ExampleBox>

          <RealityBox>
            Do not spend your entire budget on branding, office interiors,
            expensive equipment or unnecessary software before confirming
            demand. Preserve enough resources to learn, operate and adapt.
          </RealityBox>
        </section>

        {/* 8. TEAM AND LEGAL */}
<AdSlot />
        <section id="team-and-legal" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={ShieldCheck}
            eyebrow="08 — BUSINESS STRUCTURE"
            title="Build The Right Team And"
            blueTitle="Set Up Legally"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            A startup needs people who can execute its business idea.
            Founders do not need to know everything, but they must ensure
            that the essential responsibilities are covered.
          </p>

          <div className="my-6 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Compass} title="Business & Strategy" color="blue">
              Understands customers, market opportunities, business
              direction and commercial decisions.
            </InfoCard>
            <InfoCard icon={Layers3} title="Product & Technology" color="purple">
              Builds and maintains the product or service that delivers
              the proposed customer value.
            </InfoCard>
            <InfoCard icon={TrendingUp} title="Marketing & Sales" color="orange">
              Finds potential customers, communicates value and generates
              sales.
            </InfoCard>
            <InfoCard icon={Wallet} title="Finance & Operations" color="green">
              Manages costs, cash flow, suppliers, processes and daily
              business operations.
            </InfoCard>
          </div>

          <h3 className="mb-3 mt-7 text-lg font-bold text-gray-900">
            Common Business Structures In India
          </h3>

          <div className="overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="bg-gray-100 text-gray-800">
                <tr>
                  <th className="p-4 font-bold">Structure</th>
                  <th className="p-4 font-bold">General Characteristics</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-600">
                <tr>
                  <td className="p-4 font-bold text-gray-900">Sole Proprietorship</td>
                  <td className="p-4">One individual operates the business; the owner and business are not separate legal persons.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-gray-900">Partnership</td>
                  <td className="p-4">Two or more partners operate under a partnership arrangement.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-gray-900">LLP</td>
                  <td className="p-4">A separate legal entity with limited liability for its partners, subject to applicable law.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-gray-900">Private Limited Company</td>
                  <td className="p-4">A separate incorporated company with shareholders and directors.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-sm leading-7 text-gray-600">
            The appropriate structure depends on ownership, liability,
            taxation, compliance, fundraising plans and the nature of
            operations.
          </p>

          <h3 className="mb-3 mt-7 text-lg font-bold text-gray-900">
            Important Legal And Compliance Considerations
          </h3>

          <ul className="space-y-3 text-sm leading-7 text-gray-700">
            {[
              "Choose an appropriate business structure and complete applicable registrations.",
              "Understand GST registration and tax obligations where applicable.",
              "Protect business names, trademarks, intellectual property and ownership rights.",
              "Use clear founder, employment, vendor and customer agreements.",
              "Follow applicable privacy, consumer protection and industry-specific regulations.",
              "Maintain proper financial records and required statutory filings.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 shrink-0 text-green-600" size={18} />
                {item}
              </li>
            ))}
          </ul>

          <ExampleBox>
            If two founders create a software company, they should agree
            on ownership percentages, responsibilities, decision-making,
            intellectual property ownership and what happens if one founder
            leaves.
          </ExampleBox>

          <RealityBox>
            Incorporating a company does not automatically make it a
            recognised startup under every government scheme. In India,
            DPIIT recognition under Startup India has separate eligibility
            requirements. Verify the latest rules through official
            government portals before applying.
          </RealityBox>
        </section>

        {/* 9. LAUNCH */}

        <section id="launch" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={Rocket}
            eyebrow="09 — MARKET ENTRY"
            title="Launch Your Startup And"
            blueTitle="Find Your First Customers"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            Once you have tested your solution and prepared the essential
            operations, it is time to introduce your product or service
            to real customers.
          </p>

          <p className="mt-4 text-[15px] leading-8 text-gray-700">
            A launch is not simply publishing a website or announcing a
            product on social media. The real objective is to acquire
            customers, deliver value and learn whether your business can
            operate consistently.
          </p>

          <div className="my-7 space-y-3">
            {[
              {
                title: "Start With A Limited Audience",
                desc: "Target one location, customer segment or specific use case instead of trying to serve everyone immediately.",
                icon: Target,
              },
              {
                title: "Choose Customer Acquisition Channels",
                desc: "Use search engines, social media, referrals, partnerships, direct outreach or suitable paid advertising.",
                icon: Globe,
              },
              {
                title: "Deliver A Good First Experience",
                desc: "Ensure customers receive the promised product or service with transparent pricing and reliable support.",
                icon: ShieldCheck,
              },
              {
                title: "Collect Feedback",
                desc: "Understand why customers purchased, what they liked and what prevented others from buying.",
                icon: MessageSquare,
              },
              {
                title: "Improve And Repeat",
                desc: "Fix important problems, improve the offering and repeat the process with more customers.",
                icon: RefreshCw,
              },
            ].map((item, index) => (
              <div key={item.title} className="flex gap-4 rounded-xl border border-gray-200 bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <item.icon size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">
                    {index + 1}. {item.title}
                  </p>
                  <p className="mt-1 text-sm leading-7 text-gray-600">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <ExampleBox>
            The lunch subscription startup could initially serve only one
            office district, partner with two food providers and accept
            a limited number of daily orders.

            <p className="mt-2">
              This allows the team to understand delivery reliability,
              food quality, customer satisfaction and operating costs
              before expanding to other locations.
            </p>
          </ExampleBox>

          <RealityBox>
            Getting the first customers is often harder than expected.
            Friends and family may support your launch, but a sustainable
            business needs customers who continue buying because the
            product provides genuine value.
          </RealityBox>
        </section>

        {/* 10. GROWTH */}

        <section id="growth" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={ChartNoAxesCombined}
            eyebrow="10 — BUSINESS DEVELOPMENT"
            title="Measure Performance And"
            blueTitle="Grow Sustainably"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            After launch, your job changes from simply building the product
            to understanding business performance. You must determine
            whether customers are arriving, purchasing, returning and
            generating enough value to support the business.
          </p>

          <h3 className="mb-4 mt-7 text-lg font-bold text-gray-900">
            Important Startup Metrics
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Users} title="Customer Acquisition" color="blue">
              How many new customers are joining your business through
              different channels?
            </InfoCard>
            <InfoCard icon={RefreshCw} title="Retention Rate" color="green">
              How many customers continue using or purchasing your product
              over time?
            </InfoCard>
            <InfoCard icon={CircleDollarSign} title="Customer Acquisition Cost" color="purple">
              How much does it cost, on average, to acquire one new customer?
            </InfoCard>
            <InfoCard icon={TrendingUp} title="Customer Lifetime Value" color="orange">
              How much value or revenue can a customer generate over the
              expected customer relationship?
            </InfoCard>
          </div>

          <div className="my-7 rounded-2xl border border-green-200 bg-green-50/60 p-5">
            <h3 className="text-lg font-bold text-gray-900">
              Growth Is More Than Getting More Users
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: Users, title: "Acquire", text: "Find customers" },
                { icon: HeartIcon, title: "Retain", text: "Keep customers" },
                { icon: TrendingUp, title: "Improve", text: "Increase value" },
                { icon: Globe, title: "Expand", text: "Reach new markets" },
              ].map((item) => (
                <div key={item.title} className="rounded-xl border border-green-100 bg-white p-3 text-center">
                  <item.icon size={23} className="mx-auto text-green-700" />
                  <p className="mt-2 text-sm font-bold text-gray-900">{item.title}</p>
                  <p className="mt-1 text-xs text-gray-500">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <ExampleBox>
            Suppose a startup acquires 100 customers in its first month.
            If most of them never return, the company may have an acquisition
            problem or a product-value problem.

            <p className="mt-2">
              If customers repeatedly return, recommend the service and
              generate positive margins, the business has stronger evidence
              that its model may be sustainable.
            </p>
          </ExampleBox>

          <h3 className="mb-3 mt-7 text-lg font-bold text-gray-900">
            When Should You Expand?
          </h3>

          <p className="text-[15px] leading-8 text-gray-700">
            Expansion makes sense when your existing operations can
            consistently deliver customer value, important costs are
            understood, demand is repeatable and the business has sufficient
            resources to support growth.
          </p>

          <RealityBox>
            Expanding too early can increase losses. More customers,
            locations and employees also create additional operational
            complexity. Growth should strengthen the business rather than
            simply make it larger.
          </RealityBox>
        </section>

        {/* 11. MISTAKES */}
<AdSlot />
        <section id="mistakes" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={AlertTriangle}
            eyebrow="11 — LEARN FROM FAILURE"
            title="Common Mistakes That Can"
            blueTitle="Destroy A Startup"
          />

          <p className="mb-6 text-[15px] leading-8 text-gray-700">
            Many startups struggle not because their founders lack ideas,
            but because they make avoidable decisions during product
            development, spending, hiring and market expansion.
          </p>

          <div className="space-y-3">
            {[
              {
                bad: "Building Without Customer Research",
                good: "Talk to real potential customers before investing heavily.",
              },
              {
                bad: "Spending Too Much Too Early",
                good: "Keep operations lean and spend on activities that prove value.",
              },
              {
                bad: "Ignoring Competitors",
                good: "Understand existing alternatives and identify a meaningful difference.",
              },
              {
                bad: "Confusing Downloads With Customers",
                good: "Measure active usage, purchases, retention and customer satisfaction.",
              },
              {
                bad: "Expanding Before Finding Product-Market Fit",
                good: "Build repeatable demand in a focused segment before scaling.",
              },
              {
                bad: "Ignoring Cash Flow",
                good: "Monitor actual money received, expenses and upcoming obligations.",
              },
              {
                bad: "Treating Funding As Success",
                good: "Focus on building a business that creates lasting customer value.",
              },
            ].map((item) => (
              <div key={item.bad} className="grid gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <XCircle className="mt-0.5 shrink-0 text-red-500" size={19} />
                  <div>
                    <p className="text-sm font-bold text-gray-900">{item.bad}</p>
                    <p className="mt-1 text-xs text-red-700">Common mistake</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-green-600" size={19} />
                  <div>
                    <p className="text-sm leading-6 text-gray-700">{item.good}</p>
                    <p className="mt-1 text-xs text-green-700">Better approach</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FUNDING */}

        <section className="mb-14">
          <SectionHeading
            icon={CircleDollarSign}
            eyebrow="ADDITIONAL STARTUP KNOWLEDGE"
            title="How Do Startups"
            blueTitle="Get Funding?"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            Funding provides money that can help a startup develop products,
            hire people, acquire customers and expand operations. However,
            funding is a financial resource, not proof that a business is
            successful.
          </p>

          <div className="my-6 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Wallet} title="Bootstrapping" color="blue">
              Founders use their own money and business-generated revenue
              to develop and operate the startup.
            </InfoCard>
            <InfoCard icon={Users} title="Friends And Family" color="purple">
              Early financial support from people personally connected
              to the founders, with clear agreements.
            </InfoCard>
            <InfoCard icon={Handshake} title="Angel Investors" color="orange">
              Individual investors provide capital, often in exchange
              for an ownership stake.
            </InfoCard>
            <InfoCard icon={TrendingUp} title="Venture Capital" color="green">
              Investment firms provide capital to selected businesses
              with significant growth potential in exchange for equity.
            </InfoCard>
            <InfoCard icon={Building2} title="Government Support" color="cyan">
              Eligible startups may access particular government schemes,
              incubators, grants or other support programs.
            </InfoCard>
            <InfoCard icon={CircleDollarSign} title="Business Loans" color="pink">
              Borrowed money must generally be repaid with applicable
              interest, regardless of whether the startup succeeds.
            </InfoCard>
          </div>

          <RealityBox>
            Raising money is not compulsory for every startup. A business
            with manageable costs and early paying customers may be able
            to grow through its own revenue. External funding also brings
            expectations, ownership considerations or repayment obligations.
          </RealityBox>
        </section>

        {/* FINAL STARTUP ROADMAP */}

        <section className="mb-14">
          <SectionHeading
            icon={Route}
            eyebrow="PUTTING EVERYTHING TOGETHER"
            title="Your Complete Startup"
            blueTitle="Roadmap"
          />

          <p className="mb-6 text-[15px] leading-8 text-gray-700">
            Starting a startup is a sequence of decisions and experiments.
            You do not have to complete everything in one day. Move from
            understanding the problem to testing the business and improving
            it through real customer experience.
          </p>

          <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-purple-50 p-5 sm:p-7">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                { icon: Lightbulb, title: "Discover", text: "Identify a real problem", color: "bg-amber-100 text-amber-700" },
                { icon: Search, title: "Research", text: "Understand the market", color: "bg-blue-100 text-blue-700" },
                { icon: FlaskConical, title: "Validate", text: "Test customer demand", color: "bg-purple-100 text-purple-700" },
                { icon: Package, title: "Build", text: "Create an MVP", color: "bg-cyan-100 text-cyan-700" },
                { icon: Wallet, title: "Plan", text: "Understand finances", color: "bg-orange-100 text-orange-700" },
                { icon: Building2, title: "Prepare", text: "Set up operations", color: "bg-indigo-100 text-indigo-700" },
                { icon: Rocket, title: "Launch", text: "Find paying customers", color: "bg-green-100 text-green-700" },
                { icon: TrendingUp, title: "Grow", text: "Improve and expand", color: "bg-pink-100 text-pink-700" },
              ].map((item, index) => (
                <div key={item.title} className="rounded-xl border border-white bg-white p-4 shadow-sm">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}>
                    <item.icon size={21} />
                  </div>
                  <p className="mt-3 text-sm font-bold text-gray-900">
                    {index + 1}. {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-gray-500">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white p-4 text-center">
              <RefreshCw size={20} className="shrink-0 text-blue-700" />
              <p className="text-sm font-bold text-blue-800">
                Learn From Customers → Improve → Repeat
              </p>
            </div>
          </div>
        </section>

        {/* FINAL NON-INTERACTIVE VISUALIZATION */}

        <section className="mb-10">
          <SectionHeading
            icon={Brain}
            eyebrow="THINK LIKE A FOUNDER"
            title="Imagine You Are Starting"
            blueTitle="Your First Startup"
          />

          <p className="mb-6 text-[15px] leading-8 text-gray-700">
            Imagine you notice that students in your neighbourhood
            struggle to find affordable and reliable mathematics tutors.
            You decide to explore this opportunity. What should you do next?
          </p>

          <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-blue-700 to-indigo-700 p-5 text-white sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                  <Lightbulb size={23} />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-blue-100">
                    YOUR FIRST BUSINESS CHALLENGE
                  </p>
                  <h3 className="mt-1 text-xl font-bold">
                    Finding The Right Solution
                  </h3>
                </div>
              </div>
            </div>

            <div className="space-y-0 p-5 sm:p-7">
              {[
                {
                  step: "01",
                  title: "You Notice A Problem",
                  desc: "Students struggle to find suitable tutors at affordable prices.",
                  action: "Observe and identify the actual difficulty.",
                  icon: Target,
                  color: "bg-blue-100 text-blue-700",
                },
                {
                  step: "02",
                  title: "You Talk To Students And Parents",
                  desc: "You discover that finding trustworthy tutors and comparing availability are major difficulties.",
                  action: "Interview potential customers and understand their needs.",
                  icon: Users,
                  color: "bg-purple-100 text-purple-700",
                },
                {
                  step: "03",
                  title: "You Test The Idea",
                  desc: "You connect a small group of students with a few verified tutors.",
                  action: "Test whether people actually use and pay for the service.",
                  icon: FlaskConical,
                  color: "bg-orange-100 text-orange-700",
                },
                {
                  step: "04",
                  title: "You Build A Simple Platform",
                  desc: "You create a basic service where students can discover tutors and request lessons.",
                  action: "Develop only the essential features.",
                  icon: Layers3,
                  color: "bg-cyan-100 text-cyan-700",
                },
                {
                  step: "05",
                  title: "You Acquire Your First Customers",
                  desc: "Students begin using the service and some return for additional lessons.",
                  action: "Measure customer satisfaction, revenue and retention.",
                  icon: Rocket,
                  color: "bg-green-100 text-green-700",
                },
              ].map((item, index) => (
                <div key={item.step} className="relative flex gap-4 pb-7 last:pb-0">
                  {index !== 4 && (
                    <div className="absolute left-5 top-12 h-full border-l-2 border-dashed border-blue-200" />
                  )}

                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-sm font-bold text-gray-700">
                    {item.step}
                  </div>

                  <div className="min-w-0 flex-1 rounded-xl border border-gray-200 p-4">
                    <div className="flex items-center gap-2">
                      <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${item.color}`}>
                        <item.icon size={17} />
                      </div>
                      <h4 className="text-sm font-bold text-gray-900">
                        {item.title}
                      </h4>
                    </div>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {item.desc}
                    </p>

                    <div className="mt-3 flex items-start gap-2 rounded-lg bg-green-50 p-3">
                      <Check size={16} className="mt-0.5 shrink-0 text-green-700" />
                      <p className="text-xs leading-6 text-green-800">
                        <strong>Your next move:</strong> {item.action}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              <div className="mt-5 rounded-2xl bg-gradient-to-r from-blue-50 to-purple-50 p-5 text-center">
                <TrendingUp size={28} className="mx-auto text-blue-700" />
                <p className="mt-3 text-lg font-bold text-gray-900">
                  An Idea Has Become A Tested Business
                </p>
                <p className="mt-2 text-sm leading-7 text-gray-600">
                  Your next challenge is to deliver consistent value,
                  retain customers, manage finances and build a business
                  that can grow sustainably.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CLOSING */}

        <section className="rounded-2xl border border-blue-200 bg-blue-50/70 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <IconBox color="blue">
              <Flag size={22} />
            </IconBox>
            <div>
              <h2 className="text-xl font-bold text-gray-950">
                The Most Important Lesson About Starting A Startup
              </h2>
              <p className="mt-3 text-sm leading-8 text-gray-700">
                You do not need a revolutionary idea, a huge office or
                millions in funding to begin exploring a business
                opportunity. What you need is a genuine problem, an
                understanding of customers, a practical solution and the
                willingness to test your assumptions.
              </p>
              <p className="mt-3 text-sm leading-8 text-gray-700">
                Start small, learn quickly, spend carefully and focus on
                creating something people genuinely find valuable.
                A sustainable startup is built through execution, not
                simply through imagination.
              </p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}

// Use the existing lucide-react icons for these two visual roles.
function ShoppingCartIcon(props) {
  return <Package {...props} />;
}

function HeartIcon(props) {
  return <Users {...props} />;
}
