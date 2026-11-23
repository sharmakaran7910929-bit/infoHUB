import {
  ArrowRight,
  ArrowDown,
  Target,
  MousePointerClick,
  Search,
  Wallet,
  TrendingUp,
  BarChart3,
  Megaphone,
  Layers,
  Users,
  Smartphone,
  CheckCircle2,
  AlertTriangle,
  CircleDollarSign,
  Eye,
  Gauge,
  RefreshCw,
  ShoppingCart,
  Store,
  Link2,
  Clock,
  Zap,
  ClipboardCheck,
  Filter,
  LayoutDashboard,
  Percent,
  Star,
  ShieldCheck,
  Calculator,
  Mail,
  Video,
  MessageCircle,
  Repeat,
  UserPlus,
  Activity,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Performance Marketing Explained | PriceTag HUB",
  description:
    "Learn how performance marketing works, its channels, campaign objectives, targeting, advertising costs, KPIs, attribution, optimization, and how businesses measure profitable results.",
};

function SectionHeading({ icon: Icon, eyebrow, title, description }) {
  return (
    <div className="mb-6">
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-blue-600">
          {eyebrow}
        </p>
      )}

      <div className="flex items-start gap-3">
        {Icon && (
          <div className="mt-1 rounded-xl bg-blue-50 p-2 text-blue-600">
            <Icon size={21} />
          </div>
        )}

        <div>
          <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
            {title}
          </h2>

          {description && (
            <p className="mt-2 text-sm leading-7 text-gray-600">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function TOCItem({ href, icon: Icon, title }) {
  return (
    <a
      href={href}
      className="group flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3 transition hover:border-blue-300 hover:bg-blue-50"
    >
      <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
        <Icon size={17} />
      </div>

      <span className="text-sm font-bold text-gray-700 group-hover:text-blue-700">
        {title}
      </span>

      <ArrowRight
        size={15}
        className="ml-auto text-gray-400 group-hover:text-blue-600"
      />
    </a>
  );
}

function InfoCard({ icon: Icon, title, children })  {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <div className="mb-3 inline-flex rounded-xl bg-blue-50 p-2.5 text-blue-600">
        <Icon size={20} />
      </div>

      <h3 className="text-base font-bold text-gray-900">{title}</h3>

      <div className="mt-2 text-sm leading-7 text-gray-600">
        {children}
      </div>
    </div>
  );
}

function ExampleBox({ title = "Real-World Example", children }) {
  return (
    <div className="my-5 rounded-2xl border border-blue-200 bg-blue-50/70 p-5">
      <div className="mb-2 flex items-center gap-2 text-sm font-bold text-blue-800">
        <Store size={17} />
        {title}
      </div>

      <div className="text-sm leading-7 text-gray-700">{children}</div>
    </div>
  );
}

function Note({ title = "Practical Reality", children, warning = false }) {
  return (
    <div
      className={`my-5 flex gap-3 rounded-xl border p-4 ${
        warning
          ? "border-amber-200 bg-amber-50"
          : "border-gray-200 bg-gray-50"
      }`}
    >
      <div className={warning ? "text-amber-600" : "text-blue-600"}>
        {warning ? <AlertTriangle size={19} /> : <Eye size={19} />}
      </div>

      <div>
        <p className="text-sm font-bold text-gray-900">{title}</p>
        <div className="mt-1 text-sm leading-7 text-gray-700">
          {children}
        </div>
      </div>
    </div>
  );
}

function FlowStep({ icon: Icon, title, description }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4">
      <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
        <Icon size={20} />
      </div>

      <div>
        <p className="text-sm font-bold text-gray-900">{title}</p>
        <p className="mt-1 text-xs leading-5 text-gray-600">{description}</p>
      </div>
    </div>
  );
}

function MetricCard({ name, formula, description }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <h3 className="text-sm font-bold text-gray-900">{name}</h3>

      <div className="mt-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-bold text-blue-700">
        {formula}
      </div>

      <p className="mt-2 text-sm leading-6 text-gray-600">{description}</p>
    </div>
  );
}

function ChannelCard({ icon: Icon, name, bestFor, example }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
          <Icon size={20} />
        </div>

        <h3 className="text-base font-bold text-gray-900">{name}</h3>
      </div>

      <p className="mt-3 text-sm leading-6 text-gray-600">
        <span className="font-bold text-gray-800">Best For: </span>
        {bestFor}
      </p>

      <p className="mt-2 text-sm leading-6 text-gray-600">
        <span className="font-bold text-gray-800">Example: </span>
        {example}
      </p>
    </div>
  );
}

