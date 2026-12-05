
import {
  ShoppingBag,
  Store,
  Users,
  UserRound,
  Building2,
  Package,
  Truck,
  CreditCard,
  Smartphone,
  Globe,
  Heart,
  Star,
  Search,
  Target,
  TrendingUp,
  ChartNoAxesCombined,
  Megaphone,
  Tag,
  Percent,
  Wallet,
  Calculator,
  ShieldCheck,
  CheckCircle2,
  Clock,
  RefreshCw,
  Repeat,
  MessageCircle,
  Headphones,
  Gift,
  Eye,
  Lightbulb,
  ArrowRight,
  ArrowDown,
  ShoppingCart,
  BarChart3,
  Banknote,
  PackageCheck,
  MapPin,
  ThumbsUp,
  AlertTriangle,
  Scale,
  MousePointerClick,
  Receipt,
  Boxes,
  CircleDollarSign,
  BadgeCheck,
  TruckIcon,
  SmartphoneNfc,
  StoreIcon,PlayCircle,BriefcaseBusiness,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "B2C Business | Meaning, Models, Examples & How It Works | PriceTag HUB",
  description:
    "Understand B2C business models, how companies sell directly to consumers, real-world examples, customer psychology, pricing strategies, revenue, challenges, and how to start a B2C business.",
};

const topics = [
  ["meaning", "What Is A B2C Business?"],
  ["examples", "Real-World B2C Examples"],
  ["models", "Types Of B2C Business Models"],
  ["comparison", "B2C Vs B2B Vs D2C"],
  ["journey", "How The B2C Customer Journey Works"],
  ["psychology", "Customer Psychology And Buying Decisions"],
  ["revenue", "How B2C Businesses Earn Money"],
  ["marketing", "B2C Marketing And Customer Retention"],
  ["advantages", "Advantages Of B2C Business"],
  ["challenges", "Challenges And Business Reality"],
  ["starting", "How To Start A B2C Business"],
  ["visualization", "A Practical Buying Decision"],
];

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-600">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-3xl text-base leading-8 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children, color = "blue" }) {
  const styles = {
    blue: "bg-blue-50 text-blue-600",
    purple: "bg-purple-50 text-purple-600",
    green: "bg-green-50 text-green-600",
    orange: "bg-orange-50 text-orange-600",
    cyan: "bg-cyan-50 text-cyan-600",
    rose: "bg-rose-50 text-rose-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div
        className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl ${styles[color]}`}
      >
        <Icon size={22} />
      </div>
      <h3 className="mb-2 text-base font-bold text-slate-900">
        {title}
      </h3>
      <div className="text-sm leading-7 text-slate-600">
        {children}
      </div>
    </div>
  );
}

function Step({ number, title, description, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div
        className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl ${color}`}
      >
        <Icon size={22} />
      </div>
      <p className="mb-1 text-xs font-bold text-blue-600">
        STEP {number}
      </p>
      <h3 className="font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-7 text-slate-600">
        {description}
      </p>
    </div>
  );
}

