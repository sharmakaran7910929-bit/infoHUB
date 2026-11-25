
import Link from "next/link";
import {
  ArrowRight,
  Users,
  MessageCircle,
  ShoppingBag,
  Video,
  MousePointerClick,
  BarChart3,
  Wallet,
  Eye,
  Heart,
  Share2,
  Megaphone,
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  Search,
  MapPin,
  CalendarDays,
  Smartphone,
  Globe,
  Play,
  Image as ImageIcon,
  MessageSquare,
  Calculator,
  Layers,
  Clock,
  BadgeCheck,
  XCircle,
  ArrowUpRight,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title:
    "Social Media Marketing: Strategy, Platforms & Practical Guide | PriceTag HUB",
  description:
    "Learn social media marketing with practical Facebook, Instagram and YouTube examples. Understand organic marketing, paid ads, campaign budgets, targeting, leads, sales and performance measurement.",
};

const SectionHeading = ({ eyebrow, title, description, dark = false }) => (
  <div className="mb-7">
    {eyebrow && (
      <p
        className={`mb-2 text-xs font-bold uppercase tracking-wider ${
          dark ? "text-blue-300" : "text-blue-600"
        }`}
      >
        {eyebrow}
      </p>
    )}
    <h2
      className={`text-2xl font-bold tracking-tight sm:text-3xl ${
        dark ? "text-white" : "text-slate-900"
      }`}
    >
      {title}
    </h2>
    {description && (
      <p
        className={`mt-3 max-w-3xl text-sm leading-7 sm:text-base ${
          dark ? "text-slate-300" : "text-slate-600"
        }`}
      >
        {description}
      </p>
    )}
  </div>
);

const InfoCard = ({ icon: Icon, title, children }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-5">
    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
      <Icon size={21} />
    </div>
    <h3 className="font-bold text-slate-900">{title}</h3>
    <div className="mt-2 text-sm leading-7 text-slate-600">
      {children}
    </div>
  </div>
);

const BudgetCard = ({ name, budget, purpose, allocation, note }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-5">
    <p className="text-sm font-bold text-blue-600">{name}</p>
    <p className="mt-2 text-3xl font-bold text-slate-900">{budget}</p>
    <p className="mt-2 text-sm text-slate-600">{purpose}</p>

    <div className="my-4 h-px bg-slate-200" />

    <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
      Suggested Allocation
    </p>

    <div className="space-y-2">
      {allocation.map((item) => (
        <div
          key={item.label}
          className="flex items-center justify-between gap-3 text-sm"
        >
          <span className="text-slate-600">{item.label}</span>
          <span className="font-bold text-slate-900">{item.amount}</span>
        </div>
      ))}
    </div>

    <p className="mt-4 rounded-lg bg-blue-50 p-3 text-xs leading-6 text-blue-900">
      {note}
    </p>
  </div>
);

