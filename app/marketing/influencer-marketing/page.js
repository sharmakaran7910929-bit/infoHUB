
import Link from "next/link";
import {
  Users,
  Megaphone,
  Target,
  Heart,
  MessageCircle,
  BarChart3,
  Eye,
  ShoppingBag,
  Video,
  CheckCircle2,
  AlertTriangle,
  Search,
  MapPin,
  CalendarDays,
  Globe,
  Play,
  Image as ImageIcon,
  Calculator,
  Layers,
  Clock,
  BadgeCheck,
  XCircle,
  ArrowRight,
  ArrowUpRight,
  Wallet,
  FileText,
  Star,
  Handshake,
  TrendingUp,
  ShieldCheck,
  UserCheck,
  Camera,MousePointerClick
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Influencer Marketing: Strategy, Examples & Budget Guide | PriceTag HUB",
  description:
    "Learn influencer marketing with practical Instagram, YouTube and Facebook examples. Discover how to find creators, check engagement, negotiate collaborations, plan budgets, measure ROI and follow advertising disclosure rules in India.",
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
    <div className="mt-2 text-sm leading-7 text-slate-600">{children}</div>
  </div>
);

const BudgetCard = ({ name, budget, purpose, allocation, note }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-5">
    <p className="text-sm font-bold text-blue-600">{name}</p>
    <p className="mt-2 text-3xl font-bold text-slate-900">{budget}</p>
    <p className="mt-2 text-sm text-slate-600">{purpose}</p>

    <div className="my-4 h-px bg-slate-200" />

    <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
      Illustrative Allocation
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

export default function InfluencerMarketingPage() {
  const topics = [
    ["What Is Influencer Marketing?", "#what-is-influencer-marketing"],
    ["How It Works", "#how-it-works"],
    ["Types Of Influencers", "#types-of-influencers"],
    ["Choosing The Right Influencer", "#choosing-influencers"],
    ["Instagram Influencer Marketing", "#instagram"],
    ["YouTube Influencer Marketing", "#youtube"],
    ["Facebook Influencer Marketing", "#facebook"],
    ["Real-World Campaign Examples", "#campaign-examples"],
    ["Influencer Marketing Budgets", "#budgets"],
    ["Negotiation And Campaign Briefs", "#negotiation"],
    ["Measuring Results And ROI", "#measuring-results"],
    ["Advertising Disclosure Rules", "#disclosures"],
    ["Common Mistakes", "#mistakes"],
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
                <Users size={14} />
                DIGITAL MARKETING
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Influencer Marketing: Turn Creator Trust Into Brand Growth
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                Learn how businesses collaborate with content creators to
                introduce products, build credibility and reach potential
                customers. Understand how to find the right influencer,
                plan a campaign, negotiate payment, set realistic budgets
                and measure whether a collaboration actually generates
                business.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Creator Selection",
                  "Brand Collaborations",
                  "Campaign Budgets",
                  "ROI Measurement",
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
                href="#what-is-influencer-marketing"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Start Learning <ArrowRight size={17} />
              </a>
            </div>

            {/* HERO DIAGRAM */}
            <div className="hidden lg:block">
              <div className="relative mx-auto flex h-[340px] max-w-[390px] items-center justify-center">
                <div className="absolute h-64 w-64 rounded-full border border-blue-200 border-dashed" />
                <div className="absolute h-48 w-48 rounded-full border border-blue-300" />

                <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-2xl bg-blue-600 text-white shadow-xl shadow-blue-200">
                  <Megaphone size={32} />
                  <span className="mt-2 text-xs font-bold">BRAND</span>
                </div>

                <div className="absolute left-5 top-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-100 bg-white text-blue-600 shadow-lg">
                  <Camera size={29} />
                </div>

                <div className="absolute right-5 top-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-100 bg-white text-pink-600 shadow-lg">
                  <ImageIcon size={29} />
                </div>

                <div className="absolute bottom-8 left-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-100 bg-white text-red-600 shadow-lg">
                  <Play size={29} />
                </div>

                <div className="absolute bottom-8 right-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-100 bg-white text-blue-600 shadow-lg">
                  <Users size={29} />
                </div>

                <div className="absolute left-1/2 top-0 -translate-x-1/2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 shadow-sm">
                  Creator
                </div>

                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 shadow-sm">
                  Audience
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
          id="what-is-influencer-marketing"
          className="scroll-mt-24 py-12"
        >
          <SectionHeading
            eyebrow="01 — UNDERSTANDING THE CONCEPT"
            title="What Is Influencer Marketing?"
            description="Influencer marketing is a form of marketing in which a business collaborates with a person who has an audience and can influence that audience's opinions, interests or purchasing decisions."
          />

          <p className="text-sm leading-7 text-slate-600 sm:text-base">
            Imagine you want to buy a new smartphone. You might watch a
            technology creator compare two models, explain the camera
            quality and demonstrate battery performance. The creator's
            experience may help you understand the product before making
            a purchase.
          </p>

          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            Now imagine the smartphone company has paid that creator to
            produce the video. The company is using the creator's content,
            audience and communication style to promote its product. This
            is influencer marketing.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <InfoCard icon={Users} title="Creator">
              A person who produces content and has an audience on one
              or more platforms.
            </InfoCard>
            <InfoCard icon={Megaphone} title="Brand">
              The business that wants to promote a product, service or
              message.
            </InfoCard>
            <InfoCard icon={Heart} title="Audience">
              People who follow, watch or engage with the creator's content.
            </InfoCard>
            <InfoCard icon={ShoppingBag} title="Business Outcome">
              Awareness, enquiries, product trials, purchases or another
              defined marketing result.
            </InfoCard>
          </div>

          <div className="mt-7 rounded-xl border border-blue-100 bg-blue-50 p-5">
            <p className="font-bold text-slate-900">A Simple Example</p>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              A skincare brand sends its product to a beauty creator.
              The creator demonstrates how the product is used, explains
              their genuine experience and shares where viewers can find
              it. The brand gains exposure to an audience interested in
              skincare.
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
            eyebrow="02 — THE COLLABORATION PROCESS"
            title="How Does Influencer Marketing Work?"
            description="A campaign connects a business with a suitable creator, turns a marketing idea into content and evaluates what happened after publication."
          />

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Search,
                title: "1. Find A Creator",
                text: "Identify creators whose content and audience match your target customers.",
              },
              {
                icon: Handshake,
                title: "2. Agree On Terms",
                text: "Discuss deliverables, payment, deadlines, usage rights and disclosure.",
              },
              {
                icon: Video,
                title: "3. Publish Content",
                text: "The creator produces and publishes an agreed post, video or story.",
              },
              {
                icon: BarChart3,
                title: "4. Measure Results",
                text: "Evaluate reach, engagement, enquiries, purchases and campaign cost.",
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

          <div className="mt-7 rounded-xl border border-slate-200 p-5 sm:p-6">
            <h3 className="font-bold text-slate-900">
              What Can A Brand Give A Creator?
            </h3>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Money", "A fixed payment for agreed content."],
                ["Free Product", "A product supplied for a review or demonstration."],
                ["Discount Or Commission", "A percentage or amount for qualifying sales."],
                ["Experience", "An event invitation, trip or service experience."],
                ["Long-Term Partnership", "A recurring collaboration over an agreed period."],
                ["Affiliate Arrangement", "A tracked link or code connected to purchases."],
              ].map(([title, text]) => (
                <div key={title} className="rounded-lg bg-slate-50 p-4">
                  <p className="font-bold text-slate-900">{title}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-slate-900 p-5 text-white sm:p-7">
            <p className="text-sm font-bold text-blue-300">IMPORTANT REALITY</p>
            <h3 className="mt-2 text-xl font-bold">
              A Creator's Recommendation Is Not A Guaranteed Sale
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              A creator can introduce a product to thousands of people,
              but viewers may not need it, trust it, afford it or be ready
              to buy it. Influencer marketing creates an opportunity to
              influence customer decisions; it does not control them.
            </p>
          </div>
        </section>

        {/* TYPES */}
        <section
          id="types-of-influencers"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="03 — UNDERSTANDING CREATOR CATEGORIES"
            title="Types Of Influencers"
            description="Influencers are often classified by audience size. These categories help with campaign planning, but follower count alone does not determine a creator's value."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                name: "Nano Influencers",
                followers: "Often Under 10,000",
                detail:
                  "Smaller creators with a focused community. They may be useful for neighbourhood businesses, niche products and local recommendations.",
                example:
                  "A Ludhiana food creator who regularly visits local cafés.",
              },
              {
                name: "Micro Influencers",
                followers: "Often 10,000–100,000",
                detail:
                  "Creators with a more established audience in a particular interest area, such as fitness, fashion, technology or education.",
                example:
                  "A fitness creator reviewing workout equipment for an Indian audience.",
              },
              {
                name: "Macro Influencers",
                followers: "Often 100,000–1 Million",
                detail:
                  "Creators with a larger reach, often suitable for brands seeking broader awareness or a wider campaign audience.",
                example:
                  "A popular travel creator promoting luggage or travel accessories.",
              },
              {
                name: "Mega Influencers",
                followers: "Often Above 1 Million",
                detail:
                  "Large-scale creators and public personalities who can provide extensive visibility, usually with higher collaboration costs.",
                example:
                  "A nationally known entertainment personality promoting a consumer brand.",
              },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-xl border border-slate-200 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-slate-900">{item.name}</h3>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                    {item.followers}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.detail}
                </p>
                <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs leading-6 text-slate-700">
                  <strong>Example:</strong> {item.example}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs leading-6 text-slate-500">
            Follower ranges are commonly used illustrative categories, not
            universal legal definitions. Different agencies and markets
            may classify creators differently.
          </p>

          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-5">
            <p className="font-bold text-slate-900">
              Can A Small Influencer Be More Useful Than A Famous One?
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Yes. A local restaurant may get more relevant enquiries from
              a creator with 8,000 followers in its city than from a
              national celebrity whose audience is spread across India.
              The best creator is the one whose audience matches the
              business objective.
            </p>
          </div>
        </section>

        {/* CHOOSING INFLUENCERS */}
        <section
          id="choosing-influencers"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="04 — THE MOST IMPORTANT CAMPAIGN DECISION"
            title="How To Choose The Right Influencer"
            description="Do not select a creator only because they have a large follower count. Check whether the right people are watching, whether the content is credible and whether the creator can deliver what your business needs."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Users} title="Audience Match">
              Check the audience's location, language, interests and
              relevance to your potential customers.
            </InfoCard>

            <InfoCard icon={BarChart3} title="Engagement Quality">
              Examine genuine comments, shares, saves and conversations
              rather than relying on a single engagement percentage.
            </InfoCard>

            <InfoCard icon={Video} title="Content Quality">
              Review recent videos, photographs, explanations and
              the creator's communication style.
            </InfoCard>

            <InfoCard icon={ShieldCheck} title="Credibility">
              Look for honest recommendations, clear disclosures and
              responsible product claims.
            </InfoCard>

            <InfoCard icon={TrendingUp} title="Performance History">
              Ask for relevant campaign examples and available
              performance evidence.
            </InfoCard>

            <InfoCard icon={Wallet} title="Commercial Fit">
              Compare the requested fee with the deliverables, audience
              relevance and your campaign budget.
            </InfoCard>
          </div>

          <h3 className="mb-4 mt-9 text-lg font-bold text-slate-900">
            A Practical Influencer Evaluation Checklist
          </h3>

          <div className="rounded-xl border border-slate-200 p-5">
            <p className="text-sm leading-7 text-slate-600">
              Imagine you are selecting a creator to promote a local
              clothing store. Use a checklist before agreeing to payment.
            </p>

            <div className="mt-5 space-y-3">
              {[
                "Does the creator regularly publish fashion-related content?",
                "Does their audience include people you can realistically sell to?",
                "Do recent comments look like genuine conversations?",
                "Are their recent views reasonably consistent?",
                "Have they worked with similar brands before?",
                "Do they explain products clearly and honestly?",
                "Can they provide available audience insights?",
                "Are the price and deliverables agreed in writing?",
                "Are disclosure and content usage rights understood?",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-green-600"
                  />
                  <p className="text-sm leading-6 text-slate-600">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <h3 className="mb-4 mt-8 text-lg font-bold text-slate-900">
            Check More Than Follower Count
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-green-200 bg-green-50 p-5">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={20} className="text-green-700" />
                <h4 className="font-bold text-green-950">
                  A More Promising Profile
                </h4>
              </div>
              <p className="mt-3 text-sm leading-7 text-green-900">
                A creator has 12,000 followers, regularly receives relevant
                comments, creates content in your product category and
                has an audience concentrated in the area you serve.
              </p>
            </div>

            <div className="rounded-xl border border-red-200 bg-red-50 p-5">
              <div className="flex items-center gap-2">
                <AlertTriangle size={20} className="text-red-700" />
                <h4 className="font-bold text-red-950">
                  A Profile That Needs Investigation
                </h4>
              </div>
              <p className="mt-3 text-sm leading-7 text-red-900">
                A creator has 200,000 followers but very few meaningful
                comments, irregular views, unrelated content and an
                audience that does not match your customers.
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            Neither example proves that an account has genuine or fake
            followers. These are screening signals. Ask for platform
            analytics and investigate unusual patterns before making
            a decision.
          </p>
        </section>
<AdSlot />
        {/* INSTAGRAM */}
        <section
          id="instagram"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="05 — PLATFORM PLAYBOOK"
            title="Instagram Influencer Marketing"
            description="Instagram collaborations are especially useful for products and services that can be demonstrated visually through Reels, Stories, photographs and creator-led recommendations."
          />

          <div className="rounded-2xl bg-pink-50 p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <ImageIcon size={30} className="text-pink-600" />
              <div>
                <h3 className="font-bold text-slate-900">
                  Practical Business Case
                </h3>
                <p className="text-xs text-slate-500">
                  Illustrative example: A small beauty brand
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-700">
              A new beauty brand wants customers to discover its skincare
              range. It works with a creator who regularly publishes
              skincare routines. The creator demonstrates the product,
              explains how it fits into their routine and directs
              interested viewers to the brand's product page.
            </p>
          </div>

          <h3 className="mb-4 mt-8 text-lg font-bold text-slate-900">
            Common Instagram Collaboration Formats
          </h3>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Video} title="Sponsored Reel">
              A creator produces a short video featuring the product
              or service and publishes it to their audience.
            </InfoCard>

            <InfoCard icon={ImageIcon} title="Sponsored Post">
              A photograph or carousel introduces the product,
              explains its features or shows it in use.
            </InfoCard>

            <InfoCard icon={Clock} title="Story Promotion">
              Short story placements can introduce an offer,
              demonstrate a product or direct viewers to a link.
            </InfoCard>

            <InfoCard icon={Users} title="Collaborative Post">
              The brand and creator publish eligible collaborative
              content that can appear on both profiles.
            </InfoCard>

            <InfoCard icon={Megaphone} title="Partnership Ads">
              Eligible creator content can be amplified through
              Meta advertising with the required permissions.
            </InfoCard>

            <InfoCard icon={MessageCircle} title="Creator Q&A">
              A creator answers audience questions about a product
              or service, where appropriate.
            </InfoCard>
          </div>

          <h3 className="mb-4 mt-8 text-lg font-bold text-slate-900">
            Example Campaign: Clothing Store
          </h3>

          <div className="rounded-xl border border-slate-200 p-5">
            <p className="text-sm leading-7 text-slate-600">
              A clothing store collaborates with a fashion creator who
              has an audience interested in affordable ethnic wear.
              The creator receives three outfits and agrees to produce
              one Reel and three Stories.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                ["Reel", "Show how the outfits look when worn."],
                ["Stories", "Share prices, sizes and product details."],
                ["Link", "Direct interested viewers to the store."],
              ].map(([title, text]) => (
                <div key={title} className="rounded-lg bg-pink-50 p-4">
                  <p className="font-bold text-slate-900">{title}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* YOUTUBE */}
        <section
          id="youtube"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="06 — PLATFORM PLAYBOOK"
            title="YouTube Influencer Marketing"
            description="YouTube is useful when customers need more time and information to understand a product. Creators can demonstrate, compare, test and explain products in greater depth."
          />

          <div className="rounded-2xl bg-red-50 p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <Play size={30} className="text-red-600" />
              <div>
                <h3 className="font-bold text-slate-900">
                  Practical Business Case
                </h3>
                <p className="text-xs text-slate-500">
                  Illustrative example: A home appliance brand
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-700">
              A company launches a new mixer grinder. Instead of relying
              only on a short advertisement, it collaborates with a
              kitchen or home-appliance creator. The creator demonstrates
              the appliance, explains its functions and shows how it
              performs in everyday use.
            </p>
          </div>

          <h3 className="mb-4 mt-8 text-lg font-bold text-slate-900">
            YouTube Collaboration Formats
          </h3>

          <div className="grid gap-4 md:grid-cols-3">
            <InfoCard icon={Video} title="Dedicated Video">
              A full video focused on a product, service, demonstration
              or detailed experience.
            </InfoCard>

            <InfoCard icon={Play} title="Integrated Mention">
              A creator introduces a brand or product within a larger
              video on a related topic.
            </InfoCard>

            <InfoCard icon={Star} title="Product Review">
              A creator evaluates a product's features, use cases,
              limitations and overall experience.
            </InfoCard>
          </div>

          <h3 className="mb-4 mt-8 text-lg font-bold text-slate-900">
            Example Campaign: Computer Training Institute
          </h3>

          <div className="rounded-xl border border-slate-200 p-5">
            <p className="text-sm leading-7 text-slate-600">
              A training institute wants to attract students for an
              Excel course. It partners with an educational creator
              who publishes practical computer lessons.
            </p>

            <div className="mt-5 flex flex-col gap-4 sm:flex-row">
              <div className="flex aspect-video w-full items-center justify-center rounded-xl bg-slate-900 sm:max-w-[240px]">
                <div className="text-center text-white">
                  <Play size={42} className="mx-auto text-red-500" />
                  <p className="mt-2 text-xs font-bold">
                    EXCEL COURSE
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Illustrative video
                  </p>
                </div>
              </div>

              <div className="flex-1">
                <h4 className="font-bold text-slate-900">
                  Suggested Video Structure
                </h4>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                  <li>• Demonstrate a useful Excel task.</li>
                  <li>• Explain the skill a learner can develop.</li>
                  <li>• Introduce the institute and course details.</li>
                  <li>• Share an enquiry link or contact method.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5">
            <p className="font-bold text-slate-900">A Useful Distinction</p>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              A creator mentioning a product in an organic video is
              different from a brand purchasing a separate YouTube
              advertisement. Both can support marketing, but the
              collaboration agreement, disclosures and measurement
              arrangements are different.
            </p>
          </div>
        </section>

        {/* FACEBOOK */}
        <section
          id="facebook"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="07 — PLATFORM PLAYBOOK"
            title="Facebook Influencer Marketing"
            description="Facebook collaborations can help businesses reach communities, local audiences and groups of customers who follow particular creators or pages."
          />

          <div className="rounded-2xl bg-blue-50 p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <Users size={30} className="text-blue-700" />
              <div>
                <h3 className="font-bold text-slate-900">
                  Practical Business Case
                </h3>
                <p className="text-xs text-slate-500">
                  Illustrative example: A local restaurant
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-700">
              A restaurant in Ludhiana wants more local customers.
              It works with a food creator whose content focuses on
              restaurants and food experiences in the same city.
              The creator visits the restaurant, shows selected dishes
              and shares practical details such as location and pricing.
            </p>
          </div>

          <h3 className="mb-4 mt-8 text-lg font-bold text-slate-900">
            Ways To Collaborate On Facebook
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Video} title="Creator Videos">
              Food reviews, local experiences, product demonstrations
              and service introductions.
            </InfoCard>

            <InfoCard icon={Users} title="Community Pages">
              Relevant local pages and community creators can introduce
              businesses to people in a particular area.
            </InfoCard>

            <InfoCard icon={MessageCircle} title="Live Sessions">
              Creators can host suitable live demonstrations,
              discussions or question-and-answer sessions.
            </InfoCard>

            <InfoCard icon={Megaphone} title="Partnership Advertising">
              Eligible branded content may be amplified using Meta's
              partnership advertising options.
            </InfoCard>
          </div>

          <p className="mt-5 text-sm leading-7 text-slate-600">
            Do not assume that every page administrator or group member
            is an influencer. Check actual audience activity, content
            relevance and whether the page can provide the agreed
            promotional deliverables.
          </p>
        </section>
<AdSlot />
        {/* CAMPAIGN EXAMPLES */}
        <section
          id="campaign-examples"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="08 — REAL-WORLD APPLICATION"
            title="Influencer Marketing Campaign Examples"
            description="The right collaboration depends on what the business sells, who it wants to reach and what action it expects customers to take."
          />

          <div className="space-y-5">
            {[
              {
                title: "Local Restaurant",
                objective: "Increase local awareness and customer visits.",
                creator: "Local food creator",
                platform: "Instagram + Facebook",
                execution:
                  "Invite the creator for a genuine dining experience. Agree on a Reel showing selected dishes, location details and a clear promotional disclosure.",
                measure:
                  "Reservations, calls, directions, offer redemptions and customer visits.",
              },
              {
                title: "Online Clothing Store",
                objective: "Introduce a new product collection.",
                creator: "Fashion micro influencer",
                platform: "Instagram",
                execution:
                  "Send selected outfits and agree on a try-on video, product details, sizing information and a tracked store link.",
                measure:
                  "Product visits, tracked orders, conversion rate and cost per purchase.",
              },
              {
                title: "Mobile Accessories Brand",
                objective: "Build product awareness and demonstrate quality.",
                creator: "Technology YouTuber",
                platform: "YouTube",
                execution:
                  "Arrange a hands-on demonstration explaining compatibility, features, limitations and actual use.",
                measure:
                  "Relevant views, product page visits, affiliate sales and customer questions.",
              },
              {
                title: "Computer Training Institute",
                objective: "Generate qualified course enquiries.",
                creator: "Education creator",
                platform: "YouTube + Instagram",
                execution:
                  "Publish a useful tutorial, introduce the course and provide an enquiry link with a campaign tracking code.",
                measure:
                  "Qualified enquiries, counselling appointments and admissions.",
              },
              {
                title: "New Mobile Application",
                objective: "Introduce the app to potential users.",
                creator: "Technology creator",
                platform: "YouTube + Instagram",
                execution:
                  "Show a real walkthrough of the application, explain its use case and direct interested viewers to the official download page.",
                measure:
                  "Tracked installs, activated users and cost per activated user.",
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
                      Objective
                    </p>
                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      {item.objective}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Suitable Creator
                    </p>
                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      {item.creator}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Campaign Execution
                    </p>
                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      {item.execution}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Measure Success Through
                    </p>
                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      {item.measure}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BUDGETS */}
        <section
          id="budgets"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="09 — MONEY AND CAMPAIGN PLANNING"
            title="How Much Does Influencer Marketing Cost?"
            description="Influencer fees vary considerably. Audience relevance, creator reputation, content format, production effort, usage rights, exclusivity and campaign duration can all affect the price."
          />

          <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
            <div className="flex items-center gap-2">
              <AlertTriangle size={19} className="text-amber-700" />
              <p className="font-bold text-amber-950">Important Budget Note</p>
            </div>
            <p className="mt-2 text-sm leading-7 text-amber-900">
              The following are illustrative campaign-planning budgets,
              not standard influencer rates or guaranteed market prices.
              Actual creator quotes may be lower or much higher. Product
              costs, shipping, agency fees, taxes and paid media may be
              additional.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <BudgetCard
              name="Small Local Campaign"
              budget="₹5,000"
              purpose="Test a small creator collaboration for a local business."
              allocation={[
                { label: "Creator Fee", amount: "₹3,000" },
                { label: "Product / Experience", amount: "₹1,000" },
                { label: "Testing Reserve", amount: "₹1,000" },
              ]}
              note="Consider one relevant local creator and a clearly defined deliverable. Product or experience costs should be agreed in advance."
            />

            <BudgetCard
              name="Growing Brand Campaign"
              budget="₹15,000"
              purpose="Test multiple creators or a larger content collaboration."
              allocation={[
                { label: "Creator Collaborations", amount: "₹10,000" },
                { label: "Product / Shipping", amount: "₹2,000" },
                { label: "Testing Reserve", amount: "₹3,000" },
              ]}
              note="Compare different creators or content formats. Do not assume that dividing the budget equally is always best."
            />

            <BudgetCard
              name="Broader Campaign"
              budget="₹50,000"
              purpose="Run a structured campaign with several deliverables."
              allocation={[
                { label: "Creator Fees", amount: "₹30,000" },
                { label: "Product / Production", amount: "₹8,000" },
                { label: "Paid Amplification", amount: "₹7,000" },
                { label: "Reserve", amount: "₹5,000" },
              ]}
              note="Suitable only when the business has a clear objective, sufficient tracking and the capacity to handle the demand it generates."
            />
          </div>

          <h3 className="mb-4 mt-9 text-lg font-bold text-slate-900">
            What Determines An Influencer's Fee?
          </h3>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Users} title="Audience Size">
              A larger audience can affect pricing, but does not guarantee
              greater commercial value.
            </InfoCard>

            <InfoCard icon={Eye} title="Average Views">
              Recent content performance can help estimate potential
              exposure, although future results are uncertain.
            </InfoCard>

            <InfoCard icon={Video} title="Content Format">
              A dedicated video may require more work than a short
              story or simple post.
            </InfoCard>

            <InfoCard icon={Clock} title="Production Time">
              Research, filming, editing, travel and revisions may
              influence the creator's quote.
            </InfoCard>

            <InfoCard icon={FileText} title="Usage Rights">
              Using creator content in brand advertisements or other
              channels may require additional permission and payment.
            </InfoCard>

            <InfoCard icon={Handshake} title="Exclusivity">
              Restrictions on promoting competing brands can affect
              the commercial terms.
            </InfoCard>
          </div>

          <h3 className="mb-4 mt-9 text-lg font-bold text-slate-900">
            One Creator Or Several Small Creators?
          </h3>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-5">
              <h4 className="font-bold text-slate-900">
                One Larger Collaboration
              </h4>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                May simplify coordination and provide access to a
                larger audience through one creator. However, the
                campaign depends heavily on that creator's audience
                and content performance.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-5">
              <h4 className="font-bold text-slate-900">
                Several Smaller Collaborations
              </h4>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Can help a brand test different communities, locations
                and content styles. But it requires more coordination,
                tracking and quality control.
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            The better choice depends on your objective and evidence.
            A small business should not hire multiple creators simply
            because their individual fees appear affordable.
          </p>
        </section>

        {/* NEGOTIATION */}
        <section
          id="negotiation"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="10 — MANAGING THE COLLABORATION"
            title="How To Negotiate With Influencers"
            description="A professional collaboration should define what the creator will produce, when it will be published, what the brand can use and how both parties will handle payment and disclosure."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon={FileText} title="Define Deliverables">
              Specify the number and type of posts, video length,
              platforms, links and publishing dates.
            </InfoCard>

            <InfoCard icon={Wallet} title="Agree On Payment">
              Record the fee, payment schedule, taxes where applicable
              and any product or travel expenses.
            </InfoCard>

            <InfoCard icon={CalendarDays} title="Set Timelines">
              Agree on content submission, feedback, revisions and
              publication deadlines.
            </InfoCard>

            <InfoCard icon={ShieldCheck} title="Clarify Rights">
              Decide whether the brand can repost, edit or use the
              content in paid advertisements, and for how long.
            </InfoCard>
          </div>

          <h3 className="mb-4 mt-8 text-lg font-bold text-slate-900">
            Sample Campaign Brief
          </h3>

          <div className="rounded-xl border border-slate-200 p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FileText size={23} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  Brand Collaboration Brief
                </h3>
                <p className="text-xs text-slate-500">
                  Illustrative example for a clothing brand
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {[
                ["Brand", "Everyday Ethnic Wear"],
                ["Campaign Goal", "Introduce a new festive clothing collection."],
                ["Target Audience", "People interested in ethnic fashion and affordable clothing."],
                ["Deliverables", "One Instagram Reel and three Instagram Stories."],
                ["Key Information", "Show the outfits clearly, explain the available sizes and include the agreed product link."],
                ["Disclosure", "Use the required advertising disclosure and platform label."],
                ["Timeline", "Agree on the content review and publication dates."],
                ["Tracking", "Use an individual campaign link or code where practical."],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="grid gap-1 border-b border-slate-100 pb-3 sm:grid-cols-[150px_1fr]"
                >
                  <p className="text-xs font-bold uppercase text-slate-500">
                    {label}
                  </p>
                  <p className="text-sm leading-6 text-slate-700">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-5">
            <p className="font-bold text-slate-900">
              Do Not Control Every Word
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              A creator's audience follows them for their particular
              style and communication. Give clear product facts and
              campaign requirements, but allow the creator reasonable
              freedom to explain the product naturally. Never require
              fabricated personal experiences or unsupported claims.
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
            eyebrow="11 — CAMPAIGN PERFORMANCE"
            title="How To Measure Influencer Marketing Results"
            description="The number of followers or views is only one part of campaign performance. Measure results according to what the business wanted to achieve."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Eye} title="Reach">
              The number of unique accounts or people who saw the
              creator's campaign content, where reported.
            </InfoCard>

            <InfoCard icon={Play} title="Views">
              How many times the video or content was viewed according
              to the platform's reporting definition.
            </InfoCard>

            <InfoCard icon={Heart} title="Engagement">
              Likes, comments, shares, saves and other interactions
              available for the content format.
            </InfoCard>

            <InfoCard icon={MousePointerClick} title="Link Clicks">
              The number of visits generated through a campaign link
              or other tracked destination.
            </InfoCard>

            <InfoCard icon={ShoppingBag} title="Sales">
              Purchases that can be attributed to the collaboration
              through reliable tracking or records.
            </InfoCard>

            <InfoCard icon={Calculator} title="Return On Investment">
              Compares the financial outcome with the total campaign
              cost, using a clearly defined calculation.
            </InfoCard>
          </div>

          <h3 className="mb-4 mt-9 text-lg font-bold text-slate-900">
            Practical ROI Calculation
          </h3>

          <div className="rounded-xl border border-slate-200 p-5 sm:p-7">
            <p className="text-sm leading-7 text-slate-600">
              Suppose a clothing brand pays a creator ₹5,000 for a
              collaboration. The campaign generates 20 tracked orders.
              Each order has an average revenue of ₹1,000.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Campaign Cost", "₹5,000"],
                ["Tracked Orders", "20"],
                ["Revenue", "₹20,000"],
                ["Revenue / Cost", "4×"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-blue-50 p-4">
                  <p className="text-xs font-semibold text-blue-700">
                    {label}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-lg bg-slate-50 p-4">
              <p className="font-bold text-slate-900">Revenue Calculation</p>
              <p className="mt-2 text-sm text-slate-600">
                20 orders × ₹1,000 average order value = ₹20,000 revenue.
              </p>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              The revenue-to-campaign-cost ratio is 4:1. This is not
              automatically a 4× profit or ROI. The business must still
              account for product costs, shipping, discounts, payment
              fees, taxes and other expenses.
            </p>
          </div>

          <h3 className="mb-4 mt-8 text-lg font-bold text-slate-900">
            Why Tracking Links And Codes Matter
          </h3>

          <p className="text-sm leading-7 text-slate-600">
            If five creators promote the same product using the same
            website link, it may be difficult to identify which creator
            generated each visit or order. Individual campaign links,
            UTM parameters, creator-specific discount codes and suitable
            analytics can make comparisons easier.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <InfoCard icon={Globe} title="UTM Links">
              Add campaign parameters to links to help identify traffic
              sources in compatible analytics tools.
            </InfoCard>
            <InfoCard icon={BadgeCheck} title="Discount Codes">
              Assign each creator a different code to help record
              qualifying purchases.
            </InfoCard>
            <InfoCard icon={BarChart3} title="Analytics">
              Compare visits, enquiries, purchases and other
              measurable outcomes.
            </InfoCard>
          </div>
        </section>

        {/* DISCLOSURES */}
        <section
          id="disclosures"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="12 — TRANSPARENCY AND RESPONSIBILITY"
            title="Influencer Advertising Disclosure Rules In India"
            description="When a creator has a material connection with a brand, viewers should be able to recognise that the content is promotional. Transparency is an essential part of a responsible influencer campaign."
          />

          <div className="rounded-xl border border-blue-200 bg-blue-50 p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <ShieldCheck size={28} className="text-blue-700" />
              <h3 className="font-bold text-slate-900">
                Understand The ASCI Guidelines
              </h3>
            </div>

            <p className="mt-3 text-sm leading-7 text-slate-700">
              The Advertising Standards Council of India (ASCI) provides
              guidelines for influencer advertising in digital media.
              A material connection can include payment, free or
              discounted products, gifts, trips, services and other
              benefits—not only cash compensation.
            </p>
          </div>

          <h3 className="mb-4 mt-8 text-lg font-bold text-slate-900">
            When Is Disclosure Important?
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Wallet} title="Paid Promotion">
              A brand pays a creator to feature, recommend or promote
              a product or service.
            </InfoCard>

            <InfoCard icon={ShoppingBag} title="Free Products">
              A brand provides free or discounted products and the
              creator features them.
            </InfoCard>

            <InfoCard icon={Globe} title="Trips And Experiences">
              A brand provides travel, accommodation, meals, event
              access or other benefits connected to promotion.
            </InfoCard>

            <InfoCard icon={BadgeCheck} title="Affiliate Promotion">
              A creator receives a commission or other benefit
              connected to qualifying purchases.
            </InfoCard>
          </div>

          <h3 className="mb-4 mt-8 text-lg font-bold text-slate-900">
            Common Disclosure Labels
          </h3>

          <div className="flex flex-wrap gap-2">
            {[
              "Ad",
              "Advertisement",
              "Sponsored",
              "Collaboration",
              "Partnership",
              "Free Gift",
              "Affiliate",
            ].map((label) => (
              <span
                key={label}
                className="rounded-lg border border-blue-200 bg-white px-4 py-2 text-sm font-bold text-blue-700"
              >
                {label}
              </span>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900">
              What Does A Clear Disclosure Look Like?
            </h3>

            <div className="mt-4 space-y-3">
              <div className="rounded-lg bg-green-50 p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-green-700" />
                  <p className="font-bold text-green-950">
                    Clear And Visible
                  </p>
                </div>
                <p className="mt-2 text-sm leading-6 text-green-900">
                  The promotional relationship is identified clearly
                  near the beginning of the post or visibly within the
                  content.
                </p>
              </div>

              <div className="rounded-lg bg-red-50 p-4">
                <div className="flex items-center gap-2">
                  <XCircle size={18} className="text-red-700" />
                  <p className="font-bold text-red-950">
                    Hidden Or Unclear
                  </p>
                </div>
                <p className="mt-2 text-sm leading-6 text-red-900">
                  The disclosure is hidden in a long list of hashtags,
                  placed only in the profile bio or positioned where
                  viewers may not notice it.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
            <p className="font-bold text-amber-950">
              Both Brands And Creators Have Responsibilities
            </p>
            <p className="mt-2 text-sm leading-7 text-amber-900">
              Brands should provide accurate product information and
              ensure campaign requirements are clear. Creators should
              make required disclosures and avoid misleading or
              unsupported claims. A paid relationship does not make
              an inaccurate product claim acceptable.
            </p>
          </div>

          <p className="mt-5 text-sm leading-7 text-slate-600">
            Always check the current guidelines for the exact content
            format and platform. The official ASCI resources below
            explain disclosure requirements and practical examples.
          </p>

          <div className="mt-4 space-y-3 text-sm">
            <a
              href="https://www.ascionline.in/the-asci-code-guidelines/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-blue-600 hover:underline"
            >
              ASCI Code And Influencer Advertising Guidelines
              <ArrowUpRight size={15} />
            </a>

            <a
              href="https://www.ascionline.in/social/faqs/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-semibold text-blue-600 hover:underline"
            >
              ASCI Influencer Advertising FAQs
              <ArrowUpRight size={15} />
            </a>

            <a
              href="https://www.ascionline.in/social/tools/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-semibold text-blue-600 hover:underline"
            >
              ASCI Influencer Disclosure Tool
              <ArrowUpRight size={15} />
            </a>
          </div>
        </section>

        {/* MISTAKES */}
        <section
          id="mistakes"
          className="scroll-mt-24 border-t border-slate-100 py-12"
        >
          <SectionHeading
            eyebrow="13 — WHAT BUSINESSES GET WRONG"
            title="Common Influencer Marketing Mistakes"
            description="A campaign can look successful on social media and still fail commercially. These are some common problems businesses should identify before spending money."
          />

          <div className="space-y-3">
            {[
              [
                "Choosing Creators Only By Followers",
                "A large audience may be irrelevant to the business. Check audience fit, content and actual engagement.",
              ],
              [
                "Ignoring Fake Engagement",
                "Unusual follower growth, repetitive comments and inconsistent performance deserve further investigation.",
              ],
              [
                "Expecting Guaranteed Sales",
                "A creator can influence discovery, but product demand, price, competition and customer experience still matter.",
              ],
              [
                "Giving No Clear Campaign Brief",
                "Without agreed deliverables, deadlines and product information, both parties may have different expectations.",
              ],
              [
                "Not Tracking Results",
                "If every creator uses the same untracked link, comparing campaign performance becomes difficult.",
              ],
              [
                "Ignoring Usage Rights",
                "Permission to publish a creator post does not automatically mean the brand can reuse it in every advertisement or channel.",
              ],
              [
                "Hiding Sponsored Relationships",
                "Missing or unclear disclosures can mislead audiences and create compliance problems.",
              ],
              [
                "Paying Everything Without Verification",
                "Agree on milestones, content approval and payment terms rather than relying only on informal messages.",
              ],
              [
                "Promoting A Poor Product",
                "Creator reach cannot fix poor quality, misleading product information or weak customer support.",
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
            eyebrow="14 — YOUR FIRST COLLABORATION"
            title="How To Start Influencer Marketing"
            description="A practical starting process for a small business, new brand, online store or service provider."
          />

          <div className="space-y-4">
            {[
              [
                "Set One Clear Goal",
                "Decide whether you want awareness, product discovery, enquiries, website visits, app installs or purchases.",
              ],
              [
                "Define Your Target Customer",
                "Identify the people most likely to need your product, including their location, interests and language.",
              ],
              [
                "Choose The Right Platform",
                "Decide whether Instagram, YouTube, Facebook or a combination suits your product and audience.",
              ],
              [
                "Find Relevant Creators",
                "Research creators who already produce content in your category and have a relevant audience.",
              ],
              [
                "Check Their Performance",
                "Review recent content, available insights, audience quality and previous brand collaborations.",
              ],
              [
                "Agree On The Campaign",
                "Document deliverables, payment, timeline, disclosure, usage rights and tracking arrangements.",
              ],
              [
                "Launch And Monitor",
                "Check that content is published as agreed and record the available performance data.",
              ],
              [
                "Evaluate Before Repeating",
                "Compare the cost and business outcomes. Repeat or expand only when the evidence supports it.",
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
            eyebrow="THE REALITY OF INFLUENCER MARKETING"
            title="Influence Is Valuable Only When It Reaches The Right People"
            description="A creator with millions of followers is not automatically the best partner for every brand. The value of a collaboration depends on audience relevance, trust, content quality, the product and the business's ability to convert interest into action."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h3 className="font-bold text-slate-900">
                What Influencer Marketing Can Do
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-600">
                <li>✓ Introduce products to new audiences.</li>
                <li>✓ Demonstrate how a product is used.</li>
                <li>✓ Create useful content around a brand.</li>
                <li>✓ Help businesses reach niche communities.</li>
                <li>✓ Support awareness, enquiries and sales campaigns.</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                What It Cannot Guarantee
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-600">
                <li>✕ A guaranteed number of customers.</li>
                <li>✕ Genuine engagement from every follower.</li>
                <li>✕ Instant sales or viral growth.</li>
                <li>✕ Profit simply because a creator is famous.</li>
                <li>✕ Success without good products and execution.</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-white p-5">
            <p className="font-bold text-slate-900">
              A Better Way To Think About It
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Do not ask only, "How many followers does this influencer
              have?" Ask, "Are these the people who may actually need
              our product, and can this creator communicate its value
              credibly?"
            </p>
          </div>
        </section>

       

        {/* REFERENCES */}
        <section className="border-t border-slate-100 py-8">
          <h2 className="text-lg font-bold text-slate-900">
            Official Learning Resources
          </h2>

          <p className="mt-2 text-sm leading-7 text-slate-600">
            Platform features, creator collaboration tools and
            advertising requirements can change. Use official resources
            when planning and publishing a campaign.
          </p>

          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href="https://www.ascionline.in/the-asci-code-guidelines/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-600 hover:underline"
              >
                ASCI — Advertising Code And Influencer Guidelines
                <ArrowUpRight className="ml-1 inline" size={14} />
              </a>
            </li>

            <li>
              <a
                href="https://www.ascionline.in/social/faqs/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-600 hover:underline"
              >
                ASCI — Influencer Advertising FAQs
                <ArrowUpRight className="ml-1 inline" size={14} />
              </a>
            </li>

            <li>
              <a
                href="https://www.facebook.com/business/instagram/collaborate-with-creators"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-600 hover:underline"
              >
                Meta — Collaborate With Instagram Creators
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
                YouTube — Official Creator Resources
                <ArrowUpRight className="ml-1 inline" size={14} />
              </a>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