export default function B2CBusinessPage() {
  return (
    <main className="min-h-screen bg-white text-slate-700">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">

        {/* HERO */}

        <section className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 px-5 py-9 sm:px-9 sm:py-12">
          <div className="grid items-center gap-9 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700">
                <ShoppingBag size={15} />
                BUSINESS & CONSUMER COMMERCE
              </div>

              <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
  B2C  <span className="text-blue-600">Business </span>{" "}: How Companies Sell{" "}
  <span className="text-blue-600">Products And Services</span>{" "}
  To Consumers
</h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
                Why does a supermarket attract thousands of shoppers?
                How does an online store turn a visitor into a paying
                customer? And why do people choose one brand over
                another when similar products are available?
                Explore the business model behind everyday shopping,
                consumer brands, digital stores, and customer
                experiences.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-600">
                <span className="rounded-lg bg-white/80 px-3 py-2">
                  <ShoppingBag className="mr-2 inline text-blue-600" size={16} />
                  Consumer Markets
                </span>
                <span className="rounded-lg bg-white/80 px-3 py-2">
                  <Heart className="mr-2 inline text-rose-600" size={16} />
                  Customer Behaviour
                </span>
                <span className="rounded-lg bg-white/80 px-3 py-2">
                  <TrendingUp className="mr-2 inline text-green-600" size={16} />
                  Sales Growth
                </span>
              </div>
            </div>

            {/* HERO DIAGRAM */}

            <div className="rounded-2xl border border-white bg-white/90 p-5 shadow-sm">
              <h3 className="mb-5 text-center text-sm font-bold text-slate-800">
                How A B2C Transaction Happens
              </h3>

              <div className="flex items-center justify-center gap-3">
                <div className="flex flex-1 flex-col items-center rounded-2xl bg-blue-100 p-4 text-center">
                  <div className="rounded-xl bg-blue-600 p-3 text-white">
                    <Store size={27} />
                  </div>
                  <p className="mt-2 text-sm font-bold text-blue-950">
                    Business
                  </p>
                  <p className="text-xs text-blue-800">
                    Seller
                  </p>
                </div>

                <div className="flex flex-col items-center text-blue-600">
                  <ArrowRight size={25} />
                  <span className="my-1 text-[10px] font-bold">
                    SELLS
                  </span>
                  <ArrowRight size={25} />
                </div>

                <div className="flex flex-1 flex-col items-center rounded-2xl bg-purple-100 p-4 text-center">
                  <div className="rounded-xl bg-purple-600 p-3 text-white">
                    <UserRound size={27} />
                  </div>
                  <p className="mt-2 text-sm font-bold text-purple-950">
                    Consumer
                  </p>
                  <p className="text-xs text-purple-800">
                    Buyer
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-gradient-to-r from-blue-50 via-purple-50 to-green-50 p-4">
                <div className="flex items-center justify-between text-center">
                  <div>
                    <Package className="mx-auto text-blue-600" size={22} />
                    <p className="mt-1 text-xs text-slate-600">Product</p>
                  </div>
                  <div>
                    <CreditCard className="mx-auto text-purple-600" size={22} />
                    <p className="mt-1 text-xs text-slate-600">Payment</p>
                  </div>
                  <div>
                    <PackageCheck className="mx-auto text-green-600" size={22} />
                    <p className="mt-1 text-xs text-slate-600">Delivery</p>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                The business serves an individual customer who
                purchases for personal or household use.
              </p>
            </div>
          </div>
        </section>

        {/* LEARNING GUIDE */}

        <nav className="my-8 hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 md:block">
          <div className="mb-4 flex items-center gap-2">
            <BadgeCheck size={21} className="text-blue-600" />
            <h2 className="text-lg font-bold text-slate-900">
              What You Will Understand
            </h2>
          </div>

          <p className="mb-4 text-sm text-slate-500">
            Follow the journey from the basic business model
            to the decisions that influence consumer purchases.
          </p>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {topics.map(([id, title], index) => (
              <a
                key={id}
                href={`#${id}`}
                className="flex items-center gap-3 text-sm text-slate-700 transition-colors hover:text-blue-600"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-xs font-bold text-blue-700">
                  {index + 1}
                </span>
                {title}
              </a>
            ))}
          </div>
        </nav>

        <div className="space-y-14">

          {/* 1. MEANING */}

          <section id="meaning" className="scroll-mt-24">
            <SectionTitle
              eyebrow="THE CORE CONCEPT"
              title="What Is A B2C Business?"
              description="B2C stands for Business-to-Consumer. It is a commercial model in which a business sells products or services directly to individual consumers for their personal or household needs."
            />

            <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-blue-600 p-3 text-white">
                  <Lightbulb size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Consider A Familiar Situation
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    You visit a clothing store, select a shirt,
                    pay at the counter, and take it home. The store
                    has sold a product directly to you as an
                    individual customer. This is a B2C transaction.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-5 text-base leading-8 text-slate-600">
              The product can be physical, such as clothing or
              groceries, or digital, such as an online course,
              streaming subscription, or mobile application.
              The defining feature is the direct relationship
              between the business and the individual consumer.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <InfoCard icon={UserRound} title="Individual Customer" color="blue">
                The buyer is purchasing for personal or household
                consumption.
              </InfoCard>
              <InfoCard icon={ShoppingBag} title="Product Or Service" color="purple">
                The business offers something that addresses
                a consumer need or preference.
              </InfoCard>
              <InfoCard icon={CreditCard} title="Direct Transaction" color="green">
                The consumer pays the business through a suitable
                payment method.
              </InfoCard>
            </div>
          </section>

          {/* 2. EXAMPLES */}
<AdSlot />
          <section id="examples" className="scroll-mt-24">
            <SectionTitle
              eyebrow="COMMERCE AROUND YOU"
              title="Real-World B2C Business Examples"
              description="B2C is not limited to shopping malls or online stores. It covers many everyday services and experiences that individuals pay for."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard icon={ShoppingBag} title="Fashion And Clothing" color="blue">
                A clothing retailer sells shirts, footwear,
                accessories, and other products to individual
                shoppers.
              </InfoCard>

              <InfoCard icon={ShoppingCart} title="Supermarkets" color="green">
                A supermarket sells groceries, household supplies,
                personal-care products, and food items to families
                and individuals.
              </InfoCard>

              <InfoCard icon={Smartphone} title="Consumer Technology" color="purple">
                A smartphone brand or electronics retailer sells
                phones, laptops, headphones, and accessories
                to individual buyers.
              </InfoCard>

              <InfoCard icon={Globe} title="Online Shopping" color="orange">
                An online store allows consumers to browse
                products, place orders, make payments, and receive
                deliveries at home.
              </InfoCard>

              <InfoCard icon={PlayCircle} title="Entertainment Services" color="rose">
                A streaming platform offers movies, shows,
                or other digital entertainment through paid
                subscriptions.
              </InfoCard>

              <InfoCard icon={Headphones} title="Personal Services" color="cyan">
                A salon, fitness centre, repair service, or
                travel company provides services directly
                to individual customers.
              </InfoCard>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 p-5">
              <h3 className="font-bold text-slate-900">
                Recognizable Consumer-Facing Businesses
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Companies such as{" "}
                <a
                  href="https://www.amazon.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-blue-600 hover:underline"
                >
                  Amazon
                </a>
                {" "}provide online shopping experiences,{" "}
                <a
                  href="https://www.netflix.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-blue-600 hover:underline"
                >
                  Netflix
                </a>
                {" "}offers entertainment subscriptions, and{" "}
                <a
                  href="https://www.nike.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-blue-600 hover:underline"
                >
                  Nike
                </a>
                {" "}sells sportswear and footwear to consumers.
                These businesses use different products and
                delivery methods, but all serve individual buyers.
              </p>
            </div>

            <div className="mt-5 rounded-2xl border border-green-100 bg-green-50/60 p-5">
              <h3 className="font-bold text-slate-900">
                Reality: One Company Can Serve Different Customers
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                A company may sell products to individual shoppers
                while also supplying bulk orders to retailers.
                Its business activities can therefore include
                both B2C and B2B transactions. A company is not
                necessarily limited to one commercial model.
              </p>
            </div>
          </section>

          {/* 3. MODELS */}

          <section id="models" className="scroll-mt-24">
            <SectionTitle
              eyebrow="HOW BUSINESSES REACH CONSUMERS"
              title="Types Of B2C Business Models"
              description="Businesses use different sales channels and delivery methods to reach individual customers. Many combine more than one model."
            />

            <div className="space-y-4">

              <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5">
                <div className="flex items-center gap-3">
                  <Store className="text-blue-600" size={25} />
                  <h3 className="text-lg font-bold text-slate-900">
                    1. Physical Retail Model
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  A business operates a physical shop where
                  customers can examine products, speak with
                  staff, make purchases, and take products home
                  or arrange delivery.
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-white p-4 text-center">
                  <div className="rounded-lg bg-blue-100 p-3">
                    <Eye className="mx-auto text-blue-700" size={22} />
                    <p className="mt-2 text-xs font-bold text-blue-900">
                      Browse
                    </p>
                  </div>
                  <div className="rounded-lg bg-purple-100 p-3">
                    <ShoppingCart className="mx-auto text-purple-700" size={22} />
                    <p className="mt-2 text-xs font-bold text-purple-900">
                      Purchase
                    </p>
                  </div>
                  <div className="rounded-lg bg-green-100 p-3">
                    <PackageCheck className="mx-auto text-green-700" size={22} />
                    <p className="mt-2 text-xs font-bold text-green-900">
                      Take Home
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-purple-100 bg-purple-50/50 p-5">
                <div className="flex items-center gap-3">
                  <Globe className="text-purple-600" size={25} />
                  <h3 className="text-lg font-bold text-slate-900">
                    2. E-Commerce Model
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  A business sells products through a website
                  or online marketplace. Customers can browse
                  product listings, compare prices, place orders,
                  and receive deliveries without visiting a shop.
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2 rounded-xl bg-white p-4 text-xs font-bold">
                  <span className="rounded-lg bg-purple-100 px-3 py-2 text-purple-800">
                    Online Store
                  </span>
                  <ArrowRight className="text-purple-500" size={17} />
                  <span className="rounded-lg bg-blue-100 px-3 py-2 text-blue-800">
                    Customer Order
                  </span>
                  <ArrowRight className="text-purple-500" size={17} />
                  <span className="rounded-lg bg-green-100 px-3 py-2 text-green-800">
                    Home Delivery
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-green-100 bg-green-50/50 p-5">
                <div className="flex items-center gap-3">
                  <Repeat className="text-green-600" size={25} />
                  <h3 className="text-lg font-bold text-slate-900">
                    3. Subscription Model
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Customers pay regularly, often monthly or
                  annually, to continue accessing a service
                  or receiving a product.
                </p>
                <p className="mt-3 text-sm font-bold text-green-700">
                  Examples: Streaming platforms, online learning
                  services, and consumer software subscriptions.
                </p>
              </div>

              <div className="rounded-2xl border border-orange-100 bg-orange-50/50 p-5">
                <div className="flex items-center gap-3">
                  <Smartphone className="text-orange-600" size={25} />
                  <h3 className="text-lg font-bold text-slate-900">
                    4. Direct-To-Consumer Model
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  A brand sells directly to consumers through
                  its own website, app, or branded store instead
                  of relying entirely on third-party retailers.
                  This approach is commonly called D2C.
                </p>
                <p className="mt-3 text-sm font-bold text-orange-700">
                  Example: A skincare brand selling through its
                  own website and delivering orders to customers.
                </p>
              </div>

              <div className="rounded-2xl border border-cyan-100 bg-cyan-50/50 p-5">
                <div className="flex items-center gap-3">
                  <Truck className="text-cyan-600" size={25} />
                  <h3 className="text-lg font-bold text-slate-900">
                    5. On-Demand Service Model
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Customers request a service when they need it.
                  The business coordinates fulfilment through
                  employees, service providers, or a digital
                  platform.
                </p>
                <p className="mt-3 text-sm font-bold text-cyan-700">
                  Examples: Food delivery, ride-hailing,
                  home cleaning, and repair booking platforms.
                </p>
              </div>
            </div>
          </section>

          {/* 4. COMPARISON */}

          <section id="comparison" className="scroll-mt-24">
            <SectionTitle
              eyebrow="UNDERSTANDING BUSINESS RELATIONSHIPS"
              title="B2C Vs B2B Vs D2C"
              description="These terms describe the type of customer a business serves and, in the case of D2C, the route a brand uses to reach that customer."
            />

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-[650px] border-collapse text-left text-sm">
                <thead className="bg-slate-100 text-slate-900">
                  <tr>
                    <th className="p-4 font-bold">Factor</th>
                    <th className="p-4 font-bold text-blue-700">B2C</th>
                    <th className="p-4 font-bold text-purple-700">B2B</th>
                    <th className="p-4 font-bold text-green-700">D2C</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-600">
                  <tr>
                    <td className="p-4 font-bold text-slate-800">Full Form</td>
                    <td className="p-4">Business To Consumer</td>
                    <td className="p-4">Business To Business</td>
                    <td className="p-4">Direct To Consumer</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-800">Customer</td>
                    <td className="p-4">Individual Consumer</td>
                    <td className="p-4">Another Business</td>
                    <td className="p-4">Individual Consumer</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-800">Typical Purchase</td>
                    <td className="p-4">Personal Or Household Use</td>
                    <td className="p-4">Business Operations Or Resale</td>
                    <td className="p-4">Personal Or Household Use</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-800">Sales Channel</td>
                    <td className="p-4">Stores, Websites, Apps</td>
                    <td className="p-4">Sales Teams, Contracts, Portals</td>
                    <td className="p-4">Brand-Owned Channels</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-800">Example</td>
                    <td className="p-4">A Supermarket Selling Groceries</td>
                    <td className="p-4">A Supplier Selling To A Factory</td>
                    <td className="p-4">A Brand Selling On Its Own Website</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-5">
              <h3 className="font-bold text-slate-900">
                An Important Distinction
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                B2C identifies the business-to-consumer relationship.
                D2C describes a direct selling approach in which
                a brand reaches consumers through its own channels.
                A D2C business is therefore a type of B2C activity,
                but not every B2C transaction is D2C.
              </p>
            </div>
          </section>

          {/* 5. CUSTOMER JOURNEY */}
<AdSlot />
          <section id="journey" className="scroll-mt-24">
            <SectionTitle
              eyebrow="FROM FIRST CONTACT TO DELIVERY"
              title="How The B2C Customer Journey Works"
              description="A consumer purchase usually involves several connected experiences. Each stage influences whether the customer completes the purchase and how they feel about the business afterward."
            />

            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <h3 className="mb-6 text-center font-bold text-slate-900">
                A Typical Online Shopping Journey
              </h3>

              <div className="space-y-3">
                {[
                  {
                    icon: Eye,
                    title: "1. Awareness",
                    desc: "The customer discovers a product through advertising, search, social media, or recommendations.",
                    color: "bg-blue-100 text-blue-700",
                  },
                  {
                    icon: Search,
                    title: "2. Consideration",
                    desc: "The customer checks features, prices, reviews, alternatives, and product suitability.",
                    color: "bg-purple-100 text-purple-700",
                  },
                  {
                    icon: ShoppingCart,
                    title: "3. Purchase",
                    desc: "The customer selects the product, enters order details, and completes payment.",
                    color: "bg-orange-100 text-orange-700",
                  },
                  {
                    icon: Truck,
                    title: "4. Fulfilment",
                    desc: "The business processes the order, prepares the product, and arranges delivery or access.",
                    color: "bg-cyan-100 text-cyan-700",
                  },
                  {
                    icon: Heart,
                    title: "5. Experience And Loyalty",
                    desc: "The customer evaluates product quality, support, convenience, and overall satisfaction.",
                    color: "bg-green-100 text-green-700",
                  },
                ].map((item, index) => (
                  <div key={item.title}>
                    <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-4">
                      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                        <item.icon size={22} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-sm leading-7 text-slate-600">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                    {index !== 4 && (
                      <div className="flex justify-center py-1">
                        <ArrowDown size={18} className="text-slate-300" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-orange-100 bg-orange-50/60 p-5">
              <h3 className="font-bold text-slate-900">
                Reality: A Customer Can Leave At Any Stage
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                A visitor may discover a product but leave because
                the price is too high. Another customer may add
                an item to the cart but abandon the order because
                delivery charges appear at checkout. A successful
                B2C business pays attention to the entire experience,
                not just the final payment.
              </p>
            </div>
          </section>

          {/* 6. CUSTOMER PSYCHOLOGY */}

          <section id="psychology" className="scroll-mt-24">
            <SectionTitle
              eyebrow="WHY PEOPLE BUY"
              title="Customer Psychology And Buying Decisions"
              description="Consumers do not always select products through price comparisons alone. Trust, convenience, perceived value, emotions, habits, and social influence can all affect purchasing decisions."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard icon={ShieldCheck} title="Trust And Safety" color="blue">
                Customers are more comfortable buying when they
                believe the product is genuine, payment is secure,
                and the seller will provide support if something
                goes wrong.
              </InfoCard>

              <InfoCard icon={Star} title="Reviews And Social Proof" color="orange">
                Ratings, customer feedback, recommendations,
                and testimonials can help people judge a product
                when they cannot evaluate it personally.
              </InfoCard>

              <InfoCard icon={Heart} title="Emotional Connection" color="rose">
                Branding, design, identity, and personal preferences
                can influence how consumers feel about a product
                or company.
              </InfoCard>

              <InfoCard icon={Clock} title="Convenience And Time" color="green">
                Easy navigation, simple checkout, fast delivery,
                and accessible support can make one seller
                more attractive than another.
              </InfoCard>

              <InfoCard icon={Tag} title="Perceived Value" color="purple">
                Customers compare what they receive with what
                they pay. Quality, durability, features, and
                service contribute to perceived value.
              </InfoCard>

              <InfoCard icon={Users} title="Social Influence" color="cyan">
                Family, friends, creators, and online communities
                can introduce products or influence consumer
                preferences.
              </InfoCard>
            </div>

            <div className="mt-6 rounded-2xl border border-purple-100 bg-gradient-to-br from-purple-50 to-white p-5 sm:p-7">
              <h3 className="font-bold text-slate-900">
                Example: Why Two Similar Products Can Sell Differently
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Imagine two water bottles with similar capacity
                and material. One has clearer product information,
                more credible reviews, a reliable return policy,
                and a familiar brand. A customer may prefer it
                even if it costs slightly more.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                      PRODUCT A
                    </span>
                    <Package className="text-slate-500" size={22} />
                  </div>
                  <p className="font-bold text-slate-900">
                    Lower Price
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    <li>• Limited product information</li>
                    <li>• Few customer reviews</li>
                    <li>• Unclear return conditions</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-blue-200 bg-white p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-lg bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
                      PRODUCT B
                    </span>
                    <BadgeCheck className="text-blue-600" size={22} />
                  </div>
                  <p className="font-bold text-slate-900">
                    Stronger Customer Confidence
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    <li>• Clear specifications</li>
                    <li>• Credible customer feedback</li>
                    <li>• Transparent return policy</li>
                  </ul>
                </div>
              </div>

              <p className="mt-4 text-xs leading-6 text-slate-500">
                This is an illustrative example, not a guarantee
                that customers will always choose the more
                expensive product.
              </p>
            </div>

            <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-5">
              <h3 className="font-bold text-slate-900">
                What Businesses Should Learn
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Understanding customer psychology should help
                a business communicate genuine value, reduce
                uncertainty, and improve the buying experience.
                It should not be used to mislead customers
                through false scarcity, fake reviews, or
                confusing pricing.
              </p>
            </div>
          </section>

          {/* 7. REVENUE */}

          <section id="revenue" className="scroll-mt-24">
            <SectionTitle
              eyebrow="THE FINANCIAL SIDE"
              title="How B2C Businesses Generate Revenue"
              description="A B2C company can earn income through individual product sales, recurring payments, service fees, and other consumer-facing offerings."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard icon={ShoppingBag} title="Product Sales" color="blue">
                Revenue from selling physical goods such as
                clothing, electronics, furniture, groceries,
                and household products.
              </InfoCard>

              <InfoCard icon={Repeat} title="Subscriptions" color="purple">
                Regular payments for continued access to
                entertainment, software, learning, or
                membership services.
              </InfoCard>

              <InfoCard icon={BriefcaseBusiness} title="Service Fees" color="green">
                Charges for services such as repairs, travel
                bookings, personal care, fitness training,
                and consultations.
              </InfoCard>

              <InfoCard icon={Percent} title="Commission Income" color="orange">
                A platform may earn a fee when it connects
                consumers with sellers or service providers
                and facilitates a transaction.
              </InfoCard>

              <InfoCard icon={Gift} title="Membership And Benefits" color="cyan">
                Income from paid memberships that offer
                benefits such as special services, exclusive
                access, or delivery advantages.
              </InfoCard>

              <InfoCard icon={Megaphone} title="Advertising Revenue" color="rose">
                Some consumer platforms earn money by showing
                advertisements to their audiences or offering
                sponsored placements.
              </InfoCard>
            </div>

            <div className="mt-6 rounded-2xl border border-green-100 bg-gradient-to-br from-green-50 to-white p-5 sm:p-7">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <Calculator className="text-green-600" size={22} />
                Understand Revenue And Gross Profit
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Imagine an online store sells 100 headphones
                during a month.
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-white p-4">
                  <p className="text-xs text-slate-500">Selling Price</p>
                  <p className="mt-2 text-xl font-bold text-blue-700">₹1,500</p>
                  <p className="text-xs text-slate-500">Per Unit</p>
                </div>
                <div className="rounded-xl bg-white p-4">
                  <p className="text-xs text-slate-500">Product Cost</p>
                  <p className="mt-2 text-xl font-bold text-slate-900">₹1,000</p>
                  <p className="text-xs text-slate-500">Per Unit</p>
                </div>
                <div className="col-span-2 rounded-xl bg-white p-4 sm:col-span-1">
                  <p className="text-xs text-slate-500">Quantity Sold</p>
                  <p className="mt-2 text-xl font-bold text-slate-900">100</p>
                  <p className="text-xs text-slate-500">Units</p>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between rounded-xl bg-white p-4">
                  <span className="text-sm text-slate-600">Total Revenue</span>
                  <span className="font-bold text-slate-900">₹1,50,000</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-white p-4">
                  <span className="text-sm text-slate-600">Product Cost</span>
                  <span className="font-bold text-slate-900">₹1,00,000</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-green-100 p-4">
                  <span className="text-sm font-bold text-green-900">
                    Gross Profit
                  </span>
                  <span className="text-xl font-bold text-green-800">
                    ₹50,000
                  </span>
                </div>
              </div>

              <p className="mt-4 text-xs leading-6 text-slate-500">
                This example excludes delivery, packaging,
                advertising, payment processing, salaries,
                rent, returns, taxes, and other expenses.
                The actual net profit will be lower if these
                costs are incurred.
              </p>
            </div>
          </section>

          {/* 8. MARKETING */}
<AdSlot />
          <section id="marketing" className="scroll-mt-24">
            <SectionTitle
              eyebrow="ATTRACTING AND KEEPING CUSTOMERS"
              title="B2C Marketing And Customer Retention"
              description="B2C marketing helps businesses reach potential buyers, communicate product value, encourage purchases, and maintain customer relationships."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard icon={Search} title="Search And Content Marketing" color="blue">
                Helpful pages, product comparisons, tutorials,
                and search visibility can bring consumers who
                are already looking for a solution.
              </InfoCard>

              <InfoCard icon={Megaphone} title="Advertising And Promotions" color="orange">
                Businesses use search ads, social media campaigns,
                display advertising, and promotional offers
                to introduce products to relevant audiences.
              </InfoCard>

              <InfoCard icon={Heart} title="Brand Building" color="rose">
                Consistent quality, clear communication,
                recognizable design, and reliable service
                help establish a brand identity.
              </InfoCard>

              <InfoCard icon={MessageCircle} title="Customer Communication" color="purple">
                Email, messages, support channels, and order
                updates keep customers informed before
                and after a purchase.
              </InfoCard>

              <InfoCard icon={Star} title="Customer Feedback" color="green">
                Reviews, complaints, and suggestions can reveal
                product weaknesses and opportunities to improve
                the customer experience.
              </InfoCard>

              <InfoCard icon={RefreshCw} title="Repeat Purchase Strategy" color="cyan">
                Useful products, dependable service, loyalty
                benefits, and relevant follow-ups can encourage
                customers to return.
              </InfoCard>
            </div>

            <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
              <h3 className="font-bold text-slate-900">
                A Simple Example: Turning A First-Time Buyer Into A Returning Customer
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                A customer orders a pair of shoes from an online
                store. The product arrives on time, matches its
                description, and is easy to return if necessary.
                Later, the business sends relevant product
                updates rather than unrelated daily messages.
                A positive experience gives the customer a
                reason to consider the store again.
              </p>
            </div>
          </section>

          {/* 9. ADVANTAGES */}

          <section id="advantages" className="scroll-mt-24">
            <SectionTitle
              eyebrow="BUSINESS OPPORTUNITIES"
              title="Advantages Of The B2C Business Model"
              description="Serving individual consumers can create opportunities for broad market reach and brand development, particularly when the business understands its audience."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard icon={Users} title="Large Potential Audience" color="blue">
                Many products and services address everyday
                consumer needs, allowing businesses to reach
                different customer groups.
              </InfoCard>

              <InfoCard icon={Globe} title="Multiple Sales Channels" color="purple">
                Companies can reach consumers through physical
                stores, websites, apps, marketplaces, and
                social commerce.
              </InfoCard>

              <InfoCard icon={TrendingUp} title="Brand Recognition" color="green">
                A consistent consumer experience can help
                a business develop a recognizable brand
                and attract new customers.
              </InfoCard>

              <InfoCard icon={Repeat} title="Repeat Purchase Potential" color="orange">
                Products used regularly can create opportunities
                for repeat orders, subscriptions, and long-term
                customer relationships.
              </InfoCard>
            </div>
          </section>

          {/* 10. CHALLENGES */}

          <section id="challenges" className="scroll-mt-24">
            <SectionTitle
              eyebrow="BUSINESS RISKS AND REALITY"
              title="Challenges In B2C Business"
              description="A large consumer market does not automatically make a business successful. Competition, operating expenses, customer expectations, and changing demand can affect performance."
            />

            <div className="space-y-4">
              <div className="rounded-2xl border border-orange-100 bg-orange-50/50 p-5">
                <div className="flex items-center gap-3">
                  <Scale className="text-orange-600" size={22} />
                  <h3 className="font-bold text-slate-900">
                    Intense Competition
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Consumers can compare several brands and sellers
                  quickly. A business must offer a convincing
                  combination of quality, price, convenience,
                  and service.
                </p>
              </div>

              <div className="rounded-2xl border border-red-100 bg-red-50/50 p-5">
                <div className="flex items-center gap-3">
                  <CircleDollarSign className="text-red-600" size={22} />
                  <h3 className="font-bold text-slate-900">
                    Customer Acquisition Costs
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Advertising, promotions, discounts, and
                  marketing campaigns can become expensive.
                  A company may attract many buyers but still
                  struggle to earn a profit if acquisition
                  costs are too high.
                </p>
              </div>

              <div className="rounded-2xl border border-purple-100 bg-purple-50/50 p-5">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="text-purple-600" size={22} />
                  <h3 className="font-bold text-slate-900">
                    Returns And Refunds
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Customers may return products because of
                  damage, incorrect sizes, different expectations,
                  or dissatisfaction. Reverse logistics and
                  refunds create additional costs.
                </p>
              </div>

              <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5">
                <div className="flex items-center gap-3">
                  <Boxes className="text-blue-600" size={22} />
                  <h3 className="font-bold text-slate-900">
                    Inventory And Delivery Management
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  A store may hold too much unsold inventory
                  or run out of popular products. Delays,
                  damaged shipments, and inaccurate stock
                  information can reduce customer confidence.
                </p>
              </div>

              <div className="rounded-2xl border border-green-100 bg-green-50/50 p-5">
                <div className="flex items-center gap-3">
                  <Headphones className="text-green-600" size={22} />
                  <h3 className="font-bold text-slate-900">
                    Customer Expectations
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Consumers expect accurate information,
                  responsive support, convenient payments,
                  and dependable fulfilment. Poor experiences
                  can lead to complaints and lost customers.
                </p>
              </div>

              <div className="rounded-2xl border border-cyan-100 bg-cyan-50/50 p-5">
                <div className="flex items-center gap-3">
                  <TrendingUp className="text-cyan-600" size={22} />
                  <h3 className="font-bold text-slate-900">
                    Changing Consumer Preferences
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Trends, income levels, technology, and
                  customer expectations change over time.
                  Products that are popular today may lose
                  demand in the future.
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-slate-900 p-5 text-white">
              <h3 className="font-bold">
                The Reality Behind High Sales
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                Imagine an online store generating ₹5 lakh
                in monthly sales. That figure alone does not
                reveal whether the business is profitable.
                Product costs, advertising, delivery, returns,
                salaries, platform fees, and taxes all affect
                the financial result.
              </p>
            </div>
          </section>

          {/* 11. STARTING */}
<AdSlot />
          <section id="starting" className="scroll-mt-24">
            <SectionTitle
              eyebrow="TURNING AN IDEA INTO A BUSINESS"
              title="How To Start A B2C Business"
              description="A practical B2C business begins with a real consumer need, a suitable offering, and a clear plan for reaching and serving customers."
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Step
                number="01"
                title="Choose A Consumer Market"
                description="Select an audience or category, such as clothing, food, personal care, technology, or digital services."
                icon={Users}
                color="bg-blue-100 text-blue-700"
              />
              <Step
                number="02"
                title="Identify A Customer Need"
                description="Understand what customers need, what frustrates them, and what existing products fail to provide."
                icon={Search}
                color="bg-purple-100 text-purple-700"
              />
              <Step
                number="03"
                title="Develop Your Offering"
                description="Choose or create a product or service that provides clear value to the intended customer."
                icon={Package}
                color="bg-orange-100 text-orange-700"
              />
              <Step
                number="04"
                title="Select A Sales Channel"
                description="Decide whether to sell through a physical shop, website, marketplace, app, or a combination."
                icon={Globe}
                color="bg-green-100 text-green-700"
              />
              <Step
                number="05"
                title="Calculate Costs And Pricing"
                description="Estimate product costs, packaging, delivery, marketing, returns, payment fees, and expected margins."
                icon={Calculator}
                color="bg-cyan-100 text-cyan-700"
              />
              <Step
                number="06"
                title="Launch And Improve"
                description="Start with a manageable product range, collect genuine feedback, measure results, and improve the experience."
                icon={TrendingUp}
                color="bg-rose-100 text-rose-700"
              />
            </div>

            <div className="mt-6 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 sm:p-7">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <Lightbulb size={22} className="text-blue-600" />
                A Practical Small-Business Example
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Suppose you want to start a small home-organizing
                products store. Instead of purchasing hundreds
                of products immediately, you could begin with
                a few useful items, research customer demand,
                test product quality, and sell through a simple
                online store. Customer feedback can guide which
                products deserve further investment.
              </p>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-white p-3 text-center">
                  <Package className="mx-auto text-blue-600" size={22} />
                  <p className="mt-2 text-xs font-bold text-slate-700">
                    Useful Products
                  </p>
                </div>
                <div className="rounded-xl bg-white p-3 text-center">
                  <Globe className="mx-auto text-purple-600" size={22} />
                  <p className="mt-2 text-xs font-bold text-slate-700">
                    Online Store
                  </p>
                </div>
                <div className="rounded-xl bg-white p-3 text-center">
                  <MessageCircle className="mx-auto text-green-600" size={22} />
                  <p className="mt-2 text-xs font-bold text-slate-700">
                    Customer Feedback
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 12. FINAL VISUALIZATION */}

          <section id="visualization" className="scroll-mt-24">
            <SectionTitle
              eyebrow="APPLY WHAT YOU LEARNED"
              title="A Practical Consumer Buying Decision"
              description="Imagine you are shopping online for a wireless keyboard. Two stores offer similar products, but their prices, delivery conditions, and customer support are different. Which one would you trust with your money?"
            />

            <div className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-purple-50 p-5 sm:p-8">

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-600 p-3 text-white">
                  <ShoppingBag size={26} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    Your Shopping Situation
                  </p>
                  <h3 className="text-xl font-bold text-slate-900">
                    Which Store Would You Choose?
                  </h3>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-white p-5">
                <p className="text-sm leading-7 text-slate-600">
                  You need a wireless keyboard for everyday work.
                  You find two online stores offering products
                  with similar basic features. Your budget is
                  limited, but you also want a dependable
                  purchase experience.
                </p>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">

                {/* STORE A */}

                <div className="rounded-2xl border border-blue-200 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
                      STORE A
                    </span>
                    <Store className="text-blue-600" size={23} />
                  </div>

                  <h4 className="mt-4 font-bold text-slate-900">
                    Budget Electronics
                  </h4>

                  <div className="mt-4 space-y-3 text-sm">
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">Product Price</span>
                      <strong className="text-slate-900">₹899</strong>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">Delivery</span>
                      <strong className="text-slate-900">₹99</strong>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">Delivery Time</span>
                      <strong className="text-slate-900">7–10 Days</strong>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">Return Policy</span>
                      <strong className="text-slate-900">Limited Details</strong>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl bg-blue-50 p-3">
                    <p className="text-xs text-blue-700">
                      Total Checkout Price
                    </p>
                    <p className="text-xl font-bold text-blue-800">
                      ₹998
                    </p>
                  </div>
                </div>

                {/* STORE B */}

                <div className="rounded-2xl border border-purple-200 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-purple-100 px-3 py-1 text-xs font-bold text-purple-700">
                      STORE B
                    </span>
                    <BadgeCheck className="text-purple-600" size={23} />
                  </div>

                  <h4 className="mt-4 font-bold text-slate-900">
                    Trusted Tech Store
                  </h4>

                  <div className="mt-4 space-y-3 text-sm">
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">Product Price</span>
                      <strong className="text-slate-900">₹999</strong>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">Delivery</span>
                      <strong className="text-slate-900">Free</strong>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">Delivery Time</span>
                      <strong className="text-slate-900">2–4 Days</strong>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">Return Policy</span>
                      <strong className="text-slate-900">Clearly Explained</strong>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl bg-purple-50 p-3">
                    <p className="text-xs text-purple-700">
                      Total Checkout Price
                    </p>
                    <p className="text-xl font-bold text-purple-800">
                      ₹999
                    </p>
                  </div>
                </div>
              </div>

              {/* COMPARISON */}

              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-2">
                  <Scale size={21} className="text-blue-600" />
                  <h4 className="font-bold text-slate-900">
                    Compare The Shopping Experience
                  </h4>
                </div>

                <div className="mt-4 space-y-4">
                  <div>
                    <div className="mb-2 flex justify-between text-xs">
                      <span className="text-slate-600">Store A Total</span>
                      <strong className="text-slate-900">₹998</strong>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-[99.9%] rounded-full bg-blue-500" />
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex justify-between text-xs">
                      <span className="text-slate-600">Store B Total</span>
                      <strong className="text-slate-900">₹999</strong>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-full rounded-full bg-purple-500" />
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-6 text-slate-500">
                  The total prices are almost identical.
                  The decision therefore involves more than
                  comparing the product's listed price.
                </p>
              </div>

              {/* STATIC DECISION */}

              <div className="mt-5 rounded-2xl border border-green-200 bg-white p-5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={21} className="text-green-600" />
                  <h4 className="font-bold text-slate-900">
                    A Reasonable Consumer Decision
                  </h4>
                </div>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Store B may be the more attractive option
                  because it offers faster delivery and clearer
                  return information for almost the same total
                  price. However, you should still check whether
                  its reviews are genuine, the seller is
                  trustworthy, and the product specifications
                  match your requirements.
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl bg-blue-50 p-3 text-center">
                    <Wallet className="mx-auto text-blue-600" size={22} />
                    <p className="mt-2 text-xs font-bold text-slate-700">
                      Compare Total Cost
                    </p>
                  </div>
                  <div className="rounded-xl bg-purple-50 p-3 text-center">
                    <ShieldCheck className="mx-auto text-purple-600" size={22} />
                    <p className="mt-2 text-xs font-bold text-slate-700">
                      Check Trust
                    </p>
                  </div>
                  <div className="rounded-xl bg-green-50 p-3 text-center">
                    <PackageCheck className="mx-auto text-green-600" size={22} />
                    <p className="mt-2 text-xs font-bold text-slate-700">
                      Review Delivery
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-slate-900 p-5 text-white">
                <div className="flex items-center gap-2">
                  <Lightbulb size={22} className="text-yellow-300" />
                  <h4 className="font-bold">
                    The Business Lesson
                  </h4>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  A consumer does not always choose the product
                  with the lowest listed price. The overall
                  experience, including trust, convenience,
                  delivery, support, and total cost, can influence
                  the final purchase. B2C businesses compete
                  through the complete value they provide,
                  not price alone.
                </p>
              </div>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
