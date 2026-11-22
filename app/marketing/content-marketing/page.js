
import {
  ArrowRight,
  ArrowDown,
  BookOpen,
  Brain,
  CheckCircle2,
  CircleDollarSign,
  Clock,
  Eye,
  Lightbulb,
  MessageCircle,
  MousePointerClick,
  ShoppingCart,
  Target,
  TrendingUp,
  Users,
  Video,
  FileText,
  AlertTriangle,
  BarChart3,
  Repeat2,
  Globe,
  Sparkles,
  Search,
  Share2,
  Mail,
  Laptop,
  Store,
  Play,
  Megaphone,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Content Marketing | Attract Customers Through Useful Content | PriceTag HUB",
  description:
    "Learn how content marketing helps businesses attract customers, build trust, generate leads and sales through useful content, with practical real-world examples and strategies.",
};

const SectionHeading = ({ eyebrow, title, description }) => (
  <div className="mb-7 text-left">
    {eyebrow && (
      <p className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-600">
        {eyebrow}
      </p>
    )}
    <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
      {title}
    </h2>
    {description && (
      <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
        {description}
      </p>
    )}
  </div>
);

const InfoCard = ({ icon: Icon, title, children }) => (
  <div className="rounded-2xl border border-gray-200 bg-white p-5 text-left">
    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
      <Icon size={22} />
    </div>
    <h3 className="mb-2 font-bold text-gray-900">{title}</h3>
    <p className="text-sm leading-7 text-gray-600">{children}</p>
  </div>
);

const ExampleBox = ({ title, children }) => (
  <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5 text-left">
    <div className="mb-2 flex items-center gap-2 font-bold text-blue-900">
      <Lightbulb size={18} />
      {title}
    </div>
    <div className="text-sm leading-7 text-gray-700">{children}</div>
  </div>
);

const RealityBox = ({ children }) => (
  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-left">
    <div className="mb-2 flex items-center gap-2 font-bold text-amber-900">
      <AlertTriangle size={18} />
      Reality Check
    </div>
    <div className="text-sm leading-7 text-amber-900/90">{children}</div>
  </div>
);

