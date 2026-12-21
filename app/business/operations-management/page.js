
import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  BarChart3,
  Boxes,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  Factory,
  Gauge,
  Layers3,
  Package,
  PackageCheck,
  RefreshCw,
  Settings2,
  ShieldCheck,
  ShoppingCart,
  Target,
  Truck,
  Users,
  Workflow,
  Zap,
  AlertTriangle,
  ClipboardCheck,
  TrendingUp,
  Lightbulb,
  Wrench,
  Recycle,
  Search,
  Building2,
  Scale,
  ClipboardList,
  Cog,CalendarClock,
Trash2,
} from "lucide-react";

export const metadata = {
  title: "Operations Management: How Businesses Run Efficiently | PriceTag HUB",
  description:
    "Understand operations management, production, inventory, quality, capacity planning, productivity and process improvement through practical business examples.",
  alternates: {
    canonical: "https://www.pricetag.co.in/business/operations-management",
  },
};

const sections = [
  { id: "understanding-operations", title: "Understanding Operations Management" },
  { id: "resources-to-results", title: "How Resources Become Results" },
  { id: "core-decisions", title: "The Four Core Decisions" },
  { id: "production-process", title: "Production and Process Management" },
  { id: "capacity-planning", title: "Capacity and Resource Planning" },
  { id: "inventory-management", title: "Inventory Management" },
  { id: "quality-management", title: "Quality Management" },
  { id: "productivity", title: "Productivity and Efficiency" },
  { id: "lean-management", title: "Lean Management" },
  { id: "operations-strategy", title: "Operations Strategy" },
  { id: "business-reality", title: "Operations in Real Business Situations" },
];

function SectionHeading({ number, eyebrow, title, description }) {
  return (
    <div className="mb-7">
      {number && (
        <div className="mb-3 flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-sm font-bold text-blue-700">
            {number}
          </span>
          {eyebrow && (
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              {eyebrow}
            </span>
          )}
        </div>
      )}
      <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-3xl">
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

function RealityNote({ children }) {
  return (
    <div className="my-6 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
      <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
      <div className="text-sm leading-7 text-amber-950">{children}</div>
    </div>
  );
}

function InfoCard({ icon: Icon, title, children, color = "blue" }) {
  const colors = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    purple: "bg-purple-50 text-purple-700 border-purple-100",
    green: "bg-emerald-50 text-emerald-700 border-emerald-100",
    orange: "bg-orange-50 text-orange-700 border-orange-100",
    cyan: "bg-cyan-50 text-cyan-700 border-cyan-100",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl border ${colors[color]}`}>
        <Icon size={22} />
      </div>
      <h3 className="mb-2 text-lg font-bold text-slate-900">{title}</h3>
      <div className="text-sm leading-7 text-slate-600">{children}</div>
    </div>
  );
}

function FlowCard({ icon: Icon, title, description, color }) {
  const colors = {
    blue: "bg-blue-100 text-blue-700",
    purple: "bg-purple-100 text-purple-700",
    orange: "bg-orange-100 text-orange-700",
    green: "bg-emerald-100 text-emerald-700",
  };

  return (
    <div className="flex min-w-0 flex-1 flex-col items-center rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm">
      <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl ${colors[color]}`}>
        <Icon size={23} />
      </div>
      <h3 className="font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-xs leading-5 text-slate-500">{description}</p>
    </div>
  );
}

function ProcessDiagram() {
  return (
    <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-5 sm:p-7">
      <div className="mb-6 text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
          The Operations Cycle
        </span>
        <h3 className="mt-2 text-xl font-bold text-slate-900">
          From Resources to Customer Value
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
        <FlowCard
          icon={Package}
          title="Inputs"
          description="People, materials, money and information"
          color="blue"
        />
        <FlowCard
          icon={Settings2}
          title="Processes"
          description="Activities that transform resources"
          color="purple"
        />
        <FlowCard
          icon={PackageCheck}
          title="Outputs"
          description="Products and services delivered"
          color="orange"
        />
        <FlowCard
          icon={Users}
          title="Customer Value"
          description="Useful outcomes and satisfaction"
          color="green"
        />
      </div>

      <div className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-white/80 p-3 text-center text-sm font-bold text-blue-800">
        <RefreshCw size={17} />
        Feedback improves the next operating cycle
      </div>
    </div>
  );
}

