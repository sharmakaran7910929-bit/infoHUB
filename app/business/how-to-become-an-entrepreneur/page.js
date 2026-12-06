
import Link from "next/link";
import {
  Lightbulb,
  Target,
  Brain,
  TrendingUp,
  Users,
  Wallet,
  Search,
  FlaskConical,
  ShieldCheck,
  Rocket,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  CircleDollarSign,
  Store,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  AlertTriangle,
  Handshake,
  RefreshCw,
  Compass,
  Eye,
  Clock,
  ShoppingBag,
  Layers3,
  CircleCheck,
  XCircle,
  Route,
  LightbulbIcon,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "How To Become An Entrepreneur: From Idea To Business | PriceTag HUB",
  description:
    "Learn how to become an entrepreneur, validate business ideas, understand customers, manage money, build a business model, find customers, and grow a sustainable business.",
};

const learningTopics = [
  { id: "meaning", label: "What Entrepreneurship Really Means", icon: Lightbulb },
  { id: "mindset", label: "The Entrepreneurial Mindset", icon: Brain },
  { id: "idea", label: "Finding A Business Idea", icon: Search },
  { id: "validation", label: "Testing Your Business Idea", icon: FlaskConical },
  { id: "customers", label: "Understanding Your Customers", icon: Users },
  { id: "business-model", label: "Building A Business Model", icon: Layers3 },
  { id: "money", label: "Managing Money And Risk", icon: Wallet },
  { id: "launch", label: "Starting And Finding Customers", icon: Rocket },
  { id: "reality", label: "The Reality Of Entrepreneurship", icon: ShieldCheck },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-7">
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold tracking-wide text-blue-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">
        {title}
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
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    purple: "bg-purple-50 text-purple-600",
    green: "bg-emerald-50 text-emerald-600",
    orange: "bg-orange-50 text-orange-600",
    pink: "bg-pink-50 text-pink-600",
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${colors[color]}`}
      >
        <Icon size={21} />
      </div>
      <h3 className="text-lg font-bold text-gray-900">{title}</h3>
      <div className="mt-2 text-sm leading-7 text-gray-600">{children}</div>
    </div>
  );
}

function ExampleBox({ title, children }) {
  return (
    <div className="my-6 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:p-6">
      <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-700">
        <Lightbulb size={17} />
        REAL-WORLD EXAMPLE
      </div>
      <h3 className="mb-2 text-lg font-bold text-gray-900">{title}</h3>
      <div className="text-sm leading-7 text-gray-700">{children}</div>
    </div>
  );
}

function RealityBox({ title, children }) {
  return (
    <div className="my-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
      <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-amber-800">
        <AlertTriangle size={17} />
        BUSINESS REALITY
      </div>
      <h3 className="mb-2 text-lg font-bold text-gray-900">{title}</h3>
      <div className="text-sm leading-7 text-gray-700">{children}</div>
    </div>
  );
}

export default function HowToBecomeAnEntrepreneurPage() {
  return (
    <main className="min-h-screen bg-white text-gray-800">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* HERO */}
        <section className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 p-6 sm:p-9 lg:p-11">
          <div className="grid items-center gap-9 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-blue-700">
                <BriefcaseBusiness size={15} />
                BUSINESS & ENTREPRENEURSHIP
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
                How To Become An{" "}
                <span className="text-blue-600">Entrepreneur</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-gray-700 sm:text-lg">
                Have you ever noticed a problem and thought, "Why doesn't
                someone build a better solution?" That thought could be the
                beginning of a business. But turning an idea into a successful
                business requires more than enthusiasm. It requires
                understanding people, solving real problems, managing money,
                testing assumptions, and learning from failure.
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600">
                Discover how ordinary people turn observations into business
                opportunities, take their first steps, find customers, and
                gradually build something valuable.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#meaning"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Start Learning <ArrowRight size={17} />
                </a>
                <a
                  href="#reality"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:border-blue-400"
                >
                  Understand The Reality
                </a>
              </div>
            </div>

            {/* HERO VISUAL */}
            <div className="relative mx-auto w-full max-w-sm">
              <div className="absolute inset-8 rounded-full bg-blue-300/30 blur-3xl" />

              <div className="relative rounded-3xl border border-white bg-white/80 p-5 shadow-lg shadow-blue-900/5 backdrop-blur">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-800">
                    From Idea To Business
                  </span>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    Growth Process
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-4 rounded-2xl border border-purple-100 bg-purple-50 p-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                      <Lightbulb size={23} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">An Idea</p>
                      <p className="text-xs text-gray-500">Notice an opportunity</p>
                    </div>
                    <ArrowUpRight className="ml-auto text-purple-500" size={19} />
                  </div>

                  <div className="flex justify-center">
                    <div className="h-5 w-px bg-gray-300" />
                  </div>

                  <div className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                      <Search size={23} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Validation</p>
                      <p className="text-xs text-gray-500">Understand real demand</p>
                    </div>
                    <ArrowUpRight className="ml-auto text-blue-500" size={19} />
                  </div>

                  <div className="flex justify-center">
                    <div className="h-5 w-px bg-gray-300" />
                  </div>

                  <div className="flex items-center gap-4 rounded-2xl border border-orange-100 bg-orange-50 p-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                      <Store size={23} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">First Customers</p>
                      <p className="text-xs text-gray-500">Deliver real value</p>
                    </div>
                    <ArrowUpRight className="ml-auto text-orange-500" size={19} />
                  </div>

                  <div className="flex justify-center">
                    <div className="h-5 w-px bg-gray-300" />
                  </div>

                  <div className="flex items-center gap-4 rounded-2xl border border-emerald-100 bg-emerald-50 p-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                      <TrendingUp size={23} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Sustainable Growth</p>
                      <p className="text-xs text-gray-500">Improve and expand</p>
                    </div>
                    <ArrowUpRight className="ml-auto text-emerald-500" size={19} />
                  </div>
                </div>

                <p className="mt-5 text-center text-xs leading-5 text-gray-500">
                  A business develops through learning, testing, and continuous improvement.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT YOU WILL UNDERSTAND */}
        <section className="mt-8 hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:block">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Compass size={21} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-950">
                What You Will Understand
              </h2>
              <p className="text-sm text-gray-500">
                A learning guide to help you navigate this topic.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {learningTopics.map((topic, index) => {
              const Icon = topic.icon;
              return (
                <a
                  key={topic.id}
                  href={`#${topic.id}`}
                  className="group flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3 transition hover:border-blue-200 hover:bg-blue-50"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm">
                    <Icon size={18} />
                  </span>
                  <span className="text-sm font-medium text-gray-700 transition group-hover:text-blue-700">
                    {index + 1}. {topic.label}
                  </span>
                  <ArrowUpRight className="ml-auto shrink-0 text-gray-400 group-hover:text-blue-600" size={16} />
                </a>
              );
            })}
          </div>
        </section>

        {/* SECTION 1 */}
        <section id="meaning" className="scroll-mt-8 pt-14">
          <SectionHeading
            eyebrow="01 — UNDERSTANDING THE CONCEPT"
            title="What Does It Really Mean To Be An Entrepreneur?"
            description="Entrepreneurship is not simply owning a company. It is the process of identifying an opportunity, organizing resources, accepting business risks, and creating value through a product or service."
          />

          <p className="text-base leading-8 text-gray-700">
            Imagine that people in your neighbourhood regularly struggle to
            find reliable home-repair services. You notice that customers have
            difficulty finding trustworthy workers, comparing prices, and
            getting work completed on time.
          </p>

          <p className="mt-4 text-base leading-8 text-gray-700">
            Instead of treating this as an ordinary inconvenience, you start
            thinking about a solution. Perhaps you could create a local service
            that connects customers with verified professionals. You research
            demand, contact service providers, test the idea, and eventually
            begin serving customers.
          </p>

          <p className="mt-4 text-base leading-8 text-gray-700">
            That is entrepreneurship: recognizing an opportunity and turning
            it into something people find valuable enough to use or pay for.
          </p>

          <div className="my-7 grid gap-4 sm:grid-cols-3">
            <InfoCard icon={Eye} title="Observe" color="purple">
              Identify problems, unmet needs, and opportunities around you.
            </InfoCard>
            <InfoCard icon={Lightbulb} title="Create" color="blue">
              Develop a product, service, or better way to solve the problem.
            </InfoCard>
            <InfoCard icon={CircleDollarSign} title="Deliver Value" color="green">
              Build a solution that customers actually want and can access.
            </InfoCard>
          </div>

          <ExampleBox title="A Small Business Can Be Entrepreneurship">
            A person who starts a neighbourhood bakery, a freelance design
            studio, an online store, or a software company can all be
            entrepreneurs. The size of the business does not determine whether
            someone is an entrepreneur. The value they create and the way they
            organize their business matter more.
          </ExampleBox>
        </section>
