
import Link from "next/link";
import {
  ArrowRight,
  ArrowDown,
  Search,
  Globe,
  Megaphone,
  Users,
  FileText,
  Mail,
  ShoppingBag,
  Video,
  Handshake,
  MapPin,
  Smartphone,
  Target,
  TrendingUp,
  BarChart3,
  MousePointerClick,
  Store,
  MessageCircle,
  Wallet,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Eye,
  Repeat,
  Building2,
  PlayCircle,
  Sparkles,
  Clock,
  Zap,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Types of Digital Marketing | Channels, Examples & How They Work | PriceTag HUB",
  description:
    "Understand the 10 major types of digital marketing, including SEO, paid advertising, social media, content, email, affiliate, influencer, video, local and mobile marketing, with real-world examples and practical guidance.",
};

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="mb-8 max-w-3xl">
      <div className="mb-3 flex items-center gap-2 text-blue-600">
        <Icon size={22} />
        <span className="text-sm font-bold">Understand The Business</span>
      </div>
      <h2 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-8 text-slate-600 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
          <Icon size={21} />
        </div>
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      </div>
      <p className="text-sm leading-7 text-slate-600">{children}</p>
    </div>
  );
}

function RealityBox({ children }) {
  return (
    <div className="my-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
      <div className="mb-2 flex items-center gap-2 text-amber-800">
        <AlertTriangle size={20} />
        <h3 className="text-lg font-bold">Reality Check</h3>
      </div>
      <div className="text-sm leading-7 text-amber-950">{children}</div>
    </div>
  );
}

function ExampleBox({ title, children }) {
  return (
    <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-sky-50 p-5 sm:p-6">
      <div className="mb-2 flex items-center gap-2 text-blue-700">
        <Lightbulb size={20} />
        <h3 className="text-lg font-bold">{title}</h3>
      </div>
      <div className="text-sm leading-7 text-slate-700">{children}</div>
    </div>
  );
}

function UnderstandCard({ icon: Icon, title, description, href }) {
  return (
    <a
      href={href}
      className="group rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-blue-300 hover:bg-blue-50"
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
          <Icon size={20} />
        </div>
        <ArrowRight
          size={18}
          className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
        />
      </div>
      <h3 className="font-bold text-slate-900">{title}</h3>
      <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
      <p className="mt-3 text-xs font-bold text-blue-600">Jump To Section</p>
    </a>
  );
}

