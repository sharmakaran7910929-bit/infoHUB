
import {
  Lightbulb,
  Target,
  Brain,
  MessageCircle,
  Users,
  Handshake,
  TrendingUp,
  BarChart3,
  Wallet,
  Clock,
  ShieldCheck,
  Search,
  Compass,
  RefreshCw,
  Puzzle,
  BriefcaseBusiness,
  Network,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Rocket,
  ClipboardCheck,
  CircleDollarSign,
  Scale,
  Eye,
  Settings,
  HeartHandshake,
  GraduationCap,
  Workflow,
  Flag,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Entrepreneurial Skills | Essential Skills to Start and Grow a Business",
  description:
    "Discover the entrepreneurial skills needed to start, manage, and grow a business. Learn practical examples of decision-making, leadership, financial management, problem-solving, and more.",
  keywords: [
    "entrepreneurial skills",
    "skills required to become an entrepreneur",
    "business skills for entrepreneurs",
    "entrepreneurship skills with examples",
    "leadership skills",
    "financial management skills",
    "problem solving skills",
    "entrepreneurial mindset",
  ],
  alternates: {
    canonical: "https://www.pricetag.co.in/business/entrepreneurial-skills",
  },
};

const skills = [
  {
    number: "01",
    title: "Opportunity Recognition",
    description:
      "The ability to notice unmet needs, customer frustrations, and market gaps that could become business opportunities.",
    example:
      "A person notices that local shopkeepers struggle to create professional product photographs. They identify an opportunity to offer affordable product photography services.",
    icon: Eye,
    color: "blue",
  },
  {
    number: "02",
    title: "Problem-Solving",
    description:
      "Finding practical ways to overcome business obstacles instead of getting stuck when something goes wrong.",
    example:
      "An online seller receives repeated complaints about delayed delivery. Instead of blaming customers, they review packaging, dispatch procedures, and delivery partners.",
    icon: Puzzle,
    color: "violet",
  },
  {
    number: "03",
    title: "Decision-Making",
    description:
      "Evaluating available information, risks, costs, and possible outcomes before choosing a course of action.",
    example:
      "A business owner must decide whether to rent a larger shop. They compare current demand, additional rent, expected sales, and the financial risk before committing.",
    icon: Target,
    color: "amber",
  },
  {
    number: "04",
    title: "Financial Management",
    description:
      "Understanding cash flow, expenses, pricing, profit, budgeting, and the difference between revenue and actual earnings.",
    example:
      "A small business generates ₹80,000 in monthly sales but spends ₹68,000. The owner understands that sales are not the same as profit and plans expenses accordingly.",
    icon: Wallet,
    color: "emerald",
  },
  {
    number: "05",
    title: "Communication",
    description:
      "Explaining ideas clearly, listening to customers, negotiating with suppliers, and maintaining useful business relationships.",
    example:
      "A customer is unhappy with a product. The owner listens carefully, explains the available options, and resolves the issue professionally.",
    icon: MessageCircle,
    color: "pink",
  },
  {
    number: "06",
    title: "Leadership",
    description:
      "Guiding people toward shared goals, assigning responsibilities, supporting employees, and taking responsibility for outcomes.",
    example:
      "During a busy sales period, a shop owner organizes staff responsibilities instead of trying to handle every task personally.",
    icon: Users,
    color: "indigo",
  },
  {
    number: "07",
    title: "Risk Management",
    description:
      "Recognizing uncertainty, estimating possible losses, and taking calculated risks rather than making careless commitments.",
    example:
      "Before opening a second outlet, an entrepreneur tests demand through a temporary stall instead of immediately signing a long-term rental agreement.",
    icon: ShieldCheck,
    color: "orange",
  },
  {
    number: "08",
    title: "Adaptability",
    description:
      "Adjusting products, processes, and business strategies when customer behavior, technology, or market conditions change.",
    example:
      "A local retailer notices that customers increasingly order through messaging apps and begins accepting digital orders alongside shop sales.",
    icon: RefreshCw,
    color: "cyan",
  },
  {
    number: "09",
    title: "Planning and Time Management",
    description:
      "Setting priorities, organizing resources, managing deadlines, and focusing on activities that move the business forward.",
    example:
      "A founder divides the week between customer support, product development, financial review, and marketing instead of reacting randomly to every task.",
    icon: Clock,
    color: "rose",
  },
  {
    number: "10",
    title: "Networking and Relationship Building",
    description:
      "Building professional relationships with customers, suppliers, mentors, business owners, and potential partners.",
    example:
      "A new food business owner connects with local event organizers and suppliers, creating opportunities for catering orders and better purchasing terms.",
    icon: Network,
    color: "teal",
  },
  {
    number: "11",
    title: "Creativity and Innovation",
    description:
      "Developing new ideas or improving existing products, services, and processes to create meaningful value.",
    example:
      "A tuition provider introduces short revision sessions and progress reports because students need more than traditional long classroom lessons.",
    icon: Lightbulb,
    color: "yellow",
  },
  {
    number: "12",
    title: "Customer Understanding",
    description:
      "Understanding what customers actually need, why they purchase, what frustrates them, and what makes them return.",
    example:
      "A clothing seller discovers that customers value accurate size information more than elaborate packaging, so they improve size guides and product descriptions.",
    icon: HeartHandshake,
    color: "purple",
  },
];