<AdSlot />
        {/* SECTION 2 */}
        <section id="mindset" className="scroll-mt-8 pt-14">
          <SectionHeading
            eyebrow="02 — THINKING DIFFERENTLY"
            title="Developing An Entrepreneurial Mindset"
            description="An entrepreneurial mindset changes how you respond to problems, uncertainty, feedback, and opportunities. It is not about being fearless; it is about learning how to make thoughtful decisions despite uncertainty."
          />

          <p className="text-base leading-8 text-gray-700">
            Consider two people who experience the same problem: a local shop
            regularly loses customers because its ordering process is slow.
            One person simply complains. The other starts asking why the
            problem exists, what customers need, and whether a better process
            could solve it.
          </p>

          <p className="mt-4 text-base leading-8 text-gray-700">
            The difference is not necessarily intelligence or financial
            resources. It is the habit of converting observations into
            questions, and questions into possible solutions.
          </p>

          <div className="my-7 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Brain} title="Problem-Solving" color="purple">
              Instead of accepting an inconvenience, investigate its cause and
              explore practical solutions.
            </InfoCard>
            <InfoCard icon={RefreshCw} title="Adaptability" color="blue">
              Change your approach when customer feedback or market conditions
              show that your original plan is not working.
            </InfoCard>
            <InfoCard icon={Target} title="Long-Term Thinking" color="green">
              Focus on building something useful and sustainable rather than
              expecting immediate financial rewards.
            </InfoCard>
            <InfoCard icon={ShieldCheck} title="Responsible Risk-Taking" color="orange">
              Understand possible losses, test assumptions, and avoid risking
              money you cannot afford to lose.
            </InfoCard>
          </div>

          <RealityBox title="Confidence Alone Does Not Build A Business">
            Motivation can help you begin, but it cannot replace customer
            research, financial discipline, execution, and the ability to
            change direction. Successful entrepreneurs also experience
            uncertainty and make mistakes.
          </RealityBox>
        </section>

        {/* SECTION 3 */}
        <section id="idea" className="scroll-mt-8 pt-14">
          <SectionHeading
            eyebrow="03 — FINDING OPPORTUNITIES"
            title="How To Find A Business Idea"
            description="A useful business idea often starts with an existing problem rather than an attempt to invent something completely new."
          />

          <p className="text-base leading-8 text-gray-700">
            You do not need to wait for a sudden moment of inspiration.
            Opportunities can be discovered by observing everyday behaviour,
            studying customer complaints, understanding industry changes, and
            identifying services that people struggle to access.
          </p>

          <div className="my-7 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={MessageCircle} title="Listen To Complaints">
              Pay attention when people repeatedly complain about high prices,
              delays, poor service, complicated processes, or unavailable
              products.
            </InfoCard>
            <InfoCard icon={ShoppingBag} title="Study Buying Behaviour" color="orange">
              Notice what people already spend money on and what makes them
              choose one product or service over another.
            </InfoCard>
            <InfoCard icon={TrendingUp} title="Observe Market Changes" color="green">
              Technology, regulations, demographics, and changing lifestyles
              can create new customer needs.
            </InfoCard>
            <InfoCard icon={Lightbulb} title="Improve Existing Solutions" color="purple">
              A business does not always need a completely original invention.
              Better convenience, quality, affordability, or accessibility can
              be valuable.
            </InfoCard>
          </div>

          <ExampleBox title="Turning An Everyday Problem Into An Opportunity">
            Suppose small shop owners struggle to maintain their daily sales
            records. You discover that existing accounting software is
            confusing for some of them. You explore whether a simpler,
            affordable record-keeping tool could help. The initial opportunity
            comes from understanding a specific customer difficulty.
          </ExampleBox>

          <p className="text-base leading-8 text-gray-700">
            Before choosing an idea, ask yourself: Who experiences this
            problem? How frequently does it occur? What do people currently do
            to solve it? Are they willing to pay for a better solution? Can you
            deliver that solution effectively?
          </p>
        </section>

        {/* SECTION 4 */}
        <section id="validation" className="scroll-mt-8 pt-14">
          <SectionHeading
            eyebrow="04 — REDUCING UNCERTAINTY"
            title="Validate Your Business Idea Before Investing"
            description="An idea can sound excellent in your imagination and still fail in the real market. Validation helps you discover whether people genuinely need your solution."
          />

          <p className="text-base leading-8 text-gray-700">
            One of the most common mistakes beginners make is spending money
            developing a product before checking whether customers actually
            want it. Friends may appreciate your idea, but appreciation is not
            the same as a purchase.
          </p>

          <h3 className="mb-4 mt-7 text-xl font-bold text-gray-900">
            A Practical Validation Process
          </h3>

          <div className="space-y-3">
            {[
              {
                title: "Talk To Potential Customers",
                text: "Ask people who experience the problem how they currently deal with it. Look for repeated patterns instead of relying on one person's opinion.",
                color: "bg-purple-100 text-purple-700",
              },
              {
                title: "Study Existing Alternatives",
                text: "Research competitors, prices, customer reviews, weaknesses, and the solutions people already use.",
                color: "bg-blue-100 text-blue-700",
              },
              {
                title: "Create A Simple Prototype",
                text: "Build a basic version, sample, demonstration, or small service instead of immediately creating an expensive finished product.",
                color: "bg-orange-100 text-orange-700",
              },
              {
                title: "Test Actual Interest",
                text: "Observe real behaviour, such as trial usage, enquiries, advance orders where appropriate, and willingness to pay.",
                color: "bg-emerald-100 text-emerald-700",
              },
              {
                title: "Improve Or Change Direction",
                text: "Use the evidence to improve your solution, adjust the target audience, change pricing, or abandon an idea that lacks sufficient demand.",
                color: "bg-pink-100 text-pink-700",
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-4"
              >
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${item.color}`}>
                  {index + 1}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{item.title}</h4>
                  <p className="mt-1 text-sm leading-7 text-gray-600">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <RealityBox title="Positive Feedback Can Be Misleading">
            Someone saying "That's a great idea" does not prove market demand.
            People may praise an idea without ever becoming customers.
            Evidence of real interest and actual purchasing behaviour is more
            useful than compliments.
          </RealityBox>
        </section>
<AdSlot />
        {/* SECTION 5 */}
        <section id="customers" className="scroll-mt-8 pt-14">
          <SectionHeading
            eyebrow="05 — KNOWING THE MARKET"
            title="Understand Your Customers Before Selling"
            description="A business exists because somebody receives value from its product or service. Understanding that person is central to making the business work."
          />

          <p className="text-base leading-8 text-gray-700">
            Imagine launching an affordable accounting tool for small
            businesses. If you design it around the needs of large corporations,
            your product may become unnecessarily complicated for the people
            you actually want to serve.
          </p>

          <p className="mt-4 text-base leading-8 text-gray-700">
            Customer understanding helps you decide what to build, how to
            explain it, where to promote it, and what price may be appropriate.
          </p>

          <div className="my-7 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Users} title="Who Is The Customer?">
              Identify the people or organizations most likely to experience
              the problem you want to solve.
            </InfoCard>
            <InfoCard icon={Target} title="What Do They Need?">
              Understand their priorities, frustrations, expectations, and
              reasons for choosing a solution.
            </InfoCard>
            <InfoCard icon={Wallet} title="Can They Afford It?">
              Consider their purchasing power, budget, and willingness to pay.
            </InfoCard>
            <InfoCard icon={Compass} title="Where Can You Reach Them?">
              Find out where they search, compare products, ask questions, and
              make buying decisions.
            </InfoCard>
          </div>

          <ExampleBox title="Different Customers Need Different Solutions">
            A student looking for affordable learning software may prioritize
            price and simplicity. A company purchasing software for 200
            employees may prioritize security, support, integration, and
            reliability. The same general product category can require very
            different customer experiences.
          </ExampleBox>
        </section>

        {/* SECTION 6 */}
        <section id="business-model" className="scroll-mt-8 pt-14">
          <SectionHeading
            eyebrow="06 — HOW THE BUSINESS WORKS"
            title="Build A Business Model"
            description="A business model explains how a business creates value for customers, delivers that value, and generates enough revenue to support its operations."
          />

          <p className="text-base leading-8 text-gray-700">
            Having a useful product is only one part of entrepreneurship.
            You must also understand how customers will discover it, how they
            will receive it, what it costs to provide, and how the business
            will earn money.
          </p>

          <div className="my-7 overflow-hidden rounded-2xl border border-gray-200">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-5 text-white">
              <h3 className="text-lg font-bold">The Four Building Blocks Of A Business Model</h3>
              <p className="mt-1 text-sm text-blue-100">
                Understand the relationship between customers, value, delivery, and money.
              </p>
            </div>

            <div className="grid gap-px bg-gray-200 sm:grid-cols-2">
              <div className="bg-purple-50 p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <Users size={21} />
                </div>
                <h4 className="font-bold text-gray-900">Customer Segments</h4>
                <p className="mt-2 text-sm leading-7 text-gray-600">
                  Who are you serving? Define the people or businesses that
                  need your solution.
                </p>
              </div>

              <div className="bg-blue-50 p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Lightbulb size={21} />
                </div>
                <h4 className="font-bold text-gray-900">Value Proposition</h4>
                <p className="mt-2 text-sm leading-7 text-gray-600">
                  Why should customers choose your product instead of
                  available alternatives?
                </p>
              </div>

              <div className="bg-orange-50 p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                  <Route size={21} />
                </div>
                <h4 className="font-bold text-gray-900">Delivery Channels</h4>
                <p className="mt-2 text-sm leading-7 text-gray-600">
                  How will people discover, purchase, and receive your
                  product or service?
                </p>
              </div>

              <div className="bg-emerald-50 p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <CircleDollarSign size={21} />
                </div>
                <h4 className="font-bold text-gray-900">Revenue And Costs</h4>
                <p className="mt-2 text-sm leading-7 text-gray-600">
                  How will you earn money, and what will it cost to operate
                  the business?
                </p>
              </div>
            </div>
          </div>

          <h3 className="mb-3 mt-8 text-xl font-bold text-gray-900">
            Common Ways Businesses Generate Revenue
          </h3>

          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full min-w-[500px] text-left text-sm">
              <thead className="bg-gray-50 text-gray-800">
                <tr>
                  <th className="p-3 font-semibold">Revenue Model</th>
                  <th className="p-3 font-semibold">How It Works</th>
                  <th className="p-3 font-semibold">Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-600">
                <tr>
                  <td className="p-3 font-medium text-gray-900">Direct Sales</td>
                  <td className="p-3">Sell products directly to customers.</td>
                  <td className="p-3">Clothing store</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-gray-900">Subscription</td>
                  <td className="p-3">Charge recurring fees for access.</td>
                  <td className="p-3">Software service</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-gray-900">Service Fees</td>
                  <td className="p-3">Charge for professional work.</td>
                  <td className="p-3">Consultancy</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-gray-900">Commission</td>
                  <td className="p-3">Earn a percentage of transactions.</td>
                  <td className="p-3">Online marketplace</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-gray-900">Advertising</td>
                  <td className="p-3">Earn from displaying advertisements.</td>
                  <td className="p-3">Content platform</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ExampleBox title="A Simple Example: A Local Bakery">
  A bakery sells bread, cakes, and other baked products to customers.
  It earns revenue from daily sales but must also pay for ingredients,
  employee wages, electricity, rent, packaging, and transportation.
  Even when customers purchase products regularly, the owner must
  manage these expenses carefully to maintain profitability.
</ExampleBox>
        </section>

        {/* SECTION 7 */}
        <section id="money" className="scroll-mt-8 pt-14">
          <SectionHeading
            eyebrow="07 — FINANCIAL DISCIPLINE"
            title="Manage Business Money And Risk"
            description="A business needs financial planning to survive. Understanding revenue, expenses, cash flow, and risk helps entrepreneurs make decisions without confusing sales with actual profit."
          />

          <p className="text-base leading-8 text-gray-700">
            Suppose a small business sells products worth ₹50,000 in a month.
            That does not mean the owner has earned ₹50,000 as personal
            income. The business must first account for product costs,
            delivery, salaries, rent, marketing, taxes, and other expenses.
          </p>

          <div className="my-7 grid gap-4 sm:grid-cols-3">
            <InfoCard icon={TrendingUp} title="Revenue" color="blue">
              The total amount earned from selling products or services before
              deducting expenses.
            </InfoCard>
            <InfoCard icon={Wallet} title="Expenses" color="orange">
              Money spent on operating, producing, delivering, and maintaining
              the business.
            </InfoCard>
            <InfoCard icon={CircleDollarSign} title="Profit" color="green">
              What remains after deducting applicable expenses from revenue.
            </InfoCard>
          </div>

          <div className="my-7 rounded-2xl border border-gray-200 bg-gray-50 p-5 sm:p-6">
            <h3 className="mb-4 text-lg font-bold text-gray-900">
              Understanding A Simple Business Example
            </h3>

            <div className="space-y-4">
              <div>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium text-gray-700">Monthly Revenue</span>
                  <span className="font-semibold text-blue-700">₹50,000</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-gray-200">
                  <div className="h-full w-full rounded-full bg-blue-500" />
                </div>
              </div>

              <div>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium text-gray-700">Total Expenses</span>
                  <span className="font-semibold text-orange-700">₹38,000</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-gray-200">
                  <div className="h-full w-[76%] rounded-full bg-orange-400" />
                </div>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <p className="text-sm font-medium text-emerald-800">
                  Remaining Amount Before Any Additional Adjustments
                </p>
                <p className="mt-1 text-3xl font-bold text-emerald-700">
                  ₹12,000
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-6 text-gray-500">
              Illustrative figures only. Actual accounting may involve taxes,
              depreciation, financing costs, and other adjustments.
            </p>
          </div>

          <h3 className="mb-3 mt-8 text-xl font-bold text-gray-900">
            Financial Habits To Develop
          </h3>

          <ul className="space-y-3 text-sm leading-7 text-gray-700">
            {[
              "Keep personal and business finances separate where practical.",
              "Track every major income source and expense.",
              "Maintain sufficient working capital for daily operations.",
              "Understand how long your available cash can support the business.",
              "Avoid unnecessary loans and uncontrolled spending.",
              "Plan for unexpected expenses and slower sales periods.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 size={19} className="mt-1 shrink-0 text-emerald-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <RealityBox title="A Profitable Business Can Still Run Out Of Cash">
            Imagine that a company sells products worth ₹1 lakh but customers
            pay after 60 days. Meanwhile, suppliers and employees need to be
            paid this week. Even when sales look healthy, insufficient available
            cash can create serious operational problems. This is why cash flow
            matters.
          </RealityBox>
        </section>
<AdSlot />
        {/* SECTION 8 */}
        <section id="launch" className="scroll-mt-8 pt-14">
          <SectionHeading
            eyebrow="08 — TAKING ACTION"
            title="How To Start And Find Your First Customers"
            description="Once your idea has sufficient evidence behind it, the next step is to start with a manageable version, deliver the promised value, and learn from actual customers."
          />

          <p className="text-base leading-8 text-gray-700">
            You do not necessarily need a large office, expensive equipment,
            or a big team to begin. The appropriate starting resources depend
            on the type of business. A freelancer may need a computer and a
            portfolio, while a food business may require equipment, suppliers,
            suitable premises, and regulatory compliance.
          </p>

          <div className="my-7 space-y-4">
            <div className="flex gap-4 rounded-2xl border border-gray-200 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <Target size={22} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Start With A Clear Offering</h3>
                <p className="mt-2 text-sm leading-7 text-gray-600">
                  Define exactly what you are selling, whom you are helping,
                  and what problem your offering solves.
                </p>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl border border-gray-200 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                <Users size={22} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Find Your First Customers</h3>
                <p className="mt-2 text-sm leading-7 text-gray-600">
                  Reach potential buyers through relevant communities,
                  personal networks, partnerships, local outreach, or digital
                  platforms.
                </p>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl border border-gray-200 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                <Handshake size={22} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Deliver What You Promise</h3>
                <p className="mt-2 text-sm leading-7 text-gray-600">
                  Focus on product quality, communication, reliable delivery,
                  and customer support.
                </p>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl border border-gray-200 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <RefreshCw size={22} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Learn And Improve</h3>
                <p className="mt-2 text-sm leading-7 text-gray-600">
                  Understand customer experiences, correct weaknesses, and
                  improve the product before expanding.
                </p>
              </div>
            </div>
          </div>

          <ExampleBox title="How A Freelance Designer Can Begin">
            A beginner designer can create a small portfolio, identify local
            businesses that need better visual communication, approach
            potential customers, complete an initial project, and use
            feedback to improve. Over time, referrals and a stronger portfolio
            may help the designer attract more clients.
          </ExampleBox>

          <h3 className="mb-3 mt-8 text-xl font-bold text-gray-900">
            Basic Business Responsibilities
          </h3>

          <p className="text-base leading-8 text-gray-700">
            Starting a business also involves practical responsibilities.
            Depending on your country, industry, business structure, and
            turnover, you may need business registration, licences, tax
            registration, accounting records, contracts, or other regulatory
            approvals. In India, requirements can differ between a sole
            proprietorship, partnership, LLP, and private limited company.
            Research the rules applicable to your specific business before
            operating.
          </p>
        </section>

        {/* SECTION 9 */}
        <section id="reality" className="scroll-mt-8 pt-14">
          <SectionHeading
            eyebrow="09 — EXPECTATIONS VS REALITY"
            title="The Reality Of Becoming An Entrepreneur"
            description="Entrepreneurship can create independence and opportunities, but it also involves uncertainty, financial pressure, responsibility, and difficult decisions."
          />

          <p className="text-base leading-8 text-gray-700">
            Social media often presents entrepreneurship through success
            stories, expensive lifestyles, large offices, and rapid business
            growth. These stories rarely show the complete journey: customer
            complaints, unsuccessful experiments, delayed payments, difficult
            hiring decisions, and months of uncertain progress.
          </p>

          <div className="my-7 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-emerald-700">
                <CheckCircle2 size={19} />
                <h3 className="font-bold">What Entrepreneurship Can Offer</h3>
              </div>
              <ul className="space-y-3 text-sm leading-6 text-gray-700">
                <li>Greater control over business decisions.</li>
                <li>Opportunities to create something valuable.</li>
                <li>Potential for financial growth.</li>
                <li>Personal and professional learning.</li>
                <li>Possibility of building an independent organization.</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-red-700">
                <AlertTriangle size={19} />
                <h3 className="font-bold">What You Must Be Prepared For</h3>
              </div>
              <ul className="space-y-3 text-sm leading-6 text-gray-700">
                <li>Uncertain or irregular income.</li>
                <li>Financial losses and unexpected expenses.</li>
                <li>Competition and changing customer demand.</li>
                <li>Long working hours and personal responsibility.</li>
                <li>The possibility that the business may not survive.</li>
              </ul>
            </div>
          </div>

          <h3 className="mb-3 mt-8 text-xl font-bold text-gray-900">
            Common Mistakes New Entrepreneurs Should Avoid
          </h3>

          <div className="space-y-3">
            {[
              {
                title: "Building Without Understanding Demand",
                text: "Creating something without confirming that customers need or want it.",
              },
              {
                title: "Spending Too Much Too Early",
                text: "Investing heavily in offices, equipment, advertising, or features before establishing demand.",
              },
              {
                title: "Ignoring Customer Feedback",
                text: "Assuming your original idea is always correct even when customers repeatedly identify problems.",
              },
              {
                title: "Confusing Revenue With Profit",
                text: "Treating every sale as personal earnings without accounting for business expenses.",
              },
              {
                title: "Expanding Before The Business Is Ready",
                text: "Increasing operating costs before the business has a repeatable way to attract and serve customers.",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-3 rounded-xl border border-gray-200 p-4">
                <XCircle size={20} className="mt-1 shrink-0 text-red-500" />
                <div>
                  <h4 className="font-bold text-gray-900">{item.title}</h4>
                  <p className="mt-1 text-sm leading-7 text-gray-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <RealityBox title="Entrepreneurship Is Not A Guaranteed Shortcut To Wealth">
            Some businesses grow significantly, some remain small, and some
            fail. Even well-prepared entrepreneurs cannot control every market
            condition. A sensible approach is to focus on customer value,
            sustainable operations, controlled risk, and continuous learning
            rather than assuming that starting a business automatically
            produces financial success.
          </RealityBox>
        </section>

        {/* FINAL VISUALIZATION */}
        <section className="pt-16">
          <div className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6 sm:p-9">
            <div className="mb-6">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1.5 text-xs font-semibold text-blue-700">
                <Brain size={15} />
                PUT YOUR UNDERSTANDING INTO PRACTICE
              </div>

              <h2 className="text-2xl font-bold text-gray-950 sm:text-3xl">
                Imagine You Notice A Business Opportunity
              </h2>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-600">
                Imagine you discover that small shop owners in your area
                struggle to track their daily sales. You believe a simple
                digital tool could help them. What would you do next?
              </p>
            </div>

            <div className="rounded-2xl border border-white bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <Lightbulb size={23} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Your Initial Idea</p>
                  <p className="text-xs text-gray-500">A simple sales-tracking solution</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">1</div>
                  <div>
                    <h3 className="font-bold text-gray-900">You Investigate The Problem</h3>
                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      You speak with 15 shop owners and discover that many
                      struggle with complicated software and manual records.
                    </p>
                  </div>
                </div>

                <div className="ml-4 h-5 border-l-2 border-dashed border-blue-200" />

                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-700">2</div>
                  <div>
                    <h3 className="font-bold text-gray-900">You Test A Simple Solution</h3>
                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      Instead of building a large platform, you create a basic
                      prototype and invite a few shop owners to try it.
                    </p>
                  </div>
                </div>

                <div className="ml-4 h-5 border-l-2 border-dashed border-blue-200" />

                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700">3</div>
                  <div>
                    <h3 className="font-bold text-gray-900">You Observe Customer Behaviour</h3>
                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      Some users like the idea, but they request simpler
                      reports and offline access. You use their feedback to
                      improve the product.
                    </p>
                  </div>
                </div>

                <div className="ml-4 h-5 border-l-2 border-dashed border-blue-200" />

                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">4</div>
                  <div>
                    <h3 className="font-bold text-gray-900">You Make A Business Decision</h3>
                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      You calculate operating costs, test a suitable price,
                      and decide whether the solution can become a sustainable
                      business.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <div className="flex items-center gap-2 text-emerald-700">
                  <CircleCheck size={19} />
                  <h3 className="font-bold">The Entrepreneurial Decision</h3>
                </div>
                <p className="mt-2 text-sm leading-7 text-gray-700">
                  You do not blindly invest your savings just because the idea
                  sounds promising. You first understand the problem, test
                  demand, learn from customers, and evaluate the financial
                  opportunity. Your next decision is based on evidence rather
                  than excitement alone.
                </p>
              </div>
            </div>

            <p className="mt-5 text-center text-sm font-medium leading-7 text-blue-800">
              Entrepreneurship begins when you stop merely noticing problems
              and start responsibly working towards solutions.
            </p>
          </div>
        </section>

        {/* CONCLUSION */}
        <section className="pb-10 pt-14">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-950">
              Becoming An Entrepreneur Is A Learning Journey
            </h2>

            <p className="mt-4 text-base leading-8 text-gray-700">
              You do not need to have everything figured out before taking
              your first step. Begin by understanding a real problem, learning
              about the people experiencing it, testing a practical solution,
              and managing your resources carefully.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-700">
              A business becomes meaningful when it consistently delivers
              something valuable to its customers and can sustain the
              activities required to provide that value. The goal is not simply
              to become a business owner, but to build something that genuinely
              works.
            </p>

            <div className="mt-6 flex items-start gap-3 rounded-xl bg-blue-50 p-4">
              <Lightbulb className="mt-1 shrink-0 text-blue-600" size={21} />
              <p className="text-sm leading-7 text-gray-700">
                <strong className="font-semibold text-gray-900">Remember:</strong>{" "}
                You do not need a revolutionary idea to begin. Solving a
                specific problem better, more conveniently, or more
                affordably can be the foundation of a valuable business.
              </p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
