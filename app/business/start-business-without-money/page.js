
import {
  Wallet,
  Lightbulb,
  Target,
  Users,
  IndianRupee,
  BriefcaseBusiness,
  Laptop,
  BookOpen,
  Camera,
  PenTool,
  Handshake,
  MessageCircle,
  Search,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Clock,
  Home,
  Smartphone,
  Package,
  ShoppingBag,
  Calculator,
  RefreshCw,
  ClipboardList,
  ShieldCheck,
  ArrowRight,
  FileText,
  Megaphone,
  UserCheck,
  Gift,
  Wrench,
  GraduationCap,
  CalendarDays,
  CircleDollarSign,
  ChartNoAxesCombined,
  Store,
  Receipt,
  PiggyBank,
  Network,
  BadgeCheck,
  Coffee,Brain
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "How To Start A Business Without Money | Practical Ideas & First Steps | PriceTag HUB",
  description:
    "Learn how to start a business without money using existing skills, service-based ideas, pre-orders, partnerships and customer-funded growth, with practical examples and a step-by-step plan.",
};

const learningTopics = [
  { id: "meaning", label: "What Starting Without Money Means", icon: Wallet },
  { id: "resources", label: "Resources You Already Have", icon: Lightbulb },
  { id: "business-ideas", label: "Business Ideas With Little Investment", icon: BriefcaseBusiness },
  { id: "first-customer", label: "Finding Your First Customer", icon: Users },
  { id: "first-payment", label: "Getting Your First Payment", icon: IndianRupee },
  { id: "grow", label: "Growing Without Heavy Investment", icon: TrendingUp },
  { id: "reality", label: "Risks And Realities", icon: AlertTriangle },
  { id: "action-plan", label: "Your First 30 Days", icon: CalendarDays },
];

const resources = [
  {
    icon: Brain,
    title: "Knowledge And Skills",
    description:
      "A skill you already possess can become the foundation of a service business.",
    example: "A person who understands mathematics can offer tutoring to school students.",
    color: "blue",
  },
  {
    icon: Clock,
    title: "Time And Effort",
    description:
      "Time can be used to research customers, prepare samples, deliver services and build relationships.",
    example: "Someone can help local shops manage customer enquiries during available hours.",
    color: "purple",
  },
  {
    icon: Smartphone,
    title: "Existing Digital Access",
    description:
      "A phone or computer with internet access may be enough to start certain digital services.",
    example: "A beginner with writing skills can prepare product descriptions for small sellers.",
    color: "green",
  },
  {
    icon: Network,
    title: "Relationships And Trust",
    description:
      "People who know your work may introduce you to customers, suppliers or potential partners.",
    example: "A home baker may receive initial orders through recommendations from neighbours.",
    color: "orange",
  },
];

const businessIdeas = [
  {
    title: "Tutoring And Teaching",
    category: "Knowledge-Based",
    icon: GraduationCap,
    color: "blue",
    description:
      "Teach a subject, language, musical skill or practical topic that you understand well.",
    example:
      "A college student who is good at mathematics can begin with one or two younger students.",
    startingPoint: "Use your existing knowledge and arrange a small paid trial lesson.",
  },
  {
    title: "Freelance Writing",
    category: "Digital Service",
    icon: PenTool,
    color: "purple",
    description:
      "Write articles, product descriptions, social media captions or basic business content.",
    example:
      "A person with good writing skills can help a local shop describe its products online.",
    startingPoint: "Prepare two or three writing samples using topics you already know.",
  },
  {
    title: "Social Media Assistance",
    category: "Digital Service",
    icon: Smartphone,
    color: "green",
    description:
      "Help small businesses organise posts, respond to basic enquiries or maintain content calendars.",
    example:
      "A nearby salon may need help preparing regular posts about its services.",
    startingPoint: "Offer a clearly defined small trial instead of promising full marketing results.",
  },
  {
    title: "Home-Based Food Orders",
    category: "Pre-Order Model",
    icon: Coffee,
    color: "orange",
    description:
      "Take confirmed orders for food products before purchasing the ingredients needed for that batch.",
    example:
      "A home cook can collect orders for a weekend snack box and prepare the confirmed quantity.",
    startingPoint: "Check local food regulations and take orders only when you can safely fulfil them.",
  },
  {
    title: "Photography And Editing",
    category: "Creative Service",
    icon: Camera,
    color: "pink",
    description:
      "Provide simple product photography, image editing or basic visual content services.",
    example:
      "A person with a smartphone and photography skills can create product photos for a small seller.",
    startingPoint: "Create a small portfolio using objects you already own.",
  },
  {
    title: "Repair And Practical Services",
    category: "Skill-Based",
    icon: Wrench,
    color: "indigo",
    description:
      "Offer a service based on an existing practical skill, such as basic repairs, alterations or maintenance.",
    example:
      "A person skilled in clothing alterations can accept a few nearby customer orders.",
    startingPoint: "Begin only with work you are qualified and equipped to perform safely.",
  },
];