const colorStyles = {
  blue: "bg-blue-50 text-blue-700 border-blue-100",
  violet: "bg-violet-50 text-violet-700 border-violet-100",
  amber: "bg-amber-50 text-amber-700 border-amber-100",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  pink: "bg-pink-50 text-pink-700 border-pink-100",
  indigo: "bg-indigo-50 text-indigo-700 border-indigo-100",
  orange: "bg-orange-50 text-orange-700 border-orange-100",
  cyan: "bg-cyan-50 text-cyan-700 border-cyan-100",
  rose: "bg-rose-50 text-rose-700 border-rose-100",
  teal: "bg-teal-50 text-teal-700 border-teal-100",
  yellow: "bg-yellow-50 text-yellow-700 border-yellow-100",
  purple: "bg-purple-50 text-purple-700 border-purple-100",
};

function SectionTitle({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="mb-7">
      <div className="mb-3 flex items-center gap-2 text-sm font-bold text-blue-700">
        {Icon && <Icon size={17} />}
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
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

function SkillCard({ skill }) {
  const Icon = skill.icon;

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
      <div className="flex items-start gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${colorStyles[skill.color]}`}
        >
          <Icon size={23} />
        </div>
        <div className="min-w-0">
          <div className="mb-1 text-xs font-bold tracking-wider text-slate-400">
            SKILL {skill.number}
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            {skill.title}
          </h3>
        </div>
      </div>

      <p className="mt-4 text-sm leading-7 text-slate-600">
        {skill.description}
      </p>

      <div className="mt-4 rounded-xl bg-slate-50 p-4">
        <div className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-700">
          <BriefcaseBusiness size={15} className="text-blue-600" />
          REAL-WORLD EXAMPLE
        </div>
        <p className="text-sm leading-6 text-slate-600">
          {skill.example}
        </p>
      </div>
    </article>
  );
}

export default function EntrepreneurialSkillsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 px-5 py-9 sm:px-9 sm:py-12 lg:px-12">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-52 w-52 rounded-full bg-sky-200/40 blur-3xl" />

          <div className="relative grid items-center gap-9 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm font-bold text-blue-700">
                <GraduationCap size={17} />
                Entrepreneurship Knowledge
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Entrepreneurial Skills:
                <span className="text-blue-700"> Build</span> the
                <span className="text-blue-700"> Ability</span> to
                <span className="text-blue-700"> Succeed</span> in Business
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Having a business idea is only the beginning. Turning that idea
                into a working business requires practical skills such as
                understanding customers, managing money, making decisions,
                solving problems, and adapting when reality does not go as
                planned.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                <span className="rounded-full border border-blue-100 bg-white/80 px-3 py-2 text-slate-700">
                  <Brain className="mr-1 inline-block text-blue-600" size={16} />
                  Business Thinking
                </span>
                <span className="rounded-full border border-blue-100 bg-white/80 px-3 py-2 text-slate-700">
                  <Target className="mr-1 inline-block text-blue-600" size={16} />
                  Practical Decisions
                </span>
                <span className="rounded-full border border-blue-100 bg-white/80 px-3 py-2 text-slate-700">
                  <TrendingUp className="mr-1 inline-block text-blue-600" size={16} />
                  Sustainable Growth
                </span>
              </div>
            </div>

            {/* HERO DIAGRAM */}
            <div className="relative mx-auto w-full max-w-sm">
              <div className="rounded-3xl border border-blue-100 bg-white/90 p-5 shadow-lg shadow-blue-900/5 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-800">
                    Entrepreneurial Ability
                  </span>
                  <Rocket className="text-blue-600" size={23} />
                </div>

                <div className="flex justify-center">
                  <div className="flex h-24 w-24 flex-col items-center justify-center rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-100 to-sky-50 text-blue-700 shadow-sm">
                    <Lightbulb size={34} />
                    <span className="mt-1 text-xs font-bold">IDEA</span>
                  </div>
                </div>

                <div className="mx-auto flex h-9 w-0.5 bg-blue-200" />

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-violet-100 bg-violet-50 p-3 text-center">
                    <Brain className="mx-auto text-violet-600" size={23} />
                    <p className="mt-2 text-xs font-bold text-violet-800">
                      Think Clearly
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-center">
                    <Wallet className="mx-auto text-emerald-600" size={23} />
                    <p className="mt-2 text-xs font-bold text-emerald-800">
                      Manage Resources
                    </p>
                  </div>
                  <div className="rounded-xl border border-amber-100 bg-amber-50 p-3 text-center">
                    <Users className="mx-auto text-amber-600" size={23} />
                    <p className="mt-2 text-xs font-bold text-amber-800">
                      Lead People
                    </p>
                  </div>
                  <div className="rounded-xl border border-pink-100 bg-pink-50 p-3 text-center">
                    <RefreshCw className="mx-auto text-pink-600" size={23} />
                    <p className="mt-2 text-xs font-bold text-pink-800">
                      Adapt Quickly
                    </p>
                  </div>
                </div>

                <div className="mx-auto flex h-8 w-0.5 bg-blue-200" />

                <div className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 p-3 text-center text-white">
                  <div className="flex items-center justify-center gap-2">
                    <TrendingUp size={19} />
                    <span className="text-sm font-bold">
                      Business Progress
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-center text-xs leading-5 text-slate-500">
                  Skills turn business intentions into practical action.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* LEARNING GUIDE */}
        <nav
          aria-label="What you will understand"
          className="my-8 hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:block"
        >
          <div className="mb-4 flex items-center gap-2">
            <ClipboardCheck size={20} className="text-blue-600" />
            <h2 className="text-lg font-bold text-slate-900">
              What You Will Understand
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {[
              ["meaning", "What Are Entrepreneurial Skills?"],
              ["importance", "Why These Skills Matter"],
              ["essential-skills", "12 Essential Entrepreneurial Skills"],
              ["business-reality", "Skills in Real Business Situations"],
              ["develop-skills", "How to Develop These Skills"],
              ["misconceptions", "Common Misunderstandings"],
              ["visualization", "Putting Skills Into Practice"],
            ].map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="flex items-center gap-2 text-sm text-slate-600 transition-colors hover:text-blue-700"
              >
                <ArrowRight size={14} className="shrink-0 text-blue-500" />
                {label}
              </a>
            ))}
          </div>
        </nav>

        {/* MEANING */}
        <section id="meaning" className="scroll-mt-8 py-10">
          <SectionTitle
            eyebrow="UNDERSTANDING THE CONCEPT"
            title="What Are Entrepreneurial Skills?"
            description="Entrepreneurial skills are the practical abilities that help a person identify opportunities, organize resources, make business decisions, solve problems, and create value for customers."
            icon={Brain}
          />

          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-4 text-base leading-8 text-slate-600">
              <p>
                Imagine two people who want to start a small bakery. Both have
                similar recipes and access to similar equipment. However, one
                understands customer preferences, calculates costs, manages
                suppliers, and handles complaints. The other focuses only on
                baking.
              </p>
              <p>
                The first person is better prepared to operate a business
                because running a bakery involves much more than making good
                food. It also requires planning, communication, financial
                understanding, and the ability to respond to unexpected
                situations.
              </p>
              <p>
                These abilities are known as <strong>entrepreneurial skills</strong>.
                They help bridge the gap between having an idea and operating
                a business that can serve customers consistently.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:p-6">
              <h3 className="mb-4 font-bold text-slate-900">
                The Difference in Practice
              </h3>
              <div className="space-y-4">
                <div className="rounded-xl bg-white p-4">
                  <div className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800">
                    <Lightbulb className="text-amber-500" size={19} />
                    Having an Idea
                  </div>
                  <p className="text-sm leading-6 text-slate-600">
                    "People in my area need affordable, fresh bakery products."
                  </p>
                </div>
                <div className="flex justify-center">
                  <ArrowRight className="rotate-90 text-blue-600" size={22} />
                </div>
                <div className="rounded-xl bg-white p-4">
                  <div className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-800">
                    <Settings className="text-blue-600" size={19} />
                    Applying Skills
                  </div>
                  <p className="text-sm leading-6 text-slate-600">
                    Research demand, calculate costs, find suppliers, set
                    prices, and manage orders.
                  </p>
                </div>
                <div className="flex justify-center">
                  <ArrowRight className="rotate-90 text-blue-600" size={22} />
                </div>
                <div className="rounded-xl bg-emerald-100 p-4">
                  <div className="mb-2 flex items-center gap-2 text-sm font-bold text-emerald-800">
                    <CheckCircle2 size={19} />
                    Creating Customer Value
                  </div>
                  <p className="text-sm leading-6 text-emerald-900">
                    Delivering products people want at a price the business
                    can sustain.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