function DecisionCard({ icon: Icon, title, question, result, color }) {
  const colors = {
    blue: "from-blue-50 to-white border-blue-200 text-blue-700",
    purple: "from-purple-50 to-white border-purple-200 text-purple-700",
    orange: "from-orange-50 to-white border-orange-200 text-orange-700",
    green: "from-emerald-50 to-white border-emerald-200 text-emerald-700",
  };

  return (
    <div className={`rounded-2xl border bg-gradient-to-br p-5 ${colors[color]}`}>
      <Icon size={25} />
      <h3 className="mt-3 text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{question}</p>
      <div className="mt-4 border-t border-slate-200 pt-3 text-sm font-bold text-slate-800">
        {result}
      </div>
    </div>
  );
}

export default function OperationsManagementPage() {
  return (
    <main className="w-full overflow-hidden bg-white text-slate-800">
      <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-5 sm:px-6 lg:px-8">

        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-100 px-5 py-9 sm:px-9 sm:py-12 lg:px-12">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-indigo-200/30 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-800">
                <Building2 size={15} />
                BUSINESS & MANAGEMENT
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-[1.15] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.5rem]">
                Operations <span className="text-blue-700">Management</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                How do businesses turn limited resources into reliable products
                and services? Operations Management explains the decisions
                behind production, delivery, quality, inventory and everyday
                business efficiency.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#understanding-operations"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800"
                >
                  Understand the Concept
                  <ArrowRight size={17} />
                </a>
                <a
                  href="#business-reality"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-white"
                >
                  See Real Business Situations
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-xs font-bold text-slate-600">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-600" />
                  Practical explanations
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-600" />
                  Real-world decisions
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-600" />
                  Business applications
                </span>
              </div>
            </div>

            {/* HERO ICONIC DIAGRAM */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-white bg-white/85 p-5 shadow-xl shadow-blue-900/5 backdrop-blur sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                      Business Operations
                    </p>
                    <h2 className="mt-1 text-lg font-bold text-slate-900">
                      One Connected System
                    </h2>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Factory size={24} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-blue-50 p-4">
                    <Package size={23} className="text-blue-700" />
                    <p className="mt-3 text-sm font-bold text-slate-900">Resources</p>
                    <p className="mt-1 text-xs text-slate-500">What the business has</p>
                  </div>
                  <div className="rounded-2xl bg-purple-50 p-4">
                    <Workflow size={23} className="text-purple-700" />
                    <p className="mt-3 text-sm font-bold text-slate-900">Processes</p>
                    <p className="mt-1 text-xs text-slate-500">How work gets done</p>
                  </div>
                  <div className="rounded-2xl bg-orange-50 p-4">
                    <ShieldCheck size={23} className="text-orange-700" />
                    <p className="mt-3 text-sm font-bold text-slate-900">Quality</p>
                    <p className="mt-1 text-xs text-slate-500">What customers receive</p>
                  </div>
                  <div className="rounded-2xl bg-emerald-50 p-4">
                    <TrendingUp size={23} className="text-emerald-700" />
                    <p className="mt-3 text-sm font-bold text-slate-900">Efficiency</p>
                    <p className="mt-1 text-xs text-slate-500">How well resources perform</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-center text-sm font-bold text-white">
                  <Target size={18} className="text-blue-300" />
                  Delivering Customer Value
                </div>
              </div>
              <div className="absolute -bottom-4 -right-2 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-white bg-blue-700 text-white shadow-lg">
                <Gauge size={25} />
              </div>
            </div>
          </div>
        </section>

        {/* ON-PAGE LEARNING GUIDE - HIDDEN ON MOBILE */}
        <section className="mt-8 hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 md:block lg:p-7">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <ClipboardList size={21} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                What You Will Understand
              </h2>
              <p className="text-sm text-slate-500">
                Use this guide to explore the important parts of the topic.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:grid-cols-3">
            {sections.map((section, index) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="group flex items-center gap-3 text-sm text-slate-600 transition hover:text-blue-700"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-bold text-blue-700 shadow-sm group-hover:bg-blue-100">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{section.title}</span>
                <ArrowRight size={14} className="ml-auto shrink-0 opacity-0 transition group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </section>

        {/* INTRODUCTION */}
        <section id="understanding-operations" className="scroll-mt-8 mt-16">
          <SectionHeading
            number="01"
            eyebrow="The Basic Idea"
            title="Understanding Operations Management"
            description="Every business needs a way to convert what it has into something customers actually want. Operations Management is concerned with making that conversion work."
          />

          <p className="mb-5 text-base leading-8 text-slate-700">
            Imagine a restaurant receiving fifty orders during the lunch rush.
            It has ingredients, kitchen staff, cooking equipment and delivery
            workers. But having these resources does not automatically guarantee
            that customers will receive the correct meals on time.
          </p>

          <p className="mb-5 text-base leading-8 text-slate-700">
            Someone must decide how orders are arranged, which meals are prepared
            first, how ingredients are used, who handles each task and how
            mistakes are identified. These connected decisions are part of
            Operations Management.
          </p>

          <div className="rounded-2xl border-l-4 border-blue-600 bg-blue-50 p-5 sm:p-6">
            <p className="text-lg font-bold leading-8 text-slate-900">
              Operations Management is the process of designing, organizing and
              improving the activities through which an organization produces
              goods or delivers services.
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Its purpose is to make business operations dependable, productive
              and capable of meeting customer expectations.
            </p>
          </div>

          <p className="mt-6 text-base leading-8 text-slate-700">
            It applies to more than factories. A hospital manages patient
            services, a bank processes transactions, an online retailer fulfils
            orders, and a transport company coordinates vehicles and routes.
            Their outputs differ, but all depend on well-managed operations.
          </p>

          <RealityNote>
            A business can have excellent marketing and strong customer demand
            but still disappoint customers if its operations cannot deliver.
            Selling something and reliably delivering it are two different
            challenges.
          </RealityNote>
        </section>

        {/* RESOURCE TO RESULTS */}
        <section id="resources-to-results" className="scroll-mt-8 mt-20">
          <SectionHeading
            number="02"
            eyebrow="How the System Works"
            title="How Resources Become Results"
            description="Operations connect business resources with the final product or service. Understanding this connection makes the rest of the subject easier."
          />

          <ProcessDiagram />

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <InfoCard icon={Package} title="Inputs" color="blue">
              Materials, employees, equipment, money, energy and information
              that an organization uses.
            </InfoCard>
            <InfoCard icon={Settings2} title="Transformation" color="purple">
              The activities that change or organize inputs into a useful form.
            </InfoCard>
            <InfoCard icon={Truck} title="Outputs" color="orange">
              Finished goods or completed services made available to customers.
            </InfoCard>
            <InfoCard icon={Users} title="Feedback" color="green">
              Customer responses, performance results and problems that help
              improve future operations.
            </InfoCard>
          </div>

          <h3 className="mt-9 text-xl font-bold text-slate-900">
            A Simple Example: A Bakery
          </h3>

          <p className="mt-3 text-base leading-8 text-slate-700">
            Flour, sugar, employees and ovens are inputs. Mixing, baking and
            packaging are transformation activities. The finished bread is the
            output. Customer feedback about taste, freshness and availability
            helps the bakery improve its next production cycle.
          </p>

          <p className="mt-4 text-base leading-8 text-slate-700">
            Notice that the bakery does not create value merely by purchasing
            ingredients. Value emerges when its resources are converted into
            something useful that customers are willing to buy.
          </p>
        </section>

        {/* FOUR CORE DECISIONS */}
        <section id="core-decisions" className="scroll-mt-8 mt-20">
          <SectionHeading
            number="03"
            eyebrow="Managerial Decisions"
            title="The Four Core Decisions of Operations Management"
            description="An operations manager repeatedly faces four connected questions. These decisions influence cost, customer experience and business reliability."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <DecisionCard
              icon={ClipboardList}
              title="What Should Be Produced?"
              question="Which products or services should the business provide, and what requirements must they meet?"
              result="Product and service decisions"
              color="blue"
            />
            <DecisionCard
              icon={Workflow}
              title="How Should Work Be Done?"
              question="Which processes, technology, equipment and work methods should be used?"
              result="Process and technology decisions"
              color="purple"
            />
            <DecisionCard
              icon={CalendarClock}
              title="When and How Much?"
              question="How much work should be completed, when should it happen and what resources are required?"
              result="Capacity and scheduling decisions"
              color="orange"
            />
            <DecisionCard
              icon={ShieldCheck}
              title="How Will Results Be Controlled?"
              question="How can the business identify errors, maintain standards and improve performance?"
              result="Quality and improvement decisions"
              color="green"
            />
          </div>

          <RealityNote>
            These decisions cannot be made independently. Increasing production
            without checking available workers, materials and equipment may
            create delays rather than additional sales.
          </RealityNote>
        </section>

        {/* PRODUCTION AND PROCESS */}
        <section id="production-process" className="scroll-mt-8 mt-20">
          <SectionHeading
            number="04"
            eyebrow="Work Design"
            title="Production and Process Management"
            description="A process is the sequence of activities through which work moves. Production management focuses on organizing these activities to create goods."
          />

          <p className="text-base leading-8 text-slate-700">
            Consider a furniture manufacturer. Raw wood cannot become a finished
            table in one step. It must be measured, cut, shaped, assembled,
            polished and inspected. Each activity depends on the quality and
            timing of the previous one.
          </p>

          <div className="my-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
            <h3 className="mb-5 text-lg font-bold text-slate-900">
              Example: Furniture Production Process
            </h3>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                ["01", "Material Preparation", "Wood is selected and measured."],
                ["02", "Cutting and Shaping", "Components are created."],
                ["03", "Assembly", "Individual parts are joined."],
                ["04", "Finishing", "Surface treatment is applied."],
                ["05", "Inspection", "The finished table is checked."],
                ["06", "Packaging", "The product is prepared for delivery."],
              ].map(([number, title, description]) => (
                <div key={number} className="rounded-xl bg-slate-50 p-4">
                  <span className="text-xs font-bold text-blue-700">{number}</span>
                  <h4 className="mt-2 font-bold text-slate-900">{title}</h4>
                  <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-base leading-8 text-slate-700">
            Process management also applies to services. In a clinic, a patient
            may register, wait for consultation, undergo tests, receive
            treatment and complete billing. Poorly arranged steps can create
            unnecessary waiting even when the clinic has enough doctors.
          </p>

          <h3 className="mt-7 text-xl font-bold text-slate-900">
            Why Process Design Matters
          </h3>

          <ul className="mt-4 space-y-3 text-base leading-7 text-slate-700">
            <li className="flex gap-3">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
              Reduces unnecessary movement and repeated work.
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
              Makes responsibilities and work sequences clearer.
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
              Helps identify delays and process bottlenecks.
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
              Makes output more consistent.
            </li>
          </ul>
        </section>

        {/* CAPACITY */}
        <section id="capacity-planning" className="scroll-mt-8 mt-20">
          <SectionHeading
            number="05"
            eyebrow="Resource Availability"
            title="Capacity and Resource Planning"
            description="Capacity describes how much work an organization can handle within a given period under specified conditions."
          />

          <p className="text-base leading-8 text-slate-700">
            Suppose a restaurant can prepare approximately 100 meals during
            its busiest hour with its existing kitchen, staff and equipment.
            If 160 orders arrive in that hour, the restaurant has a capacity
            problem. More customer demand does not automatically create more
            operating capacity.
          </p>

          <div className="my-7 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Gauge} title="Available Capacity" color="blue">
              The amount of work that existing resources can handle within a
              period.
            </InfoCard>
            <InfoCard icon={TrendingUp} title="Required Capacity" color="purple">
              The amount of work expected or needed to meet demand.
            </InfoCard>
          </div>

          <h3 className="text-xl font-bold text-slate-900">
            What Happens When Capacity Is Mismanaged?
          </h3>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
              <div className="flex items-center gap-2 text-red-700">
                <AlertTriangle size={21} />
                <h4 className="font-bold">Insufficient Capacity</h4>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                Long waiting times, missed orders, overworked employees and
                lost sales may occur when demand exceeds what the business can
                handle.
              </p>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <div className="flex items-center gap-2 text-amber-700">
                <Scale size={21} />
                <h4 className="font-bold">Excess Capacity</h4>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                Unused equipment, idle employees and unnecessary operating
                expenses can occur when resources are much greater than demand.
              </p>
            </div>
          </div>

          <RealityNote>
            A larger factory is not automatically a better factory. If demand
            is unpredictable or sales remain low, expanding capacity can
            increase fixed costs without increasing revenue.
          </RealityNote>
        </section>

        {/* INVENTORY */}
        <section id="inventory-management" className="scroll-mt-8 mt-20">
          <SectionHeading
            number="06"
            eyebrow="Material Availability"
            title="Inventory Management"
            description="Inventory management ensures that the right materials and products are available when needed without tying up excessive money in stock."
          />

          <p className="text-base leading-8 text-slate-700">
            A business needs stock to fulfil demand. However, keeping too much
            stock creates storage costs, blocks working capital and increases
            the risk of damage or expiry. Keeping too little stock can cause
            production interruptions and missed customer orders.
          </p>

          <div className="my-7 grid gap-4 sm:grid-cols-3">
            <InfoCard icon={Package} title="Raw Materials" color="blue">
              Materials purchased for use in production, such as fabric, flour
              or steel.
            </InfoCard>
            <InfoCard icon={Cog} title="Work in Progress" color="purple">
              Items that have entered production but are not yet complete.
            </InfoCard>
            <InfoCard icon={Boxes} title="Finished Goods" color="green">
              Completed products waiting for sale or delivery.
            </InfoCard>
          </div>

          <h3 className="text-xl font-bold text-slate-900">
            The Inventory Balancing Problem
          </h3>

          <div className="my-5 overflow-hidden rounded-2xl border border-slate-200">
            <div className="grid sm:grid-cols-2">
              <div className="bg-orange-50 p-5">
                <h4 className="font-bold text-orange-800">Too Much Stock</h4>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                  <li>• Money remains tied up in inventory.</li>
                  <li>• Storage and handling costs increase.</li>
                  <li>• Products may expire or become outdated.</li>
                </ul>
              </div>
              <div className="bg-blue-50 p-5">
                <h4 className="font-bold text-blue-800">Too Little Stock</h4>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                  <li>• Orders may not be fulfilled.</li>
                  <li>• Production can stop unexpectedly.</li>
                  <li>• Customers may choose competitors.</li>
                </ul>
              </div>
            </div>
          </div>

          <p className="text-base leading-8 text-slate-700">
            Businesses use demand forecasts, stock monitoring, reorder points
            and supplier coordination to maintain suitable inventory levels.
            The objective is not to eliminate stock but to manage it intelligently.
          </p>
        </section>

        {/* QUALITY */}
        <section id="quality-management" className="scroll-mt-8 mt-20">
          <SectionHeading
            number="07"
            eyebrow="Customer Expectations"
            title="Quality Management"
            description="Quality management ensures that products and services consistently meet defined requirements and customer expectations."
          />

          <p className="text-base leading-8 text-slate-700">
            Imagine ordering a laptop online. The package arrives on time, but
            the screen is damaged. Delivery performance was good, yet the overall
            customer experience was poor. This shows why speed alone cannot
            represent operational success.
          </p>

          <div className="my-7 grid gap-4 sm:grid-cols-3">
            <InfoCard icon={ClipboardCheck} title="Quality Standards" color="blue">
              Define what an acceptable product or service should deliver.
            </InfoCard>
            <InfoCard icon={Search} title="Inspection" color="purple">
              Identify defects and deviations before they reach customers.
            </InfoCard>
            <InfoCard icon={RefreshCw} title="Improvement" color="green">
              Investigate recurring problems and improve the process that
              causes them.
            </InfoCard>
          </div>

          <h3 className="text-xl font-bold text-slate-900">
            Prevention Is Often Better Than Correction
          </h3>

          <p className="mt-3 text-base leading-8 text-slate-700">
            If a food manufacturer repeatedly finds incorrect packaging, it
            should not depend only on checking every finished packet. It should
            also investigate machine settings, packaging materials, employee
            training and the process responsible for the error.
          </p>

          <p className="mt-4 text-base leading-8 text-slate-700">
            Quality management therefore involves both detecting problems and
            preventing them from happening again. Approaches such as Total
            Quality Management (TQM) and continuous improvement help
            organizations build quality into everyday work.
          </p>
        </section>

        {/* PRODUCTIVITY */}
        <section id="productivity" className="scroll-mt-8 mt-20">
          <SectionHeading
            number="08"
            eyebrow="Performance"
            title="Productivity and Operational Efficiency"
            description="Businesses must understand not only how much they produce, but also how effectively they use the resources required to produce it."
          />

          <p className="text-base leading-8 text-slate-700">
            Productivity compares the output produced with the resources used.
            Efficiency is concerned with avoiding unnecessary resource
            consumption, delays and waste while completing work.
          </p>

          <div className="my-7 rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <BarChart3 size={23} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Understanding Productivity
              </h3>
            </div>
            <div className="my-5 rounded-xl bg-white p-5 text-center shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                General Productivity Relationship
              </p>
              <p className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl">
                Productivity =
                <span className="text-blue-700"> Output ÷ Input</span>
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Output measures what is produced; input represents the resources
                used to produce it.
              </p>
            </div>
            <p className="text-sm leading-7 text-slate-600">
              This is a general productivity relationship. In practice, the
              relevant inputs and outputs depend on the operation being measured.
            </p>
          </div>

          <h3 className="text-xl font-bold text-slate-900">
            Example: Two Production Teams
          </h3>

          <p className="mt-3 text-base leading-8 text-slate-700">
            Team A produces 100 units using 10 labour hours. Team B produces
            120 units using the same 10 labour hours. If both teams produce
            acceptable-quality products under comparable conditions, Team B
            achieves higher labour productivity.
          </p>

          <div className="my-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-5">
              <p className="text-sm font-bold text-slate-500">TEAM A</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">10</p>
              <p className="text-sm text-slate-500">Units per labour hour</p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
              <p className="text-sm font-bold text-blue-700">TEAM B</p>
              <p className="mt-2 text-3xl font-bold text-blue-800">12</p>
              <p className="text-sm text-slate-600">Units per labour hour</p>
            </div>
          </div>

          <RealityNote>
            Producing more is not always better. If output increases because
            employees are rushed and product defects rise, the apparent
            productivity improvement may damage the business in the long run.
          </RealityNote>
        </section>

        {/* LEAN */}
        <section id="lean-management" className="scroll-mt-8 mt-20">
          <SectionHeading
            number="09"
            eyebrow="Process Improvement"
            title="Lean Management and Waste Reduction"
            description="Lean management focuses on creating customer value while reducing activities that consume resources without adding meaningful value."
          />

          <p className="text-base leading-8 text-slate-700">
            Consider a warehouse where employees repeatedly walk across the
            building to collect frequently ordered products. The business is
            paying for working time, but part of that time is consumed by
            unnecessary movement.
          </p>

          <p className="mt-4 text-base leading-8 text-slate-700">
            Lean thinking examines such activities and asks whether they are
            necessary from the customer's perspective. The objective is to
            improve the way work flows rather than simply asking employees to
            work faster.
          </p>

          <div className="my-7 grid gap-4 sm:grid-cols-2">
            <InfoCard icon={Trash2} title="Activities That Create Waste" color="orange">
              Unnecessary movement, excessive waiting, overproduction,
              avoidable transport, excess inventory, defects and unnecessary
              processing.
            </InfoCard>
            <InfoCard icon={Recycle} title="Activities That Create Value" color="green">
              Actions that help deliver what customers need, such as correct
              manufacturing, useful service, accurate order preparation and
              reliable delivery.
            </InfoCard>
          </div>

          <h3 className="text-xl font-bold text-slate-900">
            A Practical Improvement
          </h3>

          <p className="mt-3 text-base leading-8 text-slate-700">
            A warehouse can rearrange its storage layout so frequently ordered
            items are closer to the packing area. This reduces unnecessary
            walking, saves time and may improve order processing without
            purchasing expensive machinery.
          </p>

          <p className="mt-4 text-base leading-8 text-slate-700">
            Methods such as 5S, Kaizen and Just-in-Time are associated with
            lean operations. Their successful use depends on the type of
            business, its suppliers and the reliability of its processes.
          </p>
        </section>

        {/* STRATEGY */}
        <section id="operations-strategy" className="scroll-mt-8 mt-20">
          <SectionHeading
            number="10"
            eyebrow="Long-Term Direction"
            title="Operations Strategy"
            description="Operations strategy connects everyday operating decisions with the organization's broader competitive direction."
          />

          <p className="text-base leading-8 text-slate-700">
            A business cannot optimize every operating objective equally.
            Some compete through low prices, others through product quality,
            dependable delivery, customization or speed. Operations must
            support whichever priorities matter most to the business.
          </p>

          <div className="my-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard icon={CircleDollarSign} title="Cost" color="blue">
              Deliver products or services while controlling operating expenses.
            </InfoCard>
            <InfoCard icon={ShieldCheck} title="Quality" color="green">
              Maintain reliable standards and meet customer requirements.
            </InfoCard>
            <InfoCard icon={Clock3} title="Speed" color="orange">
              Complete orders and services quickly.
            </InfoCard>
            <InfoCard icon={CheckCircle2} title="Dependability" color="purple">
              Deliver what was promised when it was promised.
            </InfoCard>
            <InfoCard icon={Wrench} title="Flexibility" color="cyan">
              Adjust to changing demand, product requirements or customer needs.
            </InfoCard>
            <InfoCard icon={Zap} title="Innovation" color="blue">
              Improve operating methods and introduce useful new processes.
            </InfoCard>
          </div>

          <h3 className="text-xl font-bold text-slate-900">
            Why Strategic Alignment Matters
          </h3>

          <p className="mt-3 text-base leading-8 text-slate-700">
            Imagine a business that promises same-day delivery. Its operations
            must support rapid order processing, available inventory, reliable
            transport and accurate coordination. A low-cost process that
            repeatedly delays deliveries would conflict with its market promise.
          </p>

          <p className="mt-4 text-base leading-8 text-slate-700">
            Operations strategy ensures that the company's operating system
            supports the experience it wants customers to receive.
          </p>
        </section>

        {/* REAL WORLD BUSINESS SITUATIONS */}
        <section id="business-reality" className="scroll-mt-8 mt-20">
          <SectionHeading
            number="11"
            eyebrow="Business Reality"
            title="Operations Management in Real Business Situations"
            description="The value of operations management becomes clearer when we examine the decisions businesses must make when something goes wrong."
          />

          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <ShoppingCart size={22} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  Situation 1: An Online Store Receives Too Many Orders
                </h3>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                A promotional campaign increases orders beyond the warehouse's
                normal processing capacity. Customers begin experiencing delays.
              </p>
              <div className="mt-4 rounded-xl bg-blue-50 p-4">
                <p className="text-sm font-bold text-blue-800">Operations Response</p>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Review order-processing capacity, allocate additional staff,
                  check inventory availability, prioritize pending orders and
                  coordinate delivery partners.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <Factory size={22} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  Situation 2: A Factory Faces Repeated Production Delays
                </h3>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                A factory has enough employees, but production regularly stops
                because a particular machine is unavailable.
              </p>
              <div className="mt-4 rounded-xl bg-purple-50 p-4">
                <p className="text-sm font-bold text-purple-800">Operations Response</p>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Identify the bottleneck, investigate equipment failures,
                  schedule preventive maintenance and assess alternative
                  production arrangements.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                  <Package size={22} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  Situation 3: A Retailer Has Unsold Products
                </h3>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                A retailer purchases large quantities of a product based on
                expected demand. Actual sales remain much lower than anticipated.
              </p>
              <div className="mt-4 rounded-xl bg-orange-50 p-4">
                <p className="text-sm font-bold text-orange-800">Operations Response</p>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Improve demand forecasting, monitor sales patterns, adjust
                  purchasing decisions and coordinate inventory replenishment.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <ShieldCheck size={22} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  Situation 4: Customer Complaints Are Increasing
                </h3>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                A food business receives complaints about inconsistent product
                quality across different branches.
              </p>
              <div className="mt-4 rounded-xl bg-emerald-50 p-4">
                <p className="text-sm font-bold text-emerald-800">Operations Response</p>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Examine preparation procedures, ingredient consistency,
                  employee training, equipment conditions and quality checks
                  across branches.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
            <h3 className="text-xl font-bold text-slate-900">
              An Important Reality About Business Operations
            </h3>
            <p className="mt-3 text-base leading-8 text-slate-700">
              Many operational problems are connected. A delay in purchasing
              materials can interrupt production. Interrupted production can
              delay delivery. Delayed delivery can reduce customer satisfaction.
              The visible complaint may be at the end of the process, while the
              actual cause exists much earlier.
            </p>
            <p className="mt-3 text-base leading-8 text-slate-700">
              Effective operations management looks beyond the immediate
              symptom and investigates the complete system. Fixing the wrong
              part of the process may temporarily hide a problem without
              preventing it from happening again.
            </p>
          </div>
        </section>

        {/* FINAL VISUALIZATION */}
        <section className="mt-20">
          <SectionHeading
            number="12"
            eyebrow="Apply Your Understanding"
            title="Visualization: You Are Managing a Business"
            description="Imagine that you manage a small company receiving more customer orders than usual. How would you keep the business running without compromising delivery or quality?"
          />

          <div className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
            <div className="border-b border-blue-200 bg-white/70 p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    Your Business Scenario
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
                    A Sudden Increase in Customer Orders
                  </h3>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-700 text-white">
                  <Building2 size={25} />
                </div>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                Orders are increasing, employees are busy and available stock
                is becoming limited. Your decisions will determine whether the
                company can fulfil its promises.
              </p>
            </div>

            <div className="grid gap-3 p-5 sm:grid-cols-2 sm:p-7">
              <div className="rounded-2xl border border-white bg-white p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Package size={21} />
                  </div>
                  <h4 className="font-bold text-slate-900">Check Inventory</h4>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Identify which materials and products are available and which
                  need replenishment.
                </p>
              </div>

              <div className="rounded-2xl border border-white bg-white p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                    <Users size={21} />
                  </div>
                  <h4 className="font-bold text-slate-900">Organize Resources</h4>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Review employee availability, equipment and workload before
                  assigning additional work.
                </p>
              </div>

              <div className="rounded-2xl border border-white bg-white p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                    <Workflow size={21} />
                  </div>
                  <h4 className="font-bold text-slate-900">Improve Workflows</h4>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Identify delays, remove unnecessary steps and coordinate
                  activities more effectively.
                </p>
              </div>

              <div className="rounded-2xl border border-white bg-white p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <ShieldCheck size={21} />
                  </div>
                  <h4 className="font-bold text-slate-900">Protect Quality</h4>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Make sure increased production does not create defects or
                  disappointing customer experiences.
                </p>
              </div>
            </div>

            <div className="mx-5 mb-5 rounded-2xl bg-slate-900 p-5 text-white sm:mx-7 sm:mb-7 sm:p-7">
              <div className="flex items-center gap-3">
                <Target size={23} className="text-blue-300" />
                <h4 className="text-lg font-bold">The Desired Outcome</h4>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["Reliable", "Delivery"],
                  ["Controlled", "Costs"],
                  ["Consistent", "Quality"],
                  ["Satisfied", "Customers"],
                ].map(([first, second]) => (
                  <div key={second} className="rounded-xl bg-white/10 p-3 text-center">
                    <p className="text-sm font-bold text-blue-300">{first}</p>
                    <p className="mt-1 text-sm font-bold">{second}</p>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-300">
                This is the central purpose of Operations Management: ensuring
                that different business activities work together to deliver
                reliable results.
              </p>
            </div>
          </div>
        </section>

        {/* CONCLUSION */}
        <section className="mt-12 rounded-2xl border border-blue-100 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <Activity size={23} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              Bringing It All Together
            </h2>
          </div>
          <p className="mt-5 text-base leading-8 text-slate-700">
            Operations Management is not limited to controlling machines,
            supervising workers or maintaining stock. It is about coordinating
            the entire system that turns business resources into customer value.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-700">
            When processes, capacity, inventory, quality and business priorities
            work together, an organization becomes better equipped to handle
            demand, control costs and deliver dependable products and services.
          </p>
        </section>

        {/* RELATED TOPICS */}
        <section className="mt-12 border-t border-slate-200 pt-9">
          <h2 className="text-xl font-bold text-slate-900">
            Explore Related Areas of Business Management
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Continue exploring the wider management discipline.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/business/strategic-management"
              className="group rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
            >
              <h3 className="font-bold text-slate-900 group-hover:text-blue-700">
                Strategic Management
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                How organizations set direction and make long-term decisions.
              </p>
              <span className="mt-3 flex items-center gap-2 text-sm font-bold text-blue-700">
                Explore <ArrowRight size={15} />
              </span>
            </Link>

            <Link
              href="/business/management"
              className="group rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
            >
              <h3 className="font-bold text-slate-900 group-hover:text-blue-700">
                Management Fundamentals
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Understand how organizations coordinate people and resources.
              </p>
              <span className="mt-3 flex items-center gap-2 text-sm font-bold text-blue-700">
                Explore <ArrowRight size={15} />
              </span>
            </Link>

            <Link
              href="/business"
              className="group rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
            >
              <h3 className="font-bold text-slate-900 group-hover:text-blue-700">
                Business & Management
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Explore business concepts, functions and organizational ideas.
              </p>
              <span className="mt-3 flex items-center gap-2 text-sm font-bold text-blue-700">
                Explore <ArrowRight size={15} />
              </span>
            </Link>
          </div>
        </section>

      </div>
    </main>
  );
}
