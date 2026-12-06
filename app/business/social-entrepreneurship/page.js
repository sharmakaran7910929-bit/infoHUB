
import {
  HeartHandshake,
  Lightbulb,
  Users,
  Leaf,
  Recycle,
  Droplets,
  GraduationCap,
  HandCoins,
  TrendingUp,
  Target,
  Building2,
  Wallet,
  ChartNoAxesCombined,
  ShieldCheck,
  Scale,
  CircleHelp,
  ArrowRight,
  CheckCircle2,
  Factory,
  Store,
  Sprout,
  Globe2,
  HandHeart,
  Truck,
  ClipboardCheck,
  BadgeCheck,
  RefreshCw,
  CircleDollarSign,
  MapPin,
  LightbulbIcon,
  Compass,
  PackageCheck,Handshake ,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Social Entrepreneurship | Meaning, Examples, Models & Challenges | PriceTag HUB",
  description:
    "Understand social entrepreneurship, how social enterprises solve real-world problems, how they earn revenue, measure impact, and balance financial sustainability with social change.",
};

const learningTopics = [
  { id: "meaning", label: "What Is Social Entrepreneurship?" },
  { id: "problem", label: "The Problems It Addresses" },
  { id: "how-it-works", label: "How It Works" },
  { id: "models", label: "Social Enterprise Models" },
  { id: "examples", label: "Real-World Examples" },
  { id: "impact", label: "Measuring Social Impact" },
  { id: "challenges", label: "Challenges and Reality" },
  { id: "getting-started", label: "How to Get Started" },
];

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div id={id} className="mb-7 scroll-mt-24">
      {eyebrow && (
        <p className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-700">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children, color = "blue" }) {
  const styles = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    green: "bg-emerald-50 text-emerald-700 border-emerald-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
    violet: "bg-violet-50 text-violet-700 border-violet-100",
    rose: "bg-rose-50 text-rose-700 border-rose-100",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl border ${styles[color]}`}
      >
        <Icon size={22} />
      </div>
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <div className="mt-2 text-sm leading-7 text-slate-600">{children}</div>
    </div>
  );
}

function StepCard({ number, icon: Icon, title, description, color }) {
  return (
    <div className="flex items-start gap-3">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${color}`}
      >
        <Icon size={21} />
      </div>
      <div>
        <p className="text-sm font-bold text-slate-900">
          {number}. {title}
        </p>
        <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
      </div>
    </div>
  );
}

export default function SocialEntrepreneurshipPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 px-5 py-9 sm:px-9 sm:py-12 lg:px-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-sky-200/40 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-800">
                <HeartHandshake size={15} />
                Business And Social Impact
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-[3.4rem]">
                Social
                <span className="text-blue-700"> EntrepreneurShip</span>
                <span className="mt-3 block text-2xl font-bold leading-snug text-slate-700 sm:text-3xl">
                  Building solutions that improve lives and create lasting value
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-700 sm:text-lg">
                What if a business could do more than sell products and earn
                revenue? What if it could also make clean water affordable,
                reduce waste, improve access to education, or create
                opportunities for underserved communities? Social
                entrepreneurship brings these goals together through practical,
                sustainable solutions.
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-sm">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-slate-700 shadow-sm">
                  <HeartHandshake size={16} className="text-rose-600" />
                  Social Good
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-slate-700 shadow-sm">
                  <Lightbulb size={16} className="text-amber-600" />
                  Innovation
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-slate-700 shadow-sm">
                  <TrendingUp size={16} className="text-emerald-700" />
                  Sustainability
                </span>
              </div>
            </div>

            {/* HERO DIAGRAM */}
            <div className="mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-white bg-white/90 p-5 shadow-lg shadow-blue-900/5 backdrop-blur-sm sm:p-6">
                <div className="mb-5 text-center">
                  <p className="text-sm font-bold text-slate-900">
                    How Social Entrepreneurship Creates Value
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Combining purpose with a workable model
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">
                      <HeartHandshake size={29} />
                    </div>
                    <p className="mt-3 text-sm font-bold text-slate-900">
                      Social Mission
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Solve a meaningful problem
                    </p>
                  </div>

                  <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                      <Lightbulb size={29} />
                    </div>
                    <p className="mt-3 text-sm font-bold text-slate-900">
                      Innovation
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Develop a useful solution
                    </p>
                  </div>
                </div>

                <div className="flex justify-center py-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500">
                    <ArrowRight size={17} className="rotate-90" />
                  </div>
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-4">
                  <div className="flex items-center justify-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <Building2 size={25} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        Sustainable Enterprise
                      </p>
                      <p className="text-xs text-slate-600">
                        Deliver and maintain the solution
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-violet-50 p-3 text-center">
                    <Users size={19} className="mx-auto text-violet-700" />
                    <p className="mt-1 text-xs font-bold text-slate-800">
                      People Benefited
                    </p>
                  </div>
                  <div className="rounded-xl bg-amber-50 p-3 text-center">
                    <Wallet size={19} className="mx-auto text-amber-700" />
                    <p className="mt-1 text-xs font-bold text-slate-800">
                      Financial Stability
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                  The goal is not just to launch a good idea, but to keep its
                  positive impact going.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ON-PAGE LEARNING GUIDE */}
        <nav
          aria-label="What you will understand"
          className="mt-7 hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:block"
        >
          <div className="mb-4 flex items-center gap-2">
            <Compass size={19} className="text-blue-700" />
            <h2 className="text-lg font-bold text-slate-950">
              What You Will Understand
            </h2>
          </div>
          <p className="mb-5 text-sm leading-6 text-slate-600">
            Explore how social enterprises work, how they support communities,
            and why creating positive change also requires a sustainable
            operating model.
          </p>
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-4">
            {learningTopics.map((topic, index) => (
              <a
                key={topic.id}
                href={`#${topic.id}`}
                className="group flex items-center gap-2 text-sm text-slate-700 transition hover:text-blue-700"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-700 group-hover:bg-blue-100">
                  {index + 1}
                </span>
                <span className="border-b border-transparent group-hover:border-blue-300">
                  {topic.label}
                </span>
              </a>
            ))}
          </div>
        </nav>

        {/* MEANING */}
        <section className="mt-14">
          <SectionHeading
            id="meaning"
            eyebrow="Understand The Concept"
            title="What Is Social Entrepreneurship?"
            description="Social entrepreneurship is the process of identifying a social or environmental problem and developing an innovative, practical, and sustainable solution to address it."
          />

          <div className="grid items-start gap-6 lg:grid-cols-[1fr_0.85fr]">
            <div className="space-y-4 text-sm leading-7 text-slate-700">
              <p>
                Traditional commercial businesses generally focus on
                providing products or services in exchange for revenue.
                Charitable organizations often depend on donations or grants
                to support their activities. Social entrepreneurship brings
                together aspects of both approaches: it uses entrepreneurial
                methods to address problems that affect people, communities,
                or the environment.
              </p>

              <p>
                For example, imagine a region where families have difficulty
                accessing safe drinking water. Instead of depending entirely
                on occasional donations, a social entrepreneur may develop
                affordable water purification stations that local communities
                can use and maintain.
              </p>

              <p>
                The enterprise may charge a small, affordable fee to cover
                maintenance, equipment, staff, and future expansion. Its
                financial model supports the mission rather than replacing it.
              </p>

              <p>
                The important point is that social entrepreneurship is not
                defined by the size of the organization or the amount of money
                it earns. It is defined by the problem it aims to solve and
                how effectively it creates positive change.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-5">
              <h3 className="mb-4 text-base font-bold text-slate-900">
                The Two Connected Objectives
              </h3>

              <div className="space-y-4">
                <div className="rounded-xl border border-rose-200 bg-white p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                      <HeartHandshake size={22} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        Social Mission
                      </p>
                      <p className="text-xs text-slate-600">
                        Improve a real-world condition
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center text-emerald-700">
                  <ArrowRight size={22} className="rotate-90" />
                </div>

                <div className="rounded-xl border border-blue-200 bg-white p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                      <CircleDollarSign size={22} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        Sustainable Model
                      </p>
                      <p className="text-xs text-slate-600">
                        Keep delivering the solution
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-emerald-100 p-4 text-center">
                  <p className="text-sm font-bold text-emerald-950">
                    Long-Term Social Impact
                  </p>
                  <p className="mt-1 text-xs leading-5 text-emerald-900">
                    More people benefit when the solution continues to work.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