const actionPlan = [
  {
    period: "Week 1",
    title: "Find Your Starting Resource",
    icon: Lightbulb,
    color: "blue",
    tasks: [
      "List skills, knowledge, tools and available time.",
      "Identify a problem you can solve without buying expensive equipment.",
      "Choose one service or product to test.",
    ],
  },
  {
    period: "Week 2",
    title: "Find Potential Customers",
    icon: Users,
    color: "purple",
    tasks: [
      "Identify people or businesses that may need your offer.",
      "Talk to potential customers and understand their requirements.",
      "Prepare a sample or a clear description of your service.",
    ],
  },
  {
    period: "Week 3",
    title: "Secure A Small Paid Opportunity",
    icon: Handshake,
    color: "orange",
    tasks: [
      "Explain exactly what you will deliver.",
      "Agree on price, timeline and payment terms.",
      "Start only when you can fulfil the commitment.",
    ],
  },
  {
    period: "Week 4",
    title: "Deliver And Learn",
    icon: TrendingUp,
    color: "green",
    tasks: [
      "Complete the work and communicate with the customer.",
      "Record income, expenses and time spent.",
      "Use feedback to improve your next offer.",
    ],
  },
];

function SectionHeading({ eyebrow, title, blueTitle, description, id }) {
  return (
    <div id={id} className="mb-7 scroll-mt-24">
      {eyebrow && (
        <p className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold leading-tight text-gray-950 md:text-3xl">
        {title}{" "}
        {blueTitle && <span className="text-blue-600">{blueTitle}</span>}
      </h2>
      {description && (
        <p className="mt-3 max-w-3xl text-base leading-7 text-gray-600">
          {description}
        </p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children, color = "blue" }) {
  const styles = {
    blue: "bg-blue-50 text-blue-700",
    green: "bg-green-50 text-green-700",
    orange: "bg-orange-50 text-orange-700",
    purple: "bg-purple-50 text-purple-700",
    pink: "bg-pink-50 text-pink-700",
    indigo: "bg-indigo-50 text-indigo-700",
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${styles[color]}`}>
        <Icon size={22} />
      </div>
      <h3 className="text-lg font-bold text-gray-900">{title}</h3>
      <div className="mt-2 text-sm leading-6 text-gray-600">{children}</div>
    </div>
  );
}

function RealityNote({ title, children }) {
  return (
    <div className="my-7 rounded-2xl border border-amber-200 bg-amber-50 p-5 md:p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
          <AlertTriangle size={21} />
        </div>
        <div>
          <h3 className="font-bold text-amber-950">{title}</h3>
          <p className="mt-2 text-sm leading-7 text-amber-900">{children}</p>
        </div>
      </div>
    </div>
  );
}

function ResourceDiagram() {
  const items = [
    { title: "Skills", detail: "What you know", icon: GraduationCap, color: "bg-blue-100 text-blue-700" },
    { title: "Time", detail: "What you can give", icon: Clock, color: "bg-purple-100 text-purple-700" },
    { title: "Tools", detail: "What you already own", icon: Laptop, color: "bg-green-100 text-green-700" },
    { title: "Connections", detail: "Who you can reach", icon: Users, color: "bg-orange-100 text-orange-700" },
  ];

  return (
    <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-5 md:p-7">
      <div className="text-center">
        <p className="text-sm font-bold uppercase tracking-wider text-blue-700">
          Your Existing Resources
        </p>
        <p className="mt-1 text-sm text-gray-600">
          Money is not the only resource a business can use.
        </p>
      </div>

      <div className="mx-auto mt-6 grid max-w-3xl grid-cols-2 gap-3">
        {items.map((item) => (
          <div key={item.title} className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4">
            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
              <item.icon size={22} />
            </div>
            <div>
              <p className="font-bold text-gray-900">{item.title}</p>
              <p className="mt-1 text-xs text-gray-500">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-5 flex max-w-md items-center justify-center gap-3 rounded-2xl bg-blue-700 p-4 text-white">
        <Target size={25} />
        <div>
          <p className="font-bold">A Useful Business Offer</p>
          <p className="mt-1 text-xs text-blue-100">Combine what you have to solve a real need.</p>
        </div>
      </div>
    </div>
  );
}

function BusinessCycle() {
  const steps = [
    { title: "Find A Need", icon: Search, color: "bg-blue-100 text-blue-700" },
    { title: "Offer A Service", icon: BriefcaseBusiness, color: "bg-purple-100 text-purple-700" },
    { title: "Earn First Payment", icon: IndianRupee, color: "bg-green-100 text-green-700" },
    { title: "Reinvest Carefully", icon: RefreshCw, color: "bg-orange-100 text-orange-700" },
  ];

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-5 md:p-7">
      <div className="mb-6 text-center">
        <p className="text-sm font-bold uppercase tracking-wider text-blue-700">
          The Low-Cost Business Cycle
        </p>
        <p className="mt-1 text-sm text-gray-500">Build through small, real transactions.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <div key={step.title} className="relative flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50 p-4">
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${step.color}`}>
              <step.icon size={22} />
            </div>
            <div>
              <p className="text-xs text-gray-500">STEP {index + 1}</p>
              <p className="mt-1 font-bold text-gray-900">{step.title}</p>
            </div>
            {index < 3 && (
              <ArrowRight size={17} className="absolute -bottom-4 left-1/2 z-10 rotate-90 text-blue-500 sm:hidden" />
            )}
          </div>
        ))}
      </div>
      <p className="mt-5 text-center text-sm leading-6 text-gray-600">
        Repeat the cycle as your customer base, experience and available resources grow.
      </p>
    </div>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen bg-white text-gray-800">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Problem Intent, Metadata And Main Heading */}
        <section className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-100 p-6 md:p-10">
          <div className="grid items-center gap-9 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
                <Wallet size={15} />
                BUSINESS & ENTREPRENEURSHIP
              </div>

              <p className="mb-3 text-sm font-bold uppercase tracking-wider text-blue-700">
                Start With What You Already Have
              </p>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-gray-950 md:text-5xl">
                How To Start A <span className="text-blue-600">Business</span> Without <span className="text-blue-600">Money</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-gray-700 md:text-lg">
                Want to start earning through your own business but do not have money to invest? You may still have valuable resources: skills, knowledge, time, a phone, existing tools or relationships. Learn how to turn those resources into a small offer, find your first paying customer and build carefully without taking unnecessary financial risks.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Low-Cost Ideas", "Existing Skills", "First Customer", "Smart Reinvestment"].map((item) => (
                  <span key={item} className="rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-gray-700">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex items-center gap-2 text-sm text-gray-600">
                <Clock size={16} className="text-blue-600" />
                Practical guide · Beginner friendly
              </div>
            </div>

            {/* Side Iconic Diagram */}
            <div className="mx-auto w-full max-w-md rounded-3xl border border-blue-100 bg-white/90 p-5 shadow-sm md:p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-gray-900">Start With Existing Resources</p>
                  <p className="mt-1 text-xs text-gray-500">A simple starting model</p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                  <Lightbulb size={24} />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 rounded-2xl bg-blue-50 p-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-700">
                    <Brain size={21} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Your Skills</p>
                    <p className="text-xs text-gray-500">Knowledge and ability</p>
                  </div>
                </div>
                <div className="flex justify-center text-blue-500">
                  <ArrowRight className="rotate-90" size={20} />
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-purple-50 p-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-purple-700">
                    <Target size={21} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">A Useful Offer</p>
                    <p className="text-xs text-gray-500">A problem you can solve</p>
                  </div>
                </div>
                <div className="flex justify-center text-blue-500">
                  <ArrowRight className="rotate-90" size={20} />
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-green-50 p-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-green-700">
                    <Users size={21} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">First Customer</p>
                    <p className="text-xs text-gray-500">Someone willing to pay</p>
                  </div>
                </div>
                <div className="flex justify-center text-blue-500">
                  <ArrowRight className="rotate-90" size={20} />
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-orange-50 p-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-orange-700">
                    <TrendingUp size={21} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Gradual Growth</p>
                    <p className="text-xs text-gray-500">Improve and reinvest</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* On-Page Learning Guide */}
        <section className="mt-8 hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:block">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <BookOpen size={21} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">What You Will Understand</h2>
              <p className="mt-1 text-sm text-gray-500">
                Use this guide to jump to a specific part of the topic.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {learningTopics.map((topic) => (
              <a
                key={topic.id}
                href={`#${topic.id}`}
                className="flex items-center gap-2 rounded-xl border border-gray-100 bg-gray-50 px-3 py-3 text-sm text-gray-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              >
                <topic.icon size={17} className="shrink-0 text-blue-600" />
                <span>{topic.label}</span>
              </a>
            ))}
          </div>
        </section>

        {/* Meaning */}
        <section className="mt-12">
          <SectionHeading
            eyebrow="Understand The Idea First"
            title="Can You Really Start A Business"
            blueTitle="Without Money?"
            description="Yes, certain businesses can begin with little or no upfront cash. But this usually works when you already have something valuable to contribute, or when the business model allows the customer or partner to fund a clearly agreed part of the work."
            id="meaning"
          />

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-4 text-base leading-8 text-gray-700">
              <p>
                Starting without money does not mean that a business has no costs. It means reducing the amount of money you must spend before earning your first revenue.
              </p>
              <p>
                For example, a person who offers tutoring may already have the knowledge, books and a phone needed to teach a student. They may not need to purchase inventory, rent a shop or hire employees.
              </p>
              <p>
                A product-based business is different. Materials, packaging and delivery often require money. In such cases, confirmed pre-orders, customer deposits or a genuine partnership may reduce the need for personal upfront funding.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5 md:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-700">
                  <CircleDollarSign size={23} />
                </div>
                <h3 className="font-bold text-gray-900">The Important Distinction</h3>
              </div>
              <div className="mt-5 space-y-3">
                <div className="rounded-xl bg-white p-4">
                  <p className="font-bold text-gray-900">No Large Initial Investment</p>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    You use resources you already have and avoid unnecessary spending.
                  </p>
                </div>
                <div className="rounded-xl bg-white p-4">
                  <p className="font-bold text-gray-900">No Business Costs At All</p>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    This is rarely realistic. Even a small operation may involve time, internet, transport, materials or other expenses.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
<AdSlot />
        {/* Resources */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Look Beyond Your Bank Balance"
            title="What Resources Can You Use"
            blueTitle="Instead Of Money?"
            description="Before deciding that you cannot start, examine what is already available to you. These resources may help you create an offer without buying everything from the beginning."
            id="resources"
          />

          <ResourceDiagram />

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {resources.map((item) => (
              <InfoCard key={item.title} icon={item.icon} title={item.title} color={item.color}>
                <p>{item.description}</p>
                <p className="mt-3 rounded-xl bg-gray-50 p-3 text-gray-700">
                  <span className="font-bold text-blue-700">Example: </span>
                  {item.example}
                </p>
              </InfoCard>
            ))}
          </div>
        </section>

        {/* Business Ideas */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Practical Opportunities"
            title="Businesses You Can Start With"
            blueTitle="Little Or No Upfront Investment"
            description="These models can be relatively inexpensive when you already have the necessary skills or equipment. The exact cost still depends on your circumstances and the service you choose."
            id="business-ideas"
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {businessIdeas.map((idea) => (
              <div key={idea.title} className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-start justify-between gap-3">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    idea.color === "blue" ? "bg-blue-50 text-blue-700" :
                    idea.color === "purple" ? "bg-purple-50 text-purple-700" :
                    idea.color === "green" ? "bg-green-50 text-green-700" :
                    idea.color === "orange" ? "bg-orange-50 text-orange-700" :
                    idea.color === "pink" ? "bg-pink-50 text-pink-700" :
                    "bg-indigo-50 text-indigo-700"
                  }`}>
                    <idea.icon size={23} />
                  </div>
                  <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-600">
                    {idea.category}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-gray-900">{idea.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{idea.description}</p>
                <div className="mt-4 rounded-xl bg-gray-50 p-3">
                  <p className="text-xs font-bold text-blue-700">REAL-WORLD EXAMPLE</p>
                  <p className="mt-1 text-sm leading-6 text-gray-600">{idea.example}</p>
                </div>
                <div className="mt-3 border-t border-gray-100 pt-3">
                  <p className="text-xs font-bold text-gray-800">HOW TO BEGIN</p>
                  <p className="mt-1 text-sm leading-6 text-gray-600">{idea.startingPoint}</p>
                </div>
              </div>
            ))}
          </div>

          <RealityNote title="Choose A Model That Matches Your Existing Ability">
            A business idea that looks inexpensive may still require specialist knowledge, equipment, permissions or customer trust. Do not offer services you cannot deliver safely or professionally. Start with something you can genuinely do well and improve your skills where necessary.
          </RealityNote>
        </section>

        {/* First Customer */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="The First Real Milestone"
            title="How To Find Your"
            blueTitle="First Customer"
            description="You do not need thousands of followers or a sophisticated website to find your first customer. You need to identify someone who has a relevant problem and explain how your offer can help."
            id="first-customer"
          />

          <BusinessCycle />

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <InfoCard icon={Users} title="Start With A Relevant Network" color="blue">
              Tell people what service you provide and who may benefit from it. Ask for introductions where appropriate, but do not pressure friends or family to buy.
            </InfoCard>
            <InfoCard icon={Search} title="Look For Existing Demand" color="purple">
              Observe local businesses, community groups, job boards and suitable online platforms to understand where people are already seeking help.
            </InfoCard>
            <InfoCard icon={FileText} title="Show What You Can Do" color="orange">
              A small portfolio, sample lesson, demonstration or example of previous work helps customers understand the value of your offer.
            </InfoCard>
            <InfoCard icon={MessageCircle} title="Explain The Offer Clearly" color="green">
              State what you will deliver, how long it will take, what it costs and what the customer should expect.
            </InfoCard>
          </div>

          <div className="mt-7 rounded-2xl border border-blue-200 bg-blue-50 p-5 md:p-6">
            <div className="flex items-start gap-3">
              <MessageCircle size={22} className="mt-1 shrink-0 text-blue-700" />
              <div>
                <h3 className="font-bold text-gray-900">Example: Finding A First Writing Client</h3>
                <p className="mt-2 text-sm leading-7 text-gray-700">
                  Imagine you can write clear product descriptions. You notice that a small online seller has product listings with very little information. You prepare a short sample for one product, explain how a better description could help customers understand it and offer a clearly priced writing service. If the seller agrees to pay, you have a genuine business opportunity to fulfil.
                </p>
              </div>
            </div>
          </div>
        </section>
<AdSlot />
        {/* First Payment */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Turn Work Into Revenue"
            title="How Can You Start Earning"
            blueTitle="Your First Payment?"
            description="The way you receive payment should match the work you are doing. Clear agreements protect both you and the customer, especially when you have limited money available."
            id="first-payment"
          />

          <div className="grid gap-4 md:grid-cols-3">
            <InfoCard icon={Receipt} title="Paid Service" color="blue">
              Agree on a fixed fee or hourly rate for a defined service, such as tutoring, editing or design.
            </InfoCard>
            <InfoCard icon={Package} title="Customer Pre-Order" color="purple">
              For suitable products, accept confirmed orders or deposits before purchasing materials. Clearly explain delivery dates and refund terms.
            </InfoCard>
            <InfoCard icon={Handshake} title="Partnership" color="green">
              Work with someone who contributes equipment, materials, workspace or another resource under an agreed arrangement.
            </InfoCard>
          </div>

          <div className="mt-8 rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 md:p-7">
            <div className="flex items-center gap-3">
              <Calculator className="text-blue-700" size={24} />
              <h3 className="text-xl font-bold text-gray-900">A Simple First-Earning Example</h3>
            </div>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              Suppose you offer a basic tutoring service and receive four paid sessions.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-white p-4">
                <p className="text-sm text-gray-500">Sessions Completed</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">4</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-4">
                <p className="text-sm text-gray-500">Fee Per Session</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">₹300</p>
              </div>
              <div className="rounded-2xl border border-green-200 bg-green-50 p-4">
                <p className="text-sm text-green-700">Total Revenue</p>
                <p className="mt-2 text-3xl font-bold text-green-800">₹1,200</p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-6 text-gray-500">
              This is an illustrative calculation, not an income promise. Any travel, internet, platform or other expenses must still be considered.
            </p>
          </div>

          <RealityNote title="Do Not Confuse Advance Payment With Free Money">
            If a customer pays in advance, you are accepting a responsibility to deliver the agreed product or service. Keep the money available for the work, communicate honestly and provide refunds when required by your agreement or applicable law.
          </RealityNote>
        </section>

        {/* Growth */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Build With Discipline"
            title="How To Grow A Business Without"
            blueTitle="Heavy Investment"
            description="Once you have earned from a real customer, use what you learn to make the next transaction more efficient. Growth should be based on evidence, not pressure to look like a large company."
            id="grow"
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={PiggyBank} title="Reinvest A Suitable Amount" color="green">
              Set aside part of the money remaining after costs to improve tools, materials, training or business operations.
            </InfoCard>
            <InfoCard icon={RefreshCw} title="Improve What Already Works" color="blue">
              Focus on services or products customers actually purchase instead of constantly changing direction.
            </InfoCard>
            <InfoCard icon={Users} title="Build Repeat Relationships" color="purple">
              Reliable delivery and good communication can encourage customers to return or recommend your work.
            </InfoCard>
            <InfoCard icon={Laptop} title="Use Free Or Low-Cost Tools" color="indigo">
              Start with suitable free tools for documents, communication, design or order tracking, while checking their limits and terms.
            </InfoCard>
            <InfoCard icon={Handshake} title="Build Useful Partnerships" color="orange">
              Work with complementary service providers when a partnership creates clear value for both parties.
            </InfoCard>
            <InfoCard icon={ChartNoAxesCombined} title="Expand Only When Needed" color="pink">
              Add equipment, inventory or paid promotion when actual demand and finances justify the additional expense.
            </InfoCard>
          </div>

          <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 md:p-6">
            <h3 className="font-bold text-gray-900">An Example Of Gradual Reinvestment</h3>
            <p className="mt-2 text-sm leading-7 text-gray-600">
              A freelance video editor begins with an existing computer and free editing software. After completing several paid projects, the editor uses some available earnings to purchase a tool that saves time or improves quality. Later, if customer demand is consistent, the editor may upgrade equipment or hire help. Each step is supported by actual business activity rather than a large initial loan.
            </p>
          </div>
        </section>

        {/* Reality */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Know The Limits"
            title="The Reality Of Starting A Business"
            blueTitle="Without Money"
            description="A low-investment start can reduce financial exposure, but it does not remove the effort, uncertainty and responsibility involved in running a business."
            id="reality"
          />

          <div className="grid gap-4 md:grid-cols-2">
            <InfoCard icon={Clock} title="Time Becomes A Major Investment" color="blue">
              You may spend considerable time learning, finding customers, preparing samples and completing work before income becomes regular.
            </InfoCard>
            <InfoCard icon={AlertTriangle} title="Some Businesses Cannot Start At Zero" color="orange">
              Manufacturing, food production, transport and inventory-based activities may require equipment, materials, licences or other spending.
            </InfoCard>
            <InfoCard icon={Users} title="Trust Takes Time" color="purple">
              New customers may hesitate to pay someone without a track record. Samples, clear terms and reliable communication help reduce uncertainty.
            </InfoCard>
            <InfoCard icon={Wallet} title="Limited Cash Can Restrict Growth" color="green">
              You may be unable to accept larger orders, buy materials in bulk or handle unexpected expenses until cash flow improves.
            </InfoCard>
          </div>

          <RealityNote title="Be Careful Of 'Start A Business And Earn Thousands Daily' Claims">
            Genuine businesses involve customer needs, real work, expenses and uncertainty. Be cautious of schemes that demand joining fees, guaranteed returns, compulsory purchases or recruitment of other people as the main source of income. Never borrow money simply because someone promises easy earnings.
          </RealityNote>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 md:p-6">
            <h3 className="font-bold text-gray-900">Questions To Ask Before Accepting An Opportunity</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                "What exactly am I selling or delivering?",
                "Who is the real customer?",
                "Do I need to pay anything before earning?",
                "How will I calculate all costs?",
                "What happens if the customer cancels?",
                "Is the opportunity legal and transparent?",
              ].map((question) => (
                <div key={question} className="flex items-start gap-2 rounded-xl bg-gray-50 p-3 text-sm leading-6 text-gray-700">
                  <ShieldCheck size={17} className="mt-0.5 shrink-0 text-blue-600" />
                  {question}
                </div>
              ))}
            </div>
          </div>
        </section>

        
{/* 30-Day Opportunity: Teaching Mathematics */}

<section id="action-plan" className="scroll-mt-24 space-y-8 p-4">
  <SectionHeading
    id="action-plan-heading"
    eyebrow="A Practical 30-Day Opportunity"
    title="Turn Your Mathematics Knowledge Into An Opportunity"
    description="You do not need a classroom, employees, or a large investment to begin. If you understand mathematics well, you can start by teaching a few students from your home."
  />

  <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-5 md:p-7 space-y-5">
    <div className="flex items-center gap-3">
      <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
        <GraduationCap size={28} />
      </div>
      <div>
        <h3 className="text-xl font-bold text-gray-900">
          The Opportunity: Evening Mathematics Tuition
        </h3>
        <p className="text-sm text-gray-600">
          Teach students from nearby schools, Monday to Saturday.
        </p>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {[
        { label: "Daily Timing", value: "6 PM – 8 PM", icon: Clock },
        { label: "Starting Students", value: "2–4", icon: Users },
        { label: "Initial Investment", value: "Very Low", icon: IndianRupee },
        { label: "Starting Location", value: "Your Home", icon: Home },
      ].map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.label} className="rounded-xl bg-white p-4 border border-blue-100">
            <Icon className="mb-2 text-blue-600" size={21} />
            <p className="text-xs text-gray-500">{item.label}</p>
            <p className="font-bold text-gray-900">{item.value}</p>
          </div>
        );
      })}
    </div>
  </div>

  {/* 30-Day Roadmap */}

  <div className="space-y-6">
    <h3 className="text-xl font-bold text-gray-900">
      Your 30-Day Starting Roadmap
    </h3>

    <div className="grid gap-5 md:grid-cols-2">
      <InfoCard
        icon={Calculator}
        title="Days 1–7: Choose What You Can Teach"
        description="Start with a mathematics level you genuinely understand. For example, Classes 6–8."
      >
        <ul className="mt-3 space-y-2 text-sm text-gray-700">
          <li>• Select the classes and topics you can confidently teach.</li>
          <li>• Prepare notes for basic arithmetic, fractions, decimals and algebra.</li>
          <li>• Solve textbook questions and prepare practice worksheets.</li>
          <li>• Decide your daily teaching time: 6 PM to 8 PM.</li>
        </ul>
      </InfoCard>

      <InfoCard
        icon={FileText}
        title="Days 8–14: Prepare Your First Offer"
        description="Make it easy for parents to understand what you are offering."
      >
        <ul className="mt-3 space-y-2 text-sm text-gray-700">
          <li>• Prepare a simple tuition notice with subjects and timings.</li>
          <li>• Offer a free demonstration class.</li>
          <li>• Decide a reasonable monthly fee after checking local tuition rates.</li>
          <li>• Inform neighbours, relatives and nearby families.</li>
        </ul>
      </InfoCard>

      <InfoCard
        icon={Users}
        title="Days 15–21: Find Your First Students"
        description="Your first objective is not a large batch. It is finding two students who genuinely need help."
      >
        <ul className="mt-3 space-y-2 text-sm text-gray-700">
          <li>• Speak directly with parents in your neighbourhood.</li>
          <li>• Explain which mathematics topics you can teach.</li>
          <li>• Conduct demonstration lessons.</li>
          <li>• Ask interested parents for feedback and referrals.</li>
        </ul>
      </InfoCard>

      <InfoCard
        icon={BookOpen}
        title="Days 22–30: Start Teaching And Improve"
        description="Turn your preparation into a consistent teaching routine."
      >
        <ul className="mt-3 space-y-2 text-sm text-gray-700">
          <li>• Begin regular classes for students who enrol.</li>
          <li>• Follow a simple lesson and practice schedule.</li>
          <li>• Track student progress and areas needing improvement.</li>
          <li>• Ask parents for feedback and referrals.</li>
        </ul>
      </InfoCard>
    </div>
  </div>

  {/* Daily Teaching Schedule */}

  <div className="space-y-4">
    <h3 className="text-xl font-bold text-gray-900">
      What Will You Teach Between 6 PM And 8 PM?
    </h3>

    <div className="rounded-2xl border border-gray-200 p-5 space-y-4">
      {[
        { time: "6:00 – 6:30 PM", title: "Explain The Concept", detail: "Teach one topic using simple examples." },
        { time: "6:30 – 7:00 PM", title: "Solve Questions", detail: "Demonstrate how to solve textbook problems." },
        { time: "7:00 – 7:30 PM", title: "Student Practice", detail: "Let students solve questions independently." },
        { time: "7:30 – 8:00 PM", title: "Doubts And Revision", detail: "Correct mistakes and revise the lesson." },
      ].map((item, index) => (
        <div key={item.time} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
              {index + 1}
            </div>
            {index !== 3 && <div className="mt-1 h-full min-h-8 w-px bg-blue-200" />}
          </div>
          <div className="pb-4">
            <p className="text-sm font-bold text-blue-700">{item.time}</p>
            <p className="font-bold text-gray-900">{item.title}</p>
            <p className="text-sm text-gray-600">{item.detail}</p>
          </div>
        </div>
      ))}
    </div>
  </div>

  {/* Illustrative Income */}

  <div className="rounded-2xl border border-green-200 bg-green-50 p-5 md:p-7 space-y-4">
    <div className="flex items-center gap-3">
      <IndianRupee className="text-green-700" size={27} />
      <h3 className="text-xl font-bold text-gray-900">
        What Could The First Month Look Like?
      </h3>
    </div>

    <p className="text-sm text-gray-700">
      Consider a simple example with four students paying ₹800 each per month.
    </p>

    <div className="grid grid-cols-2 gap-3">
      <div className="rounded-xl bg-white p-4">
        <p className="text-sm text-gray-500">Students</p>
        <p className="text-2xl font-bold text-gray-900">4</p>
      </div>
      <div className="rounded-xl bg-white p-4">
        <p className="text-sm text-gray-500">Monthly Fee Per Student</p>
        <p className="text-2xl font-bold text-gray-900">₹800</p>
      </div>
    </div>

    <div className="rounded-xl bg-white p-5">
      <p className="text-sm text-gray-500">Illustrative Monthly Revenue</p>
      <p className="text-3xl font-bold text-green-700">₹3,200</p>
      <p className="mt-2 text-xs text-gray-500">
        Calculation: 4 students × ₹800. This is an example, not guaranteed
        income. Actual fees and enrolments depend on local demand, teaching
        ability and competition. Revenue is before any expenses.
      </p>
    </div>
  </div>

  <RealityNote>
    <strong>Keep the opportunity realistic:</strong> You need sufficient
    mathematics knowledge, patience and preparation time. Start only with
    classes and topics you can confidently teach. Check local tuition rates,
    communicate honestly with parents, and never promise guaranteed academic
    results.
  </RealityNote>

  {/* Final Visualization */}

  <div className="rounded-2xl border border-gray-200 bg-white p-5 md:p-7 space-y-5">
    <h3 className="text-xl font-bold text-gray-900">
      From Knowledge To A Small Teaching Opportunity
    </h3>

    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div className="rounded-xl bg-blue-50 p-4 text-center">
        <Calculator className="mx-auto mb-2 text-blue-600" size={28} />
        <p className="font-bold text-gray-900">Your Knowledge</p>
        <p className="text-xs text-gray-600">Mathematics skills</p>
      </div>
      <div className="rounded-xl bg-indigo-50 p-4 text-center">
        <GraduationCap className="mx-auto mb-2 text-indigo-600" size={28} />
        <p className="font-bold text-gray-900">Your Teaching</p>
        <p className="text-xs text-gray-600">Evening tuition</p>
      </div>
      <div className="rounded-xl bg-green-50 p-4 text-center">
        <IndianRupee className="mx-auto mb-2 text-green-600" size={28} />
        <p className="font-bold text-gray-900">Your Opportunity</p>
        <p className="text-xs text-gray-600">Earn through a useful service</p>
      </div>
    </div>

    <p className="text-sm leading-6 text-gray-700">
      The important lesson is simple: a business opportunity does not always
      begin with money. Sometimes it begins with a skill that someone else
      needs. Teaching mathematics in the evening is one practical example of
      turning existing knowledge into a service people may be willing to pay
      for.
    </p>
  </div>
</section>

<AdSlot />
        {/* Final Non-Interactive Visualization */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Picture A Real Situation"
            title="From A Skill To Your"
            blueTitle="First Business Income"
            description="Imagine you are good at designing simple posters but have no money to open an office or buy expensive equipment. Here is one way you could approach the opportunity."
          />

          <div className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-5 md:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-gray-900">A Hypothetical Starting Journey</p>
                <p className="mt-1 text-xs text-gray-500">Using an existing skill to test a small service business</p>
              </div>
              <span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-blue-700">
                Low-Cost Start
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {[
                { step: "Step 1", title: "Use Your Skill", desc: "You already know how to design simple posters.", icon: PenTool, color: "bg-blue-100 text-blue-700" },
                { step: "Step 2", title: "Create Samples", desc: "You prepare a few examples with your existing device.", icon: FileText, color: "bg-purple-100 text-purple-700" },
                { step: "Step 3", title: "Find A Customer", desc: "You approach a local shop that needs promotional designs.", icon: Users, color: "bg-orange-100 text-orange-700" },
                { step: "Step 4", title: "Complete Paid Work", desc: "You agree on the price and deliver the requested designs.", icon: IndianRupee, color: "bg-green-100 text-green-700" },
                { step: "Step 5", title: "Improve And Reinvest", desc: "You use part of the earnings to improve your tools when needed.", icon: TrendingUp, color: "bg-pink-100 text-pink-700" },
              ].map((item, index) => (
                <div key={item.step} className="relative rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}>
                    <item.icon size={22} />
                  </div>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-blue-600">{item.step}</p>
                  <h3 className="mt-1 font-bold text-gray-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{item.desc}</p>
                  {index < 4 && (
                    <ArrowRight size={22} className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white text-blue-600 lg:block" />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-blue-700 p-5 text-white">
              <div className="flex items-start gap-3">
                <CheckCircle2 size={24} className="mt-0.5 shrink-0 text-blue-100" />
                <div>
                  <h3 className="font-bold">The Real Lesson</h3>
                  <p className="mt-2 text-sm leading-7 text-blue-50">
                    You did not need to rent an office, purchase inventory or hire employees to test this idea. You used a skill, created proof of your ability, found a customer and completed paid work. The first transaction gave you experience and a better understanding of what to improve next.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mt-14 rounded-3xl border border-gray-200 bg-white p-6 md:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
              <Lightbulb size={25} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-950">
                Start With What You Have, Then Build What You Need
              </h2>
              <p className="mt-4 text-base leading-8 text-gray-700">
                Starting a business without money is possible in certain situations, especially when you can offer a useful service or use existing resources. It is not a shortcut to guaranteed income, and some business models will still require capital.
              </p>
              <p className="mt-3 text-base leading-8 text-gray-700">
                Focus on solving one real problem, finding one customer and delivering one valuable result. Learn from that transaction, manage the money responsibly and reinvest only when the business gives you a reason to do so. A small, well-tested beginning is more useful than a large plan built on assumptions.
              </p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