const channels = [
  {
    id: "seo",
    number: "01",
    icon: Search,
    title: "Search Engine Optimization (SEO)",
    tagline: "Get discovered when people search for information or products.",
    description:
      "SEO focuses on improving a website's visibility in unpaid search results. Businesses create useful pages, answer questions, improve website structure, and make content easier for search engines to understand. Search visibility can bring visitors who are already interested in a particular topic, service or product.",
    works:
      "Businesses with products, services or information that people actively search for. It is valuable when customers research before making a decision.",
    example:
      "A Ludhiana web-development company publishes a page explaining website costs for small businesses. Someone searching for website development pricing may discover the company through that page.",
    limitation:
      "SEO takes time and ranking is not guaranteed. Competition may be strong, and even high traffic may not convert into customers.",
    color: "blue",
  },
  {
    id: "paid-advertising",
    number: "02",
    icon: Megaphone,
    title: "Paid Search & Digital Advertising",
    tagline: "Pay platforms to reach selected audiences and gain visibility.",
    description:
      "Paid digital advertising allows businesses to pay platforms to show advertisements to selected audiences. Search ads may appear when someone searches for particular keywords, while other ads can reach people based on interests, location, context or audience signals. PPC is a common pricing model, but not all digital ads charge per click.",
    works:
      "Businesses that need quicker exposure, want to promote offers, test demand, launch products or reach specific audiences.",
    example:
      "An AC repair business runs Google search ads for repair-related searches within its service area. It tracks enquiries and how many become actual repair jobs.",
    limitation:
      "Ads require budget. Clicks are not guaranteed sales, and targeting, competition, landing pages or the offer can make advertising unprofitable.",
    color: "violet",
  },
  {
    id: "social-media",
    number: "03",
    icon: Users,
    title: "Social Media Marketing",
    tagline: "Build visibility, conversations and a community around a brand.",
    description:
      "Social media marketing uses platforms such as Instagram, Facebook and LinkedIn to publish content, communicate with people, build a following, promote products and strengthen brand recognition. It includes organic posting, community management and paid promotion.",
    works:
      "Businesses whose customers use social platforms, visually appealing products, community-driven brands and businesses that benefit from conversation or awareness.",
    example:
      "A clothing store posts new arrivals, styling videos, customer photos and festival collections. People discover products, ask questions and visit the shop or website.",
    limitation:
      "Organic reach can fluctuate. Posting frequently does not automatically produce sales, and followers may not be potential buyers.",
    color: "fuchsia",
  },
  {
    id: "content-marketing",
    number: "04",
    icon: FileText,
    title: "Content Marketing",
    tagline: "Attract people by providing value before asking for a sale.",
    description:
      "Content marketing involves creating and distributing relevant content to attract, educate or engage an audience. Content can include articles, guides, comparisons, calculators, tutorials, case studies and videos. It also supports SEO, social media, email and sales.",
    works:
      "Businesses whose customers need explanations, comparisons, education, research or trust before making decisions.",
    example:
      "A laptop seller creates comparison guides explaining processor differences and RAM requirements. Readers understand what they need and may explore products offered by the seller.",
    limitation:
      "Content requires time and effort. Content that does not match real customer needs may attract little attention, and helpful content does not automatically generate revenue.",
    color: "emerald",
  },
  {
    id: "email-marketing",
    number: "05",
    icon: Mail,
    title: "Email Marketing",
    tagline: "Reach interested people directly through their inbox.",
    description:
      "Email marketing enables businesses to send relevant messages to subscribers and customers, following applicable consent and legal requirements. It can be used for updates, offers, educational content, onboarding, follow-ups, abandoned-cart reminders and repeat purchases.",
    works:
      "Businesses with subscribers, existing customers, repeat purchases, longer buying cycles or important updates to communicate.",
    example:
      "An online store sends new product announcements to subscribers and later a relevant offer. Interested customers can return to the store without having to discover the business again.",
    limitation:
      "Unwanted or excessive messages can cause unsubscribes, spam complaints and poor engagement. An email list is not automatically valuable.",
    color: "orange",
  },
  {
    id: "affiliate-marketing",
    number: "06",
    icon: ShoppingBag,
    title: "Affiliate Marketing",
    tagline: "Reward partners for qualifying sales or referred actions.",
    description:
      "Affiliate marketing is a performance-based arrangement in which a business rewards partners for qualifying actions, often purchases, generated through referral links or tracking systems. Partners can include publishers, websites, bloggers, content creators and other marketers.",
    works:
      "Businesses with trackable online sales, suitable margins, affiliate infrastructure and products that partners can credibly promote.",
    example:
      "A technology website publishes a genuine headphone comparison. Readers visit a retailer through affiliate links and purchase products. The publisher may earn a commission while the retailer gets a customer.",
    limitation:
      "Sales are not guaranteed. Commission rates, tracking, returns, partner quality and competition affect earnings. Misleading promotions can damage trust.",
    color: "indigo",
  },
  {
    id: "influencer-marketing",
    number: "07",
    icon: Handshake,
    title: "Influencer Marketing",
    tagline: "Work with creators who have audience trust and influence.",
    description:
      "Influencer marketing involves collaborating with people who have an audience within a community. Brands may work with creators on reviews, demonstrations, sponsored posts, tutorials or campaigns. Influencers can be large personalities or smaller niche creators.",
    works:
      "Products that can be demonstrated, lifestyle brands, niche communities and businesses that need awareness or social proof.",
    example:
      "A skincare brand collaborates with a skincare creator who demonstrates how a product is used and shares their experience. Interested viewers may discover the brand through the creator.",
    limitation:
      "Audience size does not guarantee influence or sales. Fake followers, poor audience fit and unclear sponsorship disclosure can reduce effectiveness.",
    color: "rose",
  },
  {
    id: "video-marketing",
    number: "08",
    icon: Video,
    title: "Video Marketing",
    tagline: "Explain, demonstrate and capture attention through video.",
    description:
      "Video marketing uses videos to introduce businesses, demonstrate products, explain processes, educate viewers, share customer experiences or promote campaigns. Videos can be published on YouTube, social media, websites and advertising platforms.",
    works:
      "Products that benefit from demonstrations, visual processes, education, entertainment and complex ideas that are easier to explain visually.",
    example:
      "An appliance company uploads a video showing how a mixer works, how its attachments are used and what food it can help prepare. Buyers get a clearer idea before purchasing.",
    limitation:
      "Production can require time, equipment and editing. Views alone do not indicate enquiries, sales or meaningful customer interest.",
    color: "cyan",
  },
  {
    id: "local-marketing",
    number: "09",
    icon: MapPin,
    title: "Local Digital Marketing",
    tagline: "Reach customers who can visit or use a nearby business.",
    description:
      "Local digital marketing focuses on customers within a geographic area. It can include local SEO, business profile optimization, location-based search advertising, local social content, reviews, directories and location-specific pages.",
    works:
      "Restaurants, clinics, salons, repair services, retail shops, coaching centres, contractors and other businesses serving a specific area.",
    example:
      "A dental clinic maintains its Google Business Profile, keeps its address and hours accurate, encourages genuine reviews and makes it easy for nearby people to call or get directions.",
    limitation:
      "Local visibility depends on relevance, location, competition, reputation and other factors. Reviews must be genuine and business information accurate.",
    color: "amber",
  },
  {
    id: "mobile-marketing",
    number: "10",
    icon: Smartphone,
    title: "Mobile Marketing",
    tagline: "Reach customers through the devices they use every day.",
    description:
      "Mobile marketing includes marketing designed for or delivered through mobile devices. It can involve mobile-friendly websites, SMS, app notifications, mobile advertising, location-related campaigns and mobile messaging.",
    works:
      "Businesses with mobile users, apps, timely offers, repeat purchases or customers who need convenient access on their phones.",
    example:
      "A food delivery app sends a permitted lunchtime offer notification to users who have enabled notifications. Some users open the app and place orders.",
    limitation:
      "Customers may disable notifications, ignore messages or uninstall apps. Excessive or intrusive messaging can frustrate people.",
    color: "sky",
  },
];