<AdSlot />
        {/* PROBLEMS */}
        <section className="mt-16">
          <SectionHeading
            id="problem"
            eyebrow="Where It Makes A Difference"
            title="What Problems Does Social Entrepreneurship Address?"
            description="A social enterprise usually begins with a problem that affects people's quality of life, opportunities, access to essential services, or the natural environment."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={GraduationCap} title="Access to Education" color="blue">
              Affordable learning facilities, practical vocational training,
              and educational opportunities for communities with limited
              access.
            </InfoCard>

            <InfoCard icon={Droplets} title="Clean Water and Sanitation" color="green">
              Affordable purification, community water systems, sanitation
              services, and better maintenance of local facilities.
            </InfoCard>

            <InfoCard icon={Leaf} title="Environmental Protection" color="green">
              Solutions that reduce pollution, conserve resources, support
              sustainable agriculture, or protect local ecosystems.
            </InfoCard>

            <InfoCard icon={Recycle} title="Waste Management" color="violet">
              Collection, sorting, recycling, and reuse systems that reduce
              waste while creating income opportunities.
            </InfoCard>

            <InfoCard icon={Users} title="Employment Opportunities" color="amber">
              Training and income-generating work for people who face barriers
              to entering the workforce.
            </InfoCard>

            <InfoCard icon={ShieldCheck} title="Access to Essential Services" color="rose">
              Affordable services and products for communities that are
              underserved by existing providers.
            </InfoCard>
          </div>

          <div className="mt-5 rounded-2xl border border-blue-200 bg-blue-50 p-5">
            <p className="text-sm leading-7 text-slate-700">
              <strong className="text-slate-950">A useful distinction:</strong>{" "}
              Not every organization working on a social issue is automatically
              a social enterprise. The organization needs a clear mission and
              a deliberate way of creating and sustaining positive impact.
            </p>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="mt-16">
          <SectionHeading
            id="how-it-works"
            eyebrow="From Problem To Solution"
            title="How Does Social Entrepreneurship Work?"
            description="A social enterprise turns an identified problem into a solution that people can access and that the organization can continue delivering."
          />

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <StepCard
                number="01"
                icon={CircleHelp}
                title="Understand the Problem"
                description="Find out who is affected, why the problem exists, and what current solutions are missing."
                color="bg-rose-100 text-rose-700"
              />
              <StepCard
                number="02"
                icon={Lightbulb}
                title="Develop a Solution"
                description="Create a product, service, or process that addresses the actual need."
                color="bg-amber-100 text-amber-700"
              />
              <StepCard
                number="03"
                icon={Target}
                title="Test the Model"
                description="Check whether people can use it, whether it creates value, and whether the costs are manageable."
                color="bg-blue-100 text-blue-700"
              />
              <StepCard
                number="04"
                icon={TrendingUp}
                title="Deliver and Improve"
                description="Operate the solution, measure results, and improve its reach and reliability."
                color="bg-emerald-100 text-emerald-700"
              />
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <div className="flex items-center gap-2">
                <Lightbulb className="text-amber-700" size={21} />
                <h3 className="font-bold text-slate-950">
                  Example: Affordable Solar Lighting
                </h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                A community experiences unreliable electricity. A social
                entrepreneur develops an affordable solar lighting service
                with installation and maintenance support. Families receive
                more reliable lighting, while customer payments help maintain
                the equipment.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="flex items-center gap-2">
                <ChartNoAxesCombined className="text-emerald-700" size={21} />
                <h3 className="font-bold text-slate-950">
                  What Must Be Checked?
                </h3>
              </div>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                <li>Can families afford the service?</li>
                <li>Does the equipment work reliably?</li>
                <li>Can maintenance be provided locally?</li>
                <li>Can the model continue without constant emergency funding?</li>
              </ul>
            </div>
          </div>
        </section>

        {/* MODELS */}
        <section className="mt-16">
          <SectionHeading
            id="models"
            eyebrow="How It Can Be Organized"
            title="Different Social Enterprise Business Models"
            description="Social enterprises do not all earn money in the same way. Their revenue model depends on the problem, the people served, their ability to pay, and the resources required to deliver the solution."
          />

          <div className="space-y-5">
            <div className="grid gap-0 overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-[0.32fr_0.68fr]">
              <div className="flex flex-col justify-center bg-blue-50 p-5 sm:p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Store size={25} />
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-950">
                  Direct Sales Model
                </h3>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-sm leading-7 text-slate-700">
                  The enterprise sells a product or service that addresses a
                  social or environmental need. Revenue from customers helps
                  cover operating costs and support continued delivery.
                </p>
                <p className="mt-3 rounded-xl bg-blue-50 p-3 text-sm leading-6 text-blue-950">
                  <strong>Example:</strong> Selling affordable water filters
                  with repair and replacement support.
                </p>
              </div>
            </div>

            <div className="grid gap-0 overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-[0.32fr_0.68fr]">
              <div className="flex flex-col justify-center bg-emerald-50 p-5 sm:p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <Handshake size={25} />
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-950">
                  Cross-Subsidy Model
                </h3>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-sm leading-7 text-slate-700">
                  Some customers pay the normal price, while the revenue helps
                  provide discounted or free access to people who cannot afford
                  the same service.
                </p>
                <p className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm leading-6 text-emerald-950">
                  <strong>Example:</strong> A training center charges full
                  fees to some students and uses part of the income to offer
                  subsidized places to students from low-income households.
                </p>
              </div>
            </div>

            <div className="grid gap-0 overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-[0.32fr_0.68fr]">
              <div className="flex flex-col justify-center bg-amber-50 p-5 sm:p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <Truck size={25} />
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-950">
                  Employment-Based Model
                </h3>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-sm leading-7 text-slate-700">
                  The enterprise creates income opportunities for people who
                  face employment barriers. It earns revenue by selling the
                  products or services they help produce.
                </p>
                <p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm leading-6 text-amber-950">
                  <strong>Example:</strong> A manufacturing unit trains and
                  employs people from underserved communities to produce
                  household goods.
                </p>
              </div>
            </div>

            <div className="grid gap-0 overflow-hidden rounded-2xl border border-slate-200 md:grid-cols-[0.32fr_0.68fr]">
              <div className="flex flex-col justify-center bg-violet-50 p-5 sm:p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                  <Building2 size={25} />
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-950">
                  Partnership Model
                </h3>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-sm leading-7 text-slate-700">
                  The enterprise works with governments, charities, schools,
                  companies, or community groups. Different partners may
                  provide funding, infrastructure, expertise, or access to
                  people who need the solution.
                </p>
                <p className="mt-3 rounded-xl bg-violet-50 p-3 text-sm leading-6 text-violet-950">
                  <strong>Example:</strong> A local waste-management enterprise
                  works with a municipal authority to organize recycling and
                  collection services.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            These models can also be combined. An organization may sell
            products, receive grants for specific activities, and work with
            public institutions at the same time.
          </p>
        </section>
