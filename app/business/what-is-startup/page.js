
import Link from "next/link";
import {
  Lightbulb,
  Rocket,
  Target,
  Users,
  TrendingUp,
  Building2,
  Store,
  Globe,
  Brain,
  Search,
  Layers3,
  RefreshCw,
  CircleDollarSign,
  ChartNoAxesCombined,
  ShieldCheck,
  Puzzle,
  BriefcaseBusiness,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Compass,
  MessageSquare,
  FlaskConical,
  Package,
  Repeat,
  Flag,
  Network,
  Handshake,
  Wallet,
  XCircle,
  Check,
  Route,
  Zap,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "What Is A Startup? Meaning, Examples & How It Works | PriceTag HUB",
  description:
    "Understand what a startup is, how startups work, their key characteristics, differences from traditional businesses, real-world examples, funding, scalability and common misconceptions.",
};

const learningTopics = [
  { id: "startup-meaning", label: "Meaning Of A Startup" },
  { id: "why-startups-exist", label: "Why Startups Exist" },
  { id: "how-startups-work", label: "How Startups Work" },
  { id: "startup-characteristics", label: "Key Characteristics" },
  { id: "startup-vs-business", label: "Startup Vs Traditional Business" },
  { id: "startup-types", label: "Different Types Of Startups" },
  { id: "startup-examples", label: "Real-World Examples" },
  { id: "startup-funding", label: "How Startups Get Money" },
  { id: "startup-challenges", label: "Challenges And Reality" },
  { id: "startup-misconceptions", label: "Common Misconceptions" },
];