<AdSlot />
        {/* IMPORTANCE */}
        <section id="importance" className="scroll-mt-8 border-t border-slate-100 py-10">
          <SectionTitle
            eyebrow="WHY IT MATTERS"
            title="Why Are Entrepreneurial Skills Important?"
            description="A business operates in an environment where customers change their preferences, expenses fluctuate, competitors respond, and unexpected problems appear. Skills help entrepreneurs deal with these realities."
            icon={Target}
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Better Business Decisions",
                text: "Helps compare choices using costs, customer needs, available resources, and possible outcomes.",
                icon: Scale,
                color: "blue",
              },
              {
                title: "Efficient Use of Money",
                text: "Reduces careless spending and helps business owners understand cash flow and financial priorities.",
                icon: CircleDollarSign,
                color: "emerald",
              },
              {
                title: "Stronger Customer Relationships",
                text: "Improves communication, customer service, trust, and the ability to understand real demand.",
                icon: HeartHandshake,
                color: "pink",
              },
              {
                title: "Handling Uncertainty",
                text: "Makes it easier to recognize risks, prepare alternatives, and respond when plans fail.",
                icon: ShieldCheck,
                color: "amber",
              },
              {
                title: "Improved Teamwork",
                text: "Helps coordinate people, distribute responsibilities, and keep work aligned with business goals.",
                icon: Users,
                color: "violet",
              },
              {
                title: "Long-Term Improvement",
                text: "Encourages learning from results, adapting to changes, and improving business operations.",
                icon: TrendingUp,
                color: "cyan",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${colorStyles[item.color]}`}>
                    <Icon size={22} />
                  </div>
                  <h3 className="font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* ESSENTIAL SKILLS */}
        <section id="essential-skills" className="scroll-mt-8 border-t border-slate-100 py-10">
          <SectionTitle
            eyebrow="CORE BUSINESS ABILITIES"
            title="12 Essential Entrepreneurial Skills"
            description="Entrepreneurs do not need to master every skill before starting. However, understanding these abilities helps them recognize what a business requires and where they need to improve."
            icon={Rocket}
          />

          <div className="grid gap-5 md:grid-cols-2">
            {skills.map((skill) => (
              <SkillCard key={skill.number} skill={skill} />
            ))}
          </div>
        </section>

        {/* BUSINESS REALITY */}
        <section id="business-reality" className="scroll-mt-8 border-t border-slate-100 py-10">
          <SectionTitle
            eyebrow="BEYOND BUSINESS THEORY"
            title="How Entrepreneurial Skills Work in Real Business Situations"
            description="In real life, several skills are often needed at the same time. A business problem rarely arrives with a label telling the owner which skill to use."
            icon={Workflow}
          />

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-blue-700 to-indigo-700 p-5 text-white sm:p-6">
              <div className="flex items-center gap-3">
                <AlertTriangle size={23} />
                <div>
                  <p className="text-xs font-bold tracking-wider text-blue-100">
                    REAL-WORLD BUSINESS SCENARIO
                  </p>
                  <h3 className="mt-1 text-lg font-bold">
                    Your Online Store Is Losing Customers
                  </h3>
                </div>
              </div>
              <p className="mt-3 text-sm leading-7 text-blue-50">
                Visitors are viewing products, but fewer people are completing
                purchases. Sales are falling, and advertising expenses remain
                high.
              </p>
            </div>

            <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Understand",
                  text: "Use customer understanding and communication to discover why people leave without purchasing.",
                  icon: Search,
                  color: "blue",
                },
                {
                  title: "Investigate",
                  text: "Use problem-solving and analytical thinking to identify pricing, delivery, or product issues.",
                  icon: Brain,
                  color: "violet",
                },
                {
                  title: "Decide",
                  text: "Use financial management and decision-making to choose an affordable improvement.",
                  icon: Target,
                  color: "amber",
                },
                {
                  title: "Improve",
                  text: "Use adaptability and planning to test the change and evaluate the results.",
                  icon: RefreshCw,
                  color: "emerald",
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`p-5 ${index > 0 ? "border-t border-slate-100 sm:border-l" : ""}`}
                  >
                    <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${colorStyles[item.color]}`}>
                      <Icon size={21} />
                    </div>
                    <h4 className="font-bold text-slate-900">
                      {index + 1}. {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-5">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 shrink-0 text-amber-700" size={21} />
              <div>
                <h3 className="font-bold text-amber-900">
                  The Reality: Skills Do Not Guarantee Success
                </h3>
                <p className="mt-2 text-sm leading-7 text-amber-900/80">
                  A skilled entrepreneur can still face weak demand, unexpected
                  competition, economic changes, or financial losses. Skills
                  improve the quality of decisions and responses; they do not
                  remove uncertainty or guarantee profit.
                </p>
              </div>
            </div>
          </div>
        </section>
<AdSlot />
        {/* DEVELOP SKILLS */}
        <section id="develop-skills" className="scroll-mt-8 border-t border-slate-100 py-10">
          <SectionTitle
            eyebrow="PRACTICAL DEVELOPMENT"
            title="How Can You Develop Entrepreneurial Skills?"
            description="Most entrepreneurial skills improve through practice, observation, feedback, and responsibility. You do not have to wait until you own a company to start developing them."
            icon={GraduationCap}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                step: "01",
                title: "Start With Small Responsibilities",
                text: "Manage a small project, organize an event, sell a product, or coordinate a task. Small responsibilities teach planning and accountability.",
                icon: Flag,
              },
              {
                step: "02",
                title: "Observe Customer Problems",
                text: "Notice what people complain about, what takes too much time, and which everyday services could be improved.",
                icon: Eye,
              },
              {
                step: "03",
                title: "Learn Basic Financial Concepts",
                text: "Practice preparing a budget, calculating expenses, setting prices, and distinguishing revenue from profit.",
                icon: BarChart3,
              },
              {
                step: "04",
                title: "Practice Clear Communication",
                text: "Explain ideas, ask useful questions, listen to feedback, and learn to handle disagreements professionally.",
                icon: MessageCircle,
              },
              {
                step: "05",
                title: "Make Small Decisions and Review Them",
                text: "Choose a practical course of action, observe what happens, and identify what you would change next time.",
                icon: ClipboardCheck,
              },
              {
                step: "06",
                title: "Learn From Real Businesses",
                text: "Study how local businesses attract customers, manage stock, handle complaints, and respond to competitors.",
                icon: BriefcaseBusiness,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.step}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon size={22} />
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-wider text-blue-600">
                      STEP {item.step}
                    </div>
                    <h3 className="mt-1 font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {item.text}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl bg-slate-900 p-5 text-white sm:p-6">
            <div className="flex items-start gap-3">
              <Lightbulb className="mt-1 shrink-0 text-amber-300" size={24} />
              <div>
                <h3 className="font-bold">A Useful Learning Habit</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  After observing a business problem, ask three questions:
                  What is happening? Why might it be happening? What small,
                  affordable action could test a possible solution? This
                  habit builds observation, reasoning, and decision-making
                  together.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* MISCONCEPTIONS */}
        <section id="misconceptions" className="scroll-mt-8 border-t border-slate-100 py-10">
          <SectionTitle
            eyebrow="IMPORTANT DISTINCTIONS"
            title="Common Misunderstandings About Entrepreneurial Skills"
            description="Some popular beliefs create unrealistic expectations about what entrepreneurs need and how businesses actually work."
            icon={Brain}
          />

          <div className="space-y-4">
            {[
              {
                belief: "Entrepreneurs Are Born With All the Required Skills",
                reality:
                  "Some people may naturally find certain tasks easier, but many business abilities can be learned and strengthened through experience.",
              },
              {
                belief: "Having Confidence Is Enough",
                reality:
                  "Confidence can help someone take action, but decisions still need evidence, financial awareness, customer understanding, and realistic planning.",
              },
              {
                belief: "An Entrepreneur Must Be Good at Everything",
                reality:
                  "No individual needs to master every business function. Entrepreneurs can learn, hire specialists, delegate tasks, and work with partners.",
              },
              {
                belief: "Taking Bigger Risks Means Being a Better Entrepreneur",
                reality:
                  "Unnecessary risks can damage a business. The goal is to understand uncertainty and make calculated decisions, not to take risks blindly.",
              },
              {
                belief: "Entrepreneurial Skills Guarantee Business Success",
                reality:
                  "Skills improve preparedness, but market demand, competition, timing, resources, and external conditions also influence outcomes.",
              },
            ].map((item) => (
              <div
                key={item.belief}
                className="grid gap-3 rounded-2xl border border-slate-200 p-5 md:grid-cols-2"
              >
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold text-rose-700">
                    <AlertTriangle size={15} />
                    COMMON BELIEF
                  </div>
                  <h3 className="font-bold text-slate-900">{item.belief}</h3>
                </div>
                <div className="md:border-l md:border-slate-200 md:pl-5">
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold text-emerald-700">
                    <CheckCircle2 size={15} />
                    REALITY
                  </div>
                  <p className="text-sm leading-7 text-slate-600">
                    {item.reality}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FINAL VISUALIZATION */}
        <section id="visualization" className="scroll-mt-8 border-t border-slate-100 py-10">
          <SectionTitle
            eyebrow="APPLY YOUR UNDERSTANDING"
            title="Imagine You Are Running a Small Business"
            description="A realistic situation shows how different entrepreneurial skills work together when an unexpected problem appears."
            icon={Compass}
          />

          <div className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold tracking-wider text-blue-700">
                  YOUR BUSINESS SITUATION
                </span>
                <h3 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
                  Customer Orders Suddenly Decline
                </h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-sm">
                <StoreIcon />
              </div>
            </div>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
              You operate a small online business. For the last few weeks,
              fewer customers have been ordering. You have limited money
              available, and you cannot afford to make random changes.
            </p>

            <div className="my-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Observe",
                  text: "Check customer feedback and order patterns.",
                  icon: Search,
                  color: "blue",
                },
                {
                  title: "Understand",
                  text: "Identify possible reasons for declining orders.",
                  icon: Brain,
                  color: "violet",
                },
                {
                  title: "Decide",
                  text: "Choose a low-cost improvement based on evidence.",
                  icon: Target,
                  color: "amber",
                },
                {
                  title: "Evaluate",
                  text: "Review customer response and adjust your approach.",
                  icon: BarChart3,
                  color: "emerald",
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="relative rounded-2xl border border-white bg-white p-4 shadow-sm"
                  >
                    <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${colorStyles[item.color]}`}>
                      <Icon size={21} />
                    </div>
                    <div className="text-xs font-bold text-slate-400">
                      ACTION {index + 1}
                    </div>
                    <h4 className="mt-1 font-bold text-slate-900">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="flex items-center gap-2 text-emerald-800">
                <CheckCircle2 size={21} />
                <h4 className="font-bold">The Entrepreneurial Approach</h4>
              </div>
              <p className="mt-2 text-sm leading-7 text-emerald-900/90">
                Instead of immediately spending more on advertising, you
                investigate the problem, speak to customers, review your
                expenses, test a practical improvement, and measure the
                response. The business may still face challenges, but your
                decisions are now more informed and controlled.
              </p>
            </div>
          </div>
        </section>
        {/* CONCLUSION */}
        <section className="border-t border-slate-100 py-10">
          <div className="rounded-2xl border border-blue-100 bg-white p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Flag size={23} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-950">
                  Final Thoughts
                </h2>
                <p className="mt-3 text-base leading-8 text-slate-600">
                  Entrepreneurial skills are not limited to people who own
                  companies. They are useful whenever someone identifies a
                  problem, organizes resources, makes decisions, works with
                  others, or turns an idea into practical action.
                </p>
                <p className="mt-3 text-base leading-8 text-slate-600">
                  The most useful way to develop these skills is to apply
                  them to real situations, learn from the results, and
                  improve gradually. A business idea may create an
                  opportunity, but the ability to execute, learn, and adapt
                  helps turn that opportunity into something valuable.
                </p>
              </div>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}

function StoreIcon() {
  return <BriefcaseBusiness size={24} />;
}
