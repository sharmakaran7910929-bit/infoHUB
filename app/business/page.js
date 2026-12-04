
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  ChartNoAxesCombined,
  CheckCircle2,
  CircleDollarSign,
  Compass,
  Factory,
  Globe2,
  Handshake,
  Lightbulb,
  Network,
  Rocket,
  Scale,
  ShieldCheck,
  ShoppingCart,
  Sprout,
  Target,
  TrendingUp,
  Users,
  Workflow,
  Brain,
  Boxes,
  Search,
} from "lucide-react";

export const metadata = {
  title: "Business Knowledge, Concepts & Entrepreneurship Guide",
  description:
    "Explore business fundamentals, entrepreneurship, business models, management, analytics, finance, e-commerce and company structures through practical explanations and real-world examples.",
};

const topics = [
  {
    title: "What Is Business?",
    slug: "what-is-business",
    description:
      "Understand how businesses create value, solve customer problems, generate revenue and operate in the real world.",
    icon: BriefcaseBusiness,
    color: "blue",
  },
  {
    title: "Types of Business",
    slug: "types-of-business",
    description:
      "Explore different business activities, industries and structures, and understand how businesses differ.",
    icon: Boxes,
    color: "indigo",
  },
  {
    title: "B2B Business",
    slug: "b2b-business",
    description:
      "Learn how businesses sell products and services to other businesses through commercial relationships.",
    icon: Building2,
    color: "cyan",
  },
  {
    title: "B2C Business",
    slug: "b2c-business",
    description:
      "Understand how companies sell directly to individual consumers and build customer relationships.",
    icon: ShoppingCart,
    color: "violet",
  },
  {
    title: "Business Models",
    slug: "business-models",
    description:
      "Discover how businesses create, deliver and capture value through different revenue and operating models.",
    icon: Workflow,
    color: "blue",
  },
  {
    title: "Business Environment",
    slug: "business-environment",
    description:
      "Understand how economic, political, technological, social and competitive forces influence business decisions.",
    icon: Globe2,
    color: "cyan",
  },
  {
    title: "Business Development",
    slug: "business-development",
    description:
      "Explore strategies for finding opportunities, developing partnerships and building sustainable business growth.",
    icon: TrendingUp,
    color: "emerald",
  },
  {
    title: "Business Intelligence",
    slug: "business-intelligence",
    description:
      "Learn how organizations turn business data into useful insights for better strategic and operational decisions.",
    icon: Brain,
    color: "violet",
  },
  {
    title: "Business Analytics",
    slug: "business-analytics",
    description:
      "Understand how data analysis helps businesses identify patterns, evaluate performance and predict outcomes.",
    icon: ChartNoAxesCombined,
    color: "indigo",
  },
  {
    title: "Business Analyst",
    slug: "business-analyst",
    description:
      "Discover what business analysts do, the skills they need and how they connect business problems with solutions.",
    icon: Search,
    color: "blue",
  },
  {
    title: "Business Risk",
    slug: "business-risk",
    description:
      "Identify financial, operational, strategic and external risks that can affect business continuity and growth.",
    icon: ShieldCheck,
    color: "rose",
  },
  {
    title: "Types of E-commerce",
    slug: "types-of-ecommerce",
    description:
      "Explore different online commerce models, including B2B, B2C, C2C and other digital selling arrangements.",
    icon: ShoppingCart,
    color: "cyan",
  },
  {
    title: "What Is E-commerce?",
    slug: "what-is-ecommerce",
    description:
      "Understand how online buying, selling, digital payments and electronic transactions work together.",
    icon: Globe2,
    color: "indigo",
  },
  {
    title: "Dropshipping",
    slug: "dropshipping",
    description:
      "Learn how online stores sell products without maintaining their own inventory and how the fulfilment process works.",
    icon: Boxes,
    color: "violet",
  },
  {
    title: "Entrepreneurship",
    slug: "what-is-entrepreneurship",
    description:
      "Explore how people identify opportunities, organize resources and build ventures under uncertainty.",
    icon: Lightbulb,
    color: "amber",
  },
  {
    title: "Types of Entrepreneurs",
    slug: "types-of-entrepreneurs",
    description:
      "Understand different entrepreneurial approaches, motivations and the ways founders build ventures.",
    icon: Users,
    color: "blue",
  },
  {
    title: "Entrepreneurial Skills",
    slug: "entrepreneurial-skills",
    description:
      "Explore the practical skills entrepreneurs need, including decision-making, communication, leadership and problem-solving.",
    icon: Target,
    color: "emerald",
  },
  {
    title: "Entrepreneurial Development Programme",
    slug: "entrepreneurial-development-programme",
    description:
      "Understand how structured programmes develop entrepreneurial knowledge, confidence and business capabilities.",
    icon: Sprout,
    color: "green",
  },
  {
    title: "How to Become an Entrepreneur",
    slug: "how-to-become-an-entrepreneur",
    description:
      "Explore the journey from identifying an opportunity to developing the skills and mindset required to start a venture.",
    icon: Rocket,
    color: "violet",
  },
  {
    title: "Entrepreneur vs Businessperson",
    slug: "entrepreneur-vs-businessperson",
    description:
      "Understand the differences in approach, opportunity recognition, innovation and business management.",
    icon: Scale,
    color: "indigo",
  },
  {
    title: "How to Start a Business",
    slug: "how-to-start-a-business",
    description:
      "Learn the practical stages of validating an idea, understanding customers, planning operations and launching a business.",
    icon: Rocket,
    color: "blue",
  },
  {
    title: "How to Start a Startup",
    slug: "how-to-start-a-startup",
    description:
      "Understand how startups validate problems, develop solutions, test markets and work towards scalable growth.",
    icon: Lightbulb,
    color: "amber",
  },
  {
    title: "Start a Business From Home",
    slug: "start-business-from-home",
    description:
      "Explore home-based business opportunities, basic requirements, operating considerations and practical challenges.",
    icon: Building2,
    color: "cyan",
  },
  {
    title: "Start a Business Without Money",
    slug: "start-business-without-money",
    description:
      "Discover low-capital business approaches, resource alternatives and the practical limitations of starting with little money.",
    icon: CircleDollarSign,
    color: "emerald",
  },
  {
    title: "Sole Proprietorship",
    slug: "sole-proprietorship",
    description:
      "Understand the simplest common business ownership structure, including control, responsibility and limitations.",
    icon: UserIcon,
    color: "blue",
  },
  {
    title: "Partnership Business",
    slug: "partnership-business",
    description:
      "Learn how two or more people jointly own, manage and share the responsibilities of a business.",
    icon: Handshake,
    color: "violet",
  },
  {
    title: "Limited Liability Partnership",
    slug: "limited-liability-partnership",
    description:
      "Understand how an LLP combines partnership flexibility with a separate legal identity and limited liability.",
    icon: ShieldCheck,
    color: "emerald",
  },
  {
    title: "One Person Company",
    slug: "one-person-company",
    description:
      "Explore the company structure designed for a single member and its legal and operational characteristics.",
    icon: Building2,
    color: "indigo",
  },
  {
    title: "Private Limited Company",
    slug: "private-limited-company",
    description:
      "Understand private company ownership, shares, governance and the responsibilities of incorporation.",
    icon: Building2,
    color: "blue",
  },
  {
    title: "Public Limited Company",
    slug: "public-limited-company",
    description:
      "Learn how public limited companies operate, raise capital and meet corporate governance requirements.",
    icon: Factory,
    color: "cyan",
  },
  {
    title: "What Is MSME?",
    slug: "what-is-msme",
    description:
      "Understand micro, small and medium enterprises, their economic contribution and their business opportunities.",
    icon: Factory,
    color: "emerald",
  },
  {
    title: "Import and Export",
    slug: "import-and-export",
    description:
      "Explore international trade, cross-border transactions, documentation, logistics and trade considerations.",
    icon: Globe2,
    color: "indigo",
  },
  {
    title: "Venture Capital",
    slug: "venture-capital",
    description:
      "Understand how investors finance high-growth companies in exchange for ownership and potential returns.",
    icon: TrendingUp,
    color: "violet",
  },
  {
    title: "Management Accounting",
    slug: "management-accounting",
    description:
      "Learn how internal financial information supports budgeting, cost control, planning and management decisions.",
    icon: CircleDollarSign,
    color: "emerald",
  },
  {
    title: "Management Information Systems",
    slug: "management-information-systems",
    description:
      "Understand how technology, people and information systems support organizational operations and decisions.",
    icon: Network,
    color: "blue",
  },
  {
    title: "Operations Management",
    slug: "operations-management",
    description:
      "Explore how organizations manage processes, resources, quality and productivity to deliver products and services.",
    icon: Workflow,
    color: "cyan",
  },
  {
    title: "Social Entrepreneurship",
    slug: "social-entrepreneurship",
    description:
      "Discover how entrepreneurs address social and environmental problems through sustainable venture approaches.",
    icon: Sprout,
    color: "green",
  },
  {
    title: "How to Start a Startup",
    slug: "how-to-start-a-startup",
    description:
      "Understand startup validation, early product development, customer feedback and the challenges of scaling.",
    icon: Rocket,
    color: "violet",
  },
  {
    title: "What Is a Retailer?",
    slug: "what-is-retailer",
    description:
      "Learn how retailers connect manufacturers and wholesalers with consumers through physical and digital stores.",
    icon: ShoppingCart,
    color: "amber",
  },
  {
    title: "What Is a Startup?",
    slug: "what-is-startup",
    description:
      "Understand what makes a startup different from a conventional business and why experimentation matters.",
    icon: Rocket,
    color: "blue",
  },
];

