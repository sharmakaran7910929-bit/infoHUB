
import Link from "next/link";
import {
  ArrowRight,
  ArrowDown,
  Globe,
  Search,
  Users,
  Target,
  ShoppingCart,
  TrendingUp,
  MessageCircle,
  Mail,
  Video,
  Store,
  Lightbulb,
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  Megaphone,
  Eye,
  Wallet,
  Laptop,
  FileText,
  MousePointerClick,
  Smartphone,
  Building2,
  PlayCircle,
  MapPin,
  Clock,
  Sparkles,
  Repeat,
  Handshake,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "What Is Digital Marketing | How Businesses Get Customers Online | PriceTag HUB",
  description:
    "Learn what digital marketing really is, how businesses attract online customers, generate leads and sales, use digital channels, measure results and grow through real-world examples.",
};

const SectionHeading = ({ icon: Icon, title, description }) => (
  <div className="mb-7 text-left">
    <div className="mb-3 flex items-center gap-2 text-blue-700">
      <Icon size={21} />
      <span className="text-sm font-bold uppercase tracking-wider">
        Explore The Concept
      </span>
    </div>

    <h2 className="text-2xl font-bold leading-tight tracking-tight text-gray-950 sm:text-3xl lg:text-4xl">
      {title}
    </h2>

    {description && (
      <p className="mt-3 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg">
        {description}
      </p>
    )}
  </div>
);

const InfoCard = ({ icon: Icon, title, children }) => (
  <div className="h-full rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md">
    <div className="mb-4 inline-flex rounded-xl bg-blue-50 p-3 text-blue-700">
      <Icon size={23} />
    </div>
    <h3 className="mb-2 text-lg font-bold leading-snug text-gray-900">
      {title}
    </h3>
    <div className="text-sm leading-7 text-gray-600">{children}</div>
  </div>
);

const RealityBox = ({ title = "Reality Check", children }) => (
  <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
    <div className="mb-3 flex items-center gap-2 text-amber-800">
      <AlertTriangle size={20} />
      <h3 className="text-lg font-bold">{title}</h3>
    </div>
    <p className="text-sm leading-7 text-amber-900">{children}</p>
  </div>
);

const ExampleBox = ({ title, icon: Icon = Lightbulb, children }) => (
  <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/80 to-white p-5 sm:p-6">
    <div className="mb-3 flex items-center gap-3">
      <div className="rounded-xl bg-white p-2.5 text-blue-700 shadow-sm">
        <Icon size={21} />
      </div>
      <h3 className="text-xl font-bold text-gray-900">{title}</h3>
    </div>
    <div className="text-sm leading-7 text-gray-700">{children}</div>
  </div>
);

const ReadMore = ({ href, children }) => (
  <Link
    href={href}
    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
  >
    {children}
    <ArrowRight size={17} />
  </Link>
);

const UnderstandCard = ({ icon: Icon, title, text, href }) => (
  <Link
    href={href}
    className="group flex h-full gap-4 rounded-2xl border border-gray-200 bg-white p-4 transition hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-md sm:p-5"
  >
    <div className="shrink-0 rounded-xl bg-blue-50 p-3 text-blue-700 transition group-hover:bg-blue-100">
      <Icon size={22} />
    </div>

    <div className="min-w-0">
      <h3 className="font-bold leading-snug text-gray-900 group-hover:text-blue-700">
        {title}
      </h3>
      <p className="mt-1 text-sm leading-6 text-gray-600">{text}</p>
      <div className="mt-3 flex items-center gap-1 text-xs font-bold text-blue-700">
        Jump To Section <ArrowRight size={14} />
      </div>
    </div>
  </Link>
);

