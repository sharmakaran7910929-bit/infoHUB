
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  Calculator,
  ChartNoAxesCombined,
  CheckCircle2,
  CircleDollarSign,
  ClipboardCheck,
  FileCheck2,
  Lightbulb,
  MapPin,
  Package,
  Search,
  ShoppingBag,
  Store,
  Target,
  TrendingUp,
  Users,
  Wallet,
  AlertTriangle,
  Scale,
  Handshake,
  RefreshCw,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "How to Start a Business | Ideas, Planning, Costs & First Customers | PriceTag HUB",
  description:
    "Learn how to start a business step by step in India. Understand business ideas, customer research, startup costs, business plans, registrations, pricing, marketing and practical examples.",
};

const sections = [
  { id: "business-meaning", label: "What Starting A Business Really Means" },
  { id: "find-idea", label: "Find A Business Idea" },
  { id: "market-research", label: "Check Whether People Will Buy" },
  { id: "business-model", label: "Choose How You Will Earn" },
  { id: "business-plan", label: "Build A Practical Business Plan" },
  { id: "capital", label: "Calculate Your Startup Capital" },
  { id: "legal", label: "Registrations And Legal Basics" },
  { id: "launch", label: "Prepare And Launch" },
  { id: "manage", label: "Manage The First Months" },
  { id: "mistakes", label: "Common Mistakes And Reality" },
  { id: "bookstore-example", label: "A ₹1,00,000 Bookstore Example" },
];

const journey = [
  {
    number: "01",
    title: "Find A Need",
    description: "Identify a problem, demand or customer requirement.",
    icon: Search,
    color: "blue",
  },
  {
    number: "02",
    title: "Test The Idea",
    description: "Speak to potential customers and check real demand.",
    icon: Users,
    color: "cyan",
  },
  {
    number: "03",
    title: "Plan The Numbers",
    description: "Estimate costs, prices, sales and working capital.",
    icon: Calculator,
    color: "indigo",
  },
  {
    number: "04",
    title: "Set Up Properly",
    description: "Arrange suppliers, premises, records and required compliance.",
    icon: ClipboardCheck,
    color: "violet",
  },
  {
    number: "05",
    title: "Start Small",
    description: "Open, serve customers and learn from actual transactions.",
    icon: Store,
    color: "emerald",
  },
];

const budget = [
  {
    label: "Initial Book Stock",
    amount: "₹55,000",
    width: "55%",
    color: "bg-blue-600",
  },
  {
    label: "Shop Deposit And Initial Rent",
    amount: "₹15,000",
    width: "15%",
    color: "bg-cyan-500",
  },
  {
    label: "Shelves And Signboard",
    amount: "₹10,000",
    width: "10%",
    color: "bg-indigo-500",
  },
  {
    label: "Billing And Packing",
    amount: "₹5,000",
    width: "5%",
    color: "bg-violet-500",
  },
  {
    label: "Opening Promotion",
    amount: "₹5,000",
    width: "5%",
    color: "bg-amber-500",
  },
  {
    label: "Emergency Reserve",
    amount: "₹10,000",
    width: "10%",
    color: "bg-emerald-500",
  },
];

const mistakes = [
  {
    title: "Choosing An Idea Only Because It Looks Profitable",
    detail:
      "A business may look attractive from outside, but its actual demand, competition and operating costs can be very different.",
  },
  {
    title: "Spending All The Money Before Opening",
    detail:
      "A business needs cash after launch too. Rent, replenishment, electricity, transport and slow sales can quickly create pressure.",
  },
  {
    title: "Confusing Sales With Profit",
    detail:
      "Money received from customers is revenue. The amount left after the cost of goods, expenses and other obligations is what matters.",
  },
  {
    title: "Buying Too Much Inventory",
    detail:
      "Unsold products lock up capital. Start with a focused selection and expand according to what customers actually purchase.",
  },
  {
    title: "Ignoring Customer Feedback",
    detail:
      "Customers may want different products, prices, sizes or services than the owner originally expected. Their buying behaviour is useful evidence.",
  },
];

