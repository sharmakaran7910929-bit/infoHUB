import AdSlot from '../../../components/AdSlot'
import Link from "next/link";
import {
  Cloud,
  Laptop,
  Globe,
  Server,
  Database,
  ShieldCheck,
  Zap,
  ShoppingCart,
  Users,
  Image as ImageIcon,
  ArrowRight,
  Wifi,
  HardDrive,
  Building2,
  Monitor,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Gauge,
  Smartphone,
} from "lucide-react";

export const metadata = {
  title:
    "What Is Cloud Computing? Meaning, Examples and How It Works | PriceTag HUB",
  description:
    "Understand what cloud computing is, how it works, and how people and businesses use online computing resources. Explore practical examples, benefits, limitations and real-world applications.",
};

const learningGuide = [
  {
    title: "What Cloud Computing Actually Means",
    href: "#meaning",
    description: "Understand the basic idea.",
  },
  {
    title: "How Cloud Computing Works",
    href: "#how-it-works",
    description: "Follow a request from your device to the cloud.",
  },
  {
    title: "Real-World Examples",
    href: "#real-world-examples",
    description: "See where cloud computing is used.",
  },
  {
    title: "Why People And Businesses Use It",
    href: "#why-it-is-used",
    description: "Understand the practical value.",
  },
  {
    title: "What Cloud Computing Does Not Mean",
    href: "#reality",
    description: "Separate common assumptions from reality.",
  },
  {
    title: "A Practical Cloud Computing Scenario",
    href: "#visualization",
    description: "See how an online store uses the cloud.",
  },
];

const examples = [
  {
    icon: ImageIcon,
    title: "Storing Photos Online",
    description:
      "You upload photos from your phone. They are stored on remote systems, allowing you to access them from another device when you sign in.",
    example: "Personal photo storage",
    color: "blue",
  },
  {
    icon: ShoppingCart,
    title: "Running An Online Store",
    description:
      "A shopping website uses computing resources to display products, process customer requests, manage orders and store information.",
    example: "E-commerce website",
    color: "violet",
  },
  {
    icon: Users,
    title: "Working With A Team",
    description:
      "Several people can work on shared documents, spreadsheets and projects without keeping separate copies on every computer.",
    example: "Online collaboration",
    color: "emerald",
  },
  {
    icon: Smartphone,
    title: "Using Apps Across Devices",
    description:
      "An application can keep account information and other data on remote systems, so you can continue using it from a different device.",
    example: "Connected applications",
    color: "amber",
  },
];

