
import {
  Home,
  Lightbulb,
  Target,
  Users,
  Wallet,
  Package,
  ShoppingBag,
  Laptop,
  Camera,
  Utensils,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  MessageCircle,
  Search,
  ClipboardList,
  Calculator,
  Truck,
  ShieldCheck,
  Clock,
  Store,
  ArrowRight,
  BriefcaseBusiness,
  IndianRupee,
  ChartNoAxesCombined,
  Megaphone,
  Boxes,
  FileText,
  MapPin,
  RefreshCw,
  CircleHelp,
  Coffee,
  Smartphone,
  Handshake,
  Scale,
  BadgeCheck,
  CalendarDays,
  UsersRound,Eye,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "How To Start A Business From Home | Ideas, Planning & First Customers | PriceTag HUB",
  description:
    "Learn how to start a business from home with practical ideas, customer research, budgeting, pricing, marketing, legal considerations and a step-by-step plan.",
};

const learningTopics = [
  { id: "meaning", label: "What A Home Business Means", icon: Home },
  { id: "choose-business", label: "Choosing The Right Business", icon: Lightbulb },
  { id: "validate", label: "Finding Your First Customers", icon: Users },
  { id: "budget", label: "Budget And Pricing", icon: Wallet },
  { id: "setup", label: "Setting Up Your Business", icon: Store },
  { id: "marketing", label: "Marketing From Home", icon: Megaphone },
  { id: "reality", label: "Challenges And Reality", icon: AlertTriangle },
  { id: "first-30-days", label: "Your First 30 Days", icon: CalendarDays },
];

const businessIdeas = [
  {
    title: "Home-Based Food Business",
    description:
      "Prepare meals, snacks, baked goods or specialty food products for customers in your area.",
    example:
      "A person who makes fresh cakes at home can begin with birthday orders from nearby families.",
    icon: Utensils,
    category: "Product-Based",
    color: "orange",
  },
  {
    title: "Online Teaching And Tutoring",
    description:
      "Teach school subjects, languages, music or practical skills through online or local sessions.",
    example:
      "A mathematics tutor can begin with a few students and later introduce group classes.",
    icon: BookOpen,
    category: "Service-Based",
    color: "blue",
  },
  {
    title: "Handmade Products",
    description:
      "Create candles, jewellery, decorative products, clothing accessories or personalized gifts.",
    example:
      "A person making customized gift boxes can take orders for birthdays and festivals.",
    icon: Package,
    category: "Product-Based",
    color: "purple",
  },
  {
    title: "Freelance Digital Services",
    description:
      "Offer writing, graphic design, video editing, website development or social media services.",
    example:
      "A video editor can work with small businesses that need regular promotional videos.",
    icon: Laptop,
    category: "Skill-Based",
    color: "indigo",
  },
  {
    title: "Reselling And Online Store",
    description:
      "Source suitable products and sell them through social platforms, marketplaces or your own store.",
    example:
      "A home-based seller can start with a small collection of useful accessories and test demand.",
    icon: ShoppingBag,
    category: "Trading",
    color: "green",
  },
  {
    title: "Photography And Creative Work",
    description:
      "Provide product photography, photo editing, invitation design or other creative services.",
    example:
      "A photographer can create product images for local shops using a home studio setup.",
    icon: Camera,
    category: "Service-Based",
    color: "pink",
  },
];

const setupSteps = [
  {
    number: "01",
    title: "Identify A Real Need",
    description:
      "Find a problem people already experience. A business becomes meaningful when someone has a reason to pay for its solution.",
    icon: Search,
    color: "blue",
  },
  {
    number: "02",
    title: "Choose A Simple Offer",
    description:
      "Decide exactly what you will sell, who it is for and what makes your offer useful.",
    icon: Target,
    color: "purple",
  },
  {
    number: "03",
    title: "Test Customer Interest",
    description:
      "Talk to potential customers, show samples or explain your service. Look for genuine buying interest rather than compliments.",
    icon: MessageCircle,
    color: "green",
  },
  {
    number: "04",
    title: "Calculate The Numbers",
    description:
      "Estimate materials, packaging, delivery, platform charges, time and other costs before deciding your price.",
    icon: Calculator,
    color: "orange",
  },
  {
    number: "05",
    title: "Complete A Small Order",
    description:
      "Start with a manageable quantity or a small service project. Learn from the actual customer experience.",
    icon: Package,
    color: "pink",
  },
  {
    number: "06",
    title: "Improve And Repeat",
    description:
      "Use feedback, actual costs and repeat orders to improve quality and build a more reliable business.",
    icon: RefreshCw,
    color: "indigo",
  },
];