<AdSlot />
        {/* REAL WORLD EXAMPLES */}
        <section className="mt-16">
          <SectionHeading
            id="examples"
            eyebrow="Real-World Context"
            title="Real-World Examples of Social Entrepreneurship"
            description="The following situations show how social enterprises can connect everyday needs with practical business solutions. They are illustrative examples of possible enterprise models."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="bg-gradient-to-br from-cyan-50 to-blue-100 p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
                  <Droplets size={25} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-950">
                  Community Water Services
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Making safe water more accessible
                </p>
              </div>
              <div className="p-5">
                <p className="text-sm leading-7 text-slate-700">
                  A local enterprise installs water purification facilities
                  and provides affordable access to nearby households.
                  Residents pay a manageable amount, helping cover filter
                  replacement, testing, and maintenance.
                </p>
                <div className="mt-4 rounded-xl bg-blue-50 p-3">
                  <p className="text-xs font-bold uppercase tracking-wide text-blue-800">
                    Intended Impact
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-700">
                    Better access to treated water and more reliable community
                    facilities.
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="bg-gradient-to-br from-emerald-50 to-green-100 p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
                  <Recycle size={25} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-950">
                  Waste Collection and Recycling
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Turning discarded material into value
                </p>
              </div>
              <div className="p-5">
                <p className="text-sm leading-7 text-slate-700">
                  A recycling enterprise collects recyclable waste from
                  households and businesses, sorts it, and sells reusable
                  material to manufacturers. It can also create organized
                  employment for local workers.
                </p>
                <div className="mt-4 rounded-xl bg-emerald-50 p-3">
                  <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                    Intended Impact
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-700">
                    Less waste going to landfills and more material returning
                    to productive use.
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="bg-gradient-to-br from-amber-50 to-orange-100 p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-amber-700 shadow-sm">
                  <GraduationCap size={25} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-950">
                  Affordable Skill Training
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Connecting skills with earning opportunities
                </p>
              </div>
              <div className="p-5">
                <p className="text-sm leading-7 text-slate-700">
                  A training enterprise teaches practical skills such as
                  tailoring, electrical repair, or food processing. It may
                  charge affordable fees, partner with employers, and offer
                  subsidized places to learners who need financial support.
                </p>
                <div className="mt-4 rounded-xl bg-amber-50 p-3">
                  <p className="text-xs font-bold uppercase tracking-wide text-amber-800">
                    Intended Impact
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-700">
                    Improved skills, employability, and access to income.
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="bg-gradient-to-br from-lime-50 to-emerald-100 p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
                  <Sprout size={25} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-950">
                  Sustainable Agriculture
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Helping small farmers improve their livelihoods
                </p>
              </div>
              <div className="p-5">
                <p className="text-sm leading-7 text-slate-700">
                  An enterprise provides small farmers with affordable
                  equipment, training, storage facilities, or better access to
                  buyers. Farmers may pay for selected services or contribute
                  through a cooperative arrangement.
                </p>
                <div className="mt-4 rounded-xl bg-lime-50 p-3">
                  <p className="text-xs font-bold uppercase tracking-wide text-lime-800">
                    Intended Impact
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-700">
                    Reduced losses, improved productivity, and more dependable
                    market access.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* IMPACT */}
        <section className="mt-16">
          <SectionHeading
            id="impact"
            eyebrow="Beyond Revenue"
            title="How Do Social Enterprises Measure Their Impact?"
            description="A social enterprise must understand whether it is actually improving the problem it set out to solve. Counting sales or customers alone may not tell the whole story."
          />

          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-5 sm:p-6">
              <h3 className="text-lg font-bold text-slate-950">
                Three Areas of Performance
              </h3>

              <div className="mt-5 space-y-4">
                <div className="flex items-center gap-3 rounded-xl bg-white p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                    <HeartHandshake size={22} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Social Impact
                    </p>
                    <p className="text-xs text-slate-600">
                      Are people's lives improving?
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
                    <Leaf size={22} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Environmental Impact
                    </p>
                    <p className="text-xs text-slate-600">
                      Is environmental harm being reduced?
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Wallet size={22} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Financial Sustainability
                    </p>
                    <p className="text-xs text-slate-600">
                      Can the organization continue operating?
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-bold text-slate-950">
                Example: Measuring a Community Water Project
              </h3>

              <div className="overflow-hidden rounded-2xl border border-slate-200">
                {[
                  {
                    label: "Access",
                    detail: "Number of households receiving the service",
                    icon: Users,
                    color: "text-blue-700 bg-blue-50",
                  },
                  {
                    label: "Reliability",
                    detail: "Availability and maintenance of water facilities",
                    icon: ShieldCheck,
                    color: "text-emerald-700 bg-emerald-50",
                  },
                  {
                    label: "Affordability",
                    detail: "Whether households can reasonably pay for access",
                    icon: Wallet,
                    color: "text-amber-700 bg-amber-50",
                  },
                  {
                    label: "Health-related outcomes",
                    detail: "Changes in relevant water-quality and health indicators",
                    icon: BadgeCheck,
                    color: "text-violet-700 bg-violet-50",
                  },
                  {
                    label: "Financial health",
                    detail: "Whether operating and maintenance costs are covered",
                    icon: ChartNoAxesCombined,
                    color: "text-rose-700 bg-rose-50",
                  },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={`flex items-start gap-3 p-4 ${
                        index !== 4 ? "border-b border-slate-200" : ""
                      }`}
                    >
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                        <Icon size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {item.label}
                        </p>
                        <p className="mt-1 text-sm leading-6 text-slate-600">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-3 text-xs leading-5 text-slate-500">
                These are example indicators. The right measures depend on the
                project's objectives and the evidence it can reliably collect.
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-blue-200 bg-blue-50 p-5">
            <p className="text-sm leading-7 text-slate-700">
              <strong className="text-slate-950">Why measurement matters:</strong>{" "}
              An organization may distribute thousands of products, but that
              does not automatically prove the intended social problem has
              improved. It needs to examine outcomes, not just activity.
            </p>
          </div>
        </section>

        {/* CHALLENGES */}
        <section className="mt-16">
          <SectionHeading
            id="challenges"
            eyebrow="The Difficult Side"
            title="Challenges and Reality of Social Entrepreneurship"
            description="A good mission can attract support, but it does not remove the practical difficulties of running an organization. Social enterprises must deal with the same operational pressures as other businesses, along with additional impact responsibilities."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <InfoCard icon={Wallet} title="Limited Financial Resources" color="amber">
              The people who need a solution may not be able to pay its full
              cost. The enterprise must find a realistic way to fund delivery
              without making the service inaccessible.
            </InfoCard>

            <InfoCard icon={Scale} title="Balancing Mission and Money" color="violet">
              Increasing prices may improve revenue but exclude people who
              need the service. Keeping prices very low may make the
              organization financially unstable.
            </InfoCard>

            <InfoCard icon={Users} title="Reaching the Right People" color="blue">
              Communities may be geographically isolated, difficult to reach,
              or unfamiliar with a new product or service. Trust and local
              participation take time to build.
            </InfoCard>

            <InfoCard icon={ChartNoAxesCombined} title="Proving Real Impact" color="green">
              Social improvements can take years to become visible. Measuring
              whether the enterprise caused those improvements can also be
              difficult.
            </InfoCard>

            <InfoCard icon={RefreshCw} title="Scaling Without Losing Quality" color="rose">
              Expanding into new areas can increase operating complexity.
              Maintaining affordability, service quality, and the original
              mission becomes more difficult.
            </InfoCard>

            <InfoCard icon={ShieldCheck} title="Building Long-Term Trust" color="blue">
              Communities need reliable service, transparent decisions, and
              honest communication. A social mission does not automatically
              make an organization trustworthy.
            </InfoCard>
          </div>

          <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-5 sm:p-6">
            <h3 className="font-bold text-slate-950">
              A Reality Worth Remembering
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              An organization can have a meaningful mission and still fail
              because of poor financial planning, weak execution, low demand,
              or ineffective management. Good intentions are a starting point,
              not proof that a solution works.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              Likewise, earning a profit does not automatically mean that an
              enterprise has abandoned its mission. The important question is
              whether its business activities genuinely support the positive
              impact it claims to create.
            </p>
          </div>
        </section>
<AdSlot />
        {/* GETTING STARTED */}
        <section className="mt-16">
          <SectionHeading
            id="getting-started"
            eyebrow="Turn Understanding Into Action"
            title="How Can Someone Start a Social Enterprise?"
            description="Starting with a clear problem and understanding the people affected is more useful than beginning with a business name, an impressive mission statement, or a product idea."
          />

          <div className="space-y-4">
            <StepCard
              number="01"
              icon={MapPin}
              title="Choose a Real Problem"
              description="Identify a specific social or environmental issue in a community. Avoid trying to solve every problem at once."
              color="bg-rose-100 text-rose-700"
            />

            <StepCard
              number="02"
              icon={Users}
              title="Listen to the People Affected"
              description="Speak with the people experiencing the problem. Understand their needs, limitations, preferences, and existing alternatives."
              color="bg-blue-100 text-blue-700"
            />

            <StepCard
              number="03"
              icon={Lightbulb}
              title="Design a Practical Solution"
              description="Develop a product, service, or system that addresses the actual cause of the problem rather than only its visible symptoms."
              color="bg-amber-100 text-amber-700"
            />

            <StepCard
              number="04"
              icon={Wallet}
              title="Plan the Financial Model"
              description="Estimate costs, identify possible revenue sources, consider affordability, and decide how the project can pay for ongoing operations."
              color="bg-violet-100 text-violet-700"
            />

            <StepCard
              number="05"
              icon={ClipboardCheck}
              title="Run a Small Pilot"
              description="Test the solution with a limited group. Observe whether people use it, whether it works as intended, and what needs improvement."
              color="bg-emerald-100 text-emerald-700"
            />

            <StepCard
              number="06"
              icon={TrendingUp}
              title="Measure and Improve"
              description="Track social outcomes and financial performance. Expand only when there is evidence that the model can deliver reliably."
              color="bg-cyan-100 text-cyan-700"
            />
          </div>

          <div className="mt-6 rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-sky-50 p-5 sm:p-6">
            <h3 className="font-bold text-slate-950">
              Think About the Legal Structure Separately
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Social entrepreneurship describes an approach and mission, not
              one universal legal structure. Depending on the country and
              applicable laws, an organization may operate as a company,
              nonprofit, cooperative, trust, or another permitted structure.
              The appropriate option depends on its activities, ownership,
              funding, governance, and legal obligations.
            </p>
          </div>
        </section>

        {/* FINAL VISUALIZATION */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Apply The Concept"
            title="A Situation to Help You Think Like a Social Entrepreneur"
            description="Imagine a village where many farmers lose part of their harvest because they do not have affordable cold-storage facilities. Think through what you would do before committing money to a solution."
          />

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-slate-900 to-blue-950 px-5 py-6 text-white sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                  <Sprout size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-blue-200">
                    Your Community Challenge
                  </p>
                  <h3 className="text-xl font-bold">
                    Farmers Are Losing Valuable Produce
                  </h3>
                </div>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-200">
                Without suitable storage, farmers may have to sell quickly at
                low prices or watch their produce spoil before reaching buyers.
              </p>
            </div>

            <div className="p-5 sm:p-7">
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                    <CircleHelp size={21} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-950">
                      First, Understand the Problem
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Talk to farmers. Find out how much produce is lost, what
                      storage is available, and what they can realistically
                      afford.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <Lightbulb size={21} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-950">
                      Develop a Possible Solution
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Consider a shared cold-storage facility that several
                      farmers can use instead of requiring each farmer to
                      purchase expensive equipment.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Wallet size={21} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-950">
                      Make the Service Sustainable
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Estimate construction, electricity, maintenance, and
                      staffing costs. Set a fair usage fee and explore
                      partnerships or suitable funding.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <ChartNoAxesCombined size={21} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-950">
                      Check Whether It Actually Helps
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Compare produce losses, farmer earnings, storage usage,
                      affordability, and operating costs before expanding.
                    </p>
                  </div>
                </div>
              </div>

              <div className="my-6 border-t border-slate-200" />

              <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-5 sm:p-6">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <Users size={23} />
                    </div>
                    <p className="mt-2 text-sm font-bold text-slate-900">
                      Community Benefit
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Farmers may lose less produce.
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                      <CircleDollarSign size={23} />
                    </div>
                    <p className="mt-2 text-sm font-bold text-slate-900">
                      Financial Model
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Usage fees help cover expenses.
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                      <RefreshCw size={23} />
                    </div>
                    <p className="mt-2 text-sm font-bold text-slate-900">
                      Long-Term Continuity
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      Maintenance keeps the service useful.
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-emerald-200 bg-white p-4 text-center">
                  <p className="text-base font-bold text-emerald-950">
                    This Is Social Entrepreneurship in Practice
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    You are not simply giving away a facility. You are
                    developing a service around a community problem, making
                    access practical, and building a way to keep the solution
                    operating.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONCLUSION */}
        <section className="mt-14 rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-sky-50 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-slate-950">
            Final Understanding
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base">
            Social entrepreneurship is about using entrepreneurial thinking
            to solve social or environmental problems. It combines a clear
            mission with practical execution, financial planning, and a
            commitment to measurable impact.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-700 sm:text-base">
            Its success is not measured only by how much money an organization
            earns or how many people it reaches. It also depends on whether
            the intended problem is genuinely improving and whether the
            solution can continue serving people over time.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-700 sm:text-base">
            The strongest starting point is a real problem, an understanding
            of the people affected, and a solution that is both useful and
            sustainable.
          </p>
        </section>

      </div>
    </main>
  );
}