const groups = [
  {
    title: "Business Fundamentals",
    description: "Build a clear understanding of how businesses work.",
    icon: BriefcaseBusiness,
    slugs: [
      "what-is-business",
      "types-of-business",
      "b2b-business",
      "b2c-business",
      "business-models",
      "business-environment",
    ],
  },
  {
    title: "Entrepreneurship & Startups",
    description: "Explore ideas, opportunities and the journey of building a venture.",
    icon: Lightbulb,
    slugs: [
      "what-is-entrepreneurship",
      "types-of-entrepreneurs",
      "entrepreneurial-skills",
      "entrepreneurial-development-programme",
      "how-to-become-an-entrepreneur",
      "entrepreneur-vs-businessperson",
      "how-to-start-a-business",
      "how-to-start-a-startup",
      "start-business-from-home",
      "start-business-without-money",
      "social-entrepreneurship",
      "what-is-startup",
    ],
  },
  {
    title: "Business Structures & Ownership",
    description: "Understand ownership, legal identity and business responsibility.",
    icon: Building2,
    slugs: [
      "sole-proprietorship",
      "partnership-business",
      "limited-liability-partnership",
      "one-person-company",
      "private-limited-company",
      "public-limited-company",
      "what-is-msme",
    ],
  },
  {
    title: "Management, Analytics & Operations",
    description: "See how organizations plan, measure and improve their work.",
    icon: ChartNoAxesCombined,
    slugs: [
      "business-analyst",
      "business-analytics",
      "business-intelligence",
      "business-development",
      "business-risk",
      "management-accounting",
      "management-information-systems",
      "operations-management",
    ],
  },
  {
    title: "E-commerce & Retail",
    description: "Understand digital selling, retail and online business models.",
    icon: ShoppingCart,
    slugs: [
      "what-is-ecommerce",
      "types-of-ecommerce",
      "dropshipping",
      "what-is-retailer",
    ],
  },
  {
    title: "Finance & International Trade",
    description: "Explore funding, investment and global commercial activity.",
    icon: Globe2,
    slugs: [
      "venture-capital",
      "import-and-export",
    ],
  },
];