const reasons = [
  {
    icon: Gauge,
    title: "Resources When Needed",
    description:
      "A business can obtain computing capacity when it needs it instead of purchasing every resource in advance.",
  },
  {
    icon: Layers,
    title: "Room To Grow",
    description:
      "When usage increases, businesses can often increase their computing resources without building an entirely new infrastructure.",
  },
  {
    icon: Users,
    title: "Access From Different Places",
    description:
      "Authorized users can access applications and information from different locations through supported devices and networks.",
  },
  {
    icon: Zap,
    title: "Faster Deployment",
    description:
      "A team can provision servers, databases and other resources through a provider instead of setting up every physical component itself.",
  },
];

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div id={id} className="mb-7 scroll-mt-28">
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
          {eyebrow}
        </p>
      )}

      <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function CloudArchitectureDiagram() {
  return (
    <div className="relative mx-auto w-full max-w-[470px]">
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-300/20 blur-3xl" />

      <div className="relative rounded-3xl border border-white/80 bg-white/75 p-5 shadow-xl shadow-blue-900/10 backdrop-blur sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Cloud Computing
            </p>
            <p className="mt-1 text-sm font-bold text-slate-800">
              A Connected Computing System
            </p>
          </div>

          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
            <Cloud size={25} />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-3 text-center">
            <Laptop className="mx-auto text-blue-600" size={25} />
            <p className="mt-2 text-xs font-bold text-slate-800">Laptop</p>
            <p className="mt-1 text-[10px] text-slate-500">User Device</p>
          </div>

          <div className="rounded-2xl border border-violet-100 bg-violet-50 p-3 text-center">
            <Smartphone className="mx-auto text-violet-600" size={25} />
            <p className="mt-2 text-xs font-bold text-slate-800">Phone</p>
            <p className="mt-1 text-[10px] text-slate-500">User Device</p>
          </div>

          <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-3 text-center">
            <Monitor className="mx-auto text-emerald-600" size={25} />
            <p className="mt-2 text-xs font-bold text-slate-800">Computer</p>
            <p className="mt-1 text-[10px] text-slate-500">User Device</p>
          </div>
        </div>

        <div className="flex flex-col items-center py-3">
          <div className="h-5 w-px bg-blue-300" />
          <div className="flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2">
            <Globe size={15} className="text-blue-600" />
            <span className="text-xs font-bold text-blue-800">
              Internet / Network
            </span>
          </div>
          <div className="h-5 w-px bg-blue-300" />
          <ArrowRight className="rotate-90 text-blue-500" size={17} />
        </div>

        <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Cloud className="text-blue-700" size={23} />
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Cloud Provider
                </p>
                <p className="text-[10px] text-slate-500">
                  Remote Computing Infrastructure
                </p>
              </div>
            </div>
            <ShieldCheck className="text-emerald-600" size={21} />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-white bg-white/90 p-3 text-center">
              <Server className="mx-auto text-indigo-600" size={21} />
              <p className="mt-2 text-[10px] font-bold text-slate-700">
                Computing
              </p>
            </div>

            <div className="rounded-xl border border-white bg-white/90 p-3 text-center">
              <Database className="mx-auto text-blue-600" size={21} />
              <p className="mt-2 text-[10px] font-bold text-slate-700">
                Data
              </p>
            </div>

            <div className="rounded-xl border border-white bg-white/90 p-3 text-center">
              <HardDrive className="mx-auto text-violet-600" size={21} />
              <p className="mt-2 text-[10px] font-bold text-slate-700">
                Storage
              </p>
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-xs leading-5 text-slate-500">
          Your device sends requests. Remote systems provide the resources
          needed to respond.
        </p>
      </div>
    </div>
  );
}

function ExampleCard({ item }) {
  const Icon = item.icon;

  const styles = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    violet: "bg-violet-50 text-violet-700 border-violet-100",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-lg hover:shadow-slate-900/5">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl border ${styles[item.color]}`}
      >
        <Icon size={22} />
      </div>

      <h3 className="text-base font-bold text-slate-900">
        {item.title}
      </h3>

      <p className="mt-2 text-sm leading-7 text-slate-600">
        {item.description}
      </p>

      <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-bold text-slate-500">
        {item.example}
      </p>
    </div>
  );
}