export default function SocialMediaMarketingPage() {
  const topics = [
    ["What Is Social Media Marketing?", "#what-is-social-media-marketing"],
    ["How It Works", "#how-it-works"],
    ["Organic vs Paid Marketing", "#organic-vs-paid"],
    ["Choosing The Right Platform", "#platforms"],
    ["Facebook Marketing", "#facebook-marketing"],
    ["Instagram Marketing", "#instagram-marketing"],
    ["YouTube Marketing", "#youtube-marketing"],
    ["Practical Campaign Examples", "#campaign-examples"],
    ["Advertising Budgets", "#advertising-budgets"],
    ["Measuring Results", "#measuring-results"],
    ["Common Mistakes", "#common-mistakes"],
    ["Getting Started", "#getting-started"],
  ];

  return (
    <main className="w-full overflow-hidden bg-white text-slate-800">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-blue-100 px-5 py-10 sm:px-9 sm:py-14 lg:px-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
                <Megaphone size={14} />
                DIGITAL MARKETING
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Social Media Marketing: Turn Attention Into Business Growth
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                Learn how businesses use Facebook, Instagram and YouTube
                to reach the right people, build trust, generate enquiries
                and sell products. Explore real-world situations, practical
                advertising strategies and budgets that make sense for
                businesses of different sizes.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Organic Marketing",
                  "Paid Advertising",
                  "Lead Generation",
                  "Practical Budgets",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <a
                href="#what-is-social-media-marketing"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Start Learning <ArrowRight size={17} />
              </a>
            </div>

            {/* HERO DIAGRAM - DESKTOP */}
            <div className="hidden lg:block">
              <div className="relative mx-auto flex h-[340px] max-w-[390px] items-center justify-center">
                <div className="absolute h-64 w-64 rounded-full border border-blue-200 border-dashed" />
                <div className="absolute h-48 w-48 rounded-full border border-blue-300" />

                <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-2xl bg-blue-600 text-white shadow-xl shadow-blue-200">
                  <Megaphone size={32} />
                  <span className="mt-2 text-xs font-bold">MARKETING</span>
                </div>

                <div className="absolute left-5 top-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-100 bg-white text-blue-600 shadow-lg">
                  <Users size={30} />
                </div>

                <div className="absolute right-5 top-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-100 bg-white text-pink-600 shadow-lg">
                  <ImageIcon size={30} />
                </div>

                <div className="absolute bottom-8 left-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-100 bg-white text-red-600 shadow-lg">
                  <Play size={30} />
                </div>

                <div className="absolute bottom-8 right-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-100 bg-white text-blue-600 shadow-lg">
                  <ShoppingBag size={30} />
                </div>

                <div className="absolute left-1/2 top-0 -translate-x-1/2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 shadow-sm">
                  Reach
                </div>

                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 shadow-sm">
                  Customers
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT YOU WILL UNDERSTAND */}
        <section className="mt-7 hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:block">
          <div className="mb-4 flex items-center gap-2">
            <Layers className="text-blue-600" size={20} />
            <h2 className="font-bold text-slate-900">
              What You Will Understand
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {topics.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="flex items-center gap-2 text-sm text-slate-600 transition hover:text-blue-600"
              >
                <ArrowRight size={14} className="shrink-0 text-blue-500" />
                {label}
              </a>
            ))}
          </div>
        </section>

        {/* INTRODUCTION */}
        <section
          id="what-is-social-media-marketing"
          className="scroll-mt-24 py-12"
        >
          <SectionHeading
            eyebrow="01 — UNDERSTANDING THE CONCEPT"
            title="What Is Social Media Marketing?"
            description="Social media marketing is the use of social networking platforms to communicate with an audience, promote products or services, build relationships and achieve business objectives."
          />

          <p className="text-sm leading-7 text-slate-600 sm:text-base">
            Think about a local bakery. Earlier, it might have depended on
            people walking past its shop or recommendations from existing
            customers. Today, it can upload photographs of fresh cakes,
            publish short preparation videos, respond to customer questions
            and advertise birthday cake offers to people living nearby.
          </p>

          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            That entire activity is social media marketing. The business
            uses social platforms not simply to post content, but to
            influence how potential customers discover, evaluate and
            purchase its products.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <InfoCard icon={Eye} title="Get Attention">
              Introduce your business to people who may not know it exists.
            </InfoCard>
            <InfoCard icon={Heart} title="Build Trust">
              Show product quality, customer experiences and useful information.
            </InfoCard>
            <InfoCard icon={MessageCircle} title="Start Conversations">
              Answer questions and turn interested viewers into enquiries.
            </InfoCard>
            <InfoCard icon={ShoppingBag} title="Generate Business">
              Guide potential customers towards purchases or bookings.
            </InfoCard>
          </div>

          <div className="mt-7 rounded-xl border border-blue-100 bg-blue-50 p-5">
            <p className="font-bold text-slate-900">A Practical Example</p>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              A clothing store uploads a new collection on Instagram.
              Someone discovers it through a Reel, checks the product
              photographs, asks about sizes through direct messages and
              finally places an order. Social media helped connect product
              discovery with a real purchase.
            </p>
          </div>
        </section>