const colorClasses = {
  blue: "border-blue-100 bg-blue-50 text-blue-700",
  violet: "border-violet-100 bg-violet-50 text-violet-700",
  fuchsia: "border-fuchsia-100 bg-fuchsia-50 text-fuchsia-700",
  emerald: "border-emerald-100 bg-emerald-50 text-emerald-700",
  orange: "border-orange-100 bg-orange-50 text-orange-700",
  indigo: "border-indigo-100 bg-indigo-50 text-indigo-700",
  rose: "border-rose-100 bg-rose-50 text-rose-700",
  cyan: "border-cyan-100 bg-cyan-50 text-cyan-700",
  amber: "border-amber-100 bg-amber-50 text-amber-700",
  sky: "border-sky-100 bg-sky-50 text-sky-700",
};

function ChannelCard({ channel }) {
  const Icon = channel.icon;

  return (
    <article
      id={channel.id}
      className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
    >
      <div className="p-5 sm:p-7">
        <div className="mb-5 flex items-start gap-4">
          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border ${colorClasses[channel.color]}`}
          >
            <Icon size={26} />
          </div>
          <div className="min-w-0">
            <p className="mb-1 text-sm font-bold text-blue-600">
              Type {channel.number}
            </p>
            <h3 className="text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
              {channel.title}
            </h3>
            <p className="mt-1 text-sm font-bold text-slate-500">
              {channel.tagline}
            </p>
          </div>
        </div>

        <p className="text-base leading-8 text-slate-700">
          {channel.description}
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-sm font-bold text-emerald-700">
              <Target size={17} />
              Works Best When
            </div>
            <p className="text-sm leading-7 text-slate-600">{channel.works}</p>
          </div>

          <div className="rounded-2xl bg-blue-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-sm font-bold text-blue-700">
              <Store size={17} />
              Real-World Example
            </div>
            <p className="text-sm leading-7 text-slate-700">{channel.example}</p>
          </div>
        </div>

        <div className="mt-4 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <AlertTriangle size={19} className="mt-0.5 shrink-0 text-amber-600" />
          <div>
            <p className="mb-1 text-sm font-bold text-amber-800">Limitation</p>
            <p className="text-sm leading-7 text-amber-900">{channel.limitation}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function TypesOfDigitalMarketingPage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-16 px-4 pb-16 sm:space-y-20 sm:px-6 lg:px-8 m-4">

      {/* HERO */}
      <section className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 p-6 sm:p-10 lg:p-12">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-bold text-blue-700">
              <Globe size={16} />
              Digital Marketing Channels
            </div>

            <h1 className="text-4xl font-bold leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Types Of Digital Marketing
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-700">
              Customers do not all discover businesses in the same way. Some
              search Google, some watch videos, some follow creators, and others
              respond to advertisements. Businesses use different digital
              marketing channels to reach these people.
            </p>

            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
              Understand what each marketing type actually does, when a business
              should use it, how the channels work together and what results
              realistically depend on.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#all-types"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700"
              >
                Explore The 10 Types
                <ArrowDown size={18} />
              </a>
              <Link
                href="/marketing/what-is-digital-marketing"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 font-bold text-blue-700 transition hover:bg-blue-50"
              >
                Digital Marketing Basics
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          {/* HERO DIAGRAM */}
          <div className="rounded-3xl border border-white/80 bg-white/80 p-5 shadow-sm backdrop-blur sm:p-6">
            <div className="mb-5 text-center">
              <p className="text-sm font-bold text-blue-700">
                Different Channels, One Business Goal
              </p>
              <p className="mt-1 text-sm text-slate-500">
                How customers can discover a business
              </p>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-blue-50 p-4 text-center">
                  <Search className="mx-auto mb-2 text-blue-600" size={25} />
                  <p className="font-bold text-slate-800">Search</p>
                  <p className="mt-1 text-xs text-slate-500">SEO & Paid Search</p>
                </div>
                <div className="rounded-2xl bg-violet-50 p-4 text-center">
                  <Users className="mx-auto mb-2 text-violet-600" size={25} />
                  <p className="font-bold text-slate-800">Social</p>
                  <p className="mt-1 text-xs text-slate-500">Community & Reach</p>
                </div>
                <div className="rounded-2xl bg-emerald-50 p-4 text-center">
                  <FileText className="mx-auto mb-2 text-emerald-600" size={25} />
                  <p className="font-bold text-slate-800">Content</p>
                  <p className="mt-1 text-xs text-slate-500">Value & Trust</p>
                </div>
                <div className="rounded-2xl bg-orange-50 p-4 text-center">
                  <Mail className="mx-auto mb-2 text-orange-600" size={25} />
                  <p className="font-bold text-slate-800">Direct</p>
                  <p className="mt-1 text-xs text-slate-500">Email & Mobile</p>
                </div>
              </div>

              <div className="flex justify-center text-blue-500">
                <ArrowDown size={25} />
              </div>

              <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500 p-5 text-center text-white">
                <Target className="mx-auto mb-2" size={28} />
                <p className="text-lg font-bold">Reach The Right People</p>
                <p className="mt-1 text-sm text-blue-100">
                  Attention • Interest • Trust
                </p>
              </div>

              <div className="flex justify-center text-blue-500">
                <ArrowDown size={25} />
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
                <TrendingUp className="mx-auto mb-2 text-emerald-600" size={28} />
                <p className="text-lg font-bold text-slate-900">Business Outcomes</p>
                <p className="mt-1 text-sm text-slate-600">
                  Leads • Sales • Retention • Growth
                </p>
              </div>
            </div>

            <p className="mt-4 text-center text-xs leading-5 text-slate-500">
              Illustrative diagram — channels overlap and may contribute at
              different stages of a customer's decision.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT YOU WILL UNDERSTAND */}
      <section id="understand">
        <SectionHeading
          icon={Eye}
          title="What You Will Understand"
          description="Every card below takes you directly to the matching section on this page. These links use the actual section IDs defined below."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map((channel) => (
            <UnderstandCard
              key={channel.id}
              icon={channel.icon}
              title={channel.title}
              description={channel.tagline}
              href={`#${channel.id}`}
            />
          ))}

          <UnderstandCard
            icon={Repeat}
            title="How Channels Work Together"
            description="See how marketing channels support the customer journey."
            href="#channel-journey"
          />

          <UnderstandCard
            icon={Wallet}
            title="Organic Vs Paid Marketing"
            description="Understand the differences, costs and trade-offs."
            href="#organic-paid"
          />

          <UnderstandCard
            icon={Target}
            title="Choosing The Right Channels"
            description="Decide what makes sense for different businesses."
            href="#channel-selection"
          />

          <UnderstandCard
            icon={AlertTriangle}
            title="Marketing Reality"
            description="Understand limitations, uncertainty and expectations."
            href="#reality-check"
          />

          <UnderstandCard
            icon={Zap}
            title="How To Get Started"
            description="Follow a practical approach to choosing your first channels."
            href="#getting-started"
          />
        </div>
      </section>

  {/* INTRODUCTION */}
  <section id="why-different-channels">
    <SectionHeading
      icon={Globe}
      title="Why Are There Different Types Of Digital Marketing?"
      description="Because customers have different needs, habits and levels of buying interest. A business cannot expect every customer to discover it through the same route."
    />

    <div className="grid gap-5 md:grid-cols-2">
      <InfoCard icon={Search} title="Customers Looking For Something">
        Someone searching for a laptop under ₹50,000 already has a buying
        interest. Search marketing can help a seller reach that person at
        that moment.
      </InfoCard>

      <InfoCard icon={PlayCircle} title="Customers Not Looking Yet">
        Someone watching entertainment videos may not be shopping. A video,
        social post or advertisement might introduce them to a product they
        never considered before.
      </InfoCard>

      <InfoCard icon={Repeat} title="Existing Customers">
        A previous buyer may need updates, support, complementary products
        or a reason to purchase again. Email and mobile communication can
        help maintain the relationship.
      </InfoCard>

      <InfoCard icon={Handshake} title="Customers Who Need Trust">
        Some purchases need confidence. Reviews, articles, demonstrations,
        creator recommendations and testimonials can help people evaluate
        their options.
      </InfoCard>
    </div>

    <ExampleBox title="The Same Product, Different Marketing Channels">
      A business selling wireless earbuds could reach customers through Google
      searches, YouTube reviews, Instagram videos, advertisements, comparison
      articles, creator recommendations or email offers. The product is the
      same, but the customer is reached through different situations and
      motivations.
    </ExampleBox>
  </section>