export default function HowToStartABusinessPage() {
  return (
    <main className="bg-white text-slate-800">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 px-5 py-10 sm:px-9 sm:py-12">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-cyan-200/30 blur-3xl" />

          <div className="relative grid items-center gap-10 md:grid-cols-[1.35fr_0.65fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm text-blue-700">
                <BriefcaseBusiness size={16} />
                Business Fundamentals
              </div>

              <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                How To Start A{" "}
                <span className="text-blue-700">Business</span>
                <span className="mt-2 block text-xl font-bold leading-snug text-slate-700 sm:text-2xl">
                  From An Idea To Your First Paying Customer
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Starting a business is not simply about opening a shop,
                purchasing products or creating a company. It is about finding
                something people need, offering it at a workable price and
                building a system that can keep serving customers without
                running out of money.
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-sm text-slate-600">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 shadow-sm">
                  <Target size={16} className="text-blue-600" />
                  Find A Real Need
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 shadow-sm">
                  <Calculator size={16} className="text-blue-600" />
                  Plan Your Money
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 shadow-sm">
                  <Store size={16} className="text-blue-600" />
                  Start And Improve
                </span>
              </div>
            </div>

            {/* Hero visual */}
            <div className="mx-auto w-full max-w-sm">
              <div className="rounded-3xl border border-white bg-white/80 p-5 shadow-xl shadow-blue-900/5 backdrop-blur">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-700">
                    The Business Journey
                  </span>
                  <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-bold text-blue-700">
                    5 Stages
                  </span>
                </div>

                <div className="space-y-3">
                  {journey.map((item, index) => {
                    const Icon = item.icon;
                    const colors = {
                      blue: "bg-blue-100 text-blue-700",
                      cyan: "bg-cyan-100 text-cyan-700",
                      indigo: "bg-indigo-100 text-indigo-700",
                      violet: "bg-violet-100 text-violet-700",
                      emerald: "bg-emerald-100 text-emerald-700",
                    };

                    return (
                      <div key={item.number}>
                        <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${colors[item.color]}`}
                          >
                            <Icon size={20} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-bold text-slate-800">
                              {item.title}
                            </div>
                            <div className="mt-0.5 text-xs leading-5 text-slate-500">
                              {item.description}
                            </div>
                          </div>
                          <span className="text-xs font-bold text-slate-300">
                            {item.number}
                          </span>
                        </div>
                        {index !== journey.length - 1 && (
                          <div className="ml-8 h-3 border-l-2 border-dashed border-blue-200" />
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 rounded-xl bg-blue-50 p-3 text-center text-sm font-bold text-blue-800">
                  A Business Is Built Step By Step
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* On-page learning guide */}
        <section className="mt-8 hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:block">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <BookOpen size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                What You Will Understand
              </h2>
              <p className="text-sm text-slate-500">
                Use this guide to move directly to any part of the topic.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-3">
            {sections.map((section, index) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="group flex items-start gap-2 text-sm text-slate-600 transition hover:text-blue-700"
              >
                <span className="mt-0.5 text-xs font-bold text-blue-500">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="border-b border-transparent pb-0.5 group-hover:border-blue-300">
                  {section.label}
                </span>
                <ArrowUpRight
                  size={14}
                  className="mt-0.5 shrink-0 opacity-0 transition group-hover:opacity-100"
                />
              </a>
            ))}
          </div>
        </section>

        {/* Introduction */}
        <section id="business-meaning" className="scroll-mt-8 py-12">
          <div className="max-w-4xl">
            <div className="mb-3 text-sm font-bold uppercase tracking-wider text-blue-700">
              Start With The Right Understanding
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              What Starting A Business Really Means
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Imagine that people in your neighbourhood regularly need school
              books, notebooks and stationery. They currently travel a long
              distance to buy them. You notice this inconvenience and consider
              opening a small bookstore nearby.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              That observation may become a business opportunity. But the
              opportunity alone is not a business. You still need to understand
              what people will buy, how much they will pay, where you will
              purchase stock, what the shop will cost to operate and how you
              will handle slow sales.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
                <Lightbulb className="mb-3 text-blue-700" size={23} />
                <h3 className="font-bold text-slate-900">An Idea</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Something you believe customers may need.
                </p>
              </div>
              <div className="rounded-2xl border border-cyan-100 bg-cyan-50 p-4">
                <Users className="mb-3 text-cyan-700" size={23} />
                <h3 className="font-bold text-slate-900">A Customer</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  A person willing to pay for your offer.
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
                <TrendingUp className="mb-3 text-emerald-700" size={23} />
                <h3 className="font-bold text-slate-900">A Working Business</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  A system that serves customers and manages money sustainably.
                </p>
              </div>
            </div>
          </div>
        </section>
<AdSlot />
        {/* Find an idea */}
        <section
          id="find-idea"
          className="scroll-mt-8 border-t border-slate-100 py-12"
        >
          <div className="max-w-4xl">
            <div className="mb-3 text-sm font-bold uppercase tracking-wider text-blue-700">
              Step 01
            </div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Find A Business Idea That Solves A Real Need
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              A useful business idea often starts with an everyday observation:
              something is difficult to find, takes too much time, costs too
              much, is inconvenient or is not available in a particular area.
              Instead of asking only, "What business should I start?", ask,
              "What problem can I solve for a specific group of people?"
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Store size={22} />
                </div>
                <h3 className="font-bold text-slate-900">
                  Local Customer Needs
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  A neighbourhood may need a reliable repair shop, a tailoring
                  service, a stationery store or a fresh-food outlet.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                  <Package size={22} />
                </div>
                <h3 className="font-bold text-slate-900">
                  Product And Supply Gaps
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Customers may struggle to find a particular product,
                  dependable quality, convenient delivery or suitable sizes.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                  <Handshake size={22} />
                </div>
                <h3 className="font-bold text-slate-900">
                  Skills You Can Offer
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Cooking, repairing, designing, teaching, manufacturing or
                  other practical skills can become the foundation of a
                  service-based business.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <MapPin size={22} />
                </div>
                <h3 className="font-bold text-slate-900">
                  Location-Based Opportunities
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  A market near schools, offices, residential areas or transport
                  points may have different customer requirements.
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border-l-4 border-blue-500 bg-blue-50 p-5">
              <p className="font-bold text-slate-900">A Practical Test</p>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                Can you describe the customer, the problem and the reason that
                customer might choose your business? If these are unclear, the
                idea needs more investigation before you invest money.
              </p>
            </div>
          </div>
        </section>

        {/* Market research */}
        <section
          id="market-research"
          className="scroll-mt-8 border-t border-slate-100 py-12"
        >
          <div className="max-w-4xl">
            <div className="mb-3 text-sm font-bold uppercase tracking-wider text-blue-700">
              Step 02
            </div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Check Whether People Will Actually Buy
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              An idea can sound excellent to its owner and still fail to attract
              customers. Market research helps you understand the people you
              want to serve before you commit a large amount of money.
            </p>

            <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200">
              <div className="grid grid-cols-1 sm:grid-cols-3">
                <div className="bg-blue-50 p-5">
                  <Users size={24} className="text-blue-700" />
                  <h3 className="mt-3 font-bold text-slate-900">
                    Understand Customers
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Who will buy? What do they need? How often do they purchase?
                  </p>
                </div>
                <div className="border-y border-slate-200 bg-cyan-50 p-5 sm:border-x sm:border-y-0">
                  <Search size={24} className="text-cyan-700" />
                  <h3 className="mt-3 font-bold text-slate-900">
                    Study Competitors
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    What do nearby businesses sell? What are their prices and
                    customer strengths?
                  </p>
                </div>
                <div className="bg-violet-50 p-5">
                  <CircleDollarSign size={24} className="text-violet-700" />
                  <h3 className="mt-3 font-bold text-slate-900">
                    Check Willingness To Pay
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Will customers pay enough to cover your costs and leave a
                    sustainable margin?
                  </p>
                </div>
              </div>
            </div>

            <h3 className="mt-8 text-lg font-bold text-slate-900">
              How To Research A Bookstore Location
            </h3>
            <ul className="mt-4 space-y-3">
              {[
                "Visit the area at different times and observe how many potential customers pass by.",
                "Talk to parents, students, teachers and nearby residents about what they regularly purchase.",
                "Check the range and prices offered by existing book and stationery shops.",
                "Ask suppliers about wholesale prices, minimum order quantities, replacement policies and delivery charges.",
                "Look for seasonal demand, such as school reopening periods, examinations and admission cycles.",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-slate-600">
                  <CheckCircle2
                    size={18}
                    className="mt-1 shrink-0 text-emerald-600"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl bg-amber-50 p-5">
              <div className="flex items-start gap-3">
                <AlertTriangle
                  size={21}
                  className="mt-0.5 shrink-0 text-amber-700"
                />
                <div>
                  <h3 className="font-bold text-slate-900">
                    Do Not Treat Opinions As Confirmed Demand
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    Someone saying "Your shop is a good idea" is not the same as
                    that person buying from you. Actual purchases, advance
                    orders, repeat customers and observed buying patterns provide
                    stronger evidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Business model */}
        <section
          id="business-model"
          className="scroll-mt-8 border-t border-slate-100 py-12"
        >
          <div className="max-w-4xl">
            <div className="mb-3 text-sm font-bold uppercase tracking-wider text-blue-700">
              Step 03
            </div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Decide How Your Business Will Earn Money
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              A business model explains how a business creates value for
              customers and receives money in return. Two businesses may sell
              similar products but operate differently because their customers,
              costs and methods of selling are different.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                <ShoppingBag size={25} className="text-blue-700" />
                <h3 className="mt-3 font-bold text-slate-900">
                  Retail Business
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Purchase products from wholesalers or manufacturers and sell
                  them to customers. Examples include bookstores, grocery
                  shops and clothing stores.
                </p>
              </div>
              <div className="rounded-2xl border border-cyan-100 bg-white p-5 shadow-sm">
                <Handshake size={25} className="text-cyan-700" />
                <h3 className="mt-3 font-bold text-slate-900">
                  Service Business
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Earn by providing a service or using a skill. Examples include
                  repair work, tailoring, tutoring and maintenance.
                </p>
              </div>
              <div className="rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
                <Building2 size={25} className="text-violet-700" />
                <h3 className="mt-3 font-bold text-slate-900">
                  Manufacturing Business
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Convert raw materials or components into finished products,
                  such as furniture, packaged foods or garments.
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
                <RefreshCw size={25} className="text-emerald-700" />
                <h3 className="mt-3 font-bold text-slate-900">
                  Subscription Or Repeat-Service Model
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Customers pay at regular intervals for continued access,
                  delivery or service, where the offer is suitable for recurring
                  use.
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="font-bold text-slate-900">
                Example: One Bookstore, Different Ways To Earn
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                A bookstore may earn from individual book sales, notebooks,
                stationery, school supply bundles and special orders. These are
                different revenue sources within the same retail business.
              </p>
            </div>
          </div>
        </section>

        {/* Business plan */}
        <section
          id="business-plan"
          className="scroll-mt-8 border-t border-slate-100 py-12"
        >
          <div className="max-w-4xl">
            <div className="mb-3 text-sm font-bold uppercase tracking-wider text-blue-700">
              Step 04
            </div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Build A Business Plan You Can Actually Use
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              A business plan does not have to be a complicated document. For a
              small business, it can begin as a clear written explanation of
              what you will sell, who will buy it, how you will operate and how
              much money you need.
            </p>

            <div className="mt-7 space-y-3">
              {[
                {
                  title: "The Offer",
                  detail: "What products or services will you provide?",
                  icon: Package,
                },
                {
                  title: "The Customer",
                  detail: "Who is most likely to purchase from you?",
                  icon: Users,
                },
                {
                  title: "The Location And Sales Method",
                  detail: "Where and how will customers find and purchase your offer?",
                  icon: MapPin,
                },
                {
                  title: "The Supplier Or Delivery Process",
                  detail: "How will you obtain products or deliver the service?",
                  icon: TruckIcon,
                },
                {
                  title: "The Financial Estimate",
                  detail: "What are your startup costs, monthly expenses, prices and expected sales?",
                  icon: Calculator,
                },
                {
                  title: "The Risk Plan",
                  detail: "What will you do if sales are lower than expected or costs increase?",
                  icon: Scale,
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Icon size={21} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-blue-600">
                        PLAN ELEMENT {index + 1}
                      </div>
                      <h3 className="mt-1 font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5">
              <h3 className="font-bold text-slate-900">
                Make Your Plan Measurable
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                Instead of writing "The shop will attract many customers",
                write a testable target such as "Speak with 30 nearby families,
                identify the 20 most requested products and estimate the monthly
                sales needed to cover fixed expenses." A measurable plan helps
                you compare expectations with actual results.
              </p>
            </div>
          </div>
        </section>
<AdSlot />
        {/* Capital */}
        <section
          id="capital"
          className="scroll-mt-8 border-t border-slate-100 py-12"
        >
          <div className="max-w-4xl">
            <div className="mb-3 text-sm font-bold uppercase tracking-wider text-blue-700">
              Step 05
            </div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Calculate How Much Capital You Really Need
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Startup capital is the money required to prepare and begin
              operating a business. It may cover equipment, stock, rent,
              deposits, registrations, transport, packaging and other initial
              expenses. But opening costs are only part of the requirement.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              You also need working capital: money available to pay regular
              expenses and continue operating while sales are developing.
              Without it, a business can struggle even when customers are
              interested in its products.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
                <Wallet size={25} className="text-blue-700" />
                <h3 className="mt-3 font-bold text-slate-900">
                  Startup Capital
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Money used to get the business ready: initial stock, setup,
                  equipment, deposit and launch costs.
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
                <RefreshCw size={25} className="text-emerald-700" />
                <h3 className="mt-3 font-bold text-slate-900">
                  Working Capital
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Money that keeps daily operations moving: replenishment,
                  bills, transport, wages and other recurring costs.
                </p>
              </div>
            </div>

            <h3 className="mt-8 text-lg font-bold text-slate-900">
              Identify Your Main Financial Requirements
            </h3>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              {[
                ["One-Time Setup", "Shelves, furniture, equipment and signboard"],
                ["Premises", "Rent, security deposit and basic preparation"],
                ["Inventory Or Materials", "Products to sell or materials to produce"],
                ["Monthly Expenses", "Electricity, wages, transport and recurring bills"],
                ["Cash Reserve", "Money for unexpected costs and slower sales"],
              ].map(([title, detail], index) => (
                <div
                  key={title}
                  className={`flex flex-col gap-1 p-4 sm:flex-row sm:items-center sm:justify-between ${
                    index !== 4 ? "border-b border-slate-100" : ""
                  }`}
                >
                  <span className="font-bold text-slate-800">{title}</span>
                  <span className="text-sm leading-6 text-slate-500 sm:max-w-md sm:text-right">
                    {detail}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <div className="flex gap-3">
                <AlertTriangle
                  size={21}
                  className="mt-0.5 shrink-0 text-amber-700"
                />
                <div>
                  <h3 className="font-bold text-slate-900">
                    Do Not Spend Every Rupee On Opening Day
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    A shop that looks complete but has no cash left to reorder
                    fast-selling products may lose customers. Keep a reserve
                    based on your expected expenses and the time it may take for
                    sales to become consistent.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Legal basics */}
        <section
          id="legal"
          className="scroll-mt-8 border-t border-slate-100 py-12"
        >
          <div className="max-w-4xl">
            <div className="mb-3 text-sm font-bold uppercase tracking-wider text-blue-700">
              Step 06
            </div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Understand Registrations And Legal Requirements
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Legal requirements depend on the type of business, its ownership,
              location, activities, employees and turnover. A small retail shop
              does not necessarily follow the same compliance process as a
              factory, restaurant or professional service.
            </p>

            <div className="mt-7 space-y-4">
              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="flex items-start gap-3">
                  <Scale size={23} className="mt-1 shrink-0 text-blue-700" />
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Choose An Appropriate Business Structure
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      A person starting alone may consider a sole
                      proprietorship. Two or more people may consider a
                      partnership or LLP, while a company structure may suit
                      businesses with different ownership, liability or growth
                      requirements. Each structure has different legal,
                      compliance and tax implications.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="flex items-start gap-3">
                  <FileCheck2 size={23} className="mt-1 shrink-0 text-cyan-700" />
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Check Local Permissions And Business-Specific Licences
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Depending on the location and activity, you may need
                      municipal or local trade permissions, Shops and
                      Establishments compliance, fire or building approvals,
                      professional registrations or sector-specific licences.
                      Check with the relevant local authority before opening.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="flex items-start gap-3">
                  <Calculator size={23} className="mt-1 shrink-0 text-violet-700" />
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Understand GST Applicability
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      GST registration depends on aggregate turnover, the type
                      of supply, the State and certain compulsory-registration
                      conditions. The commonly applicable threshold for
                      exclusive suppliers of goods in many States is ₹40 lakh,
                      while services and mixed supplies can have different
                      thresholds. Exceptions apply, so do not decide only from
                      your expected sales figure.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="flex items-start gap-3">
                  <Building2 size={23} className="mt-1 shrink-0 text-emerald-700" />
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Consider Udyam Registration If Eligible
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Udyam is the Government of India's MSME registration
                      system. The official portal describes registration as
                      free, online and paperless. It is not a business licence,
                      loan approval or guarantee of government benefits.
                      Eligibility and the information required should be
                      checked on the official portal.
                    </p>
                    <a
                      href="https://udyamregistration.gov.in/"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900"
                    >
                      Official Udyam Registration Portal
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="flex items-start gap-3">
                  <ClipboardCheck
                    size={23}
                    className="mt-1 shrink-0 text-amber-700"
                  />
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Maintain Business Records
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Keep invoices, purchase records, sales entries, expense
                      details, bank transactions and applicable tax records.
                      Good records help you understand the actual financial
                      condition of the business and support compliance.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-slate-900 p-5 text-white">
              <div className="flex items-start gap-3">
                <AlertTriangle
                  size={21}
                  className="mt-0.5 shrink-0 text-amber-300"
                />
                <div>
                  <h3 className="font-bold">Important Legal Reality</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    Do not assume that every business needs every registration,
                    or that one registration covers all legal requirements.
                    Check the rules for your specific activity and location with
                    the relevant government authority or a qualified
                    professional before starting operations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Launch */}
        <section
          id="launch"
          className="scroll-mt-8 border-t border-slate-100 py-12"
        >
          <div className="max-w-4xl">
            <div className="mb-3 text-sm font-bold uppercase tracking-wider text-blue-700">
              Step 07
            </div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Prepare The Business And Welcome Your First Customers
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Once the idea, demand, finances and necessary compliance have been
              checked, the next task is to prepare the actual operation. Avoid
              making the launch unnecessarily large. A controlled opening can
              help you discover practical problems before expanding.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Package size={21} />
                </div>
                <h3 className="font-bold text-slate-900">
                  Arrange Products And Suppliers
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Confirm availability, quality, delivery time, payment terms
                  and replacement conditions before depending on a supplier.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                  <Store size={21} />
                </div>
                <h3 className="font-bold text-slate-900">
                  Prepare The Place Of Business
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Organise equipment, display, storage, cleanliness, customer
                  access and a practical daily operating routine.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                  <Calculator size={21} />
                </div>
                <h3 className="font-bold text-slate-900">
                  Set Prices And Billing
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Understand purchase cost, operating expenses, margins and
                  applicable taxes. Make sure customers receive clear bills
                  where required.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <Users size={21} />
                </div>
                <h3 className="font-bold text-slate-900">
                  Tell People You Are Open
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Use suitable local promotion, clear signage, word of mouth and
                  customer referrals to help people discover the business.
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
              <h3 className="font-bold text-slate-900">
                Your First Customer Is A Learning Opportunity
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                Notice what the customer asks for, what they compare, what they
                purchase and what they cannot find. This information can help
                you improve the offer instead of relying only on assumptions.
              </p>
            </div>
          </div>
        </section>

        {/* Management */}
        <section
          id="manage"
          className="scroll-mt-8 border-t border-slate-100 py-12"
        >
          <div className="max-w-4xl">
            <div className="mb-3 text-sm font-bold uppercase tracking-wider text-blue-700">
              Step 08
            </div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Manage The Business After Opening
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Opening a business is a beginning, not the finish line. The first
              months reveal whether your assumptions match customer behaviour
              and actual operating costs. Regularly review the business rather
              than waiting until cash becomes a problem.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-blue-50 p-5">
                <ChartNoAxesCombined size={24} className="text-blue-700" />
                <h3 className="mt-3 font-bold text-slate-900">
                  Track Sales
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Record daily sales, popular products, slow-moving items and
                  repeat purchases.
                </p>
              </div>
              <div className="rounded-2xl bg-cyan-50 p-5">
                <Wallet size={24} className="text-cyan-700" />
                <h3 className="mt-3 font-bold text-slate-900">
                  Watch Cash Flow
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Monitor when money comes in and when payments for stock, rent,
                  wages and bills are due.
                </p>
              </div>
              <div className="rounded-2xl bg-violet-50 p-5">
                <RefreshCw size={24} className="text-violet-700" />
                <h3 className="mt-3 font-bold text-slate-900">
                  Improve Your Offer
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Adjust product selection, service quality, pricing or
                  availability based on real customer behaviour.
                </p>
              </div>
              <div className="rounded-2xl bg-emerald-50 p-5">
                <TrendingUp size={24} className="text-emerald-700" />
                <h3 className="mt-3 font-bold text-slate-900">
                  Expand Carefully
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Consider new products, additional staff or a larger location
                  only when the finances and demand support the decision.
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 p-5">
              <h3 className="font-bold text-slate-900">
                Understand The Difference Between Revenue And Profit
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Suppose a shop sells ₹50,000 worth of products in a month. That
                ₹50,000 is revenue, not automatically profit. The shop must
                account for the purchase cost of sold products, rent, bills,
                wages, transport and other applicable expenses. The remaining
                amount is the starting point for understanding operating
                profitability, subject to the full accounting treatment.
              </p>
            </div>
          </div>
        </section>

        {/* Mistakes */}
        <section
          id="mistakes"
          className="scroll-mt-8 border-t border-slate-100 py-12"
        >
          <div className="max-w-4xl">
            <div className="mb-3 text-sm font-bold uppercase tracking-wider text-blue-700">
              Reality Check
            </div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Common Mistakes That Can Put A New Business Under Pressure
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              A business can fail even when the owner works hard. Poor demand,
              weak cost control, unsuitable pricing and insufficient cash can
              create problems that effort alone cannot solve.
            </p>

            <div className="mt-7 space-y-3">
              {mistakes.map((item, index) => (
                <div
                  key={item.title}
                  className="flex gap-4 rounded-2xl border border-slate-200 p-4 sm:p-5"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-sm font-bold text-rose-700">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-rose-100 bg-rose-50 p-5">
              <h3 className="font-bold text-slate-900">
                A Business Is Not Guaranteed To Succeed
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                Even after research and planning, customer demand can change,
                competitors can reduce prices, suppliers can increase costs and
                unexpected expenses can occur. Planning reduces avoidable risks;
                it does not remove uncertainty or guarantee income.
              </p>
            </div>
          </div>
        </section>
<AdSlot />
        {/* Final bookstore visualization */}
        <section
          id="bookstore-example"
          className="scroll-mt-8 border-t border-slate-100 py-12"
        >
          <div className="max-w-4xl">
            <div className="mb-3 text-sm font-bold uppercase tracking-wider text-blue-700">
              See The Process In A Real Situation
            </div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Imagine Starting A Bookstore With ₹1,00,000
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Imagine you have saved ₹1,00,000 and want to open a small
              neighbourhood bookstore. You have identified a location near
              residential areas and schools. Instead of spending the entire
              amount immediately, you divide the capital and make decisions
              based on what you learn.
            </p>

            {/* Capital allocation visual */}
            <div className="mt-7 rounded-3xl border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-5 sm:p-7">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="text-sm text-slate-500">
                    Available Starting Capital
                  </div>
                  <div className="mt-1 text-3xl font-bold text-slate-950 sm:text-4xl">
                    ₹1,00,000
                  </div>
                </div>
                <div className="inline-flex w-fit items-center gap-2 rounded-full bg-blue-100 px-3 py-1.5 text-xs font-bold text-blue-800">
                  <Wallet size={14} />
                  Illustrative Budget
                </div>
              </div>

              <div className="mt-6 flex h-5 w-full overflow-hidden rounded-full bg-slate-200">
                {budget.map((item) => (
                  <div
                    key={item.label}
                    className={`${item.color} h-full`}
                    style={{ width: item.width }}
                    title={`${item.label}: ${item.amount}`}
                  />
                ))}
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {budget.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white bg-white/90 p-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`h-3 w-3 shrink-0 rounded-full ${item.color}`}
                      />
                      <span className="text-sm text-slate-600">
                        {item.label}
                      </span>
                    </div>
                    <span className="shrink-0 text-sm font-bold text-slate-900">
                      {item.amount}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-blue-100 pt-4">
                <span className="text-sm font-bold text-slate-700">
                  Total Allocated
                </span>
                <span className="text-lg font-bold text-blue-800">
                  ₹1,00,000
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-500">
              This is an illustrative allocation, not a market quotation or
              recommended fixed budget. Actual rent, deposits, stock prices,
              furniture and local costs can differ significantly. If the
              location requires a larger deposit, reduce the initial scale or
              reconsider the premises rather than automatically using the
              emergency reserve.
            </p>

            {/* Scenario steps */}
            <h3 className="mt-9 text-xl font-bold text-slate-900">
              What Would You Do In Different Situations?
            </h3>

            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Search size={21} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wide text-blue-700">
                      Situation 01 · Before Opening
                    </div>
                    <h4 className="mt-1 font-bold text-slate-900">
                      You Discover That Two Bookstores Already Operate Nearby
                    </h4>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      You do not immediately abandon the idea or copy their
                      product range. You visit both shops, compare their
                      strengths and speak with potential customers. You learn
                      that one shop focuses on textbooks while the other has
                      limited stationery. You consider whether a focused
                      combination of school supplies, notebooks and selected
                      books can serve a genuine unmet need.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                    <Package size={21} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wide text-cyan-700">
                      Situation 02 · Choosing Stock
                    </div>
                    <h4 className="mt-1 font-bold text-slate-900">
                      A Supplier Offers A Large Discount On Bulk Purchases
                    </h4>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      You calculate how much cash would become locked in that
                      stock. If customers have not shown enough demand, you
                      negotiate a smaller order or purchase a limited selection
                      first. A discount is useful only when the products can
                      reasonably be sold.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <Wallet size={21} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wide text-amber-700">
                      Situation 03 · First Month
                    </div>
                    <h4 className="mt-1 font-bold text-slate-900">
                      Sales Are Lower Than You Expected
                    </h4>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      You avoid immediately spending the remaining reserve on
                      advertising or new inventory. First, you check daily sales,
                      customer visits, missing products, pricing and nearby
                      competition. You may change shop timings, improve product
                      visibility or speak with local families to understand the
                      reason for weak sales.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <TrendingUp size={21} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                      Situation 04 · After Learning
                    </div>
                    <h4 className="mt-1 font-bold text-slate-900">
                      Customers Frequently Ask For A Particular Category
                    </h4>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      You record those requests and check supplier prices and
                      likely margins. If the demand is consistent and the
                      purchase makes financial sense, you add that category in a
                      controlled quantity. Expansion follows evidence rather
                      than excitement.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Final lesson */}
            <div className="mt-7 overflow-hidden rounded-3xl bg-slate-950 p-6 text-white sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300">
                  <Store size={23} />
                </div>
                <div className="text-sm font-bold text-blue-300">
                  The Real Meaning Of Starting A Business
                </div>
              </div>
              <p className="mt-5 text-lg font-bold leading-8 sm:text-xl">
                You do not build a successful bookstore simply by spending
                ₹1,00,000 and opening its doors. You build it by understanding
                customers, controlling costs, choosing stock carefully,
                managing cash and improving decisions as real information
                arrives.
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                The same thinking applies to a tailoring shop, repair workshop,
                food business, manufacturing unit or service company. The
                product may change, but the need to understand customers,
                finances and operations remains.
              </p>
            </div>
          </div>
        </section>

        {/* Sources */}
        <section className="border-t border-slate-100 py-10">
          <div className="max-w-4xl">
            <h2 className="text-xl font-bold text-slate-900">
              Official Resources For Starting A Business In India
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Use official sources to verify the latest rules and registration
              requirements for your business. Requirements can change and may
              vary by State, activity and business structure.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <a
                href="https://udyamregistration.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
              >
                <div>
                  <div className="font-bold text-slate-800">
                    Udyam Registration
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    Ministry Of MSME
                  </div>
                </div>
                <ArrowUpRight size={18} className="shrink-0 text-blue-700" />
              </a>
              <a
                href="https://www.gst.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
              >
                <div>
                  <div className="font-bold text-slate-800">GST Portal</div>
                  <div className="mt-1 text-xs text-slate-500">
                    GST Registration And Services
                  </div>
                </div>
                <ArrowUpRight size={18} className="shrink-0 text-blue-700" />
              </a>
              <a
                href="https://www.mca.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
              >
                <div>
                  <div className="font-bold text-slate-800">
                    Ministry Of Corporate Affairs
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    Company And LLP Information
                  </div>
                </div>
                <ArrowUpRight size={18} className="shrink-0 text-blue-700" />
              </a>
              <a
                href="https://www.nsws.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
              >
                <div>
                  <div className="font-bold text-slate-800">
                    National Single Window System
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    Business Approvals And Guidance
                  </div>
                </div>
                <ArrowUpRight size={18} className="shrink-0 text-blue-700" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function TruckIcon({ size = 21, className = "" }) {
  return <Package size={size} className={className} />;
}