export default function DigitalMarketingPage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-16 px-4 pb-16 text-left sm:px-6 lg:px-8 m-4">

      {/* ================= HERO ================= */}
      <section className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 p-5 sm:p-8 lg:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

          {/* Hero Text */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-blue-700">
              <Sparkles size={15} />
              Business · Technology · Growth
            </div>

            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-gray-950 sm:text-5xl lg:text-6xl">
              What Is
              <span className="block text-blue-700">Digital Marketing?</span>
            </h1>

            <h2 className="mt-4 text-xl font-bold leading-snug text-gray-700 sm:text-2xl">
              How Businesses Find Customers In The Online World
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
              A business can have a great product, fair prices and excellent
              service—but still struggle if potential customers don't know
              it exists. Digital marketing helps businesses get discovered
              online, attract the right people, build trust and turn interest
              into real enquiries and sales.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {[
                { icon: Globe, label: "Online Visibility" },
                { icon: Target, label: "Right Audience" },
                { icon: TrendingUp, label: "Business Growth" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-white px-3 py-2.5 text-sm font-bold text-gray-800"
                >
                  <item.icon size={17} className="text-blue-600" />
                  {item.label}
                </div>
              ))}
            </div>
          </div>

          {/* Hero Diagram */}
          <div className="rounded-3xl border border-blue-200 bg-white p-5 shadow-sm sm:p-6">
            <h3 className="text-xl font-bold text-gray-900">
              From Internet User To Customer
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              How online marketing creates a path to a sale
            </p>

            <div className="mt-5 space-y-3">
              <div className="rounded-2xl bg-gradient-to-r from-blue-50 to-sky-100 p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-white p-3 text-blue-700">
                    <Globe size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Online Channels</p>
                    <p className="text-xs leading-5 text-gray-600">
                      Google · Social Media · Websites · Videos
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-center text-blue-500">
                <ArrowDown size={22} />
              </div>

              <div className="rounded-2xl border border-blue-100 bg-white p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                    <Eye size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Attention & Interest</p>
                    <p className="text-xs leading-5 text-gray-600">
                      A customer discovers and explores the business
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-center text-blue-500">
                <ArrowDown size={22} />
              </div>

              <div className="rounded-2xl border border-sky-200 bg-sky-50 p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-white p-3 text-sky-700">
                    <Handshake size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Trust & Consideration</p>
                    <p className="text-xs leading-5 text-gray-600">
                      Reviews, information, comparisons and interaction
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-center text-blue-500">
                <ArrowDown size={22} />
              </div>

              <div className="rounded-2xl bg-blue-700 p-4 text-white">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-white/15 p-3">
                    <ShoppingCart size={24} />
                  </div>
                  <div>
                    <p className="font-bold">Action & Growth</p>
                    <p className="text-xs leading-5 text-blue-100">
                      Leads · Purchases · Bookings · Repeat Customers
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ================= WHAT YOU WILL UNDERSTAND ================= */}
      <section id="understand">
        <SectionHeading
          icon={Lightbulb}
          title="What You Will Understand"
          description="Don't just learn the definition. Jump directly to the real questions businesses face when trying to get customers online."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <UnderstandCard
            icon={Target}
            title="Why Businesses Need Digital Marketing"
            text="Understand the customer visibility problem and why a good business can struggle without reach."
            href="#business-problem"
          />

          <UnderstandCard
            icon={Repeat}
            title="How Digital Marketing Works"
            text="Follow the complete journey from someone discovering a business to becoming a paying customer."
            href="#how-it-works"
          />

          <UnderstandCard
            icon={Megaphone}
            title="Types Of Digital Marketing"
            text="Understand the major online marketing channels and what each one actually does."
            href="#marketing-channels"
          />

          <UnderstandCard
            icon={Store}
            title="Real Business Examples"
            text="See how a shop, restaurant, online store and service business can use digital marketing."
            href="#real-examples"
          />

          <UnderstandCard
            icon={Wallet}
            title="Organic Vs Paid Marketing"
            text="Understand free visibility, paid advertisements, their trade-offs and why businesses use both."
            href="#organic-paid"
          />

          <UnderstandCard
            icon={BarChart3}
            title="Marketing Results & Reality"
            text="Learn what businesses measure, common mistakes and what digital marketing cannot guarantee."
            href="#measurement"
          />
        </div>
      </section>

      {/* ================= BUSINESS PROBLEM ================= */}
      <section id="business-problem">
        <SectionHeading
          icon={Target}
          title="Why Businesses Need Digital Marketing"
          description="The real problem isn't always the product or service. Sometimes the problem is simply that potential customers never discover the business."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5 sm:p-6">
            <h3 className="text-xl font-bold text-gray-900">
              A Business With Limited Reach
            </h3>

            <div className="mt-4 space-y-3">
              {[
                "Most potential customers don't know the business exists.",
                "Customers outside its immediate area may never hear about it.",
                "People can't easily check its products, prices or services.",
                "Competitors may appear first when customers search online.",
              ].map((text) => (
                <div key={text} className="flex gap-3 text-sm leading-6 text-gray-700">
                  <AlertTriangle size={18} className="mt-1 shrink-0 text-orange-500" />
                  {text}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5 sm:p-6">
            <h3 className="text-xl font-bold text-gray-900">
              What Digital Marketing Changes
            </h3>

            <div className="mt-4 space-y-3">
              {[
                "The business can appear where customers are searching.",
                "Products and services can be presented to a wider audience.",
                "People can interact before visiting or purchasing.",
                "Marketing efforts can be tracked to understand performance.",
              ].map((text) => (
                <div key={text} className="flex gap-3 text-sm leading-6 text-gray-700">
                  <CheckCircle2 size={18} className="mt-1 shrink-0 text-blue-600" />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        <ExampleBox title="A Simple Real-Life Situation" icon={Store}>
          Two shops sell similar laptops at similar prices. One depends
          almost entirely on people passing by. The other has its location
          on Google, publishes laptop comparisons, shares offers on social
          media and runs local search ads. The second shop has more ways
          to be discovered by someone who is already looking for a laptop.
          That additional visibility creates an opportunity—not an automatic sale.
        </ExampleBox>
      </section>
<AdSlot />
      {/* ================= WHAT IS IT ================= */}
      <section id="definition">
        <SectionHeading
          icon={Globe}
          title="What Is Digital Marketing?"
          description="Digital marketing is the use of digital platforms, channels and technologies to promote a business, product or service, connect with potential customers and encourage actions that support business goals."
        />

        <div className="rounded-3xl border border-blue-100 bg-white p-5 shadow-sm sm:p-7">
          <p className="text-base leading-7 text-gray-700">
            Instead of relying only on physical advertising, direct selling or
            word of mouth, businesses can use the internet to reach people
            while they search, watch videos, use social media, read content,
            shop or communicate online.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Search, title: "Get Discovered", text: "Show up when people search." },
              { icon: Eye, title: "Get Attention", text: "Make people notice your offer." },
              { icon: MessageCircle, title: "Build Trust", text: "Answer doubts and demonstrate value." },
              { icon: ShoppingCart, title: "Generate Action", text: "Encourage purchase, enquiry or booking." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl bg-blue-50 p-4">
                <item.icon size={23} className="mb-3 text-blue-700" />
                <h3 className="font-bold text-gray-900">{item.title}</h3>
                <p className="mt-1 text-sm leading-6 text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CHANNELS ================= */}
      <section id="marketing-channels">
        <SectionHeading
          icon={Megaphone}
          title="Different Ways Businesses Do Digital Marketing"
          description="There is no single digital marketing method. Each channel solves a different problem—some help customers find you, some create awareness and some help convert interest into sales."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={Search} title="Search Engine Marketing">
            Reach people searching for products, services or information.
            This includes organic search visibility and paid search campaigns.
          </InfoCard>

          <InfoCard icon={Users} title="Social Media Marketing">
            Build awareness, share updates, interact with customers and
            develop an audience on social platforms.
          </InfoCard>

          <InfoCard icon={FileText} title="Content Marketing">
            Create useful articles, guides and resources that help people
            solve problems and make decisions.
          </InfoCard>

          <InfoCard icon={Wallet} title="Paid Advertising">
            Pay for exposure through search, social media, display,
            shopping placements and other digital advertising.
          </InfoCard>

          <InfoCard icon={Mail} title="Email Marketing">
            Send updates, offers, product information and follow-ups to
            people who have agreed to receive communication.
          </InfoCard>

          <InfoCard icon={Video} title="Video Marketing">
            Use product demos, tutorials, reviews, explainers and short
            videos to educate, demonstrate or promote.
          </InfoCard>
        </div>

        <div className="mt-6 rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 to-sky-100 p-5 sm:p-7">
          <h3 className="text-2xl font-bold text-gray-950">
            Want To Understand Every Type In Detail?
          </h3>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-gray-700">
            Each digital marketing channel has its own purpose, process,
            advantages, limitations and use cases. Businesses choose
            different combinations based on their audience and goals.
          </p>
          <ReadMore href="/marketing/types-of-digital-marketing">
            Read More – Types Of Digital Marketing
          </ReadMore>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section id="how-it-works">
        <SectionHeading
          icon={Repeat}
          title="How Digital Marketing Actually Works"
          description="A customer rarely sees one post and immediately buys. Often, they discover a business, explore what it offers, compare alternatives and take action only after gaining enough confidence."
        />

        <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-gradient-to-br from-gray-50 to-blue-50 p-5 sm:p-7">
          <div className="space-y-4">
            {[
              {
                number: "01",
                icon: Search,
                title: "Discovery",
                color: "bg-blue-100 text-blue-700",
                text: "A customer searches Google, sees a social media post, watches a video or comes across an advertisement.",
              },
              {
                number: "02",
                icon: Eye,
                title: "Interest",
                color: "bg-sky-100 text-sky-700",
                text: "They visit the website, view products, read information or explore the business.",
              },
              {
                number: "03",
                icon: MessageCircle,
                title: "Evaluation",
                color: "bg-indigo-100 text-indigo-700",
                text: "They compare price, quality, reviews, features, credibility and competitors.",
              },
              {
                number: "04",
                icon: ShoppingCart,
                title: "Action",
                color: "bg-blue-100 text-blue-700",
                text: "They buy, book, call, message, visit the store or submit an enquiry.",
              },
              {
                number: "05",
                icon: Repeat,
                title: "Retention",
                color: "bg-sky-100 text-sky-700",
                text: "Good service, relevant follow-ups and useful communication can bring them back.",
              },
            ].map((item, index) => (
              <div key={item.number}>
                <div className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                    <item.icon size={24} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-blue-700">STEP {item.number}</div>
                    <h3 className="mt-1 text-lg font-bold text-gray-900">{item.title}</h3>
                    <p className="mt-1 text-sm leading-7 text-gray-600">{item.text}</p>
                  </div>
                </div>
                {index !== 4 && (
                  <div className="flex justify-center py-2 text-blue-500">
                    <ArrowDown size={21} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
<AdSlot />
      {/* ================= REAL EXAMPLES ================= */}
      <section id="real-examples">
        <SectionHeading
          icon={Store}
          title="Digital Marketing Examples From Real Business Situations"
          description="Different businesses use digital marketing differently. Their goals, customers, products and buying process determine which activities make sense."
        />

        <div className="space-y-5">
          <ExampleBox title="1. Local Laptop Shop" icon={Laptop}>
            <p>
              A local laptop shop wants more students, professionals and
              nearby customers to contact it or visit the store.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-white p-4">
                <h4 className="font-bold text-blue-700">What It Does</h4>
                <p className="mt-2">Creates a Google Business Profile, publishes laptop buying guides, posts product videos and promotes local offers.</p>
              </div>
              <div className="rounded-xl bg-white p-4">
                <h4 className="font-bold text-blue-700">Customer Gets</h4>
                <p className="mt-2">Product information, location, pricing details, comparisons and a way to contact the shop.</p>
              </div>
              <div className="rounded-xl bg-white p-4">
                <h4 className="font-bold text-blue-700">Business Goal</h4>
                <p className="mt-2">Relevant enquiries, more store visits and product sales.</p>
              </div>
            </div>
          </ExampleBox>

          <ExampleBox title="2. Online Clothing Store" icon={ShoppingCart}>
            <p>
              An online clothing business has products available but very
              few visitors and orders.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-white p-4">
                <h4 className="font-bold text-blue-700">What It Does</h4>
                <p className="mt-2">Publishes reels, product photos, creator videos, shopping ads and promotional campaigns.</p>
              </div>
              <div className="rounded-xl bg-white p-4">
                <h4 className="font-bold text-blue-700">Customer Gets</h4>
                <p className="mt-2">Product discovery, outfit ideas, sizing information, reviews and convenient shopping.</p>
              </div>
              <div className="rounded-xl bg-white p-4">
                <h4 className="font-bold text-blue-700">Business Goal</h4>
                <p className="mt-2">Increase relevant visitors, orders and returning customers.</p>
              </div>
            </div>
          </ExampleBox>

          <ExampleBox title="3. Website Development Company" icon={Building2}>
            <p>
              A web development company wants small businesses to contact
              it for website development and software projects.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-white p-4">
                <h4 className="font-bold text-blue-700">What It Does</h4>
                <p className="mt-2">Creates service pages, portfolio, project examples, pricing guides, runs search ads and publishes helpful content.</p>
              </div>
              <div className="rounded-xl bg-white p-4">
                <h4 className="font-bold text-blue-700">Customer Gets</h4>
                <p className="mt-2">Proof of work, service details, cost expectations, process and answers before contacting the company.</p>
              </div>
              <div className="rounded-xl bg-white p-4">
                <h4 className="font-bold text-blue-700">Business Goal</h4>
                <p className="mt-2">Qualified project enquiries and new clients.</p>
              </div>
            </div>
          </ExampleBox>

          <ExampleBox title="4. Restaurant" icon={Store}>
            <p>
              A restaurant has good food but people in nearby areas don't
              know it exists.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-white p-4">
                <h4 className="font-bold text-blue-700">What It Does</h4>
                <p className="mt-2">Shares food photos, menu, location, customer reviews, videos and local advertisements.</p>
              </div>
              <div className="rounded-xl bg-white p-4">
                <h4 className="font-bold text-blue-700">Customer Gets</h4>
                <p className="mt-2">Food discovery, menu information, directions, reviews and ordering options.</p>
              </div>
              <div className="rounded-xl bg-white p-4">
                <h4 className="font-bold text-blue-700">Business Goal</h4>
                <p className="mt-2">More local customers, orders, bookings and repeat visits.</p>
              </div>
            </div>
          </ExampleBox>
        </div>
      </section>

      {/* ================= RIGHT AUDIENCE ================= */}
      <section id="target-audience">
        <SectionHeading
          icon={Users}
          title="Why The Right Audience Matters More Than Just Views"
          description="A marketing campaign can reach thousands of people and still fail to generate business. The important question is whether it reaches people who actually need what you're selling."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-gray-200 bg-gray-50 p-5 sm:p-6">
            <div className="mb-4 inline-flex rounded-xl bg-gray-200 p-3 text-gray-600">
              <Users size={25} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Large But Irrelevant Reach</h3>
            <div className="mt-4 rounded-2xl bg-white p-5">
              <div className="text-3xl font-bold text-gray-800">10,000 Views</div>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Most viewers aren't interested in the product, don't need it
                or cannot buy it.
              </p>
            </div>
            <p className="mt-3 text-sm leading-7 text-gray-600">
              High reach can look successful while producing very few customers.
            </p>
          </div>

          <div className="rounded-3xl border border-blue-200 bg-blue-50 p-5 sm:p-6">
            <div className="mb-4 inline-flex rounded-xl bg-white p-3 text-blue-700">
              <Target size={25} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Relevant Customer Reach</h3>
            <div className="mt-4 rounded-2xl bg-white p-5">
              <div className="text-3xl font-bold text-blue-700">500 Relevant People</div>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                People who have the need, interest, buying intent or
                characteristics that fit the product.
              </p>
            </div>
            <p className="mt-3 text-sm leading-7 text-gray-600">
              A smaller but relevant audience can produce more enquiries
              and actual sales.
            </p>
          </div>
        </div>

        <RealityBox>
          Reach is not the same as demand. A business should focus on
          relevant traffic, customer intent and real results—not just
          follower counts or viral numbers.
        </RealityBox>
      </section>

      {/* ================= DIGITAL VS TRADITIONAL ================= */}
      <section id="comparison">
        <SectionHeading
          icon={Laptop}
          title="Digital Marketing Vs Traditional Marketing"
          description="Both methods help businesses reach customers. They differ in where the message appears, how audiences are reached and how results can be measured."
        />

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
          <div className="grid grid-cols-2 bg-blue-50">
            <div className="p-4 sm:p-5">
              <h3 className="text-lg font-bold text-blue-800">Digital Marketing</h3>
            </div>
            <div className="border-l border-blue-100 p-4 sm:p-5">
              <h3 className="text-lg font-bold text-gray-800">Traditional Marketing</h3>
            </div>
          </div>

          {[
            ["Search engines, websites, apps and social media", "TV, radio, print, billboards and physical promotions"],
            ["Target audiences based on intent, interests and behaviour", "Often broader geographic, demographic or mass audiences"],
            ["Many actions can be tracked digitally", "Results often require surveys, estimates or other measurement"],
            ["Campaigns can be adjusted relatively quickly", "Changes can require new production or placement costs"],
            ["Can reach audiences across locations", "Strong for local presence and broad offline exposure"],
          ].map((row, i) => (
            <div key={i} className="grid grid-cols-2 border-t border-gray-200 text-sm">
              <div className="p-4 leading-6 text-gray-700">{row[0]}</div>
              <div className="border-l border-gray-200 p-4 leading-6 text-gray-700">{row[1]}</div>
            </div>
          ))}
        </div>

        <RealityBox>
          Digital marketing isn't always superior. A local billboard, newspaper
          advertisement, event sponsorship or personal referral may work better
          for certain customers. The business should choose based on the
          audience and objective, not because a channel is fashionable.
        </RealityBox>
      </section>
<AdSlot />
      {/* ================= ORGANIC VS PAID ================= */}
      <section id="organic-paid">
        <SectionHeading
          icon={TrendingUp}
          title="Organic Marketing Vs Paid Marketing"
          description="Businesses can earn visibility over time or pay for distribution to reach people sooner. These are two different approaches, and both require a strategy."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-5 sm:p-6">
            <div className="mb-4 inline-flex rounded-xl bg-white p-3 text-blue-700">
              <Lightbulb size={25} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Organic Marketing</h3>
            <p className="mt-3 text-sm leading-7 text-gray-600">
              Earn attention through search visibility, helpful content,
              social media activity, recommendations and community interaction.
            </p>
            <div className="mt-4 rounded-2xl bg-white p-4">
              <h4 className="font-bold text-blue-700">Example</h4>
              <p className="mt-1 text-sm leading-6 text-gray-600">
                A laptop store publishes a useful laptop buying guide.
                Someone finds it through Google without the store paying
                for that particular click.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-blue-700">
              Cost: Time, effort, content and resources
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-gradient-to-br from-sky-50 to-white p-5 sm:p-6">
            <div className="mb-4 inline-flex rounded-xl bg-white p-3 text-sky-700">
              <Wallet size={25} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Paid Marketing</h3>
            <p className="mt-3 text-sm leading-7 text-gray-600">
              Pay platforms to display ads to selected audiences, people
              searching for specific products or visitors likely to be
              interested in an offer.
            </p>
            <div className="mt-4 rounded-2xl bg-white p-4">
              <h4 className="font-bold text-sky-700">Example</h4>
              <p className="mt-1 text-sm leading-6 text-gray-600">
                A laptop store pays Google to appear when someone searches
                for laptops for students in its city.
              </p>
            </div>
            <p className="mt-4 text-sm font-bold text-sky-700">
              Cost: Advertising budget and campaign management
            </p>
          </div>
        </div>

        <RealityBox>
          Organic visibility is not free—it takes work and time. Paid reach
          isn't guaranteed to be profitable. Businesses often combine both:
          paid marketing for targeted reach and organic marketing for
          long-term visibility, trust and additional customer acquisition.
        </RealityBox>
      </section>

      {/* ================= STRATEGY ================= */}
      <section id="strategy">
        <SectionHeading
          icon={Target}
          title="How To Build A Digital Marketing Strategy"
          description="Instead of posting randomly or spending money without direction, a business should build its marketing around a clear customer, goal and path to action."
        />

        <div className="space-y-4">
          {[
            {
              n: "01",
              icon: Users,
              title: "Understand The Customer",
              text: "Who needs your product? What problem are they facing? What do they search for? Where do they spend time online?",
            },
            {
              n: "02",
              icon: Target,
              title: "Set A Specific Goal",
              text: "Choose a meaningful outcome: more calls, enquiries, purchases, bookings, awareness or repeat customers.",
            },
            {
              n: "03",
              icon: Globe,
              title: "Choose The Right Channel",
              text: "Use search, social media, video, email or advertising based on how your target customers discover and evaluate products.",
            },
            {
              n: "04",
              icon: FileText,
              title: "Create A Valuable Message",
              text: "Show what you offer, how it solves the problem, why it matters and why people should trust you.",
            },
            {
              n: "05",
              icon: MousePointerClick,
              title: "Make The Next Action Easy",
              text: "Provide a clear way to buy, enquire, book, call, message or visit. Remove unnecessary steps.",
            },
            {
              n: "06",
              icon: BarChart3,
              title: "Measure And Improve",
              text: "Check what generated actual customers and revenue. Improve weak points before spending more.",
            },
          ].map((item) => (
            <div
              key={item.n}
              className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-4 sm:p-5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <item.icon size={23} />
              </div>
              <div>
                <div className="text-xs font-bold text-blue-700">STEP {item.n}</div>
                <h3 className="mt-1 text-lg font-bold text-gray-900">{item.title}</h3>
                <p className="mt-1 text-sm leading-7 text-gray-600">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CUSTOMER JOURNEY ================= */}
      <section id="customer-journey">
        <SectionHeading
          icon={MousePointerClick}
          title="Marketing Brings Visitors—The Business Must Convert Them"
          description="Getting a visitor to your website is only part of the job. What happens after they arrive strongly affects whether digital marketing creates business value."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <InfoCard icon={Search} title="Discover">
            A person finds your business through a search, advertisement,
            video or social media post.
          </InfoCard>

          <InfoCard icon={Laptop} title="Explore">
            They visit your website or product page to understand your
            product, service, price and offer.
          </InfoCard>

          <InfoCard icon={MessageCircle} title="Build Confidence">
            Reviews, proof of work, clear details and answers reduce
            uncertainty about buying.
          </InfoCard>

          <InfoCard icon={ShoppingCart} title="Convert">
            The customer buys, contacts you, books a service or takes
            another action that matters to your business.
          </InfoCard>
        </div>

        <ExampleBox title="Why Traffic Alone Doesn't Save A Business" icon={MousePointerClick}>
          Suppose an advertisement brings 1,000 visitors to a website.
          But the page loads slowly, the product details are incomplete,
          the price is unclear and there's no convenient checkout. The
          campaign may generate traffic without generating orders.
          In this situation, fixing the website and buying experience
          could be more valuable than increasing advertising spend.
        </ExampleBox>
      </section>

      {/* ================= MEASUREMENT ================= */}
      <section id="measurement">
        <SectionHeading
          icon={BarChart3}
          title="How To Measure Digital Marketing Success"
          description="Likes and views may indicate attention, but business owners need to know whether their marketing is generating enquiries, customers and enough profit to justify its cost."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={Eye} title="Reach & Impressions">
            How many people saw the marketing and how often it was displayed.
          </InfoCard>

          <InfoCard icon={MousePointerClick} title="Clicks & Traffic">
            How many people clicked and visited the website or destination.
          </InfoCard>

          <InfoCard icon={MessageCircle} title="Leads">
            Phone calls, messages, enquiries, sign-ups and bookings.
          </InfoCard>

          <InfoCard icon={ShoppingCart} title="Conversions">
            Completed purchases or other specific actions the business wants.
          </InfoCard>

          <InfoCard icon={Wallet} title="Acquisition Cost">
            How much the business spends to acquire an enquiry or customer.
          </InfoCard>

          <InfoCard icon={TrendingUp} title="Revenue & Profit">
            How much money customers generate and whether the business is profitable after costs.
          </InfoCard>
        </div>

        <ExampleBox title="Example: Was A ₹2,000 Campaign Worth It?" icon={BarChart3}>
          <p>
            A business runs a campaign and wants to evaluate the result,
            rather than just looking at how many people saw the ad.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Ad Spend", value: "₹2,000" },
              { label: "Enquiries", value: "20" },
              { label: "Customers", value: "4" },
              { label: "Cost / Customer", value: "₹500" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-white p-3">
                <p className="text-xs leading-5 text-gray-500">{item.label}</p>
                <p className="mt-1 text-xl font-bold text-gray-900 sm:text-2xl">{item.value}</p>
              </div>
            ))}
          </div>

          <p className="mt-4">
            The campaign acquired four customers at ₹500 each. Whether this
            is good or bad depends on the profit earned from those
            customers, other operating costs and whether they return.
            Customer acquisition cost alone doesn't establish profitability.
          </p>
        </ExampleBox>
      </section>
<AdSlot />
      {/* ================= MISTAKES ================= */}
      <section id="mistakes">
        <SectionHeading
          icon={AlertTriangle}
          title="Digital Marketing Mistakes That Waste Time And Money"
          description="Many businesses are active online but don't make progress because they confuse marketing activity with business results."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              title: "Chasing Views Instead Of Customers",
              text: "Viral content may attract people who have no interest in your product or service.",
            },
            {
              title: "Trying Every Platform",
              text: "Managing too many channels without enough resources can lead to poor quality and inconsistency.",
            },
            {
              title: "Advertising Without A Clear Goal",
              text: "Spending money without knowing the target audience, offer or expected outcome.",
            },
            {
              title: "Neglecting The Website",
              text: "A weak landing page can lose the customers that marketing worked hard to attract.",
            },
            {
              title: "Expecting Immediate Results",
              text: "Trust, organic visibility and customer relationships may take time to develop.",
            },
            {
              title: "Ignoring Data",
              text: "Making decisions from assumptions instead of tracking enquiries, sales and costs.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-gray-200 bg-white p-5">
              <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-gray-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= REALITY ================= */}
      <section id="reality">
        <SectionHeading
          icon={AlertTriangle}
          title="The Reality Of Digital Marketing"
          description="Digital marketing can create new opportunities, but it is not a shortcut to guaranteed customers, instant growth or easy money."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-green-200 bg-green-50 p-5 sm:p-6">
            <h3 className="text-xl font-bold text-green-900">
              What Digital Marketing Can Do
            </h3>
            <div className="mt-4 space-y-3">
              {[
                "Expand visibility beyond physical locations.",
                "Help customers find a business while searching.",
                "Present products and services to interested audiences.",
                "Build awareness and trust through useful information.",
                "Generate enquiries and sales opportunities.",
                "Measure and improve many marketing activities.",
              ].map((text) => (
                <div key={text} className="flex gap-2 text-sm leading-6 text-green-900">
                  <CheckCircle2 size={17} className="mt-1 shrink-0" />
                  {text}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-red-200 bg-red-50 p-5 sm:p-6">
            <h3 className="text-xl font-bold text-red-900">
              What Digital Marketing Cannot Guarantee
            </h3>
            <div className="mt-4 space-y-3">
              {[
                "Guaranteed sales, leads or profit.",
                "Instant popularity or viral growth.",
                "Customers just because a website exists.",
                "Success simply by increasing ad spend.",
                "That every campaign will be profitable.",
                "That results will remain permanent.",
              ].map((text) => (
                <div key={text} className="flex gap-2 text-sm leading-6 text-red-900">
                  <AlertTriangle size={17} className="mt-1 shrink-0" />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-gray-200 bg-gray-50 p-5 sm:p-6">
          <h3 className="text-xl font-bold text-gray-900">
            The Most Important Business Reality
          </h3>
          <p className="mt-3 text-sm leading-7 text-gray-700">
            Marketing can bring people to your business, but the product,
            pricing, service quality, reputation and customer experience
            influence whether they buy and return. If the business has
            little demand or a weak offer, digital marketing won't
            automatically fix it. It may simply bring more people to
            experience the same problem.
          </p>
        </div>
      </section>

      {/* ================= STARTER ================= */}
      <section id="start">
        <SectionHeading
          icon={Lightbulb}
          title="How A Small Business Can Start Digital Marketing"
          description="You don't need to start with every channel or a large advertising budget. Begin with a practical system that helps customers find you and makes it easy to take action."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <InfoCard icon={Target} title="1. Define Your Objective">
            Choose what you want to achieve: calls, enquiries, sales,
            store visits, awareness or repeat customers.
          </InfoCard>

          <InfoCard icon={Users} title="2. Understand Your Audience">
            Know who needs your product, their problems, budget, location
            and where they look for information.
          </InfoCard>

          <InfoCard icon={Globe} title="3. Establish Your Presence">
            Set up a website or landing page and relevant business profiles
            with accurate details and clear contact information.
          </InfoCard>

          <InfoCard icon={FileText} title="4. Create Helpful Content">
            Publish useful information, product details, demonstrations,
            examples, FAQs and proof of your work.
          </InfoCard>

          <InfoCard icon={Megaphone} title="5. Promote Strategically">
            Choose relevant social channels, search visibility or paid
            campaigns to reach the audience you want.
          </InfoCard>

          <InfoCard icon={BarChart3} title="6. Review & Improve">
            Check actual enquiries, customer quality, sales and costs.
            Continue what works and fix what doesn't.
          </InfoCard>
        </div>
      </section>
<AdSlot />
      {/* ================= TAKEAWAY ================= */}
      <section className="rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-sky-100 p-5 sm:p-8 lg:p-10">
        <SectionHeading
          icon={TrendingUp}
          title="Digital Marketing Is About More Than Being Online"
          description="The real purpose is to connect a business with people who need it and help those people move from discovery to a confident decision."
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { icon: Users, title: "Reach", text: "Find relevant people" },
            { icon: Eye, title: "Attract", text: "Earn their attention" },
            { icon: Handshake, title: "Build Trust", text: "Give them confidence" },
            { icon: ShoppingCart, title: "Convert", text: "Encourage action" },
            { icon: Repeat, title: "Retain", text: "Keep relationships" },
          ].map((item, index) => (
            <div key={item.title} className="rounded-2xl border border-blue-100 bg-white p-4">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <item.icon size={21} />
              </div>
              <h3 className="font-bold text-gray-900">{item.title}</h3>
              <p className="mt-1 text-sm leading-6 text-gray-600">{item.text}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-base leading-7 text-gray-700">
          A strong digital marketing system isn't about being everywhere.
          It's about reaching the right people, providing genuine value,
          making the next step easy and measuring whether those efforts
          actually help the business grow.
        </p>

        <div className="mt-6 rounded-2xl border border-blue-200 bg-white p-5">
          <h3 className="text-xl font-bold text-gray-900">
            Next: Explore The Types Of Digital Marketing
          </h3>
          <p className="mt-2 text-sm leading-7 text-gray-600">
            Now that you understand the overall concept, explore the
            different digital marketing channels, how each one works,
            their advantages, limitations and when businesses use them.
          </p>
          <ReadMore href="/marketing/types-of-digital-marketing">
            Read More – Types Of Digital Marketing
          </ReadMore>
        </div>
      </section>

    </main>
  );
}