<AdSlot />
  {/* ALL 10 TYPES - IDs are generated directly from the same channel data */}
  <section id="all-types" className="scroll-mt-24 space-y-8">
    <SectionHeading
      icon={Target}
      title="10 Major Types Of Digital Marketing"
      description="These channels are not completely separate. Many businesses combine several of them because each serves a different purpose."
    />

    <div className="space-y-7">
      {channels.map((channel) => (
        <ChannelCard key={channel.id} channel={channel} />
      ))}
    </div>
  </section>
<AdSlot />
  {/* CUSTOMER JOURNEY */}
  <section id="channel-journey" className="scroll-mt-24">
    <SectionHeading
      icon={Repeat}
      title="How Different Types Of Digital Marketing Work Together"
      description="A business rarely needs to depend on just one channel. Different methods can support different parts of the same customer journey."
    />

    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
          <Search className="mb-3 text-blue-600" size={27} />
          <h3 className="text-lg font-bold text-slate-900">Discovery</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            SEO, social media, advertising and video introduce the business
            to new people.
          </p>
        </div>

        <div className="rounded-2xl border border-violet-200 bg-violet-50 p-5">
          <FileText className="mb-3 text-violet-600" size={27} />
          <h3 className="text-lg font-bold text-slate-900">Evaluation</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            Articles, videos, reviews, comparisons and creator content
            help customers evaluate their options.
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <MousePointerClick className="mb-3 text-emerald-600" size={27} />
          <h3 className="text-lg font-bold text-slate-900">Conversion</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            Ads, product pages, offers and clear contact options help
            interested people take action.
          </p>
        </div>

        <div className="rounded-2xl border border-orange-200 bg-orange-50 p-5">
          <Repeat className="mb-3 text-orange-600" size={27} />
          <h3 className="text-lg font-bold text-slate-900">Retention</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            Email, mobile messaging, useful updates and customer support
            can help keep existing customers engaged.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-slate-900 p-5 text-white sm:p-6">
        <p className="text-lg font-bold">Example Of A Combined Strategy</p>
        <p className="mt-2 text-sm leading-7 text-slate-300">
          A person searches Google for a product, discovers a business through
          its article, watches a video, visits the online store, makes a
          purchase and later receives a useful email about related products.
          Multiple marketing channels may have contributed to one sale.
        </p>
      </div>
    </div>
  </section>

  {/* ORGANIC VS PAID */}
  <section id="organic-paid" className="scroll-mt-24">
    <SectionHeading
      icon={Wallet}
      title="Organic Vs Paid Digital Marketing"
      description="Many digital marketing channels can be used organically, with paid promotion, or with a combination of both."
    />

    <div className="grid gap-5 md:grid-cols-2">
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 sm:p-7">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
            <TrendingUp size={24} />
          </div>
          <h3 className="text-2xl font-bold text-slate-900">Organic Marketing</h3>
        </div>

        <p className="text-sm leading-7 text-slate-700">
          Earn attention through content, visibility, community, useful
          information and relationships rather than paying for each
          advertising placement.
        </p>

        <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-700">
          <li className="flex gap-2">
            <CheckCircle2 size={18} className="mt-1 shrink-0 text-emerald-600" />
            Unpaid search visibility (SEO)
          </li>
          <li className="flex gap-2">
            <CheckCircle2 size={18} className="mt-1 shrink-0 text-emerald-600" />
            Organic social posts
          </li>
          <li className="flex gap-2">
            <CheckCircle2 size={18} className="mt-1 shrink-0 text-emerald-600" />
            Helpful articles, videos and resources
          </li>
          <li className="flex gap-2">
            <CheckCircle2 size={18} className="mt-1 shrink-0 text-emerald-600" />
            Community and reputation building
          </li>
        </ul>

        <div className="mt-5 rounded-xl bg-white p-4">
          <p className="text-sm font-bold text-emerald-700">Main Trade-Off</p>
          <p className="mt-1 text-sm leading-7 text-slate-600">
            May require considerable time and consistency before producing
            significant results.
          </p>
        </div>
      </div>

      <div className="rounded-3xl border border-blue-200 bg-blue-50 p-6 sm:p-7">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
            <Megaphone size={24} />
          </div>
          <h3 className="text-2xl font-bold text-slate-900">Paid Marketing</h3>
        </div>

        <p className="text-sm leading-7 text-slate-700">
          Pay advertising platforms, publishers or creators to promote
          products, reach audiences, generate visits, leads or sales.
        </p>

        <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-700">
          <li className="flex gap-2">
            <CheckCircle2 size={18} className="mt-1 shrink-0 text-blue-600" />
            Search engine advertising
          </li>
          <li className="flex gap-2">
            <CheckCircle2 size={18} className="mt-1 shrink-0 text-blue-600" />
            Social media advertising
          </li>
          <li className="flex gap-2">
            <CheckCircle2 size={18} className="mt-1 shrink-0 text-blue-600" />
            Display and video advertising
          </li>
          <li className="flex gap-2">
            <CheckCircle2 size={18} className="mt-1 shrink-0 text-blue-600" />
            Paid influencer campaigns
          </li>
        </ul>

        <div className="mt-5 rounded-xl bg-white p-4">
          <p className="text-sm font-bold text-blue-700">Main Trade-Off</p>
          <p className="mt-1 text-sm leading-7 text-slate-600">
            Can produce faster exposure, but requires budget and ongoing
            optimization. Results may decline when campaigns stop.
          </p>
        </div>
      </div>
    </div>

    <RealityBox>
      Organic does not mean free. Content production, staff, tools, time
      and expertise still have costs. Paid does not mean guaranteed. A
      business can spend money on ads without getting customers. The real
      comparison is the cost and value of the results, not simply whether
      a channel charges for visibility.
    </RealityBox>
  </section>

  {/* CHANNEL SELECTION */}
  <section id="channel-selection" className="scroll-mt-24">
    <SectionHeading
      icon={Target}
      title="Which Type Of Digital Marketing Is Best For A Business?"
      description="The right choice depends on what the business sells, who it sells to, how customers make decisions, its budget and its ability to serve the demand it generates."
    />

    <div className="grid gap-4 sm:grid-cols-2">
      <InfoCard icon={Search} title="When Customers Search">
        Prioritize SEO, paid search and useful comparison or informational
        content. Example: plumbers, software services, electronics,
        repair services and professional services.
      </InfoCard>

      <InfoCard icon={Users} title="When Products Are Visual">
        Prioritize social media, video, creators and product
        demonstrations. Example: clothing, decor, food, beauty and
        accessories.
      </InfoCard>

      <InfoCard icon={FileText} title="When Customers Research">
        Prioritize educational content, SEO, case studies, comparisons,
        webinars and follow-up. Example: B2B software, financial services
        and expensive products.
      </InfoCard>

      <InfoCard icon={Repeat} title="When Customers Return">
        Prioritize email, mobile messaging, loyalty communication,
        recommendations and customer experience. Example: grocery,
        subscription services, restaurants and ecommerce.
      </InfoCard>
    </div>

    <ExampleBox title="A Small Business Does Not Need All 10 Types">
      A local electrician might get more value from a strong local business
      profile, genuine reviews, a useful website and targeted search
      advertising than from spending hours producing influencer videos.
      A fashion brand may find social media and video much more relevant.
      The best channel is the one that reaches actual customers effectively.
    </ExampleBox>
  </section>

  {/* REALITY */}
  <section id="reality-check" className="scroll-mt-24">
    <SectionHeading
      icon={AlertTriangle}
      title="The Reality Of Digital Marketing"
      description="Digital marketing is often presented as a simple way to grow a business. The actual process involves uncertainty, testing and ongoing decisions."
    />

    <div className="grid gap-5 md:grid-cols-2">
      <InfoCard icon={Eye} title="Visibility Is Not The Same As Sales">
        Thousands of views, visits or ad clicks may create attention, but
        the business still needs a good offer, customer trust, an effective
        product and a way to convert interest into action.
      </InfoCard>

      <InfoCard icon={Wallet} title="Marketing Has A Cost">
        Even unpaid channels require time, planning, content, expertise,
        tools and resources. Businesses should understand the total cost
        of getting results.
      </InfoCard>

      <InfoCard icon={TrendingUp} title="Results Can Be Unpredictable">
        Competition, customer behaviour, platform algorithms, pricing,
        seasonality and economic conditions can change performance.
        Past results do not guarantee future outcomes.
      </InfoCard>

      <InfoCard icon={Target} title="More Channels Are Not Always Better">
        Running too many channels without enough resources may create
        inconsistent content, poor follow-up and wasted spending.
        Focus can be more valuable than being everywhere.
      </InfoCard>
    </div>

    <div className="mt-6 rounded-3xl bg-slate-950 p-6 text-white sm:p-8">
      <div className="flex items-start gap-4">
        <Sparkles className="mt-1 shrink-0 text-sky-400" size={27} />
        <div>
          <h3 className="text-2xl font-bold">
            The Real Purpose Is Not Just To Market
          </h3>
          <p className="mt-3 text-base leading-8 text-slate-300">
            Digital marketing should help a business understand its customers,
            reach the right people, create demand, earn trust, generate
            profitable sales and build relationships. A channel is a means
            to achieve those outcomes—not the outcome itself.
          </p>
        </div>
      </div>
    </div>
  </section>
