
import {
  GraduationCap,
  Lightbulb,
  BriefcaseBusiness,
  Users,
  Target,
  Wallet,
  ChartNoAxesCombined,
  ClipboardCheck,
  Building2,
  BookOpen,
  Handshake,
  Factory,
  Store,
  Calculator,
  BadgeCheck,
  TrendingUp,
  ShieldCheck,
  CircleHelp,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Landmark,
  FileText,
  Presentation,
  Wrench,
  Rocket,
  IndianRupee,
  Compass,
  RefreshCw,
  ClipboardList,
  Network,
  UserRoundCheck,
  Award,
  Search,
  CalendarDays,
  Scale,
  Briefcase,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "EDP | Entrepreneurship Development Programme – Meaning, Training & Government Schemes | PriceTag HUB",
  description:
    "Learn what an Entrepreneurship Development Programme (EDP) is, its stages, training, benefits and limitations, with verified Government of India and Punjab entrepreneurship programmes.",
};

const learningTopics = [
  { id: "meaning", label: "What Is an EDP?" },
  { id: "need", label: "Why EDP Training Matters" },
  { id: "training", label: "What EDP Teaches" },
  { id: "process", label: "How an EDP Works" },
  { id: "india-programmes", label: "Government of India Programmes" },
  { id: "punjab-programmes", label: "Punjab Government Programmes" },
  { id: "eligibility", label: "Eligibility and How to Apply" },
  { id: "reality", label: "Benefits, Limits and Reality" },
  { id: "starting", label: "What to Do After Training" },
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

function OfficialLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-sm font-bold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900"
    >
      {children}
      <ArrowRight size={14} />
    </a>
  );
}