<AdSlot />
        {/* HOW IT WORKS */}
        <section
          id="how-it-works"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="02 — THE CUSTOMER JOURNEY"
            title="How Does Social Media Marketing Work?"
            description="Successful marketing usually involves multiple interactions. A person may see your business several times before deciding to buy."
          />

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Eye,
                title: "1. Discovery",
                text: "Someone sees your post, video or advertisement.",
              },
              {
                icon: Heart,
                title: "2. Interest",
                text: "They watch, read, save or explore your profile.",
              },
              {
                icon: MessageCircle,
                title: "3. Consideration",
                text: "They compare options, ask questions and check reviews.",
              },
              {
                icon: ShoppingBag,
                title: "4. Action",
                text: "They purchase, book, call or visit your business.",
              },
            ].map((step) => (
              <div
                key={step.title}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <step.icon size={25} className="mb-4 text-blue-600" />
                <h3 className="font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {step.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl bg-slate-900 p-5 text-white sm:p-7">
            <p className="text-sm font-bold text-blue-300">
              IMPORTANT REALITY
            </p>
            <h3 className="mt-2 text-xl font-bold">
              A View Is Not A Customer
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              A person watching your video has not necessarily developed
              purchase intent. Even a thousand likes do not guarantee a
              single sale. Marketing becomes valuable when attention
              progresses towards meaningful actions such as enquiries,
              store visits, qualified leads or purchases.
            </p>
          </div>
        </section>

        {/* ORGANIC VS PAID */}
        <section
          id="organic-vs-paid"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="03 — TWO WAYS TO REACH PEOPLE"
            title="Organic Social Media Marketing vs Paid Advertising"
            description="Businesses can grow their presence through regular content, paid promotions or a combination of both."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
                <Users size={25} />
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                Organic Marketing
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Publishing content without paying the platform for
                advertising distribution.
              </p>

              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li className="flex gap-2">
                  <CheckCircle2 className="shrink-0 text-green-600" size={17} />
                  Regular posts and Reels
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="shrink-0 text-green-600" size={17} />
                  Helpful videos and tutorials
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="shrink-0 text-green-600" size={17} />
                  Customer stories and reviews
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="shrink-0 text-green-600" size={17} />
                  Community interaction
                </li>
              </ul>

              <p className="mt-5 rounded-lg bg-green-50 p-3 text-xs leading-6 text-green-900">
                Example: A restaurant regularly publishes food photographs,
                kitchen videos and customer feedback without purchasing ads.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Megaphone size={25} />
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                Paid Advertising
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Paying a platform to distribute promotional content to
                selected or algorithmically identified audiences.
              </p>

              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li className="flex gap-2">
                  <CheckCircle2 className="shrink-0 text-blue-600" size={17} />
                  Sponsored posts and videos
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="shrink-0 text-blue-600" size={17} />
                  Location-based advertisements
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="shrink-0 text-blue-600" size={17} />
                  Lead and message campaigns
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="shrink-0 text-blue-600" size={17} />
                  Product and sales campaigns
                </li>
              </ul>

              <p className="mt-5 rounded-lg bg-blue-50 p-3 text-xs leading-6 text-blue-900">
                Example: A restaurant spends ₹3,000 testing advertisements
                aimed at people in its delivery area.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
            <p className="font-bold text-amber-950">What Happens In Reality?</p>
            <p className="mt-2 text-sm leading-7 text-amber-900">
              Organic reach is not guaranteed. A business with 5,000
              followers may receive very little distribution on a particular
              post. Paid advertising can expand distribution, but it cannot
              automatically make a poor offer, weak product or confusing
              advertisement successful.
            </p>
          </div>
        </section>

        {/* PLATFORMS */}
        <section
          id="platforms"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="04 — PLATFORM SELECTION"
            title="Which Social Media Platform Should A Business Use?"
            description="Every platform offers a different way of discovering content and interacting with businesses. Choose based on your customers and marketing objective, not simply popularity."
          />

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 p-5">
              <Users size={30} className="mb-4 text-blue-600" />
              <h3 className="font-bold text-slate-900">Facebook</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Useful for local businesses, community engagement,
                marketplace-related discovery, messages and lead campaigns.
              </p>
              <p className="mt-3 text-xs font-bold text-blue-600">
                THINK: LOCAL REACH AND ENQUIRIES
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-5">
              <ImageIcon size={30} className="mb-4 text-pink-600" />
              <h3 className="font-bold text-slate-900">Instagram</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Particularly useful for visual products, fashion, food,
                lifestyle, creators and product discovery through Reels.
              </p>
              <p className="mt-3 text-xs font-bold text-pink-600">
                THINK: VISUAL DISCOVERY AND BRAND
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-5">
              <Play size={30} className="mb-4 text-red-600" />
              <h3 className="font-bold text-slate-900">YouTube</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Useful for tutorials, demonstrations, product comparisons,
                educational content, reviews and video advertising.
              </p>
              <p className="mt-3 text-xs font-bold text-red-600">
                THINK: VIDEO AND TRUST
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-slate-600">
            A business does not have to maintain an active presence
            everywhere. A local electrician might get more value from
            Facebook and Google Search, while a fashion brand may prioritize
            Instagram. A software company might use YouTube tutorials to
            explain products that require more consideration.
          </p>
        </section>
<AdSlot />
        {/* FACEBOOK MARKETING */}
        <section
          id="facebook-marketing"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="05 — PLATFORM PLAYBOOK"
            title="Facebook Marketing: Reaching Local Customers And Generating Leads"
            description="Facebook can help businesses communicate with local communities, advertise offers, receive enquiries and build customer relationships."
          />

          <div className="rounded-2xl bg-blue-50 p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <Users size={30} className="text-blue-700" />
              <div>
                <h3 className="font-bold text-slate-900">
                  Practical Business Case
                </h3>
                <p className="text-xs text-slate-500">
                  Illustrative example: A local AC repair business
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-700">
              Suppose an AC repair service operates in Ludhiana. Its
              potential customers are homeowners and families who need
              servicing or repairs. Instead of advertising to the entire
              country, it can test a campaign in the areas it actually
              serves.
            </p>
          </div>

          <h3 className="mb-4 mt-8 text-lg font-bold text-slate-900">
            Step-By-Step Facebook Marketing
          </h3>

          <div className="space-y-4">
            {[
              [
                "Set Up Your Business Page",
                "Add your business name, service details, working hours, location, contact number and a clear description.",
              ],
              [
                "Publish Useful Content",
                "Post maintenance tips, common repair problems, service photographs, customer feedback and special offers.",
              ],
              [
                "Select A Campaign Objective",
                "Use Leads or an appropriate messaging setup when you need enquiries. Use Traffic when the actual goal is visits to a website.",
              ],
              [
                "Define Your Service Area",
                "Target the locations where your team can realistically provide the service. Avoid spending on customers you cannot serve.",
              ],
              [
                "Create A Clear Advertisement",
                "Show the problem, explain the service, provide a genuine offer and include a clear call to action.",
              ],
              [
                "Follow Up With Enquiries",
                "Respond quickly, ask relevant questions, explain pricing and record which enquiries become paying customers.",
              ],
            ].map(([title, text], i) => (
              <div
                key={title}
                className="flex gap-4 rounded-xl border border-slate-200 p-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                  {i + 1}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{title}</h4>
                  <p className="mt-1 text-sm leading-7 text-slate-600">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <h3 className="mb-4 mt-8 text-lg font-bold text-slate-900">
            Example Facebook Advertisement
          </h3>

          <div className="mx-auto max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-slate-100 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                <Users size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  CoolCare AC Services
                </p>
                <p className="text-xs text-slate-500">
                  Sponsored · Example advertisement
                </p>
              </div>
            </div>

            <div className="p-4">
              <p className="text-sm leading-6 text-slate-700">
                AC Not Cooling Properly? Get Your Air Conditioner Checked
                By A Local Service Professional. Serving Selected Areas
                Of Ludhiana. Contact Us To Check Availability And Service Charges.
              </p>

              <div className="mt-4 flex aspect-video items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-blue-200">
                <div className="text-center">
                  <Smartphone size={40} className="mx-auto text-blue-700" />
                  <p className="mt-2 font-bold text-blue-950">
                    AC Service And Repair
                  </p>
                  <p className="text-xs text-blue-800">
                    Illustrative Ad Creative
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 rounded-lg bg-slate-100 p-3">
                <div>
                  <p className="text-xs text-slate-500">
                    Local Service · Ludhiana
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    Request Service Details
                  </p>
                </div>
                <span className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white">
                  Send Message
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-5">
            <p className="font-bold text-slate-900">
              Which Facebook Objective?
            </p>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {[
                [
                  "Leads",
                  "When you want prospective customers to submit their details or request a service.",
                ],
                [
                  "Engagement / Messaging",
                  "When your sales process depends on conversations and answering customer questions.",
                ],
                [
                  "Traffic",
                  "When your goal is to bring relevant visitors to a service or product page.",
                ],
                [
                  "Awareness",
                  "When your immediate goal is to introduce your business to a wider local audience.",
                ],
              ].map(([title, text]) => (
                <div key={title} className="rounded-lg bg-white p-3">
                  <p className="font-bold text-blue-700">{title}</p>
                  <p className="mt-1 text-xs leading-6 text-slate-600">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INSTAGRAM MARKETING */}
        <section
          id="instagram-marketing"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="06 — PLATFORM PLAYBOOK"
            title="Instagram Marketing: Turn Visual Content Into Product Discovery"
            description="Instagram is particularly useful when people can understand a product or brand through photographs, short videos, demonstrations and visual storytelling."
          />

          <div className="rounded-2xl bg-pink-50 p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <ImageIcon size={30} className="text-pink-600" />
              <div>
                <h3 className="font-bold text-slate-900">
                  Practical Business Case
                </h3>
                <p className="text-xs text-slate-500">
                  Illustrative example: A small clothing brand
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-700">
              Imagine a small clothing business selling women's ethnic
              wear. Customers want to see fabric quality, fitting, colours
              and how an outfit looks when worn. Instagram can help the
              business demonstrate these things through Reels, Stories
              and carousel posts.
            </p>
          </div>

          <h3 className="mb-4 mt-8 text-lg font-bold text-slate-900">
            What Should The Business Publish?
          </h3>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Video} title="Reels">
              Show how an outfit looks, styling ideas, new arrivals and
              short product demonstrations.
            </InfoCard>

            <InfoCard icon={ImageIcon} title="Carousel Posts">
              Display different colours, close-up fabric details, sizes
              and product features.
            </InfoCard>

            <InfoCard icon={Clock} title="Stories">
              Share restocks, customer questions, limited-time offers
              and behind-the-scenes updates.
            </InfoCard>

            <InfoCard icon={MessageCircle} title="Direct Messages">
              Answer questions about availability, sizing, delivery
              and payment.
            </InfoCard>

            <InfoCard icon={BadgeCheck} title="Customer Reviews">
              Share genuine customer experiences and product feedback
              with permission.
            </InfoCard>

            <InfoCard icon={ShoppingBag} title="Product Promotion">
              Direct interested customers to the product page or
              ordering channel.
            </InfoCard>
          </div>

          <h3 className="mb-4 mt-8 text-lg font-bold text-slate-900">
            Example Instagram Content Plan
          </h3>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-3 font-bold text-slate-800">Day</th>
                  <th className="p-3 font-bold text-slate-800">Content</th>
                  <th className="p-3 font-bold text-slate-800">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  ["Monday", "New collection Reel", "Discovery"],
                  ["Tuesday", "Fabric and quality carousel", "Product understanding"],
                  ["Wednesday", "Customer review", "Trust"],
                  ["Thursday", "Styling tips Reel", "Engagement"],
                  ["Friday", "New arrival Stories", "Product interest"],
                  ["Saturday", "Offer or product showcase", "Purchase intent"],
                  ["Sunday", "Questions and customer feedback", "Relationship building"],
                ].map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell) => (
                      <td key={cell} className="p-3 text-slate-600">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 rounded-xl border border-pink-200 bg-pink-50 p-5">
            <p className="font-bold text-slate-900">A Common Mistake</p>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Posting attractive photographs is not enough. A customer
              may love an outfit but still leave because the price is
              unclear, the size information is missing or the business
              does not respond to messages. Good content must be supported
              by a workable buying process.
            </p>
          </div>
        </section>
<AdSlot />
        {/* YOUTUBE MARKETING */}
        <section
          id="youtube-marketing"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="07 — PLATFORM PLAYBOOK"
            title="YouTube Marketing: Build Trust Through Video"
            description="YouTube is useful when a product, service or idea needs explanation. Businesses can educate viewers, demonstrate solutions and reach audiences through organic videos and paid advertising."
          />

          <div className="rounded-2xl bg-red-50 p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <Play size={30} className="text-red-600" />
              <div>
                <h3 className="font-bold text-slate-900">
                  Practical Business Case
                </h3>
                <p className="text-xs text-slate-500">
                  Illustrative example: A computer training institute
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-700">
              A training institute offering Excel, accounting and computer
              courses can publish short lessons, software demonstrations,
              course explanations and student project examples. Potential
              students can understand the teaching approach before deciding
              whether to enquire or enrol.
            </p>
          </div>

          <h3 className="mb-4 mt-8 text-lg font-bold text-slate-900">
            Three YouTube Marketing Approaches
          </h3>

          <div className="grid gap-4 md:grid-cols-3">
            <InfoCard icon={Play} title="YouTube Shorts">
              Short educational tips, quick demonstrations and brief
              product highlights that help people discover your channel.
            </InfoCard>

            <InfoCard icon={Video} title="Long-Form Videos">
              Tutorials, detailed product demonstrations, comparisons,
              customer stories and educational videos.
            </InfoCard>

            <InfoCard icon={Megaphone} title="YouTube Ads">
              Paid video campaigns that reach selected audiences
              according to the campaign objective and available settings.
            </InfoCard>
          </div>

          <h3 className="mb-4 mt-8 text-lg font-bold text-slate-900">
            Practical YouTube Advertising Example
          </h3>

          <div className="rounded-xl border border-slate-200 p-5">
            <p className="text-sm leading-7 text-slate-600">
              Suppose an institute wants to promote its advanced Excel
              course in Punjab. It creates a short video demonstrating
              a practical Excel task, explains who the course is for,
              and invites interested viewers to visit its course page.
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex aspect-video w-full items-center justify-center rounded-xl bg-slate-900 sm:max-w-[240px]">
                <div className="text-center text-white">
                  <Play size={42} className="mx-auto text-red-500" />
                  <p className="mt-2 text-xs font-bold">
                    COURSE DEMONSTRATION
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Illustrative video creative
                  </p>
                </div>
              </div>

              <div className="flex-1">
                <p className="font-bold text-slate-900">
                  Suggested Video Structure
                </p>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  <li>• First few seconds: Show the Excel problem.</li>
                  <li>• Main section: Demonstrate the solution.</li>
                  <li>• Next: Explain what the course teaches.</li>
                  <li>• Ending: Give viewers a clear next step.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5">
            <p className="font-bold text-slate-900">
              Organic Views vs Paid Views
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              A video gaining views organically is different from a
              video receiving paid advertising distribution. Paid views
              do not automatically translate into subscribers, customers
              or course admissions. Evaluate the campaign according to
              the objective you selected.
            </p>
          </div>
        </section>

        {/* CAMPAIGN EXAMPLES */}
        <section
          id="campaign-examples"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="08 — REAL-WORLD APPLICATION"
            title="Practical Social Media Marketing Campaigns"
            description="The same advertising strategy does not work for every business. Here are different situations and the marketing approach each business could test."
          />

          <div className="space-y-5">
            {[
              {
                title: "Local Restaurant",
                problem:
                  "People nearby do not know about the restaurant's new menu.",
                platform: "Facebook + Instagram",
                approach:
                  "Publish food photographs and short kitchen videos. Test a local campaign showing the menu and directions or a relevant ordering option.",
                metric:
                  "Orders, calls, directions and qualified enquiries.",
                budget: "₹3,000–₹5,000 test budget",
              },
              {
                title: "Online Clothing Store",
                problem:
                  "Visitors view products but do not complete purchases.",
                platform: "Instagram + Facebook",
                approach:
                  "Improve product demonstrations, show accurate prices and sizing, test sales campaigns and retarget eligible visitors where tracking and consent requirements allow.",
                metric:
                  "Purchases, conversion rate and cost per purchase.",
                budget: "₹7,000–₹15,000 test budget",
              },
              {
                title: "Computer Training Institute",
                problem:
                  "The institute needs enquiries from prospective students.",
                platform: "YouTube + Facebook",
                approach:
                  "Publish useful tutorials, demonstrate the course and test lead campaigns aimed at the actual admission audience.",
                metric:
                  "Qualified enquiries, counselling appointments and admissions.",
                budget: "₹5,000–₹10,000 test budget",
              },
              {
                title: "New Mobile Application",
                problem:
                  "Potential users have not discovered the application.",
                platform: "YouTube + Meta",
                approach:
                  "Demonstrate the application's actual benefits and test app promotion campaigns with proper install and in-app event measurement.",
                metric:
                  "Installs, activated users and cost per activated user.",
                budget: "₹10,000–₹20,000 test budget",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                    {item.platform}
                  </span>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Business Problem
                    </p>
                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      {item.problem}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Suggested Approach
                    </p>
                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      {item.approach}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Measure Success Through
                    </p>
                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      {item.metric}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Illustrative Test Budget
                    </p>
                    <p className="mt-1 text-sm font-bold text-blue-700">
                      {item.budget}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ADVERTISING BUDGETS */}
        <section
          id="advertising-budgets"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="09 — MONEY AND CAMPAIGN PLANNING"
            title="How Much Budget Does Social Media Marketing Require?"
            description="There is no universal minimum budget that guarantees results. Your budget depends on the location, competition, audience, offer, creative quality and the business outcome you want."
          />

          <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
            <div className="flex items-center gap-2">
              <AlertTriangle size={19} className="text-amber-700" />
              <p className="font-bold text-amber-950">Before You Spend</p>
            </div>

            <p className="mt-2 text-sm leading-7 text-amber-900">
              The budgets below are illustrative planning examples for
              Indian businesses, not platform minimums or predicted
              performance. They represent advertising spend only, excluding
              professional fees, content production and applicable taxes.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <BudgetCard
              name="Small Business Test"
              budget="₹3,000 / Month"
              purpose="Test one primary offer in a limited service area."
              allocation={[
                { label: "Facebook / Instagram", amount: "₹2,400" },
                { label: "YouTube", amount: "₹0" },
                { label: "Testing Reserve", amount: "₹600" },
              ]}
              note="Focus on one platform campaign and a small number of creative variations. Use organic content on other platforms."
            />

            <BudgetCard
              name="Growing Business"
              budget="₹7,000 / Month"
              purpose="Test two campaign approaches and compare results."
              allocation={[
                { label: "Facebook / Instagram", amount: "₹5,000" },
                { label: "YouTube", amount: "₹1,000" },
                { label: "Testing Reserve", amount: "₹1,000" },
              ]}
              note="Test a lead or sales-oriented campaign alongside video discovery, provided the business can measure meaningful outcomes."
            />

            <BudgetCard
              name="Expansion Test"
              budget="₹15,000 / Month"
              purpose="Explore more than one audience or campaign strategy."
              allocation={[
                { label: "Facebook / Instagram", amount: "₹9,000" },
                { label: "YouTube", amount: "₹3,000" },
                { label: "Testing Reserve", amount: "₹3,000" },
              ]}
              note="Compare creative, audiences and objectives. Shift spending towards campaigns that produce verified business results."
            />
          </div>

          <h3 className="mb-4 mt-9 text-lg font-bold text-slate-900">
            Understanding The Daily Budget
          </h3>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-3 font-bold">Monthly Budget</th>
                  <th className="p-3 font-bold">Approx. Daily Average</th>
                  <th className="p-3 font-bold">Suitable Starting Point</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  ["₹3,000", "₹100", "One small campaign"],
                  ["₹5,000", "₹167", "One focused campaign"],
                  ["₹7,000", "₹233", "One or two tests"],
                  ["₹10,000", "₹333", "Multiple controlled tests"],
                  ["₹15,000", "₹500", "Broader experimentation"],
                ].map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell) => (
                      <td key={cell} className="p-3 text-slate-600">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-xs leading-6 text-slate-500">
            Daily figures are monthly budgets divided by approximately
            30 days. Actual platform billing and delivery can vary.
            A test budget is not a guaranteed number of clicks, views
            or enquiries.
          </p>

          <h3 className="mb-4 mt-9 text-lg font-bold text-slate-900">
            How To Divide A ₹5,000 Campaign Budget
          </h3>

          <div className="rounded-xl border border-slate-200 p-5">
            <p className="text-sm leading-7 text-slate-600">
              Consider a local service provider that has selected Facebook
              and Instagram as its main advertising channels. Rather than
              launching five unrelated campaigns, it can run a focused
              test with a clear objective.
            </p>

            <div className="mt-5 space-y-4">
              {[
                {
                  label: "Main campaign",
                  amount: "₹3,500",
                  width: "70%",
                },
                {
                  label: "Creative variation test",
                  amount: "₹1,000",
                  width: "20%",
                },
                {
                  label: "Reserved for next test",
                  amount: "₹500",
                  width: "10%",
                },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex justify-between gap-2 text-sm">
                    <span className="text-slate-600">{item.label}</span>
                    <span className="font-bold text-slate-900">
                      {item.amount}
                    </span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-blue-600"
                      style={{ width: item.width }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs leading-6 text-slate-500">
              This is a sample allocation, not a recommended fixed formula
              for every business.
            </p>
          </div>

          <div className="mt-6 rounded-xl bg-slate-900 p-5 text-white">
            <h3 className="text-lg font-bold">
              The Most Important Budget Rule
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-300">
              Do not increase advertising expenditure just because a
              campaign is receiving likes or clicks. First check whether
              the enquiries are relevant, whether customers are actually
              purchasing and whether the resulting revenue justifies the
              expenditure.
            </p>
          </div>
        </section>
<AdSlot />
        {/* MEASURING RESULTS */}
        <section
          id="measuring-results"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="10 — PERFORMANCE ANALYSIS"
            title="How To Measure Social Media Marketing Results"
            description="A successful campaign should be evaluated using metrics that relate to its actual objective. Different campaigns need different measures."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Eye} title="Reach">
              The number of unique accounts or people who saw your content,
              as reported by the platform.
            </InfoCard>

            <InfoCard icon={BarChart3} title="Impressions">
              How many times your content was displayed. One person can
              generate multiple impressions.
            </InfoCard>

            <InfoCard icon={MousePointerClick} title="Clicks">
              How many times people clicked on an advertisement or link.
            </InfoCard>

            <InfoCard icon={MessageSquare} title="Leads">
              Prospective customers who submitted their details or
              expressed interest.
            </InfoCard>

            <InfoCard icon={ShoppingBag} title="Conversions">
              The desired completed action, such as a purchase or booking,
              when correctly tracked.
            </InfoCard>

            <InfoCard icon={Calculator} title="Cost Per Result">
              The advertising expenditure divided by the number of
              results attributed to the campaign.
            </InfoCard>
          </div>

          <h3 className="mb-4 mt-8 text-lg font-bold text-slate-900">
            A Simple Advertising Calculation
          </h3>

          <div className="rounded-xl border border-slate-200 p-5 sm:p-7">
            <p className="text-sm text-slate-600">
              Suppose a business spends ₹3,000 on a lead campaign and
              receives 30 enquiries.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg bg-blue-50 p-4">
                <p className="text-xs font-semibold text-blue-700">
                  Ad Spend
                </p>
                <p className="mt-1 text-2xl font-bold text-slate-900">
                  ₹3,000
                </p>
              </div>

              <div className="rounded-lg bg-blue-50 p-4">
                <p className="text-xs font-semibold text-blue-700">
                  Enquiries
                </p>
                <p className="mt-1 text-2xl font-bold text-slate-900">
                  30
                </p>
              </div>

              <div className="rounded-lg bg-green-50 p-4">
                <p className="text-xs font-semibold text-green-700">
                  Cost Per Lead
                </p>
                <p className="mt-1 text-2xl font-bold text-slate-900">
                  ₹100
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-lg bg-slate-50 p-4">
              <p className="text-sm font-bold text-slate-900">
                Calculation
              </p>
              <p className="mt-2 text-sm text-slate-600">
                ₹3,000 ÷ 30 enquiries = ₹100 per enquiry.
              </p>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              However, if only 3 of those 30 enquiries become customers,
              the business must also examine the cost of acquiring each
              customer. A low cost per enquiry does not necessarily mean
              a profitable campaign.
            </p>
          </div>
        </section>

        {/* COMMON MISTAKES */}
        <section
          id="common-mistakes"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="11 — WHAT BUSINESSES GET WRONG"
            title="Common Social Media Marketing Mistakes"
            description="Many businesses spend time and money on social media without having a clear objective or a reliable way to measure the results."
          />

          <div className="space-y-3">
            {[
              [
                "Chasing Followers Instead Of Customers",
                "A large audience is not automatically a relevant audience. Focus on people who may genuinely need your product or service.",
              ],
              [
                "Running Ads Without A Clear Objective",
                "An advertisement should have a defined purpose: awareness, visits, enquiries, installs or sales.",
              ],
              [
                "Targeting Everyone",
                "A local business should not waste its budget reaching people outside its actual service area.",
              ],
              [
                "Using Poor Creatives",
                "Blurry images, unclear offers and generic videos make it harder for people to understand why they should respond.",
              ],
              [
                "Ignoring Customer Messages",
                "Advertising can generate enquiries, but slow responses and weak follow-up can lose potential customers.",
              ],
              [
                "Stopping Campaigns Too Quickly",
                "Small tests need enough meaningful data to evaluate. Avoid changing multiple variables every few hours.",
              ],
              [
                "Believing Every Agency Promise",
                "Guaranteed sales, viral growth or a fixed number of leads should be treated with caution.",
              ],
              [
                "Ignoring Profitability",
                "Track actual customers, revenue and acquisition costs instead of celebrating only views and likes.",
              ],
            ].map(([title, text]) => (
              <div
                key={title}
                className="flex gap-3 rounded-xl border border-slate-200 p-4"
              >
                <XCircle
                  size={20}
                  className="mt-0.5 shrink-0 text-red-500"
                />
                <div>
                  <h3 className="font-bold text-slate-900">{title}</h3>
                  <p className="mt-1 text-sm leading-7 text-slate-600">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* GETTING STARTED */}
        <section
          id="getting-started"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="12 — YOUR FIRST CAMPAIGN"
            title="How To Start Social Media Marketing"
            description="A simple, manageable process for a small business, freelancer, creator or new brand."
          />

          <div className="space-y-4">
            {[
              [
                "Define Your Business Goal",
                "Decide whether you need awareness, website visitors, enquiries, app installs or purchases.",
              ],
              [
                "Understand Your Customer",
                "Identify who needs your offering, where they are located and what problem they want solved.",
              ],
              [
                "Select Your Platform",
                "Start with one or two platforms that match your audience and content strengths.",
              ],
              [
                "Create Useful Content",
                "Prepare product photographs, videos, demonstrations, customer questions and a clear offer.",
              ],
              [
                "Build Your Conversion Process",
                "Set up a working website, WhatsApp conversation, enquiry form or phone contact before advertising.",
              ],
              [
                "Launch A Small Test",
                "Set a controlled budget, define your campaign objective and avoid unnecessary audience fragmentation.",
              ],
              [
                "Review The Results",
                "Evaluate relevant leads, customer conversations, purchases and cost per result.",
              ],
              [
                "Improve And Scale Carefully",
                "Use actual campaign evidence to decide what to change and whether to increase expenditure.",
              ],
            ].map(([title, text], i) => (
              <div key={title} className="flex gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-sm font-bold text-blue-700">
                  {i + 1}
                </div>
                <div className="flex-1 border-b border-slate-100 pb-4">
                  <h3 className="font-bold text-slate-900">{title}</h3>
                  <p className="mt-1 text-sm leading-7 text-slate-600">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* REALITY */}
        <section className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6 sm:p-8">
          <SectionHeading
            eyebrow="THE REALITY OF DIGITAL MARKETING"
            title="Social Media Marketing Is A Business Process, Not A Shortcut"
            description="A business can have excellent content and still struggle to make sales. The product, pricing, customer experience, competition, delivery, trust and follow-up all influence the final result."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h3 className="font-bold text-slate-900">
                What Social Media Can Do
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-600">
                <li>✓ Help customers discover your business.</li>
                <li>✓ Explain products and services.</li>
                <li>✓ Build familiarity and trust over time.</li>
                <li>✓ Generate relevant enquiries.</li>
                <li>✓ Support customer retention and repeat business.</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                What It Cannot Guarantee
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-600">
                <li>✕ Guaranteed sales from every campaign.</li>
                <li>✕ Instant organic growth.</li>
                <li>✕ A fixed cost per customer.</li>
                <li>✕ Profitability simply through more followers.</li>
                <li>✕ Success without a good product and execution.</li>
              </ul>
            </div>
          </div>
        </section>

   

        {/* REFERENCES */}
        <section className="border-t border-slate-100 py-8">
          <h2 className="text-lg font-bold text-slate-900">
            Official Learning Resources
          </h2>

          <p className="mt-2 text-sm leading-7 text-slate-600">
            Platform features, advertising objectives and campaign
            configurations can change. Refer to the official documentation
            before launching a campaign.
          </p>

          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href="https://www.facebook.com/business/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-600 hover:underline"
              >
                Meta For Business — Advertising
                <ArrowUpRight className="ml-1 inline" size={14} />
              </a>
            </li>

            <li>
              <a
                href="https://www.facebook.com/business/ads/instagram-ad"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-600 hover:underline"
              >
                Meta For Business — Instagram Advertising
                <ArrowUpRight className="ml-1 inline" size={14} />
              </a>
            </li>

            <li>
              <a
                href="https://support.google.com/google-ads/answer/2375497"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-600 hover:underline"
              >
                Google Ads Help — Creating Video Campaigns
                <ArrowUpRight className="ml-1 inline" size={14} />
              </a>
            </li>

            <li>
              <a
                href="https://www.youtube.com/creators/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-600 hover:underline"
              >
                YouTube Creators — Official Resources
                <ArrowUpRight className="ml-1 inline" size={14} />
              </a>
            </li>
          </ul>
        </section>

      </div>
    </main>
  );
}