<AdSlot />
  {/* GETTING STARTED */}
  <section id="getting-started" className="scroll-mt-24">
    <SectionHeading
      icon={Zap}
      title="How To Start With Digital Marketing"
      description="A business does not need to launch every marketing channel at once. Start with a clear problem and build from there."
    />

    <div className="space-y-4">
      {[
        {
          title: "Understand The Customer",
          text: "Identify who is most likely to buy, what problem they have, and how they look for solutions.",
        },
        {
          title: "Choose Suitable Channels",
          text: "Start with one or two channels that match customer behaviour and the business offer.",
        },
        {
          title: "Create A Useful Offer And Destination",
          text: "Make sure the product, website, landing page, store, enquiry process or service experience is ready.",
        },
        {
          title: "Measure What Matters",
          text: "Track relevant results such as qualified enquiries, purchases, acquisition cost, conversion rate and customer value.",
        },
        {
          title: "Improve And Expand",
          text: "Use results to improve your approach. Expand into other marketing types when there is a clear reason and enough resources.",
        },
      ].map((step, index) => (
        <div
          key={step.title}
          className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
            {index + 1}
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">{step.text}</p>
          </div>
        </div>
      ))}
    </div>
  </section>

  {/* FINAL CTA */}
  <section className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-100 p-6 sm:p-10">
    <div className="max-w-3xl">
      <div className="mb-3 flex items-center gap-2 text-blue-700">
        <Globe size={21} />
        <p className="font-bold">Continue Learning</p>
      </div>

      <h2 className="text-3xl font-bold leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
        Understand Digital Marketing Beyond Its Channels
      </h2>

      <p className="mt-4 text-base leading-8 text-slate-600">
        Knowing the different types is the first step. Understand how
        digital marketing works as a complete system—from discovering
        customers and choosing channels to measuring performance and
        building sustainable growth.
      </p>

      <div className="mt-7 flex flex-wrap gap-3">
        <Link
          href="/marketing/what-is-digital-marketing"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700"
        >
          What Is Digital Marketing?
          <ArrowRight size={18} />
        </Link>

        <a
          href="#all-types"
          className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 font-bold text-blue-700 transition hover:bg-blue-50"
        >
          Review All 10 Types
          <ArrowDown size={18} />
        </a>
      </div>
    </div>
  </section>
</main>
  );
}