export default function ContentMarketingPage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-14 px-4 pb-16 sm:px-6 lg:px-8 m-4">

      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 p-6 text-left sm:p-9 lg:p-12">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-60 w-60 rounded-full bg-sky-200/40 blur-3xl" />

        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          {/* Hero Content */}
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-sm font-bold text-blue-700">
              <BookOpen size={15} />
              Marketing That Earns Attention
            </div>

            <h1 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Content Marketing
              <span className="mt-2 block text-blue-600">
                Attract Customers By Helping Them First
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">
              Customers don't always buy the first time they see a business.
              They search, compare, learn and build confidence. Content
              marketing helps your business become useful during that journey
              instead of repeatedly paying to interrupt it.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {[
                { icon: Search, text: "Get Discovered" },
                { icon: Users, text: "Build Trust" },
                { icon: ShoppingCart, text: "Generate Sales" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-gray-700 shadow-sm"
                >
                  <Icon size={17} className="text-blue-600" />
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Hero Diagram */}
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-blue-100 bg-white/90 p-5 shadow-xl shadow-blue-900/5 sm:p-7">
              <div className="mb-5 flex items-center justify-between">
                <p className="font-bold text-gray-900">How Content Creates Value</p>
                <Sparkles size={20} className="text-blue-500" />
              </div>

              <div className="rounded-2xl bg-gradient-to-r from-blue-50 to-sky-50 p-4 text-center">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Target size={24} />
                </div>
                <p className="font-bold text-gray-900">Useful Content</p>
                <p className="text-xs text-gray-500">
                  Answers a real customer question
                </p>
              </div>

              <div className="flex justify-center py-3 text-blue-400">
                <ArrowDown size={22} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-gray-100 bg-white p-3 text-center">
                  <Search className="mx-auto mb-2 text-blue-600" size={22} />
                  <p className="text-sm font-bold text-gray-800">Discovery</p>
                  <p className="mt-1 text-xs text-gray-500">Search & reach</p>
                </div>
                <div className="rounded-xl border border-gray-100 bg-white p-3 text-center">
                  <Eye className="mx-auto mb-2 text-indigo-600" size={22} />
                  <p className="text-sm font-bold text-gray-800">Trust</p>
                  <p className="mt-1 text-xs text-gray-500">Proof & value</p>
                </div>
              </div>

              <div className="flex justify-center py-3 text-blue-400">
                <ArrowDown size={22} />
              </div>

              <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-center text-white">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                  <ShoppingCart size={24} />
                </div>
                <p className="font-bold">Customer Action</p>
                <p className="text-xs text-blue-100">
                  Inquiry, purchase or repeat business
                </p>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
                <TrendingUp size={15} className="text-blue-600" />
                Long-term growth through accumulated value
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU WILL UNDERSTAND - DIRECTLY BELOW HERO */}
      <section>
        <SectionHeading
          eyebrow="What You Will Understand"
          title="What Content Marketing Actually Helps You Do"
          description="Understand how businesses use content to solve customer problems, earn attention, and turn that attention into meaningful business results."
        />

        <div className="grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={Target} title="Why Businesses Need It">
            How businesses attract potential customers without depending
            entirely on paid advertising.
          </InfoCard>
          <InfoCard icon={Users} title="How It Builds Trust">
            Why people are more likely to consider a business that helps
            them understand their problem before selling.
          </InfoCard>
          <InfoCard icon={Search} title="How Customers Find You">
            How search engines, social media, videos and useful resources
            bring people to your business.
          </InfoCard>
          <InfoCard icon={FileText} title="What Content to Create">
            Which content formats are useful at different stages of the
            customer's decision-making journey.
          </InfoCard>
          <InfoCard icon={TrendingUp} title="How It Drives Growth">
            How content can support inquiries, sales, customer retention
            and long-term brand visibility.
          </InfoCard>
          <InfoCard icon={BarChart3} title="How to Measure Results">
            What matters beyond views, likes and follower counts, and how
            to recognize whether content is actually helping.
          </InfoCard>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section>
        <SectionHeading
          eyebrow="The Business Problem"
          title="Why Constantly Advertising Is Not Always Enough"
          description="Many businesses have a visibility problem. They can pay to get in front of people, but struggle to get those people to understand why they should choose them."
        />

        <div className="grid gap-5 text-left lg:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <h3 className="mb-5 font-bold text-gray-900">
              A Business Without a Content Strategy
            </h3>
            <div className="space-y-4">
              {[
                "Runs ads to attract visitors",
                "Stops spending and visibility drops",
                "Customers have little information to evaluate the business",
                "Sales conversations repeatedly answer the same questions",
                "The business depends heavily on paid reach",
              ].map((item, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-red-50 text-sm font-bold text-red-500">
                    {i + 1}
                  </div>
                  <p className="text-sm leading-6 text-gray-600">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6">
            <h3 className="mb-5 font-bold text-gray-900">
              A Business Using Content Marketing
            </h3>
            <div className="space-y-4">
              {[
                "Publishes helpful content addressing customer problems",
                "People discover it through search or social sharing",
                "Customers understand the business and its expertise",
                "Useful content supports buying decisions",
                "Older content may continue attracting visitors over time",
              ].map((item, i) => (
                <div key={i} className="flex gap-3">
                  <CheckCircle2 size={22} className="shrink-0 text-blue-600" />
                  <p className="text-sm leading-6 text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5">
          <RealityBox>
            Content marketing does not make advertising unnecessary.
            Businesses can use both. Advertising can create immediate
            visibility, while useful content can build familiarity,
            credibility and discoverability over a longer period.
          </RealityBox>
        </div>
      </section>
<AdSlot />
      {/* WHAT IS CONTENT MARKETING */}
      <section>
        <SectionHeading
          eyebrow="Understanding The Concept"
          title="What Is Content Marketing?"
          description="Content marketing is a strategy in which a business consistently creates and distributes useful, relevant content to attract a specific audience, build trust, and encourage profitable customer actions."
        />

        <div className="rounded-2xl border border-gray-200 bg-white p-6 text-left sm:p-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Lightbulb size={24} />
              </div>
              <h3 className="mb-2 font-bold text-gray-900">Provide Value</h3>
              <p className="text-sm leading-7 text-gray-600">
                Teach, inform, solve problems, answer questions or help
                people make better decisions.
              </p>
            </div>
            <div>
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Users size={24} />
              </div>
              <h3 className="mb-2 font-bold text-gray-900">Attract an Audience</h3>
              <p className="text-sm leading-7 text-gray-600">
                Reach people who are interested in a problem, subject,
                product category or service.
              </p>
            </div>
            <div>
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                <TrendingUp size={24} />
              </div>
              <h3 className="mb-2 font-bold text-gray-900">Create Business Value</h3>
              <p className="text-sm leading-7 text-gray-600">
                Support brand awareness, customer trust, inquiries,
                purchases and ongoing relationships.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <ExampleBox title="Simple Real-Life Example">
            A laptop shop does not only post pictures of laptops with prices.
            It also publishes content explaining how much RAM students need,
            which laptop is suitable for coding, how to compare processors,
            and what to check before buying a used laptop.
            <br />
            <br />
            People searching for these answers discover the shop. When they
            eventually want to purchase a laptop, they may consider that
            shop because it already helped them.
          </ExampleBox>
        </div>
      </section>

      {/* CONTENT FORMATS */}
      <section>
        <SectionHeading
          eyebrow="Content Formats"
          title="Content Marketing Is More Than Blog Articles"
          description="Businesses can deliver helpful information in different formats. The format should suit the audience, the problem being solved and the platform where people consume content."
        />

        <div className="grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={FileText} title="Articles & Guides">
            Detailed explanations, tutorials, comparisons, buying guides
            and answers to search queries.
          </InfoCard>
          <InfoCard icon={Video} title="Videos">
            Demonstrations, explainers, product walkthroughs, educational
            videos and short-form clips.
          </InfoCard>
          <InfoCard icon={MessageCircle} title="Social Media Content">
            Tips, stories, discussions, practical examples and useful
            information shared on social platforms.
          </InfoCard>
          <InfoCard icon={BookOpen} title="E-books & Resources">
            Downloadable guides, checklists, templates, reports and
            reference materials.
          </InfoCard>
          <InfoCard icon={Globe} title="Email Newsletters">
            Useful updates, educational material, new resources and
            ongoing communication with an interested audience.
          </InfoCard>
          <InfoCard icon={Eye} title="Visual Content">
            Infographics, diagrams, charts, illustrations and visual
            explanations that make difficult ideas easier to understand.
          </InfoCard>
        </div>

        <div className="mt-5">
          <ExampleBox title="One Idea, Multiple Formats">
            A financial advisor creates an article explaining emergency funds.
            The same idea can become a short video, a savings checklist,
            a social media carousel and an email newsletter. The content
            serves different audiences and platforms without starting
            from scratch each time.
          </ExampleBox>
        </div>
      </section>

      {/* CONTENT VS ADVERTISING */}
      <section>
        <SectionHeading
          eyebrow="Important Distinction"
          title="Content Marketing vs Traditional Advertising"
          description="Both try to reach customers, but they often work differently. One primarily buys attention; the other attempts to earn attention by providing value."
        />

        <div className="overflow-hidden rounded-2xl border border-gray-200 text-left">
          <div className="grid grid-cols-2 bg-gray-50">
            <div className="border-r border-gray-200 p-4 sm:p-5">
              <h3 className="font-bold text-gray-900">Traditional Advertising</h3>
              <p className="mt-1 text-xs text-gray-500">Pay to promote a message</p>
            </div>
            <div className="p-4 sm:p-5">
              <h3 className="font-bold text-blue-700">Content Marketing</h3>
              <p className="mt-1 text-xs text-gray-500">Earn attention through usefulness</p>
            </div>
          </div>

          {[
            ["Primary Purpose", "Promote an offer", "Educate, help and attract"],
            ["Audience Response", "May interrupt what people are doing", "People seek or choose to consume it"],
            ["Visibility", "Often tied to campaign budget", "Can continue through search, sharing and distribution"],
            ["Typical Content", "Offers, promotions, product ads", "Guides, videos, tutorials, answers"],
            ["When It Stops", "Paid reach generally stops or reduces", "Existing content may continue to be discovered"],
            ["Main Challenge", "Cost and conversion efficiency", "Time, consistency and content quality"],
          ].map(([label, left, right], i) => (
            <div key={i} className="grid grid-cols-2 border-t border-gray-200">
              <div className="border-r border-gray-200 p-4">
                <p className="mb-1 text-xs font-bold text-gray-500">{label}</p>
                <p className="text-sm leading-6 text-gray-700">{left}</p>
              </div>
              <div className="p-4">
                <p className="mb-1 text-xs font-bold text-gray-500">{label}</p>
                <p className="text-sm leading-6 text-gray-700">{right}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <RealityBox>
            Content is not free. Even if a business does not pay for each
            visitor, it still spends money, time or effort on research,
            writing, filming, editing, design, distribution and maintenance.
            The difference is the way that investment creates value over time.
          </RealityBox>
        </div>
      </section>
<AdSlot />
      {/* CUSTOMER JOURNEY */}
      <section>
        <SectionHeading
          eyebrow="Customer Decision Journey"
          title="How Content Helps Before a Customer Buys"
          description="Customers rarely move from not knowing a business to purchasing immediately. Content can help at each step as their questions and needs change."
        />

        <div className="space-y-4 text-left">
          {[
            {
              step: "01",
              title: "Problem Awareness",
              icon: Search,
              question: "What Is My Problem?",
              content:
                "The customer searches for symptoms, questions or information about a problem.",
              example: "Why is my laptop running slowly?",
            },
            {
              step: "02",
              title: "Exploring Solutions",
              icon: Brain,
              question: "How Can I Solve It?",
              content:
                "The customer explores possible solutions and learns what options are available.",
              example: "Can I upgrade RAM or should I buy a new laptop?",
            },
            {
              step: "03",
              title: "Comparing Options",
              icon: Eye,
              question: "Which Option Is Best for Me?",
              content:
                "The customer compares brands, services, prices, features and providers.",
              example: "8GB vs 16GB RAM and which laptop is best for coding?",
            },
            {
              step: "04",
              title: "Making a Decision",
              icon: ShoppingCart,
              question: "Where Should I Buy?",
              content:
                "Trust, price, support, reviews, experience and convenience influence the decision.",
              example: "Which local shop offers a reliable laptop with warranty?",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={22} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-xs font-bold tracking-wide text-blue-600">
                    STEP {item.step}
                  </p>
                  <h3 className="font-bold text-gray-900">{item.title}</h3>
                  <p className="mt-2 text-sm font-semibold text-gray-700">
                    {item.question}
                  </p>
                  <p className="mt-1 text-sm leading-7 text-gray-600">
                    {item.content}
                  </p>
                  <div className="mt-3 rounded-xl bg-gray-50 p-3 text-sm text-gray-600">
                    <span className="font-bold text-gray-800">Example: </span>
                    {item.example}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* REAL BUSINESS EXAMPLES */}
      <section>
        <SectionHeading
          eyebrow="Applied Examples"
          title="How Content Marketing Works in Different Businesses"
          description="Content marketing is not limited to large companies or internet businesses. Different businesses use it in different ways depending on what their customers need to know."
        />

        <div className="space-y-5 text-left">
          {/* Local business */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ShoppingCart size={23} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">1. Local Laptop Shop</h3>
                <p className="text-sm text-gray-500">
                  Problem: Customers don't know what to buy
                </p>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="mb-2 text-xs font-bold text-gray-500">CONTENT</p>
                <p className="text-sm leading-6 text-gray-700">
                  Laptop buying guides, student laptop recommendations,
                  processor comparisons and repair tips.
                </p>
              </div>
              <div className="rounded-xl bg-blue-50 p-4">
                <p className="mb-2 text-xs font-bold text-blue-700">CUSTOMER VALUE</p>
                <p className="text-sm leading-6 text-gray-700">
                  Buyers understand their options and feel more confident
                  asking questions.
                </p>
              </div>
              <div className="rounded-xl bg-indigo-50 p-4">
                <p className="mb-2 text-xs font-bold text-indigo-700">BUSINESS RESULT</p>
                <p className="text-sm leading-6 text-gray-700">
                  More informed inquiries, trust and potential purchases
                  from people who discover the shop.
                </p>
              </div>
            </div>
          </div>

          {/* SaaS */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Globe size={23} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">2. Software Company</h3>
                <p className="text-sm text-gray-500">
                  Problem: Potential users don't understand the software
                </p>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="mb-2 text-xs font-bold text-gray-500">CONTENT</p>
                <p className="text-sm leading-6 text-gray-700">
                  Tutorials, feature explanations, product demonstrations,
                  comparison articles and workflow guides.
                </p>
              </div>
              <div className="rounded-xl bg-blue-50 p-4">
                <p className="mb-2 text-xs font-bold text-blue-700">CUSTOMER VALUE</p>
                <p className="text-sm leading-6 text-gray-700">
                  Users see how the software solves their actual work
                  problems before committing.
                </p>
              </div>
              <div className="rounded-xl bg-indigo-50 p-4">
                <p className="mb-2 text-xs font-bold text-indigo-700">BUSINESS RESULT</p>
                <p className="text-sm leading-6 text-gray-700">
                  Better-qualified trial users, product understanding,
                  conversions and customer retention.
                </p>
              </div>
            </div>
          </div>

          {/* E-commerce */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                <FileText size={23} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">3. Online Product Store</h3>
                <p className="text-sm text-gray-500">
                  Problem: Customers hesitate before buying
                </p>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="mb-2 text-xs font-bold text-gray-500">CONTENT</p>
                <p className="text-sm leading-6 text-gray-700">
                  Product comparisons, usage guides, care instructions,
                  demonstrations and practical buying advice.
                </p>
              </div>
              <div className="rounded-xl bg-blue-50 p-4">
                <p className="mb-2 text-xs font-bold text-blue-700">CUSTOMER VALUE</p>
                <p className="text-sm leading-6 text-gray-700">
                  Customers can understand product differences and
                  choose products that fit their needs.
                </p>
              </div>
              <div className="rounded-xl bg-indigo-50 p-4">
                <p className="mb-2 text-xs font-bold text-indigo-700">BUSINESS RESULT</p>
                <p className="text-sm leading-6 text-gray-700">
                  Reduced uncertainty, improved purchase confidence
                  and potentially fewer avoidable returns.
                </p>
              </div>
            </div>
          </div>

          {/* Professional services */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Users size={23} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">4. Professional Service Provider</h3>
                <p className="text-sm text-gray-500">
                  Problem: Customers don't know whom to trust
                </p>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="mb-2 text-xs font-bold text-gray-500">CONTENT</p>
                <p className="text-sm leading-6 text-gray-700">
                  Case studies, common mistakes, process explanations,
                  checklists and frequently asked questions.
                </p>
              </div>
              <div className="rounded-xl bg-blue-50 p-4">
                <p className="mb-2 text-xs font-bold text-blue-700">CUSTOMER VALUE</p>
                <p className="text-sm leading-6 text-gray-700">
                  Prospective clients understand how the service works
                  and what to expect.
                </p>
              </div>
              <div className="rounded-xl bg-indigo-50 p-4">
                <p className="mb-2 text-xs font-bold text-indigo-700">BUSINESS RESULT</p>
                <p className="text-sm leading-6 text-gray-700">
                  Increased credibility, more relevant leads and
                  stronger client relationships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section>
        <SectionHeading
          eyebrow="The Process"
          title="How a Content Marketing Strategy Works"
          description="Successful content marketing is not simply publishing random posts. It follows a process that connects customer problems with useful content and business objectives."
        />

        <div className="grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              n: "01",
              icon: Users,
              title: "Understand Your Audience",
              desc: "Identify the customers you want to reach, their problems, needs, questions and buying behavior.",
            },
            {
              n: "02",
              icon: Search,
              title: "Find Real Questions",
              desc: "Research what people search for, ask, compare, struggle with and want to know.",
            },
            {
              n: "03",
              icon: Target,
              title: "Set a Goal",
              desc: "Choose whether content should generate awareness, traffic, leads, sales or customer support.",
            },
            {
              n: "04",
              icon: FileText,
              title: "Create Useful Content",
              desc: "Produce clear, original and practical content that answers the intended problem well.",
            },
            {
              n: "05",
              icon: Share2,
              title: "Distribute the Content",
              desc: "Publish and share it through suitable channels such as search, email, social platforms or communities.",
            },
            {
              n: "06",
              icon: BarChart3,
              title: "Measure and Improve",
              desc: "Review performance, learn what works and update or improve the content when needed.",
            },
          ].map(({ n, icon: Icon, title, desc }) => (
            <div key={n} className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-bold text-blue-600">{n}</span>
                <Icon size={22} className="text-blue-500" />
              </div>
              <h3 className="mb-2 font-bold text-gray-900">{title}</h3>
              <p className="text-sm leading-7 text-gray-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>
<AdSlot />
      {/* CONTENT GROWTH LOOP */}
      <section>
        <SectionHeading
          eyebrow="The Growth Loop"
          title="Content Marketing Is a Continuous Cycle"
          description="The strategy improves over time. Audience feedback and performance data help a business decide what to create next, rather than treating each piece of content as a one-time activity."
        />

        <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-50 p-5 sm:p-8">
          <div className="grid gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Search, title: "Research", desc: "Find audience problems" },
              { icon: FileText, title: "Create", desc: "Build helpful content" },
              { icon: Share2, title: "Distribute", desc: "Reach the right people" },
              { icon: BarChart3, title: "Improve", desc: "Measure and learn" },
            ].map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="relative">
                <div className="rounded-2xl border border-blue-100 bg-white p-5 text-center shadow-sm">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Icon size={23} />
                  </div>
                  <h3 className="font-bold text-gray-900">{title}</h3>
                  <p className="mt-1 text-sm text-gray-500">{desc}</p>
                </div>
                {i < 3 && (
                  <div className="hidden lg:flex absolute -right-4 top-1/2 z-10 -translate-y-1/2">
                    <ArrowRight size={20} className="text-blue-400" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-2xl bg-white p-4 text-left">
            <Repeat2 size={21} className="mt-0.5 shrink-0 text-blue-600" />
            <p className="text-sm leading-7 text-gray-600">
              <span className="font-bold text-gray-900">Then Repeat:</span>{" "}
              Performance, audience questions, changes in the market and new
              customer problems influence the next content ideas.
            </p>
          </div>
        </div>
      </section>

      {/* CONTENT IN ACTION */}
      <section>
        <SectionHeading
          eyebrow="Content In Action"
          title="From One Customer Problem to a Content Plan"
          description="Instead of randomly posting about a business, start with a real customer question and build content that helps them move toward a decision."
        />

        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white text-left">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-5 text-white sm:p-7">
            <p className="mb-2 text-sm font-bold text-blue-100">CUSTOMER PROBLEM</p>
            <h3 className="text-xl font-bold sm:text-2xl">
              "I need a laptop, but I don't know which one is right for me."
            </h3>
          </div>

          <div className="space-y-3 p-5 sm:p-7">
            {[
              {
                q: "How Much RAM Do I Need?",
                type: "Educational Article",
                outcome: "Explain RAM requirements for different types of users.",
              },
              {
                q: "Which Processor Should I Choose?",
                type: "Comparison Guide",
                outcome: "Help buyers compare processor categories and practical differences.",
              },
              {
                q: "Which Laptop Is Good for College Students?",
                type: "Buying Guide",
                outcome: "Recommend features and selection criteria for students.",
              },
              {
                q: "How Can I Check a Used Laptop?",
                type: "Checklist or Video",
                outcome: "Show what buyers should inspect before purchasing.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="grid gap-2 rounded-xl border border-gray-100 bg-gray-50 p-4 sm:grid-cols-[1fr_160px]"
              >
                <div>
                  <p className="font-bold text-gray-900">{item.q}</p>
                  <p className="mt-1 text-sm leading-6 text-gray-600">{item.outcome}</p>
                </div>
                <div className="flex items-center sm:justify-end">
                  <span className="rounded-lg bg-blue-100 px-3 py-2 text-xs font-bold text-blue-700">
                    {item.type}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 bg-blue-50 p-5">
            <p className="text-sm leading-7 text-gray-700">
              <span className="font-bold text-blue-800">The Result:</span>{" "}
              Instead of creating four unrelated promotional posts, the shop
              develops a useful collection of content around a genuine customer
              need. That collection can attract search visitors, answer questions
              and support sales conversations.
            </p>
          </div>
        </div>
      </section>

      {/* DISTRIBUTION */}
      <section>
        <SectionHeading
          eyebrow="Getting Content Seen"
          title="Where Content Marketing Happens"
          description="Creating good content is only part of the work. It also needs to reach the people who can benefit from it."
        />

        <div className="grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={Search} title="Search Engines">
            People discover articles, guides, tutorials and answers when
            searching Google or other search engines.
          </InfoCard>
          <InfoCard icon={Share2} title="Social Media">
            Content is distributed through platforms like Facebook,
            Instagram, LinkedIn and other relevant networks.
          </InfoCard>
          <InfoCard icon={Video} title="Video Platforms">
            Demonstrations, explanations and tutorials reach audiences
            through YouTube and other video platforms.
          </InfoCard>
          <InfoCard icon={MessageCircle} title="Communities">
            Useful contributions in relevant groups, forums and
            communities can reach people with specific interests.
          </InfoCard>
          <InfoCard icon={Mail} title="Email">
            Businesses can share resources and useful updates with
            people who have chosen to receive their communications.
          </InfoCard>
          <InfoCard icon={Repeat2} title="Repurposing">
            A detailed article can become a video, carousel, short post,
            infographic or newsletter.
          </InfoCard>
        </div>

        <div className="mt-5">
          <RealityBox>
            Publishing a blog post does not mean Google will rank it.
            Posting a video does not guarantee views. Distribution,
            competition, relevance, content quality, audience demand and
            platform algorithms all affect how many people see it.
          </RealityBox>
        </div>
      </section>

      {/* SEO RELATIONSHIP */}
      <section>
        <SectionHeading
          eyebrow="Search & Discovery"
          title="Content Marketing and SEO Work Together"
          description="Search engine optimization helps content become discoverable in search results. Content marketing provides something valuable for people to discover in the first place."
        />

        <div className="grid gap-5 text-left md:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Search size={24} />
            </div>
            <h3 className="mb-2 font-bold text-gray-900">SEO Focuses on Discovery</h3>
            <p className="text-sm leading-7 text-gray-600">
              SEO involves improving content, website structure and other
              factors to help search engines understand pages and make them
              discoverable for relevant queries.
            </p>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <BookOpen size={24} />
            </div>
            <h3 className="mb-2 font-bold text-gray-900">Content Marketing Focuses on Value</h3>
            <p className="text-sm leading-7 text-gray-600">
              Content marketing uses helpful information and experiences to
              attract an audience, develop trust and support business
              objectives across multiple channels.
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-gray-200 bg-white p-5 text-left">
          <h3 className="mb-4 font-bold text-gray-900">How They Work Together</h3>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center">
            <div className="flex-1 rounded-xl bg-gray-50 p-4 text-center">
              <p className="font-bold text-gray-900">Useful Content</p>
              <p className="mt-1 text-xs text-gray-500">Answers real questions</p>
            </div>
            <ArrowRight className="mx-auto rotate-90 text-blue-500 sm:rotate-0" />
            <div className="flex-1 rounded-xl bg-blue-50 p-4 text-center">
              <p className="font-bold text-blue-800">SEO</p>
              <p className="mt-1 text-xs text-gray-500">Improves discoverability</p>
            </div>
            <ArrowRight className="mx-auto rotate-90 text-blue-500 sm:rotate-0" />
            <div className="flex-1 rounded-xl bg-indigo-50 p-4 text-center">
              <p className="font-bold text-indigo-800">Audience</p>
              <p className="mt-1 text-xs text-gray-500">Finds and uses it</p>
            </div>
          </div>
        </div>
      </section>
<AdSlot />
      {/* MEASUREMENT */}
      <section>
        <SectionHeading
          eyebrow="Performance"
          title="How to Measure Content Marketing"
          description="A high number of views can look impressive, but it does not always mean that content is helping a business. Choose metrics based on the purpose of the content."
        />

        <div className="grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={Eye} title="Reach & Awareness">
            Impressions, reach, audience growth, branded searches and
            new visitors.
          </InfoCard>
          <InfoCard icon={MousePointerClick} title="Engagement">
            Clicks, meaningful interactions, time spent where relevant,
            shares and returning visitors.
          </InfoCard>
          <InfoCard icon={Users} title="Lead Generation">
            Contact forms, inquiries, calls, sign-ups, demo requests
            and qualified prospects.
          </InfoCard>
          <InfoCard icon={CircleDollarSign} title="Sales">
            Purchases, revenue, conversions, assisted conversions and
            sales attributable to content where measurable.
          </InfoCard>
          <InfoCard icon={Clock} title="Retention">
            Returning customers, continued engagement, support resources
            used and repeat purchases.
          </InfoCard>
          <InfoCard icon={TrendingUp} title="Efficiency">
            Content production costs, results over time, cost per lead
            and business value relative to effort.
          </InfoCard>
        </div>

        <div className="mt-5">
          <ExampleBox title="Why Views Alone Can Be Misleading">
            A video gets 100,000 views but no relevant inquiries. Another
            video gets 2,000 views and brings 30 potential customers to a
            business. Depending on the business objective, the second video
            may be more valuable even though it received far fewer views.
            These numbers are illustrative, not actual performance data.
          </ExampleBox>
        </div>
      </section>

      {/* COMMON MISTAKES */}
      <section>
        <SectionHeading
          eyebrow="What Goes Wrong"
          title="Common Content Marketing Mistakes"
          description="Businesses often spend effort creating content but miss the reasons it should exist or the needs of the people it is intended to reach."
        />

        <div className="space-y-3 text-left">
          {[
            {
              title: "Creating Content Without Knowing the Audience",
              desc: "Posting what the business wants to talk about instead of what customers need to understand.",
            },
            {
              title: "Making Every Post a Sales Pitch",
              desc: "Constantly promoting products without helping, informing or giving the audience a reason to engage.",
            },
            {
              title: "Chasing Views Instead of Business Outcomes",
              desc: "Focusing only on viral content even when it attracts people who are unlikely to become customers.",
            },
            {
              title: "Expecting Instant Results",
              desc: "Giving up after a few posts or articles because traffic and sales have not increased immediately.",
            },
            {
              title: "Publishing Low-Quality or Repetitive Content",
              desc: "Producing content just to maintain frequency instead of offering meaningful information or a new perspective.",
            },
            {
              title: "Ignoring Distribution",
              desc: "Creating content and expecting people to find it without actively considering search, sharing or promotion.",
            },
            {
              title: "Never Updating Old Content",
              desc: "Leaving outdated advice, information, product details or links on pages that still receive visitors.",
            },
          ].map((item, i) => (
            <div key={i} className="flex gap-3 rounded-2xl border border-gray-200 bg-white p-5">
              <AlertTriangle size={20} className="mt-0.5 shrink-0 text-amber-500" />
              <div>
                <h3 className="font-bold text-gray-900">{item.title}</h3>
                <p className="mt-1 text-sm leading-7 text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* REALITY */}
      <section>
        <SectionHeading
          eyebrow="What Businesses Should Know"
          title="The Reality of Content Marketing"
          description="Content marketing can be powerful, but it is not a shortcut to guaranteed traffic, automatic sales or overnight business growth."
        />

        <div className="grid gap-4 text-left sm:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="mb-3 flex items-center gap-2 font-bold text-gray-900">
              <CheckCircle2 size={19} className="text-blue-600" />
              What It Can Do
            </h3>
            <ul className="space-y-2 text-sm leading-7 text-gray-600">
              <li>• Increase discoverability over time</li>
              <li>• Answer customer questions before sales conversations</li>
              <li>• Demonstrate knowledge and expertise</li>
              <li>• Help people compare and make decisions</li>
              <li>• Support paid campaigns and sales teams</li>
              <li>• Build a reusable library of helpful resources</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="mb-3 flex items-center gap-2 font-bold text-gray-900">
              <AlertTriangle size={19} className="text-amber-500" />
              What It Cannot Guarantee
            </h3>
            <ul className="space-y-2 text-sm leading-7 text-gray-600">
              <li>• Immediate traffic or sales</li>
              <li>• Every article ranking on Google</li>
              <li>• Viral reach or large audiences</li>
              <li>• Customers simply because content exists</li>
              <li>• Success without quality and consistency</li>
              <li>• Positive returns for every content investment</li>
            </ul>
          </div>
        </div>

        <div className="mt-5">
          <RealityBox>
            Content marketing is an investment with uncertain outcomes.
            Some content may perform poorly, some may become outdated,
            and some may take considerable time to attract an audience.
            Businesses should focus on real customer needs, quality,
            suitable distribution and measurable goals—not just publishing volume.
          </RealityBox>
        </div>
      </section>

      {/* STARTER PLAN */}
      <section>
        <SectionHeading
          eyebrow="Practical Starting Point"
          title="How a Small Business Can Start Content Marketing"
          description="A business does not need a large marketing team to begin. Start with a small, focused content plan around problems that customers repeatedly face."
        />

        <div className="rounded-3xl border border-gray-200 bg-white p-5 text-left sm:p-7">
          <div className="space-y-5">
            {[
              {
                step: "Week 1",
                title: "List Customer Questions",
                desc: "Write down the 20 questions customers ask before buying, during use and after purchasing.",
              },
              {
                step: "Week 2",
                title: "Select Important Topics",
                desc: "Choose questions with genuine demand, relevance to the business and enough value to answer properly.",
              },
              {
                step: "Week 3",
                title: "Create Helpful Content",
                desc: "Prepare articles, videos, guides or other formats that provide clear and useful answers.",
              },
              {
                step: "Week 4",
                title: "Publish and Distribute",
                desc: "Share content through appropriate channels and make it easy for interested people to find.",
              },
              {
                step: "Ongoing",
                title: "Learn and Improve",
                desc: "Track results, listen to customers, improve existing content and create the next useful resource.",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-sm font-bold text-blue-700">
                  {i + 1}
                </div>
                <div>
                  <p className="text-xs font-bold text-blue-600">{item.step}</p>
                  <h3 className="mt-1 font-bold text-gray-900">{item.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
<AdSlot />
      {/* FINAL TAKEAWAY */}
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-6 text-left text-white sm:p-9">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
          <Lightbulb size={25} />
        </div>
        <h2 className="text-2xl font-bold sm:text-3xl">
          The Most Important Idea Behind Content Marketing
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-8 text-blue-50 sm:text-base">
          Don't create content just to promote your business. Create
          content that genuinely helps the people your business wants to
          serve. When people find useful answers, understand their choices
          and develop trust, your business has an opportunity to become part
          of their decision.
        </p>
        <div className="mt-6 rounded-2xl bg-white/10 p-5">
          <p className="font-bold">A Simple Way to Remember It:</p>
          <p className="mt-2 text-lg font-semibold leading-8">
            Help First → Earn Attention → Build Trust → Support Decisions → Grow Relationships
          </p>
        </div>
      </section>

    </main>
  );
}