export default function EntrepreneurshipDevelopmentProgrammePage() {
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
                <GraduationCap size={15} />
                Entrepreneurship Education
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-[3.4rem]">
                EntrepreneurShip 
                <span className="text-blue-700">
                  {" "}Development{" "}
                </span>
                 Programme
                <span className="mt-3 block text-2xl font-bold leading-snug text-slate-700 sm:text-3xl">
                  Learn how to turn a business idea into a workable enterprise
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-700 sm:text-lg">
                Having a business idea is one thing. Understanding customers,
                estimating costs, arranging finance, handling legal
                requirements, and managing daily operations is another. An
                Entrepreneurship Development Programme helps aspiring and
                existing entrepreneurs develop the practical knowledge and
                confidence needed to run a business more effectively.
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-sm">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-slate-700 shadow-sm">
                  <BookOpen size={16} className="text-blue-700" />
                  Business Knowledge
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-slate-700 shadow-sm">
                  <Wrench size={16} className="text-amber-700" />
                  Practical Skills
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-slate-700 shadow-sm">
                  <Rocket size={16} className="text-emerald-700" />
                  Enterprise Readiness
                </span>
              </div>
            </div>

            {/* HERO DIAGRAM */}
            <div className="mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-white bg-white/90 p-5 shadow-lg shadow-blue-900/5 backdrop-blur-sm sm:p-6">
                <div className="mb-5 text-center">
                  <p className="text-sm font-bold text-slate-900">
                    From Business Idea to Enterprise
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    What an EDP helps an entrepreneur develop
                  </p>
                </div>

                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <Lightbulb size={26} />
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-900">
                    Business Idea
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    A product, service, or opportunity
                  </p>
                </div>

                <div className="flex justify-center py-3">
                  <ArrowRight size={19} className="rotate-90 text-slate-400" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-center">
                    <Calculator size={22} className="mx-auto text-blue-700" />
                    <p className="mt-2 text-xs font-bold text-slate-900">
                      Financial Planning
                    </p>
                  </div>
                  <div className="rounded-xl border border-violet-200 bg-violet-50 p-3 text-center">
                    <Users size={22} className="mx-auto text-violet-700" />
                    <p className="mt-2 text-xs font-bold text-slate-900">
                      Customer Understanding
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center">
                    <BriefcaseBusiness size={22} className="mx-auto text-emerald-700" />
                    <p className="mt-2 text-xs font-bold text-slate-900">
                      Management Skills
                    </p>
                  </div>
                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-center">
                    <Scale size={22} className="mx-auto text-rose-700" />
                    <p className="mt-2 text-xs font-bold text-slate-900">
                      Legal Awareness
                    </p>
                  </div>
                </div>

                <div className="flex justify-center py-3">
                  <ArrowRight size={19} className="rotate-90 text-slate-400" />
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-4 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <Building2 size={25} />
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-900">
                    Better-Prepared Entrepreneur
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Ready to make informed business decisions
                  </p>
                </div>

                <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                  Training improves preparation. The entrepreneur still has
                  to test the idea and execute the plan.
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
            Follow the guide to understand how EDP training works, what it
            teaches, and which government-supported opportunities exist in
            India and Punjab.
          </p>
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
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
            title="What Is an Entrepreneurship Development Programme?"
            description="An Entrepreneurship Development Programme is a structured learning and development initiative designed to help people acquire the skills, knowledge, and attitudes required to establish, manage, or improve an enterprise."
          />

          <div className="grid items-start gap-6 lg:grid-cols-[1fr_0.85fr]">
            <div className="space-y-4 text-sm leading-7 text-slate-700">
              <p>
                An EDP is not simply a motivational seminar about becoming
                successful. It is intended to help participants understand
                the practical responsibilities involved in running a business.
                Depending on the programme, participants may learn about
                identifying opportunities, market research, business planning,
                finance, production, marketing, legal compliance, and
                enterprise management.
              </p>

              <p>
                Consider someone who wants to start a small food-processing
                unit. The person may know how to prepare a product but may not
                know how to estimate machinery costs, calculate the selling
                price, manage raw materials, approach retailers, or maintain
                financial records.
              </p>

              <p>
                An EDP can help develop this missing business knowledge. Some
                programmes also include practical demonstrations, interaction
                with experienced entrepreneurs, project guidance, and
                mentoring.
              </p>

              <p>
                EDP is therefore a preparation and capacity-building process.
                It can support both people who are planning a new enterprise
                and business owners who want to improve an existing one.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-sky-50 p-5">
              <h3 className="mb-4 text-base font-bold text-slate-900">
                Who Can Benefit?
              </h3>
              <div className="space-y-3">
                {[
                  {
                    icon: Lightbulb,
                    title: "Aspiring Entrepreneurs",
                    detail: "People preparing to start their first business.",
                    color: "bg-amber-100 text-amber-700",
                  },
                  {
                    icon: Store,
                    title: "Existing Business Owners",
                    detail: "People who want to improve their business operations.",
                    color: "bg-blue-100 text-blue-700",
                  },
                  {
                    icon: GraduationCap,
                    title: "Students and Young People",
                    detail: "People exploring self-employment as a career.",
                    color: "bg-violet-100 text-violet-700",
                  },
                  {
                    icon: Factory,
                    title: "Skilled Workers and Artisans",
                    detail: "People who want to turn practical skills into an enterprise.",
                    color: "bg-emerald-100 text-emerald-700",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 rounded-xl border border-white bg-white/90 p-3"
                    >
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                        <Icon size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-600">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
<AdSlot />
        {/* WHY IT MATTERS */}
        <section className="mt-16">
          <SectionHeading
            id="need"
            eyebrow="The Practical Problem"
            title="Why Do Entrepreneurs Need EDP Training?"
            description="Many small businesses face difficulties not because their owners lack effort, but because important business decisions are made without sufficient information or preparation."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={Search} title="Limited Market Knowledge" color="blue">
              An entrepreneur may produce something customers do not need,
              misunderstand competitors, or choose a location with insufficient
              demand.
            </InfoCard>

            <InfoCard icon={Calculator} title="Poor Financial Planning" color="amber">
              Incorrect cost estimates, weak pricing, and poor cash-flow
              planning can create financial pressure even when sales are
              happening.
            </InfoCard>

            <InfoCard icon={BriefcaseBusiness} title="Management Difficulties" color="violet">
              Managing staff, inventory, suppliers, production, and customer
              complaints requires skills beyond knowing how to make a product.
            </InfoCard>

            <InfoCard icon={FileText} title="Lack of Legal Awareness" color="rose">
              Entrepreneurs may not understand the registrations, licences,
              tax requirements, or sector-specific rules applicable to their
              business.
            </InfoCard>

            <InfoCard icon={Handshake} title="Limited Business Networks" color="green">
              New business owners may struggle to identify reliable suppliers,
              buyers, mentors, professional services, or financial institutions.
            </InfoCard>

            <InfoCard icon={Target} title="Unclear Business Direction" color="blue">
              Without a practical plan, owners may invest in unnecessary
              equipment, expand too quickly, or fail to identify the real
              customer.
            </InfoCard>
          </div>

          <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <p className="text-sm leading-7 text-slate-700">
              <strong className="text-slate-950">The key point:</strong>{" "}
              EDP training cannot remove every business risk. Its purpose is
              to help entrepreneurs understand important decisions before
              those decisions become expensive mistakes.
            </p>
          </div>
        </section>

        {/* TRAINING */}
        <section className="mt-16">
          <SectionHeading
            id="training"
            eyebrow="What Participants Learn"
            title="What Does an EDP Training Programme Teach?"
            description="The exact curriculum depends on the institution, course duration, and type of enterprise. A comprehensive programme may cover the following areas."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <InfoCard icon={Lightbulb} title="Entrepreneurial Motivation and Mindset" color="amber">
              Understanding entrepreneurship as a career, recognizing
              opportunities, developing initiative, and learning how to
              approach uncertainty and setbacks.
            </InfoCard>

            <InfoCard icon={Search} title="Opportunity and Market Assessment" color="blue">
              Identifying customer needs, studying competitors, estimating
              demand, choosing a target market, and assessing whether an idea
              has commercial potential.
            </InfoCard>

            <InfoCard icon={ClipboardList} title="Business Plan Preparation" color="violet">
              Describing the product or service, identifying customers,
              planning operations, estimating investment, and setting business
              objectives.
            </InfoCard>

            <InfoCard icon={IndianRupee} title="Finance and Accounting" color="green">
              Understanding startup costs, working capital, revenue, expenses,
              pricing, cash flow, bookkeeping, and basic financial statements.
            </InfoCard>

            <InfoCard icon={ChartNoAxesCombined} title="Marketing and Sales" color="rose">
              Product positioning, customer communication, promotion,
              distribution, sales planning, and maintaining customer
              relationships.
            </InfoCard>

            <InfoCard icon={Factory} title="Production and Operations" color="amber">
              Selecting equipment, planning production, managing quality,
              sourcing materials, handling inventory, and improving efficiency.
            </InfoCard>

            <InfoCard icon={Scale} title="Legal and Regulatory Awareness" color="blue">
              Understanding applicable registrations, licences, taxation,
              employment responsibilities, and other legal requirements.
            </InfoCard>

            <InfoCard icon={Users} title="Leadership and Management" color="violet">
              Managing employees, communicating with suppliers, resolving
              problems, organizing work, and making responsible decisions.
            </InfoCard>
          </div>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            A technical or skill-linked EDP may also include hands-on training
            in a specific activity, such as food processing, welding,
            carpentry, repair work, or agricultural products.
          </p>
        </section>

        {/* PROCESS */}
        <section className="mt-16">
          <SectionHeading
            id="process"
            eyebrow="From Learning to Application"
            title="How Does an EDP Work?"
            description="A programme generally moves from understanding the participant's business interest to learning, practical exercises, and preparation for enterprise activity. The exact sequence differs between training providers."
          />

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <StepCard
                number="01"
                icon={UserRoundCheck}
                title="Participant Assessment"
                description="Understand the participant's interests, experience, skills, and business goals."
                color="bg-blue-100 text-blue-700"
              />
              <StepCard
                number="02"
                icon={Search}
                title="Opportunity Identification"
                description="Explore possible business activities and evaluate customer needs."
                color="bg-amber-100 text-amber-700"
              />
              <StepCard
                number="03"
                icon={BookOpen}
                title="Business Learning"
                description="Study management, finance, marketing, operations, and legal basics."
                color="bg-violet-100 text-violet-700"
              />
              <StepCard
                number="04"
                icon={Wrench}
                title="Practical Exercises"
                description="Work on product demonstrations, costing, project reports, or business plans."
                color="bg-emerald-100 text-emerald-700"
              />
              <StepCard
                number="05"
                icon={Presentation}
                title="Guidance and Evaluation"
                description="Discuss the plan with trainers, mentors, or relevant experts."
                color="bg-rose-100 text-rose-700"
              />
              <StepCard
                number="06"
                icon={Rocket}
                title="Enterprise Preparation"
                description="Identify the next steps for testing, financing, and launching the business."
                color="bg-cyan-100 text-cyan-700"
              />
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <div className="flex items-start gap-3">
              <BadgeCheck className="mt-1 shrink-0 text-emerald-700" size={22} />
              <div>
                <h3 className="font-bold text-slate-950">
                  What Does Completion Mean?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Depending on the programme, a participant may receive a
                  certificate after meeting attendance or assessment
                  requirements. A certificate confirms completion of the
                  training; it does not prove that a business will succeed or
                  automatically provide funding.
                </p>
              </div>
            </div>
          </div>
        </section>
<AdSlot />
        {/* INDIA GOVERNMENT PROGRAMMES */}
        <section className="mt-16">
          <SectionHeading
            id="india-programmes"
            eyebrow="Government Of India"
            title="Existing Entrepreneurship Development Programmes in India"
            description="The Government of India supports entrepreneurship development through the Ministry of MSME, training institutions, and other initiatives. The following programmes and mechanisms have distinct purposes, so they should not be confused with one another."
          />

          {/* ESDP */}
          <div className="overflow-hidden rounded-3xl border border-blue-200">
            <div className="bg-gradient-to-r from-blue-950 to-blue-800 p-5 text-white sm:p-7">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                  <Landmark size={25} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-200">
                    Ministry Of MSME
                  </p>
                  <h3 className="text-xl font-bold sm:text-2xl">
                    Entrepreneurship and Skill Development Programme (ESDP)
                  </h3>
                </div>
              </div>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-blue-100">
                A Government of India programme intended to encourage
                entrepreneurship, support the creation of new enterprises,
                and improve the capabilities of existing MSMEs.
              </p>
            </div>

            <div className="p-5 sm:p-7">
              <h4 className="mb-4 text-base font-bold text-slate-950">
                Five Components Described in the Ministry's 2025–26 Annual Report
              </h4>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4">
                  <div className="flex items-center gap-2">
                    <CalendarDays size={20} className="text-blue-700" />
                    <h5 className="font-bold text-slate-900">
                      1. Entrepreneurship Awareness Programme (EAP)
                    </h5>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    A one-day programme intended to introduce entrepreneurship
                    and self-employment as career options.
                  </p>
                  <p className="mt-3 text-xs font-bold text-blue-800">
                    Published programme duration: 1 day
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                  <div className="flex items-center gap-2">
                    <Wrench size={20} className="text-emerald-700" />
                    <h5 className="font-bold text-slate-900">
                      2. Entrepreneurship-cum-Skill Development Programme
                    </h5>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Combines entrepreneurship education with practical
                    occupational or technical skills relevant to an enterprise.
                  </p>
                  <p className="mt-3 text-xs font-bold text-emerald-800">
                    Published minimum duration: 6 weeks
                  </p>
                </div>

                <div className="rounded-2xl border border-violet-200 bg-violet-50 p-4">
                  <div className="flex items-center gap-2">
                    <GraduationCap size={20} className="text-violet-700" />
                    <h5 className="font-bold text-slate-900">
                      3. Advanced E-SDP
                    </h5>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Advanced skill and entrepreneurship programmes conducted
                    through institutions such as IITs, IIMs, ICAR institutions,
                    BARC, and agricultural universities.
                  </p>
                  <p className="mt-3 text-xs font-bold text-violet-800">
                    Published programme duration: 1 week
                  </p>
                </div>

                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                  <div className="flex items-center gap-2">
                    <BriefcaseBusiness size={20} className="text-amber-700" />
                    <h5 className="font-bold text-slate-900">
                      4. Management Development Programme (MDP)
                    </h5>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Focuses on strengthening management capabilities and
                    improving the performance of enterprises.
                  </p>
                  <p className="mt-3 text-xs font-bold text-amber-800">
                    Published minimum duration: 1 week
                  </p>
                </div>

                <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 md:col-span-2">
                  <div className="flex items-center gap-2">
                    <ChartNoAxesCombined size={20} className="text-rose-700" />
                    <h5 className="font-bold text-slate-900">
                      5. Advanced Management Development Programme
                    </h5>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Higher-level management development delivered through
                    selected government and reputed institutions.
                  </p>
                  <p className="mt-3 text-xs font-bold text-rose-800">
                    Published programme duration: 1 week
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <h4 className="font-bold text-slate-950">
                  Official Reported Figures
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  The Ministry of MSME Annual Report 2025–26 reports the
                  following ESDP figures in its Direct Benefit Transfer
                  summary, as of 31 December 2025:
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-blue-100 bg-white p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      Reported Beneficiaries
                    </p>
                    <p className="mt-2 text-2xl font-bold tabular-nums text-blue-800">
                      2,34,951
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      As of 31 December 2025
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-100 bg-white p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      Reported Expenditure
                    </p>
                    <p className="mt-2 text-2xl font-bold tabular-nums text-emerald-800">
                      ₹68.10 Crore
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      ESDP DBT summary, as of 31 December 2025
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-5 text-slate-500">
                  These are Ministry-reported programme figures, not a
                  guarantee of individual financial assistance or business
                  success. The expenditure figure is from the report's DBT
                  summary and should not be interpreted as a per-person grant.
                </p>
              </div>

              <div className="mt-5">
                <OfficialLink href="https://www.msme.gov.in/static/uploads/2026/05/1bfda06b460e72543530b40817573495.pdf">
                  Read Ministry of MSME Annual Report 2025–26
                </OfficialLink>
              </div>
            </div>
          </div>

          {/* STARTUP INDIA LEARNING */}
          <div className="mt-6 rounded-3xl border border-slate-200 p-5 sm:p-7">
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <Lightbulb size={25} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                  Startup India
                </p>
                <h3 className="text-xl font-bold text-slate-950">
                  Startup India Learning and Development
                </h3>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-700">
              The Startup India portal provides learning resources for people
              exploring or developing startups. Its Learning and Development
              programme describes structured entrepreneurship learning
              covering topics such as idea validation, business planning,
              finance, legal foundations, pitching, and fundraising.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-blue-50 p-4">
                <Search size={21} className="text-blue-700" />
                <p className="mt-2 text-sm font-bold text-slate-900">
                  Idea Validation
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Assess the idea and its customer demand.
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-4">
                <Calculator size={21} className="text-emerald-700" />
                <p className="mt-2 text-sm font-bold text-slate-900">
                  Finance and Legal
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Understand financial and legal foundations.
                </p>
              </div>
              <div className="rounded-xl bg-violet-50 p-4">
                <Presentation size={21} className="text-violet-700" />
                <p className="mt-2 text-sm font-bold text-slate-900">
                  Pitching and Funding
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Learn how startup fundraising works.
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-amber-50 p-4">
              <p className="text-sm leading-6 text-slate-700">
                <strong className="text-slate-950">Important:</strong>{" "}
                Startup India learning resources are not the same as an
                automatic startup recognition, loan, grant, or investor
                commitment. Check the programme's current enrolment and
                eligibility information before applying.
              </p>
            </div>

            <div className="mt-4">
              <OfficialLink href="https://www.startupindia.gov.in/content/sih/en/learning-and-development_v2.html">
                Visit Startup India Learning Programme
              </OfficialLink>
            </div>
          </div>

          {/* PMEGP DISTINCTION */}
          <div className="mt-6 rounded-3xl border border-slate-200 p-5 sm:p-7">
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <IndianRupee size={25} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Related Enterprise Support
                </p>
                <h3 className="text-xl font-bold text-slate-950">
                  Prime Minister's Employment Generation Programme (PMEGP)
                </h3>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-700">
              PMEGP is a credit-linked subsidy programme administered by the
              Ministry of MSME and implemented through KVIC and other
              designated agencies, including State-level bodies and banks.
              Its purpose is to support eligible new micro-enterprises.
              Entrepreneurship Development Programme training forms part of
              the beneficiary preparation process under the scheme.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-emerald-50 p-4">
                <h4 className="font-bold text-slate-900">
                  EDP Training
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  Helps applicants understand business management and
                  operational responsibilities.
                </p>
              </div>
              <div className="rounded-xl bg-blue-50 p-4">
                <h4 className="font-bold text-slate-900">
                  PMEGP Financial Support
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  A separate scheme mechanism involving bank finance and
                  eligible margin-money subsidy, subject to the applicable
                  rules and approval.
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-700">
              Completing an EDP does not itself approve a PMEGP application.
              The applicant must satisfy the scheme's eligibility, project,
              bank appraisal, and other conditions. Always verify the latest
              scheme status and guidelines before making financial decisions.
            </p>

            <div className="mt-4">
              <OfficialLink href="https://www.kviconline.gov.in/pmegpeportal/pmegphome/index.jsp">
                Visit the PMEGP Official Portal
              </OfficialLink>
            </div>
          </div>
        </section>

        {/* PUNJAB GOVERNMENT PROGRAMMES */}
        <section className="mt-16">
          <SectionHeading
            id="punjab-programmes"
            eyebrow="Government Of Punjab"
            title="Entrepreneurship Development Programmes and Support in Punjab"
            description="Punjab has initiatives that develop entrepreneurial thinking and connect people with enterprise-related support. The following examples serve different groups and should not be treated as one common application scheme."
          />

          {/* PEMP */}
          <div className="overflow-hidden rounded-3xl border border-amber-200">
            <div className="bg-gradient-to-r from-amber-700 to-orange-600 p-5 text-white sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                  <GraduationCap size={25} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-100">
                    Punjab Government
                  </p>
                  <h3 className="text-xl font-bold sm:text-2xl">
                    Punjab Entrepreneurship Mindset Programme (PEMP)
                  </h3>
                </div>
              </div>

              <p className="mt-4 max-w-3xl text-sm leading-7 text-amber-50">
                A practical entrepreneurship education initiative delivered
                through participating educational institutions in Punjab.
                It aims to help students learn how to start and operate a
                real business alongside their studies.
              </p>
            </div>

            <div className="p-5 sm:p-7">
              <h4 className="font-bold text-slate-950">
                What Makes This Programme Different?
              </h4>

              <p className="mt-3 text-sm leading-7 text-slate-700">
                The programme is not limited to classroom definitions.
                Its official Business Class platform describes semester-based
                learning with lessons, videos, quizzes, activities, business
                progress records, and access to mentors.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-amber-100 bg-amber-50 p-4">
                  <BookOpen size={21} className="text-amber-700" />
                  <p className="mt-2 text-sm font-bold text-slate-900">
                    Structured Learning
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Semester milestones, lessons, quizzes, and assignments.
                  </p>
                </div>

                <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                  <Store size={21} className="text-blue-700" />
                  <p className="mt-2 text-sm font-bold text-slate-900">
                    Practical Business Activity
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Students work towards building and tracking a real business.
                  </p>
                </div>

                <div className="rounded-xl border border-violet-100 bg-violet-50 p-4">
                  <Handshake size={21} className="text-violet-700" />
                  <p className="mt-2 text-sm font-bold text-slate-900">
                    Mentoring
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    The platform describes AI mentor and assigned mentor access.
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                  <ChartNoAxesCombined size={21} className="text-emerald-700" />
                  <p className="mt-2 text-sm font-bold text-slate-900">
                    Progress Tracking
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Business activity and learning progress are recorded.
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 p-5">
                <h4 className="font-bold text-slate-950">
                  Who Can Participate?
                </h4>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  The official Business Class app describes the programme
                  as being for students enrolled through participating
                  government and affiliated colleges, polytechnics, and ITIs
                  in Punjab, along with faculty and administrators. Student
                  accounts are created through the institution; individuals
                  cannot simply create their own programme account.
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-700">
                  If you are a student, ask your college or institute whether
                  it participates and whether the programme is available to
                  your course or semester.
                </p>
              </div>

              <div className="mt-5">
                <OfficialLink href="https://businessclass.punjab.gov.in/">
                  Visit Punjab Business Class Platform
                </OfficialLink>
              </div>
            </div>
          </div>

          {/* DISTRICT BUREAU */}
          <div className="mt-6 rounded-3xl border border-blue-200 p-5 sm:p-7">
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <MapPin size={25} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  District-Level Facilitation
                </p>
                <h3 className="text-xl font-bold text-slate-950">
                  District Bureau of Employment and Enterprises
                </h3>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-700">
              The Government of Punjab issued a notification dated 4 September
              2017 for establishing a District Bureau of Employment and
              Enterprises in each district. The notification assigns the
              Bureau a coordinating and facilitation role in employment,
              skill training, self-employment, and entrepreneurship development.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-blue-50 p-4">
                <Users size={21} className="text-blue-700" />
                <p className="mt-2 text-sm font-bold text-slate-900">
                  Guidance and Mentoring
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Facilitation for people exploring self-employment and
                  enterprise opportunities.
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-4">
                <Handshake size={21} className="text-emerald-700" />
                <p className="mt-2 text-sm font-bold text-slate-900">
                  Bank Linkages
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Connecting aspiring entrepreneurs with banks and relevant
                  support mechanisms.
                </p>
              </div>
              <div className="rounded-xl bg-violet-50 p-4">
                <Network size={21} className="text-violet-700" />
                <p className="mt-2 text-sm font-bold text-slate-900">
                  Department Coordination
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Coordination of relevant Central and State Government
                  schemes.
                </p>
              </div>
              <div className="rounded-xl bg-amber-50 p-4">
                <GraduationCap size={21} className="text-amber-700" />
                <p className="mt-2 text-sm font-bold text-slate-900">
                  Training Connections
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Coordination with educational institutions and skill
                  training agencies.
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm leading-6 text-slate-700">
                <strong className="text-slate-950">How to use this route:</strong>{" "}
                Contact the relevant district employment or enterprise office
                to ask which entrepreneurship, self-employment, training, or
                bank-linkage support is currently available. The 2017
                notification establishes the framework; it does not confirm
                that every service is currently available at every district
                office.
              </p>
            </div>

            <div className="mt-4">
              <OfficialLink href="https://punjab.gov.in/wp-content/uploads/2021/11/Notification-dated-04.09.2017.pdf">
                Read Punjab Government Notification
              </OfficialLink>
            </div>
          </div>

          {/* PUNJAB LOCAL SUPPORT */}
          <div className="mt-6 rounded-3xl border border-slate-200 p-5 sm:p-7">
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <Building2 size={25} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Local Enterprise Support
                </p>
                <h3 className="text-xl font-bold text-slate-950">
                  District Industries Centres (DICs)
                </h3>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-700">
              District Industries Centres are part of the wider industrial
              development and enterprise-support system. For a prospective
              small business owner, the relevant DIC can be a useful place to
              enquire about MSME-related guidance, applicable schemes,
              project preparation, and the local process for enterprise
              support.
            </p>

            <p className="mt-3 text-sm leading-7 text-slate-700">
              Punjab's District Bureau notification also includes the General
              Manager of the DIC in the district-level governing structure.
              This provides an institutional link between enterprise
              facilitation and district industries administration.
            </p>

            <div className="mt-4 rounded-xl bg-emerald-50 p-4">
              <p className="text-sm leading-6 text-slate-700">
                Ask the DIC which training programmes, implementing agencies,
                or scheme application windows are currently active. Do not
                assume that every DIC offers the same course or funding
                arrangement at all times.
              </p>
            </div>
          </div>
        </section>

        {/* ELIGIBILITY AND APPLYING */}
        <section className="mt-16">
          <SectionHeading
            id="eligibility"
            eyebrow="Finding The Right Programme"
            title="Who Can Apply for EDP Training and How?"
            description="There is no single eligibility rule for every Entrepreneurship Development Programme. The requirements depend on the government scheme, training institution, course, and purpose."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <InfoCard icon={GraduationCap} title="Students" color="blue">
              May be eligible for institution-based entrepreneurship education
              or selected training programmes. Check whether their college,
              university, polytechnic, or ITI participates.
            </InfoCard>

            <InfoCard icon={Lightbulb} title="Aspiring Entrepreneurs" color="amber">
              May be eligible for awareness programmes or skill-linked
              entrepreneurship training, depending on the course and
              implementing agency.
            </InfoCard>

            <InfoCard icon={Store} title="Existing Business Owners" color="green">
              May be eligible for management development or programmes that
              help improve the productivity and capabilities of an existing
              enterprise.
            </InfoCard>

            <InfoCard icon={Wrench} title="Artisans and Skilled Workers" color="violet">
              May find trade-specific training useful when planning to become
              self-employed or establish a small production or service unit.
            </InfoCard>
          </div>

          <div className="mt-7 rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <h3 className="text-lg font-bold text-slate-950">
              A Practical Application Checklist
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Before registering, check the following details with the
              official training provider.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                "Confirm that the programme is currently accepting applications.",
                "Check age, education, category, and location requirements.",
                "Understand whether the course is free or fee-based.",
                "Check training duration, schedule, and attendance rules.",
                "Ask whether practical training or mentoring is included.",
                "Confirm whether a certificate is issued after completion.",
                "Check whether the programme is linked to a separate government scheme.",
                "Ask which documents are required and how to submit them.",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-2">
                  <CheckCircle2 size={18} className="mt-1 shrink-0 text-emerald-700" />
                  <p className="text-sm leading-6 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-blue-200 bg-blue-50 p-5">
            <h3 className="font-bold text-slate-950">
              Documents You May Be Asked to Provide
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Depending on the programme, applicants may be asked for identity
              and address proof, educational details, photographs, bank
              information, category certificates where relevant, and a basic
              description of the proposed business. The exact list must come
              from the official notification or training provider.
            </p>
          </div>
        </section>
<AdSlot />
        {/* REALITY */}
        <section className="mt-16">
          <SectionHeading
            id="reality"
            eyebrow="Look Beyond The Certificate"
            title="Benefits and Reality of Entrepreneurship Development Programmes"
            description="EDP training can improve preparation, but it is important to understand what a training programme can and cannot deliver."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={22} className="text-emerald-700" />
                <h3 className="text-lg font-bold text-slate-950">
                  What It Can Help With
                </h3>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                <li>Understanding how a business operates.</li>
                <li>Improving financial and management knowledge.</li>
                <li>Learning how to prepare a business plan.</li>
                <li>Developing trade-related or practical skills.</li>
                <li>Finding mentors and relevant support institutions.</li>
                <li>Understanding applicable government schemes.</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <CircleHelp size={22} className="text-rose-700" />
                <h3 className="text-lg font-bold text-slate-950">
                  What It Cannot Guarantee
                </h3>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                <li>Automatic approval of a business loan.</li>
                <li>Guaranteed government subsidy or grant.</li>
                <li>Guaranteed customers or market demand.</li>
                <li>Guaranteed business profit or employment.</li>
                <li>Automatic registration or legal permissions.</li>
                <li>Success simply because a certificate was received.</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 space-y-4 text-sm leading-7 text-slate-700">
            <p>
              A person may complete a course and prepare a detailed business
              plan, but the actual business can still face high costs,
              competition, weak demand, delayed payments, or difficulty
              finding reliable suppliers.
            </p>
            <p>
              Training quality also matters. A programme that only provides
              lectures may not prepare participants as effectively as one
              that includes practical work, realistic costing, interaction
              with experienced business owners, and follow-up guidance.
            </p>
            <p>
              Government programmes also have different objectives. Some
              provide education, some provide technical skills, some facilitate
              mentoring, and others offer financial assistance subject to
              separate eligibility and approval conditions. Reading the
              official guidelines is essential.
            </p>
          </div>

          <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <h3 className="font-bold text-slate-950">
              Be Careful of False Promises
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Be cautious of anyone promising a guaranteed government loan,
              subsidy, or job in exchange for an unofficial payment or
              certificate. Verify the programme through the relevant
              government portal, department, bank, or authorized training
              institution before sharing money or documents.
            </p>
          </div>
        </section>

        {/* AFTER TRAINING */}
        <section className="mt-16">
          <SectionHeading
            id="starting"
            eyebrow="Put Learning Into Practice"
            title="What Should You Do After Completing an EDP?"
            description="The real value of training comes when you apply what you learned to an actual business decision. Avoid investing heavily before testing whether your plan is practical."
          />

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <div className="space-y-5">
              <StepCard
                number="01"
                icon={Search}
                title="Validate Customer Demand"
                description="Speak to potential customers and find out whether they need the product or service and what they are willing to pay."
                color="bg-blue-100 text-blue-700"
              />
              <StepCard
                number="02"
                icon={Calculator}
                title="Calculate the Actual Costs"
                description="Estimate equipment, rent, raw materials, wages, transport, utilities, taxes, and working capital."
                color="bg-amber-100 text-amber-700"
              />
              <StepCard
                number="03"
                icon={ClipboardList}
                title="Prepare a Realistic Business Plan"
                description="Write down the target customers, pricing, sales approach, operations, funding needs, and possible risks."
                color="bg-violet-100 text-violet-700"
              />
              <StepCard
                number="04"
                icon={Landmark}
                title="Check Relevant Registrations and Schemes"
                description="Confirm the legal requirements and whether any suitable government support is currently available."
                color="bg-emerald-100 text-emerald-700"
              />
              <StepCard
                number="05"
                icon={Rocket}
                title="Start With a Manageable Pilot"
                description="Test the product or service on a small scale before committing large amounts of money."
                color="bg-rose-100 text-rose-700"
              />
              <StepCard
                number="06"
                icon={ChartNoAxesCombined}
                title="Review Performance"
                description="Track sales, expenses, customer feedback, cash flow, and the improvements needed to make the enterprise sustainable."
                color="bg-cyan-100 text-cyan-700"
              />
            </div>
          </div>
        </section>

        {/* FINAL VISUALIZATION */}
        <section className="mt-16">
          <SectionHeading
            eyebrow="Apply The Concept"
            title="A Situation to Help You Understand the Value of EDP"
            description="Imagine you want to establish a small dairy-products unit in your area. You know how to make paneer, but you have never managed a commercial food business. Think about how EDP training could help you prepare."
          />

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-slate-900 to-blue-950 px-5 py-6 text-white sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                  <Factory size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-blue-200">
                    Your Business Situation
                  </p>
                  <h3 className="text-xl font-bold">
                    Starting a Small Paneer Unit
                  </h3>
                </div>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-200">
                You have a product idea and some practical knowledge, but
                important business decisions are still unfamiliar.
              </p>
            </div>

            <div className="grid gap-0 md:grid-cols-2">
              <div className="border-b border-slate-200 p-5 sm:p-6 md:border-b-0 md:border-r">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                    <CircleHelp size={20} />
                  </div>
                  <h4 className="font-bold text-slate-950">
                    Before EDP Training
                  </h4>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-rose-100 text-xs font-bold text-rose-800">?</span>
                    <p className="text-sm leading-6 text-slate-700">
                      You are unsure how much equipment and working capital
                      will cost.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-rose-100 text-xs font-bold text-rose-800">?</span>
                    <p className="text-sm leading-6 text-slate-700">
                      You do not know whether local shops will purchase your
                      product regularly.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-rose-100 text-xs font-bold text-rose-800">?</span>
                    <p className="text-sm leading-6 text-slate-700">
                      You are uncertain about food safety requirements,
                      packaging, and pricing.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                    <GraduationCap size={20} />
                  </div>
                  <h4 className="font-bold text-slate-950">
                    After Useful EDP Training
                  </h4>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex gap-3">
                    <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-emerald-700" />
                    <p className="text-sm leading-6 text-slate-700">
                      You prepare a cost estimate and identify the required
                      equipment and working capital.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-emerald-700" />
                    <p className="text-sm leading-6 text-slate-700">
                      You speak with potential buyers and test demand before
                      investing heavily.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-emerald-700" />
                    <p className="text-sm leading-6 text-slate-700">
                      You investigate applicable food regulations, pricing,
                      packaging, and sales channels.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-5 sm:p-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Calculator size={23} />
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-900">
                    Better Planning
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    You understand the likely costs and requirements.
                  </p>
                </div>

                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <Users size={23} />
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-900">
                    Better Decisions
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    You use customer information instead of assumptions.
                  </p>
                </div>

                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <ShieldCheck size={23} />
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-900">
                    Reduced Avoidable Risk
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    You identify important issues before committing money.
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-emerald-200 bg-white p-4 text-center">
                <p className="text-base font-bold text-emerald-950">
                  Training Does Not Run the Business for You
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  It helps you prepare, ask better questions, and make more
                  informed decisions. You still need to test demand, arrange
                  resources, serve customers, and manage the business.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SOURCES */}
        <section className="mt-14 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <FileText size={20} className="text-blue-700" />
            <h2 className="text-lg font-bold text-slate-950">
              Official Sources and Further Reading
            </h2>
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Government programme descriptions and figures on this page are
            based on the following official sources. Always check the latest
            notifications for current application windows and eligibility.
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <p className="text-sm font-bold text-slate-900">
                1. Ministry of MSME – Annual Report 2025–26
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                ESDP components and reported programme figures.
              </p>
              <OfficialLink href="https://www.msme.gov.in/static/uploads/2026/05/1bfda06b460e72543530b40817573495.pdf">
                Read Annual Report
              </OfficialLink>
            </div>

            <div>
              <p className="text-sm font-bold text-slate-900">
                2. Startup India – Learning and Development
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                Entrepreneurship learning resources and startup education.
              </p>
              <OfficialLink href="https://www.startupindia.gov.in/content/sih/en/learning-and-development_v2.html">
                Visit Startup India
              </OfficialLink>
            </div>

            <div>
              <p className="text-sm font-bold text-slate-900">
                3. Government of Punjab – District Bureau Notification
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                Notification dated 4 September 2017, describing district-level
                enterprise and employment facilitation.
              </p>
              <OfficialLink href="https://punjab.gov.in/wp-content/uploads/2021/11/Notification-dated-04.09.2017.pdf">
                Read Government Notification
              </OfficialLink>
            </div>

            <div>
              <p className="text-sm font-bold text-slate-900">
                4. Punjab Entrepreneurship Mindset Programme – Business Class
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                Official learning platform and programme information.
              </p>
              <OfficialLink href="https://businessclass.punjab.gov.in/">
                Visit Punjab Platform
              </OfficialLink>
            </div>

            <div>
              <p className="text-sm font-bold text-slate-900">
                5. PMEGP – Official Portal
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                Scheme information, application process, and current guidelines.
              </p>
              <OfficialLink href="https://www.kviconline.gov.in/pmegpeportal/pmegphome/index.jsp">
                Visit PMEGP Portal
              </OfficialLink>
            </div>
          </div>
        </section>

        {/* CONCLUSION */}
        <section className="mt-7 rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-sky-50 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-slate-950">
            Final Understanding
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base">
            An Entrepreneurship Development Programme helps people prepare
            for the practical responsibilities of starting or managing a
            business. It develops knowledge in areas such as market research,
            financial planning, production, marketing, management, and legal
            awareness.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-700 sm:text-base">
            In India, the Ministry of MSME's ESDP provides structured
            entrepreneurship and skill-development activities. Punjab also
            has the Punjab Entrepreneurship Mindset Programme for students
            in participating institutions, along with district-level
            facilitation mechanisms for self-employment and enterprise
            development.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-700 sm:text-base">
            The real value of EDP is not just receiving a certificate. It is
            learning how to evaluate an opportunity, understand the numbers,
            plan carefully, and make better business decisions before and
            after starting an enterprise.
          </p>
        </section>

      </div>
    </main>
  );
}