export default function WhatIsCloudComputingPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-24">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-blue-700 shadow-sm">
              <Cloud size={15} />
              Cloud Computing Fundamentals
            </div>

            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.5rem]">
              What Is{" "}
              <span className="text-blue-600">Cloud Computing?</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              You save photos online, use applications through a browser,
              or manage a business website. But where does the actual
              computing happen? Cloud computing explains how digital
              services can use resources located beyond your own device.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#meaning"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
              >
                Understand The Concept
                <ArrowRight size={16} />
              </a>

              <a
                href="#real-world-examples"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white/80 px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-white"
              >
                See Real Examples
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-slate-500">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-emerald-600" />
                Beginner Friendly
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-emerald-600" />
                Practical Examples
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-emerald-600" />
                Real-World Context
              </span>
            </div>
          </div>

          <div className="relative">
            <CloudArchitectureDiagram />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_270px] lg:gap-14">
          {/* Article */}
          <article className="min-w-0 space-y-16">
            {/* Meaning */}
            <section>
              <SectionHeading
                id="meaning"
                eyebrow="Start With The Basic Idea"
                title="What Cloud Computing Actually Means"
                description="Cloud computing is easier to understand when you stop thinking about where a computer is located and focus on what resources you are using."
              />

              <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 sm:p-7">
                <p className="text-lg font-bold leading-8 text-slate-950 sm:text-xl">
                  Cloud computing means using computing resources over a
                  network instead of relying entirely on the hardware
                  available on your own device.
                </p>

                <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                  These resources can include processing power, storage,
                  databases, networking, software and other computing
                  services. They are provided by remote systems that you
                  access when needed, commonly through the internet.
                </p>
              </div>

              <p className="mt-6 text-sm leading-7 text-slate-600 sm:text-base">
                Think about your laptop. It has its own processor, memory
                and storage. Traditionally, most of the work and data
                would stay on that machine. With cloud computing, some
                of that work can happen on remote infrastructure, while
                your laptop acts as the device you use to access it.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="rounded-lg bg-slate-100 p-2 text-slate-700">
                      <Laptop size={21} />
                    </div>
                    <h3 className="font-bold text-slate-900">
                      Using Your Own Device
                    </h3>
                  </div>
                  <p className="text-sm leading-7 text-slate-600">
                    Your computer performs the work and stores information
                    using its own available hardware and installed software.
                  </p>
                </div>

                <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="rounded-lg bg-blue-100 p-2 text-blue-700">
                      <Cloud size={21} />
                    </div>
                    <h3 className="font-bold text-slate-900">
                      Using Cloud Resources
                    </h3>
                  </div>
                  <p className="text-sm leading-7 text-slate-600">
                    Remote systems provide selected computing resources.
                    Your device connects to them to use the service.
                  </p>
                </div>
              </div>
            </section>