const colorStyles = {
  blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-100",
  indigo: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100",
  cyan: "bg-cyan-50 text-cyan-600 group-hover:bg-cyan-100",
  violet: "bg-violet-50 text-violet-600 group-hover:bg-violet-100",
  emerald: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100",
  green: "bg-green-50 text-green-600 group-hover:bg-green-100",
  amber: "bg-amber-50 text-amber-600 group-hover:bg-amber-100",
  rose: "bg-rose-50 text-rose-600 group-hover:bg-rose-100",
};

function UserIcon(props) {
  return <Users {...props} />;
}

function TopicCard({ topic }) {
  const Icon = topic.icon;

  return (
    <Link
      href={`/business/${topic.slug}`}
      className="group flex h-full gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md sm:p-5"
    >
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${colorStyles[topic.color]}`}
      >
        <Icon size={21} strokeWidth={1.8} />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-[15px] font-semibold leading-6 text-slate-800 transition-colors group-hover:text-blue-700">
          {topic.title}
        </h3>

        <p className="mt-1.5 text-sm leading-6 text-slate-600">
          {topic.description}
        </p>

        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
          Explore Topic
          <ArrowUpRight size={14} />
        </span>
      </div>
    </Link>
  );
}

export default function BusinessPage() {
  const topicMap = new Map(topics.map((topic) => [topic.slug, topic]));

  return (
    <main className="min-h-screen bg-white text-slate-800">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">

        {/* Hero */}
        <section className="relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-5 py-9 sm:px-9 sm:py-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-100/50 blur-3xl" />
          <div className="absolute -bottom-20 left-1/3 h-52 w-52 rounded-full bg-indigo-100/50 blur-3xl" />

          <div className="relative grid items-center gap-9 md:grid-cols-[1.35fr_0.65fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-blue-700">
                <BookOpen size={14} />
                BUSINESS KNOWLEDGE HUB
              </div>

              <h1 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[46px]">
                Understand Business.
                <span className="block text-blue-600">
                  Think Beyond Ideas.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                Every business begins with an idea, but turning that idea into
                something valuable requires much more than selling a product.
                Customers, money, operations, people, technology and
                decision-making all play a role. Explore how these elements
                work together through practical business concepts and
                real-world examples.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#business-topics"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Explore Business Topics
                  <ArrowRight size={16} />
                </a>

                <span className="text-xs text-slate-500">
                  Learn concepts. Understand decisions. Connect ideas.
                </span>
              </div>
            </div>

            {/* Hero Diagram */}
            <div className="relative mx-auto hidden w-full max-w-[310px] md:block">
              <div className="relative flex aspect-square items-center justify-center">
                <div className="absolute h-64 w-64 rounded-full border border-dashed border-blue-200" />
                <div className="absolute h-48 w-48 rounded-full border border-blue-100" />

                <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-blue-200 bg-white shadow-lg">
                  <BriefcaseBusiness className="text-blue-600" size={34} strokeWidth={1.6} />
                  <span className="mt-2 text-xs font-semibold text-slate-800">
                    BUSINESS
                  </span>
                </div>

                <div className="absolute left-3 top-12 flex h-14 w-14 items-center justify-center rounded-xl border border-cyan-100 bg-cyan-50 text-cyan-600 shadow-sm">
                  <Users size={25} />
                </div>

                <div className="absolute right-3 top-12 flex h-14 w-14 items-center justify-center rounded-xl border border-violet-100 bg-violet-50 text-violet-600 shadow-sm">
                  <Lightbulb size={25} />
                </div>

                <div className="absolute bottom-5 left-8 flex h-14 w-14 items-center justify-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-600 shadow-sm">
                  <TrendingUp size={25} />
                </div>

                <div className="absolute bottom-5 right-8 flex h-14 w-14 items-center justify-center rounded-xl border border-amber-100 bg-amber-50 text-amber-600 shadow-sm">
                  <CircleDollarSign size={25} />
                </div>

                <div className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 rounded-full bg-blue-400" />
                <div className="absolute bottom-0 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-indigo-400" />
              </div>

              <p className="mt-1 text-center text-xs text-slate-500">
                People + Ideas + Resources + Value
              </p>
            </div>
          </div>
        </section>

       

        {/* Business Reality */}
        <section className="mt-12">
          <div className="grid gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2 text-blue-600">
                <Target size={19} />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  The Real Business Picture
                </span>
              </div>

              <h2 className="text-xl font-semibold leading-snug text-slate-900 sm:text-2xl">
                A Good Product Alone Does Not Make a Successful Business
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Imagine someone opens a small bakery. The products are
                excellent, but the shop struggles to attract customers.
                Rent, employee salaries, ingredient costs, pricing,
                competition and cash flow all influence its survival.
              </p>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                This is the reality of business: success depends on how
                different activities work together. A business may have
                strong sales but poor cash flow, or excellent products but
                weak customer relationships. Understanding these connections
                helps explain why business decisions are rarely as simple
                as they first appear.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  icon: Users,
                  title: "Customers",
                  desc: "Who needs the solution?",
                  color: "bg-blue-100 text-blue-600",
                },
                {
                  icon: CircleDollarSign,
                  title: "Finance",
                  desc: "Can the numbers work?",
                  color: "bg-emerald-100 text-emerald-600",
                },
                {
                  icon: Workflow,
                  title: "Operations",
                  desc: "Can it be delivered?",
                  color: "bg-violet-100 text-violet-600",
                },
                {
                  icon: ShieldCheck,
                  title: "Risk",
                  desc: "What can go wrong?",
                  color: "bg-amber-100 text-amber-600",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${item.color}`}>
                      <Icon size={19} />
                    </div>
                    <h3 className="text-sm font-semibold text-slate-800">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Business Process Diagram */}
        <section className="mt-12">
          <div className="mb-5">
            <h2 className="text-xl font-semibold text-slate-900">
              How a Business Creates Value
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              A business connects customer needs with resources and activities
              to create something people are willing to pay for.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-5 sm:p-7">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  no: "01",
                  title: "Identify a Need",
                  desc: "Understand a customer problem or unmet demand.",
                  icon: Search,
                  color: "bg-blue-100 text-blue-700",
                },
                {
                  no: "02",
                  title: "Create a Solution",
                  desc: "Develop a product or service that delivers value.",
                  icon: Lightbulb,
                  color: "bg-violet-100 text-violet-700",
                },
                {
                  no: "03",
                  title: "Deliver the Value",
                  desc: "Manage people, resources, operations and distribution.",
                  icon: Workflow,
                  color: "bg-emerald-100 text-emerald-700",
                },
                {
                  no: "04",
                  title: "Earn Revenue",
                  desc: "Generate income while managing costs and customer trust.",
                  icon: TrendingUp,
                  color: "bg-amber-100 text-amber-700",
                },
              ].map((step, index) => {
                const Icon = step.icon;

                return (
                  <div key={step.no} className="relative">
                    <div className="h-full rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-400">
                          STEP {step.no}
                        </span>
                        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${step.color}`}>
                          <Icon size={21} />
                        </div>
                      </div>

                      <h3 className="mt-4 text-sm font-semibold text-slate-800">
                        {step.title}
                      </h3>

                      <p className="mt-2 text-xs leading-6 text-slate-600">
                        {step.desc}
                      </p>
                    </div>

                    {index !== 3 && (
                      <div className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 text-blue-400 lg:block">
                        <ArrowRight size={17} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-blue-100 bg-white/80 px-3 py-3 text-center text-xs font-semibold text-blue-700">
              <TrendingUp size={16} />
              Customer Value + Sustainable Operations + Financial Viability
            </div>
          </div>

          <p className="mt-3 text-xs leading-6 text-slate-500">
            Reality check: This is a simplified business cycle, not a
            guaranteed path to profit. Customer demand, competition, costs,
            execution and external conditions can change the outcome.
          </p>
        </section>

        {/* All Topics */}
        <section id="business-topics" className="mt-14 scroll-mt-8">
          <div className="mb-7">
            <div className="mb-2 inline-flex items-center gap-2 text-blue-600">
              <BookOpen size={18} />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Explore The Knowledge Library
              </span>
            </div>

            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Explore Business{" "}
              <span className="text-blue-600">Topics</span>
            </h2>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
              Explore the concepts, business structures, strategies and
              practical skills that influence how organizations operate.
              Choose a topic to understand the subject in greater detail.
            </p>
          </div>

          <div className="space-y-10">
            {groups.map((group) => {
              const Icon = group.icon;
              const groupTopics = group.slugs
                .map((slug) => topicMap.get(slug))
                .filter(Boolean);

              return (
                <div key={group.title}>
                  <div className="mb-4 flex items-start gap-3 border-b border-slate-200 pb-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {group.description}
                      </p>
                    </div>

                    <span className="ml-auto shrink-0 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                      {groupTopics.length} Topics
                    </span>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {groupTopics.map((topic) => (
                      <TopicCard key={topic.slug} topic={topic} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Practical Perspective */}
        <section className="mt-14">
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-5 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                <Compass size={23} />
              </div>

              <div>
                <h2 className="text-xl font-semibold text-slate-900">
                  Learn Business Through Real Situations
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Business knowledge becomes more useful when you can connect
                  concepts with everyday decisions. Think about why a local
                  shop chooses a particular location, how an online store
                  handles returns, why a startup seeks investment or how a
                  manufacturer controls production costs. Each situation
                  reveals a different part of the business world.
                </p>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  The aim is not simply to memorize definitions. It is to
                  understand why business decisions are made, what trade-offs
                  they involve and how different factors influence the final
                  outcome.
                </p>

                <Link
                  href="/business/what-is-business"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Begin With Business Fundamentals
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