const firstMonth = [
  {
    period: "Week 1",
    title: "Explore And Decide",
    tasks: [
      "List your skills, available time and resources.",
      "Identify a customer group and a problem they face.",
      "Compare two or three possible business ideas.",
    ],
    icon: Lightbulb,
    color: "blue",
  },
  {
    period: "Week 2",
    title: "Research And Validate",
    tasks: [
      "Talk to potential customers.",
      "Study competing products and services.",
      "Create a sample, prototype or service description.",
    ],
    icon: Search,
    color: "purple",
  },
  {
    period: "Week 3",
    title: "Prepare To Sell",
    tasks: [
      "Calculate your costs and set a sensible price.",
      "Prepare basic product photos or service details.",
      "Choose a way to receive orders and payments.",
    ],
    icon: ClipboardList,
    color: "orange",
  },
  {
    period: "Week 4",
    title: "Launch A Small Test",
    tasks: [
      "Reach out to potential customers.",
      "Complete your first orders if demand exists.",
      "Record feedback, expenses and revenue.",
    ],
    icon: TrendingUp,
    color: "green",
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
      <h2 className="text-2xl md:text-3xl font-bold leading-tight text-gray-950">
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

function BusinessFlow() {
  const stages = [
    { title: "Customer Need", subtitle: "A problem worth solving", icon: Target, color: "bg-blue-100 text-blue-700" },
    { title: "Your Offer", subtitle: "Product or service", icon: Lightbulb, color: "bg-purple-100 text-purple-700" },
    { title: "First Sale", subtitle: "A real paying customer", icon: IndianRupee, color: "bg-green-100 text-green-700" },
    { title: "Improvement", subtitle: "Feedback and repeat orders", icon: TrendingUp, color: "bg-orange-100 text-orange-700" },
  ];

  return (
    <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-5 md:p-7">
      <div className="mb-6 text-center">
        <p className="text-sm font-bold uppercase tracking-wider text-blue-700">
          The Home Business Cycle
        </p>
        <p className="mt-1 text-sm text-gray-600">
          A simple way to understand how an idea becomes a business.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((stage, index) => (
          <div key={stage.title} className="relative flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${stage.color}`}>
              <stage.icon size={23} />
            </div>
            <div>
              <p className="font-bold text-gray-900">{stage.title}</p>
              <p className="mt-1 text-xs leading-5 text-gray-500">{stage.subtitle}</p>
            </div>
            {index < stages.length - 1 && (
              <ArrowRight className="absolute -bottom-4 left-1/2 z-10 rotate-90 text-blue-500 sm:hidden" size={18} />
            )}
          </div>
        ))}
      </div>
      <p className="mt-5 text-center text-sm leading-6 text-gray-600">
        The cycle continues as you understand customers better and improve what you offer.
      </p>
    </div>
  );
}

function HomeBusinessComparison() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200">
      <div className="grid grid-cols-2 bg-gray-50">
        <div className="p-4 md:p-5">
          <p className="font-bold text-gray-900">Working From Home</p>
          <p className="mt-1 text-xs text-gray-500">Where you perform your work</p>
        </div>
        <div className="border-l border-gray-200 bg-blue-50 p-4 md:p-5">
          <p className="font-bold text-blue-900">Home-Based Business</p>
          <p className="mt-1 text-xs text-blue-700">What you operate and own</p>
        </div>
      </div>
      {[
        ["You work remotely for an employer.", "You sell your own products or services."],
        ["The employer generally finds customers.", "You are responsible for finding customers."],
        ["You usually receive a salary or agreed payment.", "Your income depends on sales, costs and business performance."],
        ["You may not own the business model.", "You build and manage your own business activity."],
      ].map(([left, right], index) => (
        <div key={index} className="grid grid-cols-2 border-t border-gray-200">
          <p className="p-4 text-sm leading-6 text-gray-600">{left}</p>
          <p className="border-l border-gray-200 p-4 text-sm leading-6 text-gray-700">{right}</p>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen bg-white text-gray-800">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Problem Intent And Main Heading */}
        <section className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-100 p-6 md:p-10">
          <div className="grid items-center gap-9 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
                <Home size={15} />
                BUSINESS & ENTREPRENEURSHIP
              </div>

              <p className="mb-3 text-sm font-bold uppercase tracking-wider text-blue-700">
                From An Idea To Your First Customer
              </p>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-gray-950 md:text-5xl">
                How To Start A <span className="text-blue-600">Business</span> From <span className="text-blue-600">Home</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-gray-700 md:text-lg">
                Want to start a business without renting a shop or office? You can begin from home with skills, a useful product or service, and a clear understanding of your customers. The important part is not simply starting small. It is starting with a sensible plan and testing whether people are willing to pay.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Business Ideas", "Customer Research", "Startup Budget", "First Sales"].map((item) => (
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
                  <p className="text-sm font-bold text-gray-900">Your Home Business</p>
                  <p className="mt-1 text-xs text-gray-500">A simple operating model</p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                  <Home size={24} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-blue-50 p-4 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-700">
                    <Lightbulb size={23} />
                  </div>
                  <p className="mt-2 text-sm font-bold text-gray-900">Your Idea</p>
                  <p className="mt-1 text-xs text-gray-500">What can you offer?</p>
                </div>
                <div className="rounded-2xl bg-purple-50 p-4 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white text-purple-700">
                    <Users size={23} />
                  </div>
                  <p className="mt-2 text-sm font-bold text-gray-900">Customers</p>
                  <p className="mt-1 text-xs text-gray-500">Who needs it?</p>
                </div>
                <div className="rounded-2xl bg-green-50 p-4 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white text-green-700">
                    <IndianRupee size={23} />
                  </div>
                  <p className="mt-2 text-sm font-bold text-gray-900">Sales</p>
                  <p className="mt-1 text-xs text-gray-500">Who will pay?</p>
                </div>
                <div className="rounded-2xl bg-orange-50 p-4 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white text-orange-700">
                    <ChartNoAxesCombined size={23} />
                  </div>
                  <p className="mt-2 text-sm font-bold text-gray-900">Growth</p>
                  <p className="mt-1 text-xs text-gray-500">What can improve?</p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-dashed border-blue-200 bg-blue-50/70 p-3 text-center">
                <p className="text-xs font-bold text-blue-800">
                  Start With A Small, Testable Business Model
                </p>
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
                Jump directly to the part you want to explore.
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

        {/* Introduction */}
        <section className="mt-12">
          <SectionHeading
            eyebrow="Start With The Right Understanding"
            title="Can You Really Start A"
            blueTitle="Business From Home?"
            description="Yes. A home can serve as your starting workplace, production space, service office or order-management centre. You do not necessarily need a commercial shop to begin selling something valuable."
            id="meaning"
          />

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-4 text-base leading-8 text-gray-700">
              <p>
                A home-based business is an independent business activity operated partly or entirely from your residence. You may create products, provide services, manage orders, teach customers or sell through digital channels.
              </p>
              <p>
                For example, someone who prepares customized cakes at home and sells them to customers is operating a home-based business. The same applies to a designer who works from a home office and provides paid design services to clients.
              </p>
              <p>
                The location is not what makes it a business. The important elements are a clear offer, customers, transactions, costs and the ability to deliver what you promise.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5 md:p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-700">
                  <BriefcaseBusiness size={23} />
                </div>
                <h3 className="font-bold text-gray-900">A Simple Example</h3>
              </div>
              <p className="text-sm leading-7 text-gray-700">
                Imagine a person who knows how to make handmade candles. Instead of immediately renting a shop, they create a few samples at home, show them to potential customers, accept a small number of orders and improve the product based on feedback.
              </p>
              <div className="mt-4 rounded-xl bg-white p-4">
                <p className="text-sm font-bold text-blue-800">The key difference</p>
                <p className="mt-1 text-sm leading-6 text-gray-600">
                  The business begins when a real customer is willing to pay for the product, not merely when the first candle is made.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7">
            <HomeBusinessComparison />
          </div>
        </section>
<AdSlot />
        {/* Choosing A Business */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Explore Your Options"
            title="Which Business Can You"
            blueTitle="Start From Home?"
            description="The best starting point is often a combination of what you can do, what customers need and what you can deliver consistently. Here are practical categories to explore."
            id="choose-business"
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {businessIdeas.map((idea) => (
              <div key={idea.title} className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-start justify-between gap-3">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    idea.color === "orange" ? "bg-orange-50 text-orange-700" :
                    idea.color === "blue" ? "bg-blue-50 text-blue-700" :
                    idea.color === "purple" ? "bg-purple-50 text-purple-700" :
                    idea.color === "green" ? "bg-green-50 text-green-700" :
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
              </div>
            ))}
          </div>

          <RealityNote title="An Important Reality About Business Ideas">
            A popular idea is not automatically a profitable opportunity. Many people may already be selling the same product or service. Your opportunity depends on customer demand, quality, pricing, convenience, trust and your ability to deliver consistently.
          </RealityNote>
        </section>

        {/* Customer Validation */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Before Spending Money"
            title="Find Out Whether People Will"
            blueTitle="Actually Buy"
            description="One of the most expensive mistakes is investing in equipment, inventory or packaging before checking whether customers want the offer."
            id="validate"
          />

          <BusinessFlow />

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <InfoCard icon={MessageCircle} title="Talk To Potential Customers" color="blue">
              Ask what they currently use, what problems they face and what they would expect from your product or service. Listen carefully instead of trying to convince everyone.
            </InfoCard>
            <InfoCard icon={Search} title="Study Existing Sellers" color="purple">
              Look at competing businesses, customer reviews, product quality, delivery arrangements and common complaints. These observations can reveal gaps worth testing.
            </InfoCard>
            <InfoCard icon={Package} title="Create A Small Sample" color="orange">
              Prepare one product sample, a basic service demonstration or a small collection. Let potential customers evaluate the actual offer.
            </InfoCard>
            <InfoCard icon={IndianRupee} title="Look For Buying Signals" color="green">
              A genuine order, paid trial or clear willingness to pay is stronger evidence than a friend saying your idea is excellent.
            </InfoCard>
          </div>

          <div className="mt-7 rounded-2xl border border-green-200 bg-green-50 p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-green-700" />
              <div>
                <h3 className="font-bold text-green-900">A Practical Validation Example</h3>
                <p className="mt-2 text-sm leading-7 text-green-900">
                  Suppose you want to sell homemade lunch boxes. Before buying large quantities of ingredients or equipment, speak with nearby office workers, understand their preferred meals and price range, and test a limited number of orders. Their actual response will tell you much more than guessing demand.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Budget And Pricing */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Understand The Money"
            title="How Much Money Do You Need To"
            blueTitle="Start?"
            description="There is no single investment amount for every home business. A digital service may need little more than a computer and internet connection, while food production or product manufacturing may require materials, equipment and packaging."
            id="budget"
          />

          <div className="grid gap-4 md:grid-cols-3">
            <InfoCard icon={Wallet} title="Initial Setup Costs" color="blue">
              Equipment, tools, basic materials, workspace improvements, software or any essential registrations.
            </InfoCard>
            <InfoCard icon={Boxes} title="Operating Costs" color="orange">
              Ingredients, stock, packaging, electricity, internet, delivery, platform charges and other recurring expenses.
            </InfoCard>
            <InfoCard icon={ShieldCheck} title="Emergency Reserve" color="green">
              Keep some money available for unexpected costs, delayed payments, returns or a slower-than-expected start.
            </InfoCard>
          </div>

          <div className="mt-8 rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 md:p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <Calculator size={23} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Understand Your Selling Price</h3>
                <p className="mt-1 text-sm text-gray-600">Illustrative example for a handmade product</p>
              </div>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-gray-200 bg-white p-5">
                <p className="text-sm font-bold text-gray-700">Cost To Make One Product</p>
                <div className="mt-4 space-y-3">
                  {[
                    ["Materials", "₹100"],
                    ["Packaging", "₹20"],
                    ["Delivery / handling", "₹30"],
                    ["Other allocated costs", "₹20"],
                  ].map(([name, amount]) => (
                    <div key={name} className="flex justify-between gap-3 text-sm">
                      <span className="text-gray-600">{name}</span>
                      <span className="font-bold text-gray-900">{amount}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 border-t border-gray-200 pt-4">
                  <div className="flex justify-between text-sm font-bold text-gray-900">
                    <span>Total Cost</span>
                    <span>₹170</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center rounded-2xl bg-blue-700 p-5 text-white">
                <p className="text-sm text-blue-100">Illustrative Selling Price</p>
                <p className="mt-2 text-4xl font-bold">₹250</p>
                <div className="mt-5 rounded-xl bg-white/10 p-4">
                  <p className="text-sm text-blue-100">Amount Remaining Before Other Business Expenses And Taxes</p>
                  <p className="mt-1 text-2xl font-bold">₹80</p>
                </div>
                <p className="mt-4 text-xs leading-5 text-blue-100">
                  This is a simplified example, not a guaranteed profit. Your time, marketing, returns, taxes and other costs may change the final result.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="font-bold text-gray-900">Why Revenue Is Not The Same As Profit</h3>
            <p className="mt-2 text-sm leading-7 text-gray-600">
              If you receive ₹10,000 from customers, that amount is your sales revenue. You must still account for the costs of making and delivering the products, running the business and meeting other obligations. The amount left after relevant expenses is what matters when assessing business performance.
            </p>
          </div>
        </section>
<AdSlot />
        {/* Setup And Compliance */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Prepare Your Operations"
            title="Set Up Your Home Business"
            blueTitle="Properly"
            description="You do not need to create a complicated organisation on day one. Start with the practical essentials, then complete the registrations and formalities that apply to your activity."
            id="setup"
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Home} title="Organise A Workspace" color="blue">
              Keep your tools, inventory, documents and work area organised. Separate business activities from household routines where practical.
            </InfoCard>
            <InfoCard icon={Smartphone} title="Choose Communication Channels" color="green">
              Set up a reliable way to answer enquiries, confirm orders, share updates and handle customer complaints.
            </InfoCard>
            <InfoCard icon={IndianRupee} title="Track Money Separately" color="orange">
              Maintain clear records of business income, expenses, customer payments and pending amounts. Avoid mixing records with household spending.
            </InfoCard>
            <InfoCard icon={FileText} title="Maintain Basic Records" color="purple">
              Keep order details, receipts, supplier information, invoices where applicable and records of customer transactions.
            </InfoCard>
            <InfoCard icon={Truck} title="Plan Delivery Or Fulfilment" color="pink">
              Decide how customers will receive the product or service, what delivery costs apply and how returns or delays will be handled.
            </InfoCard>
            <InfoCard icon={ShieldCheck} title="Check Applicable Rules" color="indigo">
              Confirm the permissions, registrations, safety requirements and tax obligations relevant to your business and location.
            </InfoCard>
          </div>

          <div className="mt-8 rounded-2xl border border-blue-200 bg-blue-50 p-5 md:p-6">
            <div className="flex items-start gap-3">
              <Scale className="mt-1 shrink-0 text-blue-700" size={23} />
              <div>
                <h3 className="font-bold text-gray-900">Legal And Registration Considerations In India</h3>
                <p className="mt-2 text-sm leading-7 text-gray-700">
                  Requirements depend on what you sell, where you operate, your business structure, turnover and the way you sell. For example, a food business may need FSSAI registration or licensing, while GST registration depends on applicable legal conditions, thresholds and exceptions. Local municipal, housing-society or premises rules may also matter.
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-gray-700">
                  <li className="flex gap-2"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-blue-700" /> Check the applicable requirements before accepting commercial orders.</li>
                  <li className="flex gap-2"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-blue-700" /> Udyam registration may be useful for eligible micro, small and medium enterprises.</li>
                  <li className="flex gap-2"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-blue-700" /> Check official government sources or a qualified professional for your particular situation.</li>
                </ul>
                <div className="mt-4 flex flex-wrap gap-4 text-sm">
                  <a href="https://udyamregistration.gov.in/" target="_blank" rel="noopener noreferrer" className="font-bold text-blue-700 underline underline-offset-4">Udyam Registration</a>
                  <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer" className="font-bold text-blue-700 underline underline-offset-4">GST Portal</a>
                  <a href="https://foscos.fssai.gov.in/" target="_blank" rel="noopener noreferrer" className="font-bold text-blue-700 underline underline-offset-4">FSSAI FoSCoS</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Marketing */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Reach The Right People"
            title="How To Find Customers And"
            blueTitle="Market From Home"
            description="A home business needs a practical way to become visible to the people who may buy from it. You can begin with direct relationships and suitable digital channels rather than spending heavily on advertising."
            id="marketing"
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-700">
                  <UsersRound size={22} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Local Customers</h3>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-gray-600">
                <li className="flex gap-2"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-green-600" /> Introduce your offer to relevant local groups and communities.</li>
                <li className="flex gap-2"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-green-600" /> Build relationships with people who may refer customers.</li>
                <li className="flex gap-2"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-green-600" /> Use customer feedback and recommendations with permission.</li>
                <li className="flex gap-2"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-green-600" /> Make delivery or service availability clear.</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Smartphone size={22} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Online Customers</h3>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-gray-600">
                <li className="flex gap-2"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-blue-600" /> Create a clear social media profile for your business.</li>
                <li className="flex gap-2"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-blue-600" /> Share useful photos, demonstrations and product details.</li>
                <li className="flex gap-2"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-blue-600" /> Use appropriate marketplaces or a website when they suit your business.</li>
                <li className="flex gap-2"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-blue-600" /> Respond to questions and communicate prices and terms clearly.</li>
              </ul>
            </div>
          </div>

          <div className="mt-7 rounded-3xl border border-indigo-100 bg-gradient-to-r from-indigo-50 via-white to-blue-50 p-5 md:p-7">
            <div className="flex items-center gap-3">
              <Megaphone className="text-indigo-700" size={24} />
              <h3 className="text-xl font-bold text-gray-900">A Simple Customer Journey</h3>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: Eye, title: "Discover", desc: "A person sees your product or service." },
                { icon: MessageCircle, title: "Enquire", desc: "They ask about price, quality or availability." },
                { icon: ShoppingBag, title: "Purchase", desc: "They decide to place an order." },
                { icon: Handshake, title: "Return", desc: "A good experience may lead to repeat business." },
              ].map((item, index) => (
                <div key={item.title} className="rounded-2xl border border-gray-200 bg-white p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                    <item.icon size={21} />
                  </div>
                  <p className="mt-3 font-bold text-gray-900">{item.title}</p>
                  <p className="mt-1 text-sm leading-6 text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reality And Challenges */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Understand The Real Work"
            title="The Reality Of Running A"
            blueTitle="Business From Home"
            description="Working from home can reduce certain costs, but it does not remove the responsibilities of running a business. You still have to manage customers, quality, money and time."
            id="reality"
          />

          <div className="grid gap-4 md:grid-cols-2">
            <InfoCard icon={Clock} title="Work And Personal Time Can Overlap" color="blue">
              Household responsibilities and customer deadlines can compete for attention. Set working hours and communicate realistic delivery times.
            </InfoCard>
            <InfoCard icon={Users} title="Customers Take Time To Build" color="purple">
              A new business may not receive regular orders immediately. Trust and repeat purchases usually require consistent service.
            </InfoCard>
            <InfoCard icon={Wallet} title="Sales Can Be Unpredictable" color="orange">
              Some weeks may be busy while others may be quiet. Plan expenses carefully and avoid assuming that every month will produce the same revenue.
            </InfoCard>
            <InfoCard icon={BadgeCheck} title="Quality Is Your Responsibility" color="green">
              Customers judge the product or service, communication, reliability and how problems are handled.
            </InfoCard>
          </div>

          <RealityNote title="Do Not Confuse Social Media Popularity With Business Success">
            Views, likes and followers can help create awareness, but they do not automatically produce sales. A smaller audience of relevant customers who trust your offer may be more valuable than a large audience that never buys.
          </RealityNote>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 md:p-6">
            <h3 className="font-bold text-gray-900">Warning Signs To Watch For</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                "Buying large inventory before checking demand.",
                "Setting prices without calculating all costs.",
                "Borrowing heavily before testing the business model.",
                "Ignoring customer complaints or delivery problems.",
                "Depending entirely on one customer or platform.",
                "Treating every online business opportunity as genuine.",
              ].map((item) => (
                <div key={item} className="flex gap-2 rounded-xl bg-red-50 p-3 text-sm leading-6 text-gray-700">
                  <AlertTriangle size={17} className="mt-0.5 shrink-0 text-red-600" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>
<AdSlot />
        {/* First 30 Days */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Turn Understanding Into Action"
            title="A Practical Plan For Your"
            blueTitle="First 30 Days"
            description="You do not need to complete everything at once. Use the first month to understand your market, prepare a small offer and test whether your business has real customer potential."
            id="first-30-days"
          />

          <div className="relative space-y-4">
            {firstMonth.map((week) => (
              <div key={week.period} className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-5 md:grid-cols-[150px_1fr] md:p-6">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-2 text-sm font-bold text-blue-700">
                    <week.icon size={16} />
                    {week.period}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{week.title}</h3>
                  <ul className="mt-3 space-y-2">
                    {week.tasks.map((task) => (
                      <li key={task} className="flex items-start gap-2 text-sm leading-6 text-gray-600">
                        <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-green-600" />
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 rounded-2xl border border-green-200 bg-green-50 p-5">
            <h3 className="font-bold text-green-900">What Should You Have After 30 Days?</h3>
            <p className="mt-2 text-sm leading-7 text-green-900">
              Ideally, you should have a clearly defined offer, some understanding of customer demand, a basic cost calculation, a way to accept orders and feedback from real potential customers. You may or may not have consistent sales yet. The purpose of this first month is to make a better-informed decision about the next step.
            </p>
          </div>
        </section>

        {/* Final Non-Interactive Visualization */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Imagine Your First Business Decision"
            title="From A Home Kitchen To A"
            blueTitle="Small Food Business"
            description="Consider a practical situation. You enjoy preparing homemade snacks, and people around you occasionally ask whether they can order them."
          />

          <div className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-5 md:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-gray-900">A Hypothetical Starting Journey</p>
                <p className="mt-1 text-xs text-gray-500">One possible way to test a home-based business</p>
              </div>
              <div className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-blue-700">
                Small Start
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {[
                { day: "Step 1", title: "Notice Demand", desc: "People ask about ordering your homemade snacks.", icon: Lightbulb, color: "bg-yellow-100 text-yellow-700" },
                { day: "Step 2", title: "Test Interest", desc: "You ask nearby customers about their preferences and budget.", icon: Users, color: "bg-blue-100 text-blue-700" },
                { day: "Step 3", title: "Prepare Samples", desc: "You make a small batch and calculate its actual cost.", icon: Utensils, color: "bg-orange-100 text-orange-700" },
                { day: "Step 4", title: "Accept Orders", desc: "You take a limited number of paid orders and deliver them.", icon: ShoppingBag, color: "bg-green-100 text-green-700" },
                { day: "Step 5", title: "Improve", desc: "You use feedback to improve quality, pricing and delivery.", icon: TrendingUp, color: "bg-purple-100 text-purple-700" },
              ].map((step, index) => (
                <div key={step.day} className="relative rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${step.color}`}>
                    <step.icon size={22} />
                  </div>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-blue-600">{step.day}</p>
                  <h3 className="mt-1 font-bold text-gray-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{step.desc}</p>
                  {index < 4 && (
                    <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white text-blue-600 lg:block" size={22} />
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
                    You did not begin by renting a shop, purchasing large quantities of stock or spending heavily on advertising. You began by identifying demand, testing a small offer, understanding costs and serving actual customers. That is how a manageable experiment can become the foundation of a real business.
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
              <Home size={25} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-950">
                Start Small, Understand Customers, Build Carefully
              </h2>
              <p className="mt-4 text-base leading-8 text-gray-700">
                Starting a business from home can make entrepreneurship more accessible because you may be able to use existing space, skills and resources. But a sustainable business still requires customer demand, sensible pricing, reliable delivery, financial discipline and patience.
              </p>
              <p className="mt-3 text-base leading-8 text-gray-700">
                Instead of searching for an idea that promises quick income, look for a problem you can solve, test your offer with real customers and improve your business through experience. Your first objective should be to prove that the business can serve customers and cover its costs. Growth can come after that foundation is established.
              </p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