const IconBox = ({ children, color = "blue" }) => {
  const styles = {
    blue: "bg-blue-100 text-blue-700",
    purple: "bg-purple-100 text-purple-700",
    green: "bg-green-100 text-green-700",
    orange: "bg-orange-100 text-orange-700",
    cyan: "bg-cyan-100 text-cyan-700",
    pink: "bg-pink-100 text-pink-700",
    indigo: "bg-indigo-100 text-indigo-700",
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
    <div className="mb-2 flex items-center gap-2 text-sm font-bold text-blue-700">
      <Icon size={17} />
      {eyebrow}
    </div>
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
    <h3 className="mt-4 text-base font-bold text-gray-900">{title}</h3>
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

const FlowCard = ({ icon: Icon, title, description, color }) => (
  <div className="flex min-w-0 flex-1 flex-col items-center rounded-xl border border-gray-200 bg-white p-3 text-center">
    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
      <Icon size={21} />
    </div>
    <p className="mt-3 text-sm font-bold text-gray-900">{title}</p>
    <p className="mt-1 text-xs leading-5 text-gray-500">{description}</p>
  </div>
);

export default function Page() {
  return (
    <main className="w-full overflow-hidden bg-white text-gray-800">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">

        {/* HERO */}

        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 p-6 sm:p-9 lg:p-11">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-cyan-200/30 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_0.9fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
                <Building2 size={15} />
                BUSINESS & ENTREPRENEURSHIP
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-gray-950 sm:text-5xl lg:text-[54px]">
                What Is A{" "}
                <span className="text-blue-700">Startup?</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-gray-700 sm:text-lg">
                A startup is more than a newly opened business. It is an
                attempt to build a repeatable and potentially scalable
                business around a problem that needs a better solution.
                Understand what makes startups different, how they operate
                and why some grow into major companies while others fail.
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-sm text-gray-700">
                <span className="flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-2">
                  <Lightbulb size={16} className="text-blue-600" />
                  New Solutions
                </span>
                <span className="flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-2">
                  <TrendingUp size={16} className="text-blue-600" />
                  Scalability
                </span>
                <span className="flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-2">
                  <Target size={16} className="text-blue-600" />
                  Customer Problems
                </span>
              </div>
            </div>

            {/* HERO DIAGRAM */}

            <div className="relative mx-auto w-full max-w-sm">
              <div className="rounded-3xl border border-blue-200 bg-white/85 p-5 shadow-lg shadow-blue-900/5 backdrop-blur-sm">
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-sm font-bold text-gray-800">
                    How A Startup Takes Shape
                  </p>
                  <Rocket size={22} className="text-blue-600" />
                </div>

                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <Lightbulb size={25} />
                  </div>
                  <p className="mt-2 text-sm font-bold text-gray-900">
                    A Real-World Problem
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Something people need solved
                  </p>
                </div>

                <div className="flex justify-center py-2">
                  <ArrowRight className="rotate-90 text-blue-500" size={21} />
                </div>

                <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Puzzle size={25} />
                  </div>
                  <p className="mt-2 text-sm font-bold text-gray-900">
                    A Better Solution
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Product, service or platform
                  </p>
                </div>

                <div className="flex justify-center py-2">
                  <ArrowRight className="rotate-90 text-blue-500" size={21} />
                </div>

                <div className="rounded-2xl border border-purple-200 bg-purple-50 p-4 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                    <Users size={25} />
                  </div>
                  <p className="mt-2 text-sm font-bold text-gray-900">
                    Customer Adoption
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    People use and value it
                  </p>
                </div>

                <div className="flex justify-center py-2">
                  <ArrowRight className="rotate-90 text-green-600" size={21} />
                </div>

                <div className="rounded-2xl border border-green-200 bg-green-50 p-4 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-700">
                    <TrendingUp size={25} />
                  </div>
                  <p className="mt-2 text-sm font-bold text-gray-900">
                    Scalable Business
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Repeatable value and growth
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT YOU WILL UNDERSTAND - HIDDEN ON MOBILE */}

        <section className="my-9 hidden rounded-2xl border border-gray-200 bg-gray-50 p-6 md:block">
          <div className="mb-4 flex items-center gap-2">
            <Compass size={20} className="text-blue-700" />
            <h2 className="text-lg font-bold text-gray-900">
              What You Will Understand
            </h2>
          </div>

          <p className="mb-5 text-sm leading-6 text-gray-600">
            Follow this learning guide to understand startups from their
            basic meaning to their real-world operations and challenges.
          </p>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {learningTopics.map((topic, index) => (
              <a
                key={topic.id}
                href={`#${topic.id}`}
                className="group flex items-center gap-3 rounded-lg p-2 text-sm text-gray-700 transition hover:bg-blue-100 hover:text-blue-800"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-bold text-blue-700 shadow-sm group-hover:bg-blue-200">
                  {index + 1}
                </span>
                <span>{topic.label}</span>
                <ArrowRight size={14} className="ml-auto opacity-0 transition group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </section>

        {/* INTRODUCTION */}

        <section className="mb-12">
          <SectionHeading
            icon={Brain}
            eyebrow="START WITH A SIMPLE IDEA"
            title="A Startup Is Not Just About"
            blueTitle="Starting A Company"
          />

          <div className="space-y-4 text-[15px] leading-8 text-gray-700">
            <p>
              Imagine people in a city regularly struggle to find reliable
              electricians. They search online, call several professionals,
              compare prices and still cannot be sure whether someone will
              arrive on time or do quality work.
            </p>

            <p>
              Someone notices this problem and develops a platform where
              customers can discover available electricians, compare
              services and book appointments.
            </p>

            <p>
              Initially, this might be a small experiment. But if the
              solution works, customers trust it, and the same model can
              be repeated in different locations, it may develop into a
              scalable startup.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <InfoCard icon={Target} title="Identify A Need" color="orange">
              Discover a problem that affects a group of people or businesses.
            </InfoCard>
            <InfoCard icon={Puzzle} title="Create A Solution" color="blue">
              Develop a product or service that addresses that problem.
            </InfoCard>
            <InfoCard icon={TrendingUp} title="Build A Model" color="green">
              Find a way to deliver the solution repeatedly and sustainably.
            </InfoCard>
          </div>
        </section>

        {/* 1. MEANING */}

        <section id="startup-meaning" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={Lightbulb}
            eyebrow="01 — BASIC UNDERSTANDING"
            title="What Exactly Is A"
            blueTitle="Startup?"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            A startup is a newly established venture created to solve a
            problem through a product, service or business model, while
            exploring how that solution can become repeatable, viable
            and potentially scalable.
          </p>

          <p className="mt-4 text-[15px] leading-8 text-gray-700">
            The important distinction is that a startup generally begins
            without a fully proven business model. Its founders are still
            discovering what customers want, how to deliver it efficiently
            and how to generate sustainable revenue.
          </p>

          <div className="my-7 rounded-2xl border border-blue-200 bg-blue-50/60 p-5 sm:p-6">
            <h3 className="text-lg font-bold text-gray-900">
              Understand The Three Main Elements
            </h3>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-white bg-white p-4 text-center">
                <Target size={26} className="mx-auto text-blue-700" />
                <p className="mt-3 text-sm font-bold text-gray-900">
                  Problem
                </p>
                <p className="mt-2 text-xs leading-5 text-gray-500">
                  An existing difficulty or unmet need.
                </p>
              </div>

              <div className="rounded-xl border border-white bg-white p-4 text-center">
                <Puzzle size={26} className="mx-auto text-purple-700" />
                <p className="mt-3 text-sm font-bold text-gray-900">
                  Solution
                </p>
                <p className="mt-2 text-xs leading-5 text-gray-500">
                  A better way to address that need.
                </p>
              </div>

              <div className="rounded-xl border border-white bg-white p-4 text-center">
                <TrendingUp size={26} className="mx-auto text-green-700" />
                <p className="mt-3 text-sm font-bold text-gray-900">
                  Scalability
                </p>
                <p className="mt-2 text-xs leading-5 text-gray-500">
                  Potential to repeat and expand the model.
                </p>
              </div>
            </div>
          </div>

          <ExampleBox>
            Consider a platform that connects independent tutors with
            students. Instead of opening a separate tuition centre in
            every neighbourhood, the platform creates a digital system
            through which students can discover tutors across different
            locations.

            <p className="mt-2">
              If this model can consistently attract students and tutors
              while operating sustainably, it has the potential to become
              a scalable startup.
            </p>
          </ExampleBox>

          <RealityBox>
            There is no single universal definition that classifies every
            new venture as a startup. The term is commonly associated with
            innovation, experimentation and scalability, while formal
            government recognition may use specific legal eligibility
            criteria.
          </RealityBox>
        </section>

        {/* 2. WHY STARTUPS EXIST */}
<AdSlot />
        <section id="why-startups-exist" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={Target}
            eyebrow="02 — THE PURPOSE"
            title="Why Do Startups"
            blueTitle="Exist?"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            Markets are constantly changing. Customer expectations,
            technologies, economic conditions and everyday problems
            create opportunities for new solutions.
          </p>

          <p className="mt-4 text-[15px] leading-8 text-gray-700">
            Startups emerge when founders identify an opportunity to
            improve something that existing products, services or business
            models are not addressing effectively.
          </p>

          <div className="my-6 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Zap} title="Improve Existing Services" color="blue">
              Make an existing service faster, more convenient, accessible
              or affordable.
            </InfoCard>
            <InfoCard icon={Globe} title="Serve Unreached Markets" color="purple">
              Bring products and services to people who previously had
              limited access.
            </InfoCard>
            <InfoCard icon={Brain} title="Use New Technology" color="cyan">
              Apply developments such as artificial intelligence,
              automation and digital infrastructure to existing problems.
            </InfoCard>
            <InfoCard icon={Puzzle} title="Create New Solutions" color="green">
              Develop products or business models that were previously
              difficult or impractical to deliver.
            </InfoCard>
          </div>

          <ExampleBox>
            Before widespread digital payments, small businesses often
            depended heavily on cash and manual transaction records.

            <p className="mt-2">
              Digital payment platforms helped make electronic transactions
              more accessible. This illustrates how technology can address
              existing friction in everyday activities.
            </p>
          </ExampleBox>

          <RealityBox>
            Not every inconvenience represents a viable business opportunity.
            A problem must be important enough for customers to change their
            behaviour or spend money on a solution.
          </RealityBox>
        </section>

        {/* 3. HOW STARTUPS WORK */}

        <section id="how-startups-work" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={Network}
            eyebrow="03 — THE OPERATING PROCESS"
            title="How Does A Startup"
            blueTitle="Actually Work?"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            A startup begins with assumptions. Founders believe a particular
            group of customers has a problem and that their proposed solution
            will be useful. The business then tests these assumptions using
            real customer behaviour.
          </p>

          <div className="my-7 rounded-2xl border border-gray-200 bg-gray-50 p-5 sm:p-6">
            <h3 className="mb-5 text-lg font-bold text-gray-900">
              The Startup Operating Cycle
            </h3>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <FlowCard
                icon={Search}
                title="Discover"
                description="Identify a problem"
                color="bg-amber-100 text-amber-700"
              />
              <FlowCard
                icon={FlaskConical}
                title="Test"
                description="Validate assumptions"
                color="bg-purple-100 text-purple-700"
              />
              <FlowCard
                icon={Package}
                title="Build"
                description="Develop a solution"
                color="bg-blue-100 text-blue-700"
              />
              <FlowCard
                icon={Users}
                title="Deliver"
                description="Reach real customers"
                color="bg-cyan-100 text-cyan-700"
              />
              <FlowCard
                icon={ChartNoAxesCombined}
                title="Measure"
                description="Study performance"
                color="bg-green-100 text-green-700"
              />
              <FlowCard
                icon={RefreshCw}
                title="Improve"
                description="Adapt and repeat"
                color="bg-pink-100 text-pink-700"
              />
            </div>

            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white p-3 text-center">
              <Repeat size={19} className="text-blue-700" />
              <p className="text-sm font-bold text-blue-800">
                Continuous Learning And Improvement
              </p>
            </div>
          </div>

          <p className="text-[15px] leading-8 text-gray-700">
            This is why startup operations are often experimental. If
            customers do not use a feature, founders may redesign it.
            If pricing is too high, they may test another pricing structure.
            If demand is weak in one market, they may explore a different
            customer segment.
          </p>

          <ExampleBox>
            Imagine an online learning startup launches a mathematics
            learning platform. After observing student behaviour, the team
            discovers that students use practice tests much more frequently
            than long video lessons.

            <p className="mt-2">
              The founders may decide to improve the practice experience
              rather than continue spending resources on features that
              customers rarely use.
            </p>
          </ExampleBox>

          <RealityBox>
            A startup does not always follow a straight path from idea to
            success. It may change its product, target market, pricing or
            business model several times before discovering a workable
            direction.
          </RealityBox>
        </section>

        {/* 4. CHARACTERISTICS */}

        <section id="startup-characteristics" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={Puzzle}
            eyebrow="04 — IDENTIFYING FEATURES"
            title="Key Characteristics Of A"
            blueTitle="Startup"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            Startups can operate in completely different industries, but
            many share certain characteristics. These features help explain
            how startups differ from businesses that already have an
            established and predictable operating model.
          </p>

          <div className="my-6 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Lightbulb} title="Innovation" color="orange">
              Introduces a new solution or meaningfully improves an existing
              product, service or delivery model.
            </InfoCard>
            <InfoCard icon={TrendingUp} title="Scalability" color="green">
              Has the potential to serve more customers without costs
              increasing at exactly the same rate as revenue.
            </InfoCard>
            <InfoCard icon={FlaskConical} title="Experimentation" color="purple">
              Tests assumptions about customers, products, pricing and
              business operations.
            </InfoCard>
            <InfoCard icon={Target} title="Customer Focus" color="blue">
              Studies customer needs and adapts the offering based on
              actual feedback and behaviour.
            </InfoCard>
            <InfoCard icon={Wallet} title="Resource Constraints" color="cyan">
              Often begins with limited money, employees, infrastructure
              and time.
            </InfoCard>
            <InfoCard icon={RefreshCw} title="Adaptability" color="pink">
              Changes direction when evidence suggests the original
              approach is not working.
            </InfoCard>
          </div>

          <h3 className="mb-4 mt-7 text-lg font-bold text-gray-900">
            Why Scalability Matters
          </h3>

          <p className="text-[15px] leading-8 text-gray-700">
            Consider two service models. In the first, every new customer
            requires another employee to provide the complete service.
            In the second, a digital platform can serve many additional
            customers using much of the same underlying technology.
          </p>

          <div className="my-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-orange-200 bg-orange-50 p-5">
              <h4 className="font-bold text-gray-900">
                Labour-Dependent Expansion
              </h4>
              <div className="mt-4 flex items-center justify-center gap-3">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-orange-700">
                    <Users size={22} />
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm leading-7 text-gray-600">
                Serving more customers may require proportionally more
                employees and operational resources.
              </p>
            </div>

            <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
              <h4 className="font-bold text-gray-900">
                Technology-Enabled Expansion
              </h4>
              <div className="mt-4 flex items-center justify-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-green-700">
                  <Layers3 size={22} />
                </div>
                <ArrowRight className="text-green-600" size={20} />
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-green-700">
                  <Users size={22} />
                </div>
                <ArrowRight className="text-green-600" size={20} />
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-green-700">
                  <Globe size={22} />
                </div>
              </div>
              <p className="mt-4 text-sm leading-7 text-gray-600">
                A shared digital system may support additional users
                without requiring a separate physical operation for every
                customer.
              </p>
            </div>
          </div>

          <RealityBox>
            Technology does not guarantee scalability. Servers, customer
            support, logistics, infrastructure, compliance and other
            resources can still become expensive as a startup grows.
          </RealityBox>
        </section>

        {/* 5. STARTUP VS BUSINESS */}
<AdSlot />
        <section id="startup-vs-business" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={Building2}
            eyebrow="05 — IMPORTANT DISTINCTION"
            title="Startup Vs Traditional"
            blueTitle="Business"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            Every startup is a business venture, but not every new business
            is designed to operate like a startup. The main distinction
            is generally the business model, degree of uncertainty and
            potential for repeatable growth.
          </p>

          <div className="my-6 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead>
                <tr className="bg-blue-50 text-gray-900">
                  <th className="p-4 font-bold">Comparison</th>
                  <th className="p-4 font-bold">Startup</th>
                  <th className="p-4 font-bold">Traditional Business</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-600">
                <tr>
                  <td className="p-4 font-bold text-gray-900">Primary Focus</td>
                  <td className="p-4">Developing a repeatable business model.</td>
                  <td className="p-4">Operating an established business model.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-gray-900">Business Model</td>
                  <td className="p-4">Often being tested and refined.</td>
                  <td className="p-4">Generally more established.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-gray-900">Growth</td>
                  <td className="p-4">Often designed for scalable expansion.</td>
                  <td className="p-4">May focus on a local or defined market.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-gray-900">Uncertainty</td>
                  <td className="p-4">Usually higher during early stages.</td>
                  <td className="p-4">May have more predictable operations.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-gray-900">Innovation</td>
                  <td className="p-4">Often central to its business approach.</td>
                  <td className="p-4">May use proven methods or introduce improvements.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-gray-900">Funding</td>
                  <td className="p-4">May use founder capital, revenue or external investment.</td>
                  <td className="p-4">May use personal capital, loans or business revenue.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ExampleBox>
            <p>
              <strong>Traditional business:</strong> A person opens a
              restaurant in a neighbourhood and focuses on serving local
              customers.
            </p>
            <p className="mt-3">
              <strong>Startup:</strong> A team develops a restaurant
              technology platform that helps independent restaurants
              manage orders, inventory and customer relationships through
              a repeatable software model.
            </p>
          </ExampleBox>

          <RealityBox>
            A restaurant can also be a startup if it introduces an
            innovative and scalable business model. Similarly, a technology
            company is not automatically a startup merely because it uses
            software. The distinction is not simply technology versus
            physical business.
          </RealityBox>
        </section>

        {/* 6. TYPES */}

        <section id="startup-types" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={Layers3}
            eyebrow="06 — DIFFERENT BUSINESS DIRECTIONS"
            title="Different Types Of"
            blueTitle="Startups"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            Startups are not limited to mobile applications or technology
            platforms. They can operate in healthcare, finance, education,
            agriculture, manufacturing, transportation and many other
            industries.
          </p>

          <div className="my-6 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Globe} title="Technology Startups" color="blue">
              Build software, platforms, cloud services or technology-based
              products.
              <p className="mt-2 text-xs font-bold text-blue-700">
                Example: SaaS and cloud software companies.
              </p>
            </InfoCard>

            <InfoCard icon={CircleDollarSign} title="Fintech Startups" color="green">
              Develop financial technology solutions such as digital
              payments, lending infrastructure or investment platforms.
              <p className="mt-2 text-xs font-bold text-green-700">
                Example: Digital payment platforms.
              </p>
            </InfoCard>

            <InfoCard icon={Brain} title="Edtech Startups" color="purple">
              Use technology to improve learning, teaching, assessment
              and access to educational resources.
              <p className="mt-2 text-xs font-bold text-purple-700">
                Example: Online learning platforms.
              </p>
            </InfoCard>

            <InfoCard icon={ShieldCheck} title="Healthtech Startups" color="cyan">
              Develop digital healthcare services, medical technologies
              and systems that improve healthcare access or delivery.
              <p className="mt-2 text-xs font-bold text-cyan-700">
                Example: Digital healthcare platforms.
              </p>
            </InfoCard>

            <InfoCard icon={ShoppingBag} title="E-Commerce Startups" color="orange">
              Create online shopping platforms, direct-to-consumer
              businesses or new digital retail models.
              <p className="mt-2 text-xs font-bold text-orange-700">
                Example: Online marketplaces.
              </p>
            </InfoCard>

            <InfoCard icon={Zap} title="CleanTech Startups" color="green">
              Develop solutions around renewable energy, energy efficiency,
              waste reduction and environmental sustainability.
              <p className="mt-2 text-xs font-bold text-green-700">
                Example: Solar energy solutions.
              </p>
            </InfoCard>

            <InfoCard icon={BriefcaseBusiness} title="Service-Based Startups" color="pink">
              Introduce new models for delivering professional or
              everyday services.
              <p className="mt-2 text-xs font-bold text-pink-700">
                Example: On-demand service platforms.
              </p>
            </InfoCard>

            <InfoCard icon={FlaskConical} title="Deeptech Startups" color="indigo">
              Develop businesses based on advanced scientific or
              engineering innovations.
              <p className="mt-2 text-xs font-bold text-indigo-700">
                Example: Robotics and advanced materials.
              </p>
            </InfoCard>
          </div>

          <RealityBox>
            These categories can overlap. A company may operate in both
            fintech and technology, or combine healthcare with artificial
            intelligence. These labels describe the industry or business
            focus, not necessarily the company's stage of development.
          </RealityBox>
        </section>

        {/* 7. REAL-WORLD EXAMPLES */}

        <section id="startup-examples" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={Globe}
            eyebrow="07 — LEARN THROUGH REAL BUSINESSES"
            title="Real-World Examples Of"
            blueTitle="Startups"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            Some companies that are now globally recognised began as
            startups. Their stories demonstrate how different problems
            can lead to completely different business models.
          </p>

          <div className="my-6 space-y-4">
            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="flex items-start gap-4">
                <IconBox color="green">
                  <ShoppingBag size={22} />
                </IconBox>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-bold text-gray-900">Flipkart</h3>
                  <p className="mt-1 text-xs font-bold text-green-700">
                    E-COMMERCE
                  </p>
                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    Founded in India in 2007, Flipkart started as an online
                    bookstore and expanded into a much broader e-commerce
                    marketplace.
                  </p>
                  <div className="mt-3 rounded-lg bg-green-50 p-3">
                    <p className="text-xs font-bold text-green-800">
                      What It Demonstrates
                    </p>
                    <p className="mt-1 text-sm leading-6 text-gray-700">
                      A focused initial product can provide a starting point
                      for developing a larger marketplace.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="flex items-start gap-4">
                <IconBox color="blue">
                  <Globe size={22} />
                </IconBox>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-bold text-gray-900">Airbnb</h3>
                  <p className="mt-1 text-xs font-bold text-blue-700">
                    TRAVEL & HOSPITALITY PLATFORM
                  </p>
                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    Airbnb emerged from an idea of helping people find
                    accommodation through available spaces offered by
                    hosts. It developed into a global platform connecting
                    hosts and travellers.
                  </p>
                  <div className="mt-3 rounded-lg bg-blue-50 p-3">
                    <p className="text-xs font-bold text-blue-800">
                      What It Demonstrates
                    </p>
                    <p className="mt-1 text-sm leading-6 text-gray-700">
                      A platform can create value by connecting two different
                      groups of users.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="flex items-start gap-4">
                <IconBox color="purple">
                  <ChartNoAxesCombined size={22} />
                </IconBox>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-bold text-gray-900">Zerodha</h3>
                  <p className="mt-1 text-xs font-bold text-purple-700">
                    FINTECH & BROKERAGE
                  </p>
                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    Founded in India in 2010, Zerodha built a technology-led
                    brokerage business focused on accessible trading and
                    a low-cost pricing model.
                  </p>
                  <div className="mt-3 rounded-lg bg-purple-50 p-3">
                    <p className="text-xs font-bold text-purple-800">
                      What It Demonstrates
                    </p>
                    <p className="mt-1 text-sm leading-6 text-gray-700">
                      Improving the cost and user experience of an existing
                      service can create a strong business opportunity.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="flex items-start gap-4">
                <IconBox color="orange">
                  <Users size={22} />
                </IconBox>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-bold text-gray-900">Uber</h3>
                  <p className="mt-1 text-xs font-bold text-orange-700">
                    MOBILITY PLATFORM
                  </p>
                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    Uber began by developing a technology-based way to
                    connect passengers with drivers. Its business expanded
                    into multiple mobility and delivery services.
                  </p>
                  <div className="mt-3 rounded-lg bg-orange-50 p-3">
                    <p className="text-xs font-bold text-orange-800">
                      What It Demonstrates
                    </p>
                    <p className="mt-1 text-sm leading-6 text-gray-700">
                      Technology can coordinate services and transactions
                      across large networks of users and providers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <RealityBox>
            These companies did not become successful overnight. Their
            current scale should not be confused with their early-stage
            resources, uncertainties and challenges. Their stories are
            useful examples, not guaranteed formulas that every founder
            can copy.
          </RealityBox>
        </section>

        {/* 8. FUNDING */}

        <section id="startup-funding" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={Wallet}
            eyebrow="08 — MONEY AND OWNERSHIP"
            title="How Do Startups"
            blueTitle="Get Money?"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            A startup requires resources to build its product, operate
            the business and reach customers. The money can come from
            founders, business revenue, investors, lenders or eligible
            support programs.
          </p>

          <div className="my-6 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Wallet} title="Bootstrapping" color="blue">
              Founders use their personal savings or revenue generated
              by the business to fund operations.
            </InfoCard>

            <InfoCard icon={Users} title="Friends And Family" color="purple">
              People close to the founders provide financial support,
              generally under agreed terms.
            </InfoCard>

            <InfoCard icon={Handshake} title="Angel Investors" color="orange">
              Individual investors provide capital, often in exchange
              for a percentage of company ownership.
            </InfoCard>

            <InfoCard icon={TrendingUp} title="Venture Capital" color="green">
              Investment firms invest in selected companies with high
              growth potential, generally in return for equity.
            </InfoCard>

            <InfoCard icon={Building2} title="Government Programs" color="cyan">
              Eligible businesses may access grants, incubators,
              incentives and other support initiatives.
            </InfoCard>

            <InfoCard icon={CircleDollarSign} title="Business Loans" color="pink">
              Financial institutions provide borrowed capital that
              must be repaid according to agreed terms.
            </InfoCard>
          </div>

          <h3 className="mb-4 mt-7 text-lg font-bold text-gray-900">
            Understand How Equity Investment Works
          </h3>

          <p className="text-[15px] leading-8 text-gray-700">
            When an investor purchases equity, they receive an ownership
            interest in the company. The founder may receive capital to
            develop the business, but their ownership percentage can
            decrease as new shares are issued.
          </p>

          <div className="my-6 rounded-2xl border border-purple-200 bg-purple-50/60 p-5">
            <h4 className="text-sm font-bold text-gray-900">
              Illustrative Ownership Example
            </h4>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              Imagine a founder owns 100% of a company before an investment.
              An investor purchases 20% ownership through newly issued
              shares.
            </p>

            <div className="mt-5 flex h-12 overflow-hidden rounded-xl">
              <div className="flex w-4/5 items-center justify-center bg-blue-600 text-xs font-bold text-white">
                Founder 80%
              </div>
              <div className="flex w-1/5 items-center justify-center bg-purple-600 text-xs font-bold text-white">
                20%
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-600">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-blue-600" />
                Founder
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-purple-600" />
                Investor
              </span>
            </div>
            <p className="mt-3 text-xs leading-6 text-gray-500">
              Simplified example. Actual ownership depends on valuation,
              share structure, investment terms and other shareholders.
            </p>
          </div>

          <RealityBox>
            Receiving investment does not mean the startup has become
            profitable. Investors provide capital in expectation of future
            returns, and founders must still build a viable business.
          </RealityBox>
        </section>

        {/* 9. CHALLENGES */}
<AdSlot />
        <section id="startup-challenges" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={AlertTriangle}
            eyebrow="09 — THE REALITY"
            title="The Challenges Of"
            blueTitle="Building A Startup"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            Startup stories often highlight innovation, investment and
            rapid growth. But the everyday reality includes difficult
            decisions, limited resources, customer complaints and the
            possibility of failure.
          </p>

          <div className="my-6 space-y-3">
            {[
              {
                title: "Finding Paying Customers",
                desc: "People may like your idea without being willing to purchase it.",
                icon: Users,
                color: "bg-blue-100 text-blue-700",
              },
              {
                title: "Managing Limited Money",
                desc: "A startup may have to operate with a small budget while paying for product development and daily expenses.",
                icon: Wallet,
                color: "bg-orange-100 text-orange-700",
              },
              {
                title: "Competing With Established Companies",
                desc: "Existing businesses may already have customer trust, infrastructure, distribution and financial resources.",
                icon: Building2,
                color: "bg-purple-100 text-purple-700",
              },
              {
                title: "Building The Right Product",
                desc: "The first version may not solve the problem as effectively as founders expected.",
                icon: Puzzle,
                color: "bg-cyan-100 text-cyan-700",
              },
              {
                title: "Managing People And Operations",
                desc: "Hiring, retaining talent, maintaining quality and coordinating work become increasingly challenging.",
                icon: BriefcaseBusiness,
                color: "bg-green-100 text-green-700",
              },
              {
                title: "Handling Uncertainty",
                desc: "Demand, costs, regulations and competitive conditions can change unexpectedly.",
                icon: Brain,
                color: "bg-pink-100 text-pink-700",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 rounded-xl border border-gray-200 bg-white p-4">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                  <item.icon size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-7 text-gray-600">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <ExampleBox>
            Imagine a startup develops a highly useful food delivery
            application. Customers like the interface, but delivery
            partners are expensive, restaurants are difficult to onboard
            and each order generates a financial loss.

            <p className="mt-2">
              The product may be attractive, but the business model still
              needs improvement. Customer demand alone cannot solve
              unsustainable operating economics.
            </p>
          </ExampleBox>

          <RealityBox>
            Some startups close because they cannot find enough customers,
            run out of money, face competition or fail to establish workable
            operations. Failure is a genuine business risk, not simply a
            temporary obstacle that every company inevitably overcomes.
          </RealityBox>
        </section>

        {/* 10. MISCONCEPTIONS */}

        <section id="startup-misconceptions" className="mb-14 scroll-mt-24">
          <SectionHeading
            icon={Brain}
            eyebrow="10 — CLEARING CONFUSION"
            title="Common Myths About"
            blueTitle="Startups"
          />

          <p className="mb-6 text-[15px] leading-8 text-gray-700">
            The popularity of startup culture has created several
            misunderstandings. Understanding the actual business
            fundamentals helps you evaluate opportunities more realistically.
          </p>

          <div className="space-y-3">
            {[
              {
                myth: "Every New Business Is A Startup",
                fact: "A new business may simply operate an established business model. Startups are commonly associated with experimentation and scalable business opportunities.",
              },
              {
                myth: "A Startup Must Be A Technology Company",
                fact: "Startups can operate in manufacturing, agriculture, healthcare, education, services and many other industries.",
              },
              {
                myth: "You Need Investors To Start",
                fact: "Founders can start with personal resources, early revenue or other suitable financing methods.",
              },
              {
                myth: "A Great Idea Guarantees Success",
                fact: "Execution, demand, customer experience, economics and market conditions all influence outcomes.",
              },
              {
                myth: "More Users Always Mean More Success",
                fact: "Users must generate meaningful value. Retention, revenue, costs and customer satisfaction also matter.",
              },
              {
                myth: "Startups Must Grow Very Quickly",
                fact: "The appropriate growth rate depends on the market, resources, operating model and financial position.",
              },
              {
                myth: "A Startup Is Successful After Raising Money",
                fact: "Investment provides resources, but a sustainable business must still create value and manage its finances.",
              },
            ].map((item) => (
              <div key={item.myth} className="rounded-xl border border-gray-200 bg-white p-4">
                <div className="flex items-start gap-3">
                  <XCircle size={19} className="mt-0.5 shrink-0 text-red-500" />
                  <div>
                    <p className="text-sm font-bold text-gray-900">
                      {item.myth}
                    </p>
                    <div className="mt-3 flex items-start gap-2 rounded-lg bg-green-50 p-3">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-green-700" />
                      <p className="text-sm leading-6 text-gray-700">
                        {item.fact}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FINAL UNDERSTANDING */}

        <section className="mb-10">
          <SectionHeading
            icon={Flag}
            eyebrow="BRING THE CONCEPT TOGETHER"
            title="What Makes A Startup"
            blueTitle="Different?"
          />

          <p className="text-[15px] leading-8 text-gray-700">
            A startup is not defined simply by its age, office, number of
            employees or amount of funding. Its central idea is to discover
            and develop a business model that solves a problem and can
            potentially be repeated and scaled.
          </p>

          <div className="my-6 rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-purple-50 p-5 sm:p-7">
            <div className="grid gap-3 sm:grid-cols-4">
              {[
                {
                  icon: Target,
                  title: "Problem",
                  text: "A genuine customer need",
                  color: "bg-amber-100 text-amber-700",
                },
                {
                  icon: Puzzle,
                  title: "Solution",
                  text: "A useful product or service",
                  color: "bg-blue-100 text-blue-700",
                },
                {
                  icon: Repeat,
                  title: "Business Model",
                  text: "A repeatable way to deliver value",
                  color: "bg-purple-100 text-purple-700",
                },
                {
                  icon: TrendingUp,
                  title: "Scale",
                  text: "Potential to reach more customers",
                  color: "bg-green-100 text-green-700",
                },
              ].map((item, index) => (
                <div key={item.title} className="relative rounded-xl border border-white bg-white p-4 text-center shadow-sm">
                  <div className={`mx-auto flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}>
                    <item.icon size={22} />
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-gray-500">
                    {item.text}
                  </p>
                  {index !== 3 && (
                    <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-blue-500 md:block" size={18} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL NON-INTERACTIVE VISUALIZATION */}
<AdSlot />
        <section className="mb-10">
          <SectionHeading
            icon={Brain}
            eyebrow="APPLY WHAT YOU HAVE LEARNED"
            title="Imagine You Discover A"
            blueTitle="Business Opportunity"
          />

          <p className="mb-6 text-[15px] leading-8 text-gray-700">
            You notice that people in your neighbourhood struggle to find
            reliable home cleaning services. Instead of immediately opening
            a company or building an expensive application, imagine how you
            would approach this situation.
          </p>

          <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-blue-700 to-indigo-700 p-5 text-white sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                  <Lightbulb size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-blue-100">
                    A PRACTICAL STARTUP SCENARIO
                  </p>
                  <h3 className="mt-1 text-xl font-bold">
                    From A Problem To A Business
                  </h3>
                </div>
              </div>
            </div>

            <div className="space-y-0 p-5 sm:p-7">
              {[
                {
                  step: "01",
                  title: "You Notice A Problem",
                  desc: "People struggle to identify trustworthy cleaning professionals.",
                  action: "Recognise an unmet customer need.",
                  icon: Search,
                  color: "bg-amber-100 text-amber-700",
                },
                {
                  step: "02",
                  title: "You Investigate The Problem",
                  desc: "You speak to residents and discover that trust, service quality and availability are major concerns.",
                  action: "Understand what customers actually want.",
                  icon: MessageSquare,
                  color: "bg-blue-100 text-blue-700",
                },
                {
                  step: "03",
                  title: "You Test A Simple Solution",
                  desc: "You connect a small number of households with verified service providers.",
                  action: "Check whether people use and pay for the service.",
                  icon: FlaskConical,
                  color: "bg-purple-100 text-purple-700",
                },
                {
                  step: "04",
                  title: "You Develop A Repeatable Model",
                  desc: "You establish a consistent process for booking, service delivery, feedback and payments.",
                  action: "Create a business model that can be repeated.",
                  icon: RefreshCw,
                  color: "bg-cyan-100 text-cyan-700",
                },
                {
                  step: "05",
                  title: "You Explore Expansion",
                  desc: "If the model works in one neighbourhood, you investigate whether it can serve other locations.",
                  action: "Test whether the business has genuine scaling potential.",
                  icon: TrendingUp,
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
                <Rocket size={29} className="mx-auto text-blue-700" />
                <h3 className="mt-3 text-lg font-bold text-gray-900">
                  You Have Understood The Startup Concept
                </h3>
                <p className="mt-2 text-sm leading-7 text-gray-600">
                  The objective was not simply to open a cleaning business.
                  It was to identify a real problem, develop a useful
                  solution and test whether a repeatable business model
                  could emerge.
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
                The Real Meaning Of A Startup
              </h2>

              <p className="mt-3 text-sm leading-8 text-gray-700">
                A startup is an attempt to turn an identified problem into
                a valuable and repeatable business solution. It begins
                with uncertainty, develops through experimentation and
                has the potential to grow beyond its initial market.
              </p>

              <p className="mt-3 text-sm leading-8 text-gray-700">
                The real achievement is not simply becoming a startup or
                raising investment. It is building something that customers
                genuinely need, that the business can deliver effectively
                and that can sustain itself over time.
              </p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