export default function PerformanceMarketingPage() {
  const toc = [
    { id: "meaning", icon: Target, title: "What Is Performance Marketing?" },
    { id: "why", icon: Zap, title: "Why Businesses Use It" },
    { id: "how-it-works", icon: Layers, title: "How It Works" },
    { id: "channels", icon: Megaphone, title: "Marketing Channels" },
    { id: "funnel", icon: Filter, title: "The Marketing Funnel" },
    { id: "comparison", icon: BarChart3, title: "Performance vs Traditional Marketing" },
    { id: "objectives", icon: Target, title: "Campaign Objectives" },
    { id: "targeting", icon: Users, title: "Audience Targeting" },
    { id: "budget", icon: Wallet, title: "Budget And Cost Models" },
    { id: "metrics", icon: Gauge, title: "Important Metrics" },
    { id: "tracking", icon: Activity, title: "Tracking And Attribution" },
    { id: "optimization", icon: RefreshCw, title: "Campaign Optimization" },
    { id: "example", icon: Store, title: "Campaign Example" },
    { id: "mistakes", icon: AlertTriangle, title: "Common Mistakes" },
    { id: "reality", icon: Eye, title: "Practical Reality" },
    { id: "checklist", icon: ClipboardCheck, title: "Campaign Checklist" },
  ];

  return (
    <main className="w-full">
      <div className="mx-auto max-w-6xl px-4 text-left sm:px-6 lg:px-8">

        {/* HERO SECTION */}
        <section className="overflow-hidden m-4 rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-blue-100 p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">

            {/* Hero Text */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
                <TrendingUp size={14} />
                Marketing Driven By Measurable Results
              </div>

              <h1 className="mt-5 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
                Performance Marketing
              </h1>

              <p className="mt-4 max-w-xl text-base leading-7 text-gray-600">
                How can a business know whether its marketing is actually
                generating customers, sales, leads, or revenue? Performance
                marketing focuses on measurable actions and uses campaign data
                to understand what works, what wastes money, and where to
                improve results.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-white px-3 py-2 text-sm font-bold text-gray-700">
                  <Target size={16} className="text-blue-600" />
                  Measurable Goals
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-white px-3 py-2 text-sm font-bold text-gray-700">
                  <BarChart3 size={16} className="text-blue-600" />
                  Data & Results
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-white px-3 py-2 text-sm font-bold text-gray-700">
                  <RefreshCw size={16} className="text-blue-600" />
                  Continuous Improvement
                </div>
              </div>
            </div>

            {/* Hero Diagram */}
            <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm sm:p-5">
              <div className="mb-4 flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-gray-900">
                  How Marketing Results Connect
                </p>

                <span className="rounded-lg bg-blue-50 px-2 py-1 text-xs font-bold text-blue-700">
                  Campaign Flow
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 rounded-xl bg-blue-50 p-3">
                  <div className="rounded-lg bg-white p-2 text-blue-600">
                    <Megaphone size={20} />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-gray-900">
                      Marketing Campaign
                    </p>
                    <p className="text-xs text-gray-500">
                      Ads, content, offers and targeting
                    </p>
                  </div>
                </div>

                <div className="flex justify-center">
                  <ArrowDown size={18} className="text-blue-400" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-gray-200 bg-gray-50 p-3">
                    <div className="flex items-center gap-2 text-blue-600">
                      <Eye size={17} />
                      <span className="text-xs font-bold">Attention</span>
                    </div>
                    <p className="mt-1 text-xs text-gray-500">
                      People see the campaign
                    </p>
                  </div>

                  <div className="rounded-xl border border-gray-200 bg-gray-50 p-3">
                    <div className="flex items-center gap-2 text-blue-600">
                      <MousePointerClick size={17} />
                      <span className="text-xs font-bold">Action</span>
                    </div>
                    <p className="mt-1 text-xs text-gray-500">
                      Click, sign up or enquire
                    </p>
                  </div>
                </div>

                <div className="flex justify-center">
                  <ArrowDown size={18} className="text-blue-400" />
                </div>

                <div className="rounded-xl border border-blue-200 bg-gradient-to-r from-blue-50 to-white p-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-blue-100 p-2 text-blue-700">
                      <ShoppingCart size={20} />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-gray-900">
                        Conversion
                      </p>
                      <p className="text-xs text-gray-600">
                        Purchase, qualified lead or desired outcome
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <ArrowDown size={18} className="text-blue-400" />
                </div>

                <div className="rounded-xl border border-green-200 bg-green-50 p-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-white p-2 text-green-700">
                      <BarChart3 size={20} />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-gray-900">
                        Measure & Improve
                      </p>
                      <p className="text-xs text-gray-600">
                        Evaluate costs, sales and returns to improve the next campaign
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-center text-xs leading-5 text-gray-500">
                The goal is not simply to get attention. It is to identify which
                marketing activity creates valuable outcomes.
              </p>
            </div>
          </div>
        </section>

        {/* WHAT YOU WILL UNDERSTAND - HIDDEN ON MOBILE */}
        <section className="hidden sm:block mt-8">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              What You Will Understand
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              Explore the important parts of performance marketing and how they
              connect in real business situations.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {toc.map((item) => (
              <TOCItem
                key={item.id}
                href={`#${item.id}`}
                icon={item.icon}
                title={item.title}
              />
            ))}
          </div>
        </section>

        {/* 1. MEANING */}
        <section id="meaning" className="mt-12 scroll-mt-24">
          <SectionHeading
            icon={Target}
            eyebrow="The Basics"
            title="What Is Performance Marketing?"
            description="Performance marketing is a digital marketing approach where campaigns are planned, measured, and optimized around specific actions or business outcomes."
          />

          <p className="text-sm leading-7 text-gray-700">
            Instead of judging a campaign only by how many people saw an
            advertisement, a business tracks actions such as clicks, enquiries,
            registrations, app installs, purchases, or revenue. Data from these
            actions helps marketers understand how effectively their money is
            being used.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Eye} title="Attention">
              How many relevant people saw or engaged with the campaign?
            </InfoCard>

            <InfoCard icon={MousePointerClick} title="Action">
              How many people clicked, submitted a form, or performed the desired action?
            </InfoCard>

            <InfoCard icon={CircleDollarSign} title="Business Outcome">
              How much revenue, customer value, or qualified business activity was generated?
            </InfoCard>
          </div>

          <ExampleBox>
            A furniture store spends ₹10,000 promoting its products online.
            Rather than stopping at the number of people who viewed the ads,
            it measures how many visited the website, how many contacted the
            store, how many placed orders, and what revenue those orders
            generated.
          </ExampleBox>

          <Note>
            Performance marketing is not simply advertising where you pay only
            when a sale happens. Campaigns can charge for impressions, clicks,
            views, or other delivery models. The performance approach comes
            from measuring results and using them to make decisions.
          </Note>
        </section>
<AdSlot />
        {/* 2. WHY BUSINESSES USE IT */}
        <section id="why" className="mt-12 scroll-mt-24">
          <SectionHeading
            icon={Zap}
            title="Why Businesses Use Performance Marketing"
            description="Businesses need to know whether their marketing investment is creating value, particularly when budgets are limited and multiple channels compete for attention."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon={BarChart3} title="Measurable Results">
              Track clicks, leads, purchases, costs and other campaign outcomes
              instead of relying only on exposure.
            </InfoCard>

            <InfoCard icon={Wallet} title="Budget Control">
              Set spending limits, allocate budgets across campaigns and reduce
              unnecessary spending.
            </InfoCard>

            <InfoCard icon={Users} title="Reach Relevant Audiences">
              Focus campaigns on people more likely to be interested in the
              product or service.
            </InfoCard>

            <InfoCard icon={RefreshCw} title="Improve Over Time">
              Use campaign data to test different messages, audiences, offers,
              and creative approaches.
            </InfoCard>
          </div>

          <ExampleBox>
            Nova Mobile sells smartphones online. One campaign promotes a phone
            to a broad audience, while another targets people searching for
            camera phones in a particular price range. If the second campaign
            produces more profitable sales, the company may adjust its spending
            toward that campaign—but only after comparing the quality and cost
            of the results.
          </ExampleBox>
        </section>

        {/* 3. HOW IT WORKS */}
        <section id="how-it-works" className="mt-12 scroll-mt-24">
          <SectionHeading
            icon={Layers}
            title="How Performance Marketing Works"
            description="A performance campaign follows a cycle. It begins with a business objective and continues through delivery, measurement, analysis and improvement."
          />

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <FlowStep
              icon={Target}
              title="1. Define A Goal"
              description="Decide what outcome matters: a sale, qualified lead, booking, app install or another action."
            />

            <FlowStep
              icon={Users}
              title="2. Choose An Audience"
              description="Identify people, locations, interests, search intent or customer groups to reach."
            />

            <FlowStep
              icon={Megaphone}
              title="3. Launch Campaigns"
              description="Create ads, offers, content and landing pages on suitable platforms."
            />

            <FlowStep
              icon={MousePointerClick}
              title="4. Generate Actions"
              description="People see the campaign and may click, enquire, sign up or purchase."
            />

            <FlowStep
              icon={BarChart3}
              title="5. Measure Results"
              description="Review campaign costs, conversions, revenue and customer quality."
            />

            <FlowStep
              icon={RefreshCw}
              title="6. Improve Performance"
              description="Change budget, targeting, creative, offers or landing pages based on evidence."
            />
          </div>

          <div className="mt-5 rounded-2xl border border-gray-200 bg-gray-50 p-5">
            <div className="flex flex-wrap items-center justify-center gap-2 text-center text-sm font-bold">
              <span className="rounded-lg bg-white px-3 py-2 text-blue-700">Plan</span>
              <ArrowRight size={15} className="text-gray-400" />
              <span className="rounded-lg bg-white px-3 py-2 text-blue-700">Launch</span>
              <ArrowRight size={15} className="text-gray-400" />
              <span className="rounded-lg bg-white px-3 py-2 text-blue-700">Measure</span>
              <ArrowRight size={15} className="text-gray-400" />
              <span className="rounded-lg bg-white px-3 py-2 text-blue-700">Optimize</span>
              <ArrowRight size={15} className="text-gray-400" />
              <span className="rounded-lg bg-white px-3 py-2 text-green-700">Repeat</span>
            </div>
          </div>

          <Note>
            Performance marketing is an ongoing process—not a one-time campaign
            setup. The first campaign may not perform well. Its data can help
            determine what should change in the next attempt.
          </Note>
        </section>

        {/* 4. CHANNELS */}
        <section id="channels" className="mt-12 scroll-mt-24">
          <SectionHeading
            icon={Megaphone}
            title="Performance Marketing Channels"
            description="Businesses can use multiple digital channels. The best channel depends on the product, audience, buying stage, budget and objective."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <ChannelCard
              icon={Search}
              name="Search Advertising"
              bestFor="reaching people actively looking for a product or service."
              example="A person searches for laptop repair and sees a local business advertisement."
            />

            <ChannelCard
              icon={Smartphone}
              name="Social Media Advertising"
              bestFor="discovering audiences, generating interest, leads and sales."
              example="A clothing brand shows a product video to people who may be interested in fashion."
            />

            <ChannelCard
              icon={Video}
              name="Video Advertising"
              bestFor="demonstrating products, explaining benefits and creating awareness."
              example="A kitchen appliance brand demonstrates how its mixer works in a short video."
            />

            <ChannelCard
              icon={ShoppingCart}
              name="Shopping Advertising"
              bestFor="showing products, images, prices and purchase options to shoppers."
              example="A customer comparing headphones sees product listings with images and prices."
            />

            <ChannelCard
              icon={Mail}
              name="Email Marketing"
              bestFor="communicating with subscribers, nurturing leads and encouraging repeat purchases."
              example="A store emails a customer about a relevant product or offer."
            />

            <ChannelCard
              icon={Repeat}
              name="Retargeting"
              bestFor="re-engaging eligible visitors or audiences who previously interacted with a brand."
              example="A visitor who viewed shoes may later see an advertisement for related products."
            />

            <ChannelCard
              icon={TrendingUp}
              name="Affiliate Marketing"
              bestFor="partner-driven promotion where compensation may be linked to sales or other agreed actions."
              example="A creator earns a commission when a buyer purchases through a tracked affiliate link."
            />

            <ChannelCard
              icon={MessageCircle}
              name="Lead Generation Campaigns"
              bestFor="collecting enquiries from people interested in a service or offer."
              example="A property business collects requests from people interested in property visits."
            />
          </div>

          <Note>
            These channels are not all paid in the same way. Some charge for
            clicks or impressions, some use platform bidding, some involve
            commission arrangements, and email marketing may use an existing
            customer database or a paid marketing platform.
          </Note>
        </section>
<AdSlot />
        {/* 5. MARKETING FUNNEL */}
        <section id="funnel" className="mt-12 scroll-mt-24">
          <SectionHeading
            icon={Filter}
            title="The Performance Marketing Funnel"
            description="People rarely move directly from seeing an advertisement to becoming a customer. A marketing funnel helps businesses understand what people need at different stages."
          />

          <div className="space-y-3">
            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
              <div className="flex items-center gap-3">
                <Eye size={21} className="text-blue-600" />
                <h3 className="font-bold text-gray-900">1. Awareness</h3>
              </div>

              <p className="mt-2 text-sm leading-7 text-gray-700">
                People discover the brand, product or service. They may not be
                ready to buy.
              </p>

              <p className="mt-2 text-xs font-bold text-blue-700">
                Example: Someone sees an advertisement for a new smartphone.
              </p>
            </div>

            <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-5">
              <div className="flex items-center gap-3">
                <Search size={21} className="text-indigo-600" />
                <h3 className="font-bold text-gray-900">2. Consideration</h3>
              </div>

              <p className="mt-2 text-sm leading-7 text-gray-700">
                People compare options, read reviews, explore features and
                evaluate whether a product fits their needs.
              </p>

              <p className="mt-2 text-xs font-bold text-indigo-700">
                Example: They compare camera quality, battery life and price.
              </p>
            </div>

            <div className="rounded-2xl border border-purple-200 bg-purple-50 p-5">
              <div className="flex items-center gap-3">
                <ShoppingCart size={21} className="text-purple-600" />
                <h3 className="font-bold text-gray-900">3. Conversion</h3>
              </div>

              <p className="mt-2 text-sm leading-7 text-gray-700">
                The person performs the desired action, such as purchasing,
                booking, submitting a form or requesting a quotation.
              </p>

              <p className="mt-2 text-xs font-bold text-purple-700">
                Example: The customer buys the phone from the online store.
              </p>
            </div>

            <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
              <div className="flex items-center gap-3">
                <Repeat size={21} className="text-green-600" />
                <h3 className="font-bold text-gray-900">
                  4. Retention And Repeat Purchase
                </h3>
              </div>

              <p className="mt-2 text-sm leading-7 text-gray-700">
                The business works to retain the customer, build trust,
                encourage repeat purchases and create long-term value.
              </p>

              <p className="mt-2 text-xs font-bold text-green-700">
                Example: The store offers useful support, accessories or relevant future offers.
              </p>
            </div>
          </div>

          <Note>
            A funnel is a useful way to think about customer behaviour, but
            real people do not always follow a neat sequence. Someone may
            discover a brand, leave, return through search and buy weeks later.
          </Note>
        </section>

        {/* 6. COMPARISON */}
        <section id="comparison" className="mt-12 scroll-mt-24">
          <SectionHeading
            icon={BarChart3}
            title="Performance Marketing vs Traditional Marketing"
            description="Both approaches can help businesses grow. Their key difference is how campaigns are planned, delivered, measured and evaluated."
          />

          <div className="overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-4 font-bold text-gray-900">Aspect</th>
                  <th className="p-4 font-bold text-gray-900">Performance Marketing</th>
                  <th className="p-4 font-bold text-gray-900">Traditional Marketing</th>
                </tr>
              </thead>

              <tbody>
                {[
                  ["Primary Focus", "Measurable actions and outcomes", "Reach, visibility, awareness and influence"],
                  ["Measurement", "Digital tracking and campaign metrics", "Surveys, estimates, studies and response tracking"],
                  ["Optimization", "Campaigns can be adjusted frequently", "Changes may be slower depending on the medium"],
                  ["Examples", "Search ads, social ads, lead campaigns", "TV, radio, print, outdoor advertising"],
                  ["Attribution", "Often more measurable, but not perfect", "May be more difficult to connect directly to sales"],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-gray-200">
                    <td className="p-4 font-bold text-gray-800">{row[0]}</td>
                    <td className="p-4 text-gray-600">{row[1]}</td>
                    <td className="p-4 text-gray-600">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ExampleBox>
            A restaurant advertises on roadside hoardings and also runs
            location-based online campaigns. The hoardings may help people
            remember the restaurant, while the online campaign can track
            clicks, calls, directions or online reservations when properly
            configured. Both activities can contribute to business results.
          </ExampleBox>
        </section>

        {/* 7. OBJECTIVES */}
        <section id="objectives" className="mt-12 scroll-mt-24">
          <SectionHeading
            icon={Target}
            title="Performance Marketing Campaign Objectives"
            description="A campaign should have one clearly defined primary objective. Choosing an objective helps determine the campaign setup, audience, creative, bidding strategy and measurement."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Eye} title="Brand Awareness">
              Increase visibility and introduce a brand, product or service
              to a relevant audience.
            </InfoCard>

            <InfoCard icon={MousePointerClick} title="Traffic">
              Encourage people to visit a website, product page, app or
              destination.
            </InfoCard>

            <InfoCard icon={UserPlus} title="Lead Generation">
              Collect enquiries, contact details, requests or registrations
              from potential customers.
            </InfoCard>

            <InfoCard icon={ShoppingCart} title="Sales">
              Encourage customers to purchase products or services.
            </InfoCard>

            <InfoCard icon={Smartphone} title="App Installs">
              Encourage people to install an app and, where relevant,
              complete meaningful actions inside it.
            </InfoCard>

            <InfoCard icon={Repeat} title="Customer Retention">
              Encourage existing customers to return, renew, engage or
              purchase again.
            </InfoCard>
          </div>

          <Note warning>
            Selecting a campaign objective does not guarantee that the
            platform will produce the desired result. Campaign settings,
            audience, creative, competition, budget, tracking and the actual
            offer all influence performance.
          </Note>
        </section>

        {/* 8. TARGETING */}
        <section id="targeting" className="mt-12 scroll-mt-24">
          <SectionHeading
            icon={Users}
            title="Audience Targeting"
            description="Targeting determines which people a campaign tries to reach. A well-chosen audience can reduce wasted exposure, but overly narrow targeting can limit reach and increase costs."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Filter} title="Location">
              Target specific cities, regions, countries or supported
              geographic areas according to the business's service coverage.
            </InfoCard>

            <InfoCard icon={Users} title="Demographics">
              Use supported demographic characteristics where appropriate
              and permitted by platform policies.
            </InfoCard>

            <InfoCard icon={Search} title="Search Intent">
              Reach people using relevant search terms or inferred
              intent, depending on the campaign type.
            </InfoCard>

            <InfoCard icon={Star} title="Interests And Behaviours">
              Use supported audience signals to reach people who may be
              interested in relevant products or topics.
            </InfoCard>

            <InfoCard icon={Repeat} title="Remarketing Audiences">
              Re-engage eligible people who previously visited, interacted
              or purchased, where tracking and consent requirements allow.
            </InfoCard>

            <InfoCard icon={Filter} title="Audience Exclusions">
              Exclude irrelevant audiences or locations where exclusion
              options are supported and useful.
            </InfoCard>
          </div>

          <ExampleBox>
            A laptop repair business serving Ludhiana may not benefit from
            advertising to people located hundreds of kilometres away. Its
            campaign may focus on its service area and people searching
            for laptop repair, while excluding locations it cannot serve.
          </ExampleBox>

          <Note>
            Targeting tools are not always exact. Platforms may use
            estimated location, inferred interests, automated audience
            expansion or other signals. Advertisers should monitor actual
            traffic and lead quality instead of assuming every impression
            reached the intended person.
          </Note>
        </section>
<AdSlot />
        {/* 9. BUDGET */}
        <section id="budget" className="mt-12 scroll-mt-24">
          <SectionHeading
            icon={Wallet}
            title="Budget, Bidding And Cost Models"
            description="Campaign spending depends on the platform, auction competition, bidding strategy, campaign objective, audience and advertising format."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={MousePointerClick} title="CPC — Cost Per Click">
              The advertiser pays based on clicks under a click-based
              advertising arrangement.
            </InfoCard>

            <InfoCard icon={Eye} title="CPM — Cost Per Thousand Impressions">
              Cost is based on every thousand ad impressions delivered.
            </InfoCard>

            <InfoCard icon={Video} title="CPV — Cost Per View">
              Used in eligible video advertising arrangements where the
              billable event is defined as a view.
            </InfoCard>

            <InfoCard icon={UserPlus} title="CPA — Cost Per Acquisition">
              A target or calculated cost for acquiring a conversion,
              such as a customer or qualified lead.
            </InfoCard>

            <InfoCard icon={Percent} title="Revenue Share / Commission">
              In some affiliate arrangements, partners receive a
              percentage or agreed amount for eligible sales or actions.
            </InfoCard>

            <InfoCard icon={Calculator} title="Budget Limits">
              Daily or campaign budgets and other controls help manage
              spending, though actual platform billing and pacing rules vary.
            </InfoCard>
          </div>

          <ExampleBox title="Simple Budget Example">
            A business sets a campaign budget of ₹500 per day. If it
            operates for 10 days, it plans around ₹5,000 of advertising
            spend. This is a budget plan—not a promise of exactly how much
            will be billed each day or of how many customers it will get.
          </ExampleBox>

          <Note warning>
            Advertising platforms can spend money before the business
            generates a sale. Setting a budget is a spending control,
            not a guarantee of profit.
          </Note>
        </section>

        {/* 10. METRICS */}
        <section id="metrics" className="mt-12 scroll-mt-24">
          <SectionHeading
            icon={Gauge}
            title="Important Performance Marketing Metrics"
            description="Metrics help marketers identify where a campaign is performing well and where it is losing money or customers."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <MetricCard
              name="Impressions"
              formula="Ad Views / Deliveries"
              description="How many times an advertisement was shown. Impressions are not necessarily unique people."
            />

            <MetricCard
              name="Clicks"
              formula="Total Clicks"
              description="How many times people clicked on the advertisement, depending on the platform's click definition."
            />

            <MetricCard
              name="CTR — Click-Through Rate"
              formula="Clicks ÷ Impressions × 100"
              description="The percentage of impressions that resulted in clicks."
            />

            <MetricCard
              name="CPC — Cost Per Click"
              formula="Ad Spend ÷ Clicks"
              description="Average advertising cost for each click."
            />

            <MetricCard
              name="Conversion Rate"
              formula="Conversions ÷ Clicks × 100"
              description="The percentage of clicks that resulted in the defined conversion, depending on measurement setup."
            />

            <MetricCard
              name="CPA — Cost Per Acquisition"
              formula="Ad Spend ÷ Conversions"
              description="Average campaign spend required for each recorded conversion."
            />

            <MetricCard
              name="ROAS — Return On Ad Spend"
              formula="Attributed Revenue ÷ Ad Spend"
              description="Revenue attributed to advertising compared with advertising expenditure."
            />

            <MetricCard
              name="Revenue"
              formula="Sales Value"
              description="The sales amount generated or attributed to the campaign. Revenue is not the same as profit."
            />

            <MetricCard
              name="Customer Lifetime Value"
              formula="Estimated Customer Value"
              description="Estimated value a customer generates over the relationship with a business. The calculation depends on assumptions."
            />
          </div>

          <ExampleBox title="Understanding The Numbers">
            Suppose a campaign spends ₹2,000 and generates 100 clicks and
            5 recorded purchases, with ₹10,000 in attributed sales.

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="rounded-lg border border-blue-100 bg-white p-3">
                <p className="text-xs text-gray-500">Average CPC</p>
                <p className="text-lg font-bold text-blue-700">₹20</p>
                <p className="text-xs text-gray-500">₹2,000 ÷ 100 clicks</p>
              </div>

              <div className="rounded-lg border border-blue-100 bg-white p-3">
                <p className="text-xs text-gray-500">Conversion Rate</p>
                <p className="text-lg font-bold text-blue-700">5%</p>
                <p className="text-xs text-gray-500">5 purchases ÷ 100 clicks</p>
              </div>

              <div className="rounded-lg border border-blue-100 bg-white p-3">
                <p className="text-xs text-gray-500">Cost Per Purchase</p>
                <p className="text-lg font-bold text-blue-700">₹400</p>
                <p className="text-xs text-gray-500">₹2,000 ÷ 5 purchases</p>
              </div>

              <div className="rounded-lg border border-blue-100 bg-white p-3">
                <p className="text-xs text-gray-500">ROAS</p>
                <p className="text-lg font-bold text-blue-700">5×</p>
                <p className="text-xs text-gray-500">₹10,000 ÷ ₹2,000 advertising spend</p>
              </div>
            </div>
          </ExampleBox>

          <Note warning>
            A 5× ROAS does not mean a 5× profit. The business still has
            product costs, shipping, taxes, platform fees, discounts,
            refunds, staff expenses and other costs. ROAS measures
            attributed revenue against advertising spend only.
          </Note>
        </section>

        {/* 11. TRACKING */}
        <section id="tracking" className="mt-12 scroll-mt-24">
          <SectionHeading
            icon={Activity}
            title="Tracking, Analytics And Attribution"
            description="Performance marketing depends on collecting useful information about what happens after someone sees or clicks an advertisement."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Link2} title="Tracking Links">
              Tracking parameters can help identify the source, campaign,
              medium or specific advertisement that brought a visitor.
            </InfoCard>

            <InfoCard icon={BarChart3} title="Analytics">
              Website or app analytics can reveal visits, user behaviour,
              conversions and engagement, depending on configuration.
            </InfoCard>

            <InfoCard icon={ShoppingCart} title="Conversion Tracking">
              Records important actions such as purchases, form submissions,
              phone calls or sign-ups.
            </InfoCard>

            <InfoCard icon={LayoutDashboard} title="Campaign Dashboards">
              Combine key metrics so marketers can compare campaign
              performance and make decisions.
            </InfoCard>
          </div>

          <div className="my-5 rounded-2xl border border-gray-200 bg-gray-50 p-5">
            <h3 className="font-bold text-gray-900">
              Example Of A Tracked Customer Journey
            </h3>

            <div className="mt-4 space-y-2">
              {[
                "Customer sees a social media advertisement.",
                "Customer clicks the advertisement.",
                "Customer visits the product page.",
                "Customer adds the product to the cart.",
                "Customer completes the purchase.",
                "Analytics records the events and campaign source where possible.",
              ].map((step, index) => (
                <div key={step}>
                  <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                      {index + 1}
                    </div>

                    <p className="text-sm leading-6 text-gray-700">{step}</p>
                  </div>

                  {index < 5 && (
                    <div className="flex justify-center py-1">
                      <ArrowDown size={15} className="text-blue-400" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <Note>
            Tracking can be incomplete because of consent choices, browser
            restrictions, blocked scripts, device changes, delayed purchases,
            payment flows and platform reporting differences. Recorded
            conversions may not represent every sale, and platforms may
            attribute the same sale differently.
          </Note>
        </section>
<AdSlot />
        {/* 12. OPTIMIZATION */}
        <section id="optimization" className="mt-12 scroll-mt-24">
          <SectionHeading
            icon={RefreshCw}
            title="How To Optimize Performance Marketing Campaigns"
            description="Optimization means improving campaign outcomes based on observed data, rather than changing settings randomly or assuming more spending will solve every problem."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Filter} title="Refine Targeting">
              Remove irrelevant audiences, search terms, placements or
              locations when evidence suggests they are wasting spend.
            </InfoCard>

            <InfoCard icon={Megaphone} title="Test Ad Creative">
              Test different headlines, images, videos, messages and
              value propositions.
            </InfoCard>

            <InfoCard icon={Link2} title="Improve Landing Pages">
              Make the destination page relevant, fast, clear, mobile
              friendly and easy to use.
            </InfoCard>

            <InfoCard icon={Wallet} title="Reallocate Budget">
              Move spending toward campaigns that produce better business
              outcomes, while considering volume and stability.
            </InfoCard>

            <InfoCard icon={Gauge} title="Review Conversion Quality">
              Evaluate whether recorded leads or sales are genuine,
              qualified, profitable and valuable.
            </InfoCard>

            <InfoCard icon={Clock} title="Give Tests Time">
              Avoid reacting to tiny data samples. Consider campaign
              volume, delays and how long customers take to convert.
            </InfoCard>
          </div>

          <ExampleBox title="A Campaign That Needs Improvement">
            Nova Mobile's campaign gets many clicks, but few customers
            complete a purchase. Instead of automatically increasing the
            budget, the business investigates:

            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Are the advertisements attracting the wrong people?</li>
              <li>Is the advertised price clearly displayed?</li>
              <li>Is the product available in stock?</li>
              <li>Does the website load well on mobile devices?</li>
              <li>Are delivery charges or conditions surprising customers?</li>
              <li>Is the checkout process difficult?</li>
              <li>Is purchase tracking working correctly?</li>
            </ul>
          </ExampleBox>

          <Note>
            The right optimization depends on the actual problem. A low
            click-through rate may require a different response from a
            high click-through rate but poor conversion rate.
          </Note>
        </section>

        {/* 13. REAL-WORLD EXAMPLE */}
        <section id="example" className="mt-12 scroll-mt-24">
          <SectionHeading
            icon={Store}
            title="Real-World Performance Marketing Example"
            description="Consider how a fictional smartphone retailer might use performance marketing to sell a phone while managing its advertising budget."
          />

          <div className="overflow-hidden rounded-2xl border border-gray-200">
            <div className="bg-gradient-to-r from-blue-700 to-indigo-700 p-5 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-100">
                Campaign Scenario
              </p>

              <h3 className="mt-1 text-xl font-bold">
                Nova Mobile — Smartphone Sales Campaign
              </h3>

              <p className="mt-2 text-sm leading-6 text-blue-100">
                Promote a smartphone with a good camera and battery life
                to customers looking for phones in a particular price range.
              </p>
            </div>

            <div className="space-y-4 p-5">
              <div>
                <p className="text-sm font-bold text-gray-900">Step 1 — Business Goal</p>
                <p className="mt-1 text-sm leading-7 text-gray-600">
                  Generate profitable smartphone sales, not merely
                  impressions or website visits.
                </p>
              </div>

              <div>
                <p className="text-sm font-bold text-gray-900">Step 2 — Audience</p>
                <p className="mt-1 text-sm leading-7 text-gray-600">
                  Reach relevant shoppers searching for smartphones or
                  exploring phone-related content.
                </p>
              </div>

              <div>
                <p className="text-sm font-bold text-gray-900">Step 3 — Campaigns</p>
                <p className="mt-1 text-sm leading-7 text-gray-600">
                  Run search advertisements for relevant queries and
                  social/video advertisements to introduce the product.
                </p>
              </div>

              <div>
                <p className="text-sm font-bold text-gray-900">Step 4 — Landing Page</p>
                <p className="mt-1 text-sm leading-7 text-gray-600">
                  Send shoppers to a product page with price, features,
                  warranty, availability, delivery details and a clear
                  purchase option.
                </p>
              </div>

              <div>
                <p className="text-sm font-bold text-gray-900">Step 5 — Measure</p>
                <p className="mt-1 text-sm leading-7 text-gray-600">
                  Review spend, clicks, purchases, conversion rate,
                  cost per purchase and revenue.
                </p>
              </div>

              <div>
                <p className="text-sm font-bold text-gray-900">Step 6 — Improve</p>
                <p className="mt-1 text-sm leading-7 text-gray-600">
                  Reduce irrelevant traffic, improve the product page,
                  test ad messages and adjust budget based on business results.
                </p>
              </div>
            </div>
          </div>

          <ExampleBox title="Illustrative Campaign Results">
            Assume Nova Mobile spends ₹15,000 on advertising and records
            ₹60,000 in sales attributed to the campaign.

            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-blue-100 bg-white p-3">
                <p className="text-xs text-gray-500">Ad Spend</p>
                <p className="mt-1 text-lg font-bold text-gray-900">₹15,000</p>
              </div>

              <div className="rounded-xl border border-blue-100 bg-white p-3">
                <p className="text-xs text-gray-500">Attributed Revenue</p>
                <p className="mt-1 text-lg font-bold text-gray-900">₹60,000</p>
              </div>

              <div className="rounded-xl border border-blue-100 bg-white p-3">
                <p className="text-xs text-gray-500">ROAS</p>
                <p className="mt-1 text-lg font-bold text-blue-700">4×</p>
              </div>

              <div className="rounded-xl border border-blue-100 bg-white p-3">
                <p className="text-xs text-gray-500">Meaning</p>
                <p className="mt-1 text-sm font-bold text-gray-900">
                  ₹4 Revenue Per ₹1 Ad Spend
                </p>
              </div>
            </div>
          </ExampleBox>

          <Note warning>
            The campaign's ₹60,000 revenue is not its profit. Nova Mobile
            must subtract the phone purchase cost, shipping, payment fees,
            discounts, returns, operating expenses and other relevant costs
            before deciding whether the campaign was financially successful.
          </Note>
        </section>

        {/* 14. COMMON MISTAKES */}
        <section id="mistakes" className="mt-12 scroll-mt-24">
          <SectionHeading
            icon={AlertTriangle}
            title="Common Performance Marketing Mistakes"
            description="A campaign can appear successful in an advertising dashboard and still fail to deliver meaningful business results."
          />

          <div className="space-y-3">
            {[
              {
                title: "Optimizing For Clicks Instead Of Outcomes",
                text: "A large number of clicks may look impressive but can produce few sales or qualified leads.",
              },
              {
                title: "Ignoring Profit Margins",
                text: "Generating revenue does not automatically mean the business is profitable after all costs.",
              },
              {
                title: "Poor Landing Page Experience",
                text: "Slow pages, confusing navigation, unclear pricing or difficult checkout can waste advertising traffic.",
              },
              {
                title: "Changing Campaigns Too Frequently",
                text: "Constant changes can make results harder to interpret and may disrupt automated optimization.",
              },
              {
                title: "Spending Without Reliable Tracking",
                text: "Without dependable conversion data, marketers may incorrectly identify which campaigns are working.",
              },
              {
                title: "Using The Wrong Audience",
                text: "Ads may attract people who are curious but unlikely to become actual customers.",
              },
              {
                title: "Expecting Immediate Profit",
                text: "New campaigns may require testing and learning. Not every campaign becomes profitable quickly—or ever.",
              },
              {
                title: "Ignoring Customer Experience",
                text: "Marketing cannot compensate indefinitely for poor service, product quality, misleading offers or lack of trust.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4"
              >
                <AlertTriangle size={18} className="mt-1 shrink-0 text-amber-500" />

                <div>
                  <h3 className="text-sm font-bold text-gray-900">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-gray-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
<AdSlot />
        {/* 15. PRACTICAL REALITY */}
        <section id="reality" className="mt-12 scroll-mt-24">
          <SectionHeading
            icon={Eye}
            title="The Practical Reality Of Performance Marketing"
            description="Performance marketing makes marketing more measurable, but it does not remove uncertainty or guarantee that money spent will generate a profitable return."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon={CircleDollarSign} title="You Can Lose Money">
              A campaign can spend its full budget without generating
              enough sales, qualified leads or revenue to recover the cost.
            </InfoCard>

            <InfoCard icon={Users} title="People Are Not Predictable">
              Customers may click an advertisement, compare competitors,
              delay their decision or never purchase.
            </InfoCard>

            <InfoCard icon={ShieldCheck} title="Tracking Is Not Perfect">
              Privacy restrictions, consent, devices, attribution rules
              and technical issues can affect reported results.
            </InfoCard>

            <InfoCard icon={TrendingUp} title="Competition Changes">
              Other advertisers may increase bids, introduce better offers
              or compete for the same customers.
            </InfoCard>

            <InfoCard icon={Store} title="The Product Still Matters">
              Pricing, product quality, availability, reputation,
              customer service and delivery can determine whether customers buy.
            </InfoCard>

            <InfoCard icon={Clock} title="Results Take Time">
              Some businesses need repeated exposure, follow-up,
              customer trust or longer buying cycles before a conversion happens.
            </InfoCard>
          </div>

          <Note warning>
            Performance marketing is a method of measuring and improving
            marketing activity. It is not a guaranteed-income model,
            automatic profit system or shortcut to successful sales.
          </Note>
        </section>

        {/* 16. CHECKLIST */}
        <section id="checklist" className="mt-12 scroll-mt-24">
          <SectionHeading
            icon={ClipboardCheck}
            title="Performance Marketing Campaign Checklist"
            description="Before spending money on a campaign, make sure the business understands what it wants to achieve, how it will measure results, and what happens after a person clicks."
          />

          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <div className="space-y-3">
              {[
                "Define one clear campaign objective.",
                "Understand the product, offer and profit margin.",
                "Identify the intended audience and service area.",
                "Choose an appropriate marketing channel.",
                "Set a realistic advertising budget and spending limits.",
                "Prepare relevant advertisements and creative material.",
                "Create a useful, mobile-friendly landing page.",
                "Check the purchase, enquiry or signup process.",
                "Configure and test conversion tracking.",
                "Identify the important performance metrics.",
                "Review the quality of leads or sales—not just quantity.",
                "Plan how campaigns will be evaluated and optimized.",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-xl bg-gray-50 p-3"
                >
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-green-600" />
                  <p className="text-sm leading-6 text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL SUMMARY */}
        <section className="mt-12 mb-10 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 to-indigo-800 p-6 text-white sm:p-8">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-white/10 p-2.5">
              <Target size={23} />
            </div>

            <div>
              <h2 className="text-2xl font-bold">The Key Takeaway</h2>

              <p className="mt-3 text-sm leading-7 text-blue-100">
                Performance marketing helps businesses connect marketing
                spending with measurable actions and business outcomes.
                By tracking campaigns, understanding customer behaviour
                and continuously improving their approach, businesses can
                make more informed marketing decisions.
              </p>

              <p className="mt-3 text-sm leading-7 text-white">
                But clicks, leads and revenue are only part of the story.
                The real goal is to acquire the right customers,
                deliver value, and generate sustainable business results
                after accounting for costs.
              </p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}