<AdSlot />
            {/* How it works */}
            <section>
              <SectionHeading
                id="how-it-works"
                eyebrow="Behind The Service"
                title="How Cloud Computing Works"
                description="A cloud service may look like a simple website or application, but several systems can work together behind the scenes."
              />

              <div className="space-y-4">
                {[
                  {
                    number: "01",
                    icon: Laptop,
                    color: "bg-blue-100 text-blue-700",
                    title: "You Make A Request",
                    description:
                      "You open an application, upload a file, visit a website or request some information from your device.",
                  },
                  {
                    number: "02",
                    icon: Globe,
                    color: "bg-violet-100 text-violet-700",
                    title: "The Request Travels Through A Network",
                    description:
                      "Your device communicates with the service through the internet or another supported network connection.",
                  },
                  {
                    number: "03",
                    icon: Server,
                    color: "bg-cyan-100 text-cyan-700",
                    title: "Remote Systems Process The Request",
                    description:
                      "Servers and other infrastructure run the required application logic, access data or perform the requested computation.",
                  },
                  {
                    number: "04",
                    icon: Database,
                    color: "bg-emerald-100 text-emerald-700",
                    title: "The Service Returns A Response",
                    description:
                      "The result travels back to your device. Depending on the service, information may also be stored for later use.",
                  },
                ].map((step) => {
                  const Icon = step.icon;

                  return (
                    <div
                      key={step.number}
                      className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:gap-5 sm:p-5"
                    >
                      <div className="flex shrink-0 flex-col items-center gap-2">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-xl ${step.color}`}
                        >
                          <Icon size={23} />
                        </div>
                        <span className="text-[10px] font-bold tracking-wider text-slate-400">
                          {step.number}
                        </span>
                      </div>

                      <div className="min-w-0 pt-1">
                        <h3 className="font-bold text-slate-900">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-slate-600">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
                <div className="flex items-start gap-3">
                  <Wifi
                    className="mt-0.5 shrink-0 text-amber-700"
                    size={19}
                  />
                  <p className="text-sm leading-7 text-amber-900">
                    <strong className="font-bold">An Important Detail:</strong>{" "}
                    Cloud services generally need a network connection to
                    communicate with remote resources. If that connection
                    is unavailable, the service may become inaccessible or
                    some features may stop working.
                  </p>
                </div>
              </div>
            </section>

            {/* Examples */}
            <section>
              <SectionHeading
                id="real-world-examples"
                eyebrow="You Probably Use It Already"
                title="Real-World Examples Of Cloud Computing"
                description="Cloud computing is not limited to large technology companies. Many familiar digital activities depend on remote computing resources."
              />

              <div className="grid gap-4 sm:grid-cols-2">
                {examples.map((item) => (
                  <ExampleCard key={item.title} item={item} />
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-violet-100 bg-gradient-to-r from-violet-50 via-white to-blue-50 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-white p-3 text-violet-700 shadow-sm">
                    <Building2 size={23} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">
                      A Business Example
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Imagine a small business that sells products online.
                      Instead of purchasing and maintaining all the
                      infrastructure itself, it can use cloud services
                      for hosting its website, storing customer records
                      and running parts of its application.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Why used */}
            <section>
              <SectionHeading
                id="why-it-is-used"
                eyebrow="The Practical Value"
                title="Why People And Businesses Use Cloud Computing"
                description="The main attraction is not simply that computing happens online. It is that resources can be obtained and managed in a flexible way."
              />

              <div className="grid gap-4 sm:grid-cols-2">
                {reasons.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-slate-200 p-5"
                    >
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                        <Icon size={21} />
                      </div>

                      <h3 className="font-bold text-slate-900">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <p className="mt-5 text-sm leading-7 text-slate-600">
                For example, a website that normally receives a small
                number of visitors may experience a sudden increase in
                demand during a sale. Cloud infrastructure can allow
                its operators to increase resources when necessary,
                depending on the services and configuration they use.
              </p>
            </section>
<AdSlot />
            {/* Reality */}
            <section>
              <SectionHeading
                id="reality"
                eyebrow="Beyond The Marketing"
                title="What Cloud Computing Does Not Mean"
                description="Understanding the practical limitations is just as important as understanding the technology."
              />

              <div className="space-y-4">
                <div className="flex gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
                  <CheckCircle2
                    className="mt-0.5 shrink-0 text-emerald-700"
                    size={22}
                  />
                  <div>
                    <h3 className="font-bold text-slate-900">
                      The Cloud Still Runs On Physical Hardware
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-700">
                      Cloud services operate using real servers, storage
                      devices, networking equipment and data centres.
                      The word cloud describes how those resources are
                      delivered and accessed, not the disappearance of
                      physical computers.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
                  <AlertTriangle
                    className="mt-0.5 shrink-0 text-amber-700"
                    size={22}
                  />
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Cloud Computing Is Not Automatically Free
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-700">
                      Providers may charge for computing time, storage,
                      data transfer, software and other services.
                      Costs depend on usage, pricing plans and configuration.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 rounded-2xl border border-blue-200 bg-blue-50/60 p-5">
                  <ShieldCheck
                    className="mt-0.5 shrink-0 text-blue-700"
                    size={22}
                  />
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Security Is A Shared Responsibility
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-700">
                      A provider may protect its infrastructure, but
                      customers still need to manage access permissions,
                      application security, data handling and their own
                      configurations. The exact responsibilities depend
                      on the service being used.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 rounded-2xl border border-violet-200 bg-violet-50/60 p-5">
                  <Wifi
                    className="mt-0.5 shrink-0 text-violet-700"
                    size={22}
                  />
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Cloud Services Can Still Experience Downtime
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-700">
                      Network failures, software problems, configuration
                      mistakes and provider outages can interrupt access.
                      Cloud computing does not guarantee that every
                      service will always be available.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Further learning */}
            <section>
              <SectionHeading
                eyebrow="Explore The Technology Further"
                title="Where To Go Next"
                description="Cloud computing includes several connected concepts. These topics explain the different parts of the technology in more detail."
              />

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    title: "How Does Cloud Computing Work?",
                    description: "Explore the technical process in more detail.",
                    href: "/cloud/how-does-cloud-computing-work",
                  },
                  {
                    title: "Types Of Cloud Computing",
                    description: "Understand public, private and hybrid cloud.",
                    href: "/cloud/types-of-cloud-computing",
                  },
                  {
                    title: "Cloud Computing Services",
                    description: "Explore the services available through cloud platforms.",
                    href: "/cloud/cloud-computing-services",
                  },
                  {
                    title: "Cloud Service Providers",
                    description: "Learn about companies that provide cloud infrastructure.",
                    href: "/cloud/cloud-service-providers",
                  },
                  {
                    title: "Cloud Storage",
                    description: "Understand how data is stored remotely.",
                    href: "/cloud/cloud-storage",
                  },
                  {
                    title: "Cloud Computing Security",
                    description: "Explore security, protection and shared responsibilities.",
                    href: "/cloud/cloud-computing-security",
                  },
                ].map((topic) => (
                  <Link
                    key={topic.href}
                    href={topic.href}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50/50"
                  >
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700">
                        {topic.title}
                      </h3>
                      <p className="mt-1 text-xs leading-6 text-slate-500">
                        {topic.description}
                      </p>
                    </div>

                    <ArrowRight
                      size={17}
                      className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                    />
                  </Link>
                ))}
              </div>
            </section>

            {/* Final visualization */}
            <section
              id="visualization"
              className="scroll-mt-28"
            >
              <SectionHeading
                eyebrow="Put The Idea Into Practice"
                title="Imagine You Are Starting An Online Store"
                description="You want to sell products online, but you do not want to purchase and manage every server and storage device yourself. Here is how cloud computing can fit into that decision."
              />

              <div className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-5 text-white shadow-xl shadow-blue-950/10 sm:p-7">
                <div className="mb-6 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">
                      A Practical Scenario
                    </p>
                    <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                      Your Online Store
                    </h3>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
                    <ShoppingCart size={27} className="text-cyan-300" />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-400/20 text-blue-200">
                      <Globe size={22} />
                    </div>
                    <p className="text-sm font-bold">Customer Visits</p>
                    <p className="mt-2 text-xs leading-6 text-blue-100/80">
                      A customer opens your online store and views a product.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-400/20 text-violet-200">
                      <Server size={22} />
                    </div>
                    <p className="text-sm font-bold">Cloud Processes</p>
                    <p className="mt-2 text-xs leading-6 text-blue-100/80">
                      Remote computing resources run the application and
                      retrieve the required information.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/20 text-emerald-200">
                      <Database size={22} />
                    </div>
                    <p className="text-sm font-bold">Information Delivered</p>
                    <p className="mt-2 text-xs leading-6 text-blue-100/80">
                      Product details appear on the customer's screen.
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-4">
                  <p className="text-sm font-bold text-cyan-200">
                    The Business Decision
                  </p>
                  <p className="mt-2 text-sm leading-7 text-blue-50/90">
                    Instead of buying and maintaining all the computing
                    infrastructure yourself, you use selected cloud
                    resources and manage your store through them.
                    You remain responsible for your website, products,
                    customer experience and the parts of security and
                    operation assigned to you.
                  </p>
                </div>
              </div>
            </section>

            {/* Closing */}
            <section className="rounded-2xl border border-blue-100 bg-blue-50/70 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-950">
                The Main Idea To Remember
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-700 sm:text-base">
                Cloud computing allows people and businesses to use
                computing resources provided by remote infrastructure
                through a network. Instead of owning and managing every
                part of the system, they can access the resources they
                need as a service.
              </p>

              
            </section>
          </article>

          {/* On-page Learning Guide - hidden on mobile */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <div className="rounded-lg bg-blue-50 p-2 text-blue-700">
                  <Layers size={19} />
                </div>
                <h2 className="font-bold text-slate-900">
                  What You Will Understand
                </h2>
              </div>

              <p className="mb-5 text-xs leading-6 text-slate-500">
                Use this guide to jump directly to any part of the topic.
              </p>

              <nav className="space-y-1">
                {learningGuide.map((item, index) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="group block rounded-xl px-3 py-3 transition hover:bg-blue-50"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 text-xs font-bold text-blue-500">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div>
                        <p className="text-xs font-bold text-slate-800 group-hover:text-blue-700">
                          {item.title}
                        </p>
                        <p className="mt-1 text-[11px] leading-5 text-slate-500">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </a>
                ))}
              </nav>

            
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
