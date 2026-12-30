
import Link from "next/link";
import {
  Cloud,
  Server,
  Network,
  Database,
  ShieldCheck,
  Layers,
  Boxes,
  Globe,
  Code2,
  Workflow,
  GitBranch,
  Cpu,
  Gauge,
  Building2,
  LockKeyhole,
  CloudCog,
  ArrowRight,
  CheckCircle2,
  Smartphone,
  ShoppingCart,
  Users,
  HardDrive,
  Container,
  Scale,
  Zap,
  Monitor,
  BookOpen,
  Settings,
  ChartNoAxesCombined,
  Package,
  Route,
} from "lucide-react";

export const metadata = {
  title: "Cloud Computing: Concepts, Models, Infrastructure and Technology | PriceTag HUB",
  description:
    "Understand cloud computing, its services, deployment models, infrastructure, architecture, storage, security, Docker, Kubernetes and practical applications through clear explanations and real-world examples.",
};

const topicGroups = [
  {
    title: "Cloud Computing Fundamentals",
    description:
      "Start with the core idea of cloud computing and understand how cloud-based systems are used in everyday digital services.",
    icon: Cloud,
    color: "blue",
    topics: [
      {
        title: "What Is Cloud Computing?",
        href: "/cloud/what-is-cloud-computing",
        description:
          "Understand what cloud computing means and why computing resources can be accessed over the internet.",
        icon: Cloud,
      },
      {
        title: "How Does Cloud Computing Work?",
        href: "/cloud/how-cloud-computing-works",
        description:
          "Follow the journey between a user's device, the internet and remote computing infrastructure.",
        icon: Workflow,
      },
      {
        title: "Cloud Computing Examples",
        href: "/cloud/cloud-computing-examples",
        description:
          "Explore practical examples of cloud computing in personal use, business operations and digital products.",
        icon: Smartphone,
      },
      {
        title: "Cloud Computing Services",
        href: "/cloud/cloud-computing-services",
        description:
          "Learn what cloud providers deliver, from computing power and storage to databases and networking.",
        icon: Settings,
      },
      {
        title: "Cloud Service Providers",
        href: "/cloud/cloud-service-providers",
        description:
          "Understand the role of cloud providers and how organizations obtain cloud resources.",
        icon: Building2,
      },
    ],
  },
  {
    title: "Cloud Deployment Models",
    description:
      "Explore how cloud environments are organized, who can access them and how organizations choose an appropriate setup.",
    icon: Globe,
    color: "indigo",
    topics: [
      {
        title: "Types of Cloud Computing",
        href: "/cloud/types-of-cloud-computing",
        description:
          "Understand the major cloud deployment models and service models without confusing the two categories.",
        icon: Layers,
      },
      {
        title: "Public Cloud",
        href: "/cloud/public-cloud",
        description:
          "Learn how cloud infrastructure is provided to multiple customers through a shared provider environment.",
        icon: Globe,
      },
      {
        title: "Private Cloud",
        href: "/cloud/private-cloud",
        description:
          "Understand cloud infrastructure dedicated to a single organization and its control requirements.",
        icon: LockKeyhole,
      },
      {
        title: "Virtual Private Cloud (VPC)",
        href: "/cloud/virtual-private-cloud",
        description:
          "See how an isolated virtual network is created within a larger public cloud environment.",
        icon: Network,
      },
      {
        title: "Hybrid Cloud",
        href: "/cloud/hybrid-cloud",
        description:
          "Explore how an organization can connect private infrastructure with public cloud resources.",
        icon: CloudCog,
      },
      {
        title: "Public vs Private vs Hybrid Cloud",
        href: "/cloud/public-vs-private-vs-hybrid-cloud",
        description:
          "Compare the three deployment approaches, their access models, control and practical trade-offs.",
        icon: Scale,
      },
    ],
  },
  {
    title: "Cloud Service Models",
    description:
      "Understand what the provider manages, what the customer controls and how much infrastructure responsibility remains with the user.",
    icon: Boxes,
    color: "violet",
    topics: [
      {
        title: "Software as a Service (SaaS)",
        href: "/cloud/saas",
        description:
          "Understand software that people use through a browser or app without managing its underlying infrastructure.",
        icon: Monitor,
      },
      {
        title: "Infrastructure as a Service (IaaS)",
        href: "/cloud/iaas",
        description:
          "Learn how virtual servers, storage and networking can be rented instead of buying physical infrastructure.",
        icon: Server,
      },
      {
        title: "Platform as a Service (PaaS)",
        href: "/cloud/paas",
        description:
          "Explore managed environments that help developers build and deploy applications.",
        icon: Code2,
      },
      {
        title: "IaaS vs PaaS vs SaaS",
        href: "/cloud/iaas-vs-paas-vs-saas",
        description:
          "Compare the three service models through responsibilities, examples and real development scenarios.",
        icon: GitBranch,
      },
      {
        title: "Serverless Computing",
        href: "/cloud/serverless-computing",
        description:
          "Understand event-driven computing where the provider manages the server infrastructure.",
        icon: Zap,
      },
    ],
  },
  {
    title: "Cloud Infrastructure and Architecture",
    description:
      "Discover the technical foundation behind cloud environments, including their resources, connections and performance management.",
    icon: Network,
    color: "cyan",
    topics: [
      {
        title: "Cloud Infrastructure",
        href: "/cloud/cloud-infrastructure",
        description:
          "Explore the computing, storage, networking and supporting resources that make up cloud infrastructure.",
        icon: Server,
      },
      {
        title: "Cloud Architecture",
        href: "/cloud/cloud-architecture",
        description:
          "Understand how cloud components are arranged to deliver applications and services.",
        icon: Workflow,
      },
      {
        title: "Cloud Network Architecture",
        href: "/cloud/cloud-network-architecture",
        description:
          "Learn how virtual networks, subnets, gateways and connections help cloud resources communicate.",
        icon: Network,
      },
      {
        title: "Cloud Virtualization",
        href: "/cloud/cloud-virtualization",
        description:
          "Understand how physical computing resources can be divided into multiple virtual environments.",
        icon: Cpu,
      },
      {
        title: "Load Balancing",
        href: "/cloud/load-balancing",
        description:
          "See how incoming traffic is distributed across available servers to improve availability and performance.",
        icon: Gauge,
      },
    ],
  },
  {
    title: "Containers and Orchestration",
    description:
      "Explore how modern applications are packaged, distributed and managed across different computing environments.",
    icon: Container,
    color: "sky",
    topics: [
      {
        title: "Containerization",
        href: "/cloud/containerization",
        description:
          "Understand how applications and their dependencies are packaged into portable containers.",
        icon: Package,
      },
      {
        title: "Docker",
        href: "/cloud/docker",
        description:
          "Learn how Docker helps developers build, package and run applications in containers.",
        icon: Container,
      },
      {
        title: "Docker Image",
        href: "/cloud/docker-image",
        description:
          "Understand the reusable blueprint from which Docker containers are created.",
        icon: Boxes,
      },
      {
        title: "Kubernetes",
        href: "/cloud/kubernetes",
        description:
          "Explore how Kubernetes manages containerized applications across a group of machines.",
        icon: Workflow,
      },
      {
        title: "Docker vs Kubernetes",
        href: "/cloud/docker-vs-kubernetes",
        description:
          "Understand how container packaging and container orchestration solve different problems.",
        icon: GitBranch,
      },
      {
        title: "Container Registry",
        href: "/cloud/container-registry",
        description:
          "Learn where container images are stored, managed and retrieved for deployment.",
        icon: Database,
      },
    ],
  },
  {
    title: "Benefits, Security and Practical Use",
    description:
      "Connect cloud technology with real organizational decisions, operational risks and everyday business requirements.",
    icon: ShieldCheck,
    color: "emerald",
    topics: [
      {
        title: "Advantages and Disadvantages of Cloud Computing",
        href: "/cloud/cloud-computing-advantages-disadvantages",
        description:
          "Evaluate the practical benefits, limitations, costs, dependencies and risks of using cloud services.",
        icon: Scale,
      },
      {
        title: "Cloud Computing for Small Businesses",
        href: "/cloud/cloud-computing-for-small-business",
        description:
          "Explore how smaller organizations can use cloud resources without maintaining all infrastructure themselves.",
        icon: ShoppingCart,
      },
      {
        title: "Cloud Computing Security",
        href: "/cloud/cloud-computing-security",
        description:
          "Understand data protection, access control, security responsibilities and common cloud risks.",
        icon: ShieldCheck,
      },
      {
        title: "Cloud Storage",
        href: "/cloud/cloud-storage",
        description:
          "Learn how files and application data are stored remotely and accessed when needed.",
        icon: HardDrive,
      },
    ],
  },
];

const learningGuide = [
  {
    label: "Cloud Computing Basics",
    href: "/cloud/what-is-cloud-computing",
    detail: "Understand the core concept.",
  },
  {
    label: "How It Works",
    href: "/cloud/how-cloud-computing-works",
    detail: "Follow a real request.",
  },
  {
    label: "Deployment Models",
    href: "/cloud/types-of-cloud-computing",
    detail: "Explore where resources run.",
  },
  {
    label: "Service Models",
    href: "/cloud/iaas-vs-paas-vs-saas",
    detail: "Compare provider responsibilities.",
  },
  {
    label: "Infrastructure",
    href: "/cloud/cloud-infrastructure",
    detail: "Understand the technical foundation.",
  },
  {
    label: "Containers",
    href: "/cloud/containerization",
    detail: "Explore modern application delivery.",
  },
  {
    label: "Security and Practical Use",
    href: "/cloud/cloud-computing-security",
    detail: "Consider real operational decisions.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-7 max-w-3xl">
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-600">
          {eyebrow}
        </p>
      )}

      <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function TopicCard({ topic }) {
  const Icon = topic.icon;

  return (
    <Link
      href={topic.href}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-950/5"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-100">
          <Icon size={22} strokeWidth={1.8} />
        </div>

        <ArrowRight
          size={18}
          className="mt-1 text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-600"
        />
      </div>

      <h3 className="text-base font-bold leading-6 text-slate-900 group-hover:text-blue-700">
        {topic.title}
      </h3>

      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
        {topic.description}
      </p>

      <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-blue-700">
        Explore Topic
        <ArrowRight size={14} />
      </span>
    </Link>
  );
}

export default function CloudComputingPage() {
  return (
    <main className="bg-slate-50 text-slate-900">
      <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-6 sm:px-6 sm:pb-20 lg:px-8">

        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-100">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl" />

          <div className="relative grid items-center gap-10 px-6 py-10 sm:px-9 sm:py-12 lg:grid-cols-[1.15fr_0.85fr] lg:px-12 lg:py-14">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold tracking-wide text-blue-700">
                <Cloud size={15} />
                TECHNOLOGY KNOWLEDGE HUB
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Understand{" "}
                <span className="text-blue-700">Cloud Computing</span>
                <span className="block">Beyond The Technology</span>
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-700 sm:text-base">
                From storing a photo online to running an application used by
                thousands of people, cloud computing changes how digital
                resources are accessed and managed. Understand the systems
                behind it, the choices businesses make and the technologies
                that bring modern applications to life.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#cloud-topics"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
                >
                  Explore Cloud Topics
                  <ArrowRight size={16} />
                </a>

                <a
                  href="/cloud/what-is-cloud-computing"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white/80 px-5 py-3 text-sm font-bold text-blue-800 transition hover:bg-white"
                >
                  Start With The Basics
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-xs text-slate-600 sm:text-sm">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-blue-600" />
                  Practical explanations
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-blue-600" />
                  Real-world context
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-blue-600" />
                  Connected concepts
                </span>
              </div>
            </div>

            {/* Cloud System Illustration */}
            <div className="mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-white/80 bg-white/65 p-4 shadow-xl shadow-blue-900/5 backdrop-blur-sm sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                      Connected Environment
                    </p>
                    <p className="mt-1 text-sm font-bold text-slate-800">
                      One Cloud. Multiple Resources.
                    </p>
                  </div>
                  <div className="rounded-xl bg-blue-100 p-2 text-blue-700">
                    <Cloud size={24} />
                  </div>
                </div>

                <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-5">
                  <div className="mx-auto flex max-w-[180px] flex-col items-center rounded-2xl border border-blue-200 bg-white px-5 py-4 shadow-sm">
                    <Cloud size={37} className="text-blue-700" />
                    <p className="mt-2 text-sm font-bold text-slate-900">
                      Cloud Platform
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Remote Resources
                    </p>
                  </div>

                  <div className="mx-auto h-8 w-px border-l-2 border-dashed border-blue-300" />

                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { icon: Server, label: "Compute", color: "blue" },
                      { icon: Database, label: "Storage", color: "indigo" },
                      { icon: Network, label: "Network", color: "cyan" },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className="flex flex-col items-center rounded-xl border border-blue-100 bg-white p-3 text-center"
                        >
                          <Icon size={22} className="text-blue-700" />
                          <span className="mt-2 text-[11px] font-bold text-slate-700 sm:text-xs">
                            {item.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mx-auto h-8 w-px border-l-2 border-dashed border-blue-300" />

                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { icon: Smartphone, label: "Mobile" },
                      { icon: Monitor, label: "Computer" },
                      { icon: Users, label: "People" },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className="flex flex-col items-center rounded-xl bg-white/90 p-3 text-center"
                        >
                          <Icon size={21} className="text-indigo-600" />
                          <span className="mt-2 text-[11px] font-bold text-slate-600 sm:text-xs">
                            {item.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                  A simplified view of how cloud resources support connected
                  devices and users.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What You Will Understand - Desktop Learning Guide */}
        <section className="mt-10 hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:block lg:p-7">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-700">
              <BookOpen size={22} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-950">
                What You Will Understand
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Use this learning guide to move through the main cloud concepts.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {learningGuide.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 transition hover:border-blue-200 hover:bg-blue-50"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-bold text-blue-700 shadow-sm">
                  {index + 1}
                </span>
                <span>
                  <span className="block text-sm font-bold text-slate-800 group-hover:text-blue-700">
                    {item.label}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-slate-500">
                    {item.detail}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Main Explanation */}
        <section className="mt-12 max-w-5xl">
          <SectionHeading
            eyebrow="Start With The Big Picture"
            title="What Does Cloud Computing Actually Change?"
            description="It changes where computing resources come from and how people use them. Instead of owning and maintaining every physical machine, an individual or organization can access computing resources provided through a cloud platform."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                <Building2 size={23} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Traditional Approach
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                A business buys physical servers, installs them at its own
                premises or in a data centre, arranges power and cooling, and
                maintains the hardware. Expanding capacity may require buying
                additional equipment.
              </p>
              <div className="mt-5 flex items-center gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                <Server size={18} />
                <span>Own hardware, maintain and upgrade it.</span>
              </div>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-white to-blue-50 p-5 sm:p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <Cloud size={23} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Cloud-Based Approach
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                The business obtains computing resources from a cloud provider.
                It can provision servers, databases and storage through online
                tools, while the provider operates the underlying physical
                infrastructure.
              </p>
              <div className="mt-5 flex items-center gap-2 rounded-xl bg-white p-3 text-xs text-blue-800">
                <CloudCog size={18} />
                <span>Access resources when the application needs them.</span>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-white p-2 text-blue-700">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  The Important Reality
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Cloud computing does not mean that computers or servers
                  disappear. They still exist in physical data centres. The
                  difference is that users access and manage computing
                  resources remotely instead of having to own every machine
                  themselves. The provider also does not automatically take
                  responsibility for everything: customers still manage the
                  parts of the service assigned to them.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Real World Examples */}
        <section className="mt-14 max-w-5xl">
          <SectionHeading
            eyebrow="See It In Everyday Life"
            title="Where Do You Encounter Cloud Computing?"
            description="Cloud computing is easier to understand when you connect it with things people already do. These examples show different ways remote resources support everyday digital activity."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                <Smartphone size={23} />
              </div>
              <h3 className="font-bold text-slate-900">
                Saving Photos Online
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                You upload a photo from your phone. It is stored on remote
                infrastructure and can later be accessed from another device
                after you sign in.
              </p>
              <p className="mt-3 text-xs font-bold text-indigo-700">
                Related concept: Cloud Storage
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <ShoppingCart size={23} />
              </div>
              <h3 className="font-bold text-slate-900">
                An Online Shopping Website
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                When visitors browse products and place orders, cloud-based
                servers and databases can process requests and store order
                information.
              </p>
              <p className="mt-3 text-xs font-bold text-emerald-700">
                Related concept: Cloud Infrastructure
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                <Users size={23} />
              </div>
              <h3 className="font-bold text-slate-900">
                A Team Working Together
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Team members can edit shared documents and access business
                applications through the internet without installing and
                managing the complete backend themselves.
              </p>
              <p className="mt-3 text-xs font-bold text-amber-700">
                Related concept: SaaS
              </p>
            </div>
          </div>
        </section>

        {/* Topic Directory */}
        <section id="cloud-topics" className="mt-16 scroll-mt-8">
          <SectionHeading
            eyebrow="Explore The Knowledge Library"
            title="Explore Cloud Computing Topics"
            description="Cloud computing connects several different technologies. Choose a topic to understand one part of the system, then follow related concepts as your understanding grows."
          />

          <div className="space-y-12">
            {topicGroups.map((group, index) => {
              const GroupIcon = group.icon;

              return (
                <div key={group.title}>
                  <div className="mb-5 flex items-start gap-3 border-b border-slate-200 pb-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <GroupIcon size={22} />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-bold text-slate-950 sm:text-xl">
                          {group.title}
                        </h3>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-500">
                          {group.topics.length} Topics
                        </span>
                      </div>

                      <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {group.topics.map((topic) => (
                      <TopicCard key={topic.href} topic={topic} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Practical Decision Scenario */}
        <section className="mt-16 max-w-5xl">
          <SectionHeading
            eyebrow="Put The Concepts Together"
            title="A Real-World Cloud Decision"
            description="Imagine you are launching an online store. You expect a small number of visitors at first, but traffic may increase during sales. You need to decide how to run the application without buying and maintaining every server yourself."
          />

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
            <div className="border-b border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white p-3 text-blue-700 shadow-sm">
                  <ShoppingCart size={25} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                    Example Situation
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-slate-950">
                    Launching An Online Store
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 p-4">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <Server size={19} />
                  </div>
                  <p className="text-sm font-bold text-slate-900">
                    Step 1: Run The Application
                  </p>
                  <p className="mt-2 text-xs leading-5 text-slate-600">
                    Choose suitable computing resources to host the website
                    and its backend.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 p-4">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                    <Database size={19} />
                  </div>
                  <p className="text-sm font-bold text-slate-900">
                    Step 2: Store The Data
                  </p>
                  <p className="mt-2 text-xs leading-5 text-slate-600">
                    Keep product information, customer records and orders in
                    an appropriate database.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 p-4">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                    <Gauge size={19} />
                  </div>
                  <p className="text-sm font-bold text-slate-900">
                    Step 3: Handle More Visitors
                  </p>
                  <p className="mt-2 text-xs leading-5 text-slate-600">
                    Monitor demand and add capacity or distribute traffic
                    when the workload requires it.
                  </p>
                </div>
              </div>

              <div className="my-6 flex justify-center">
                <div className="flex flex-col items-center text-blue-500">
                  <div className="h-5 border-l-2 border-dashed border-blue-300" />
                  <ArrowRight size={18} className="rotate-90" />
                </div>
              </div>

              <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5 text-center sm:p-6">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-sm">
                  <Cloud size={26} />
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-950">
                  A Cloud-Based Application
                </h3>
                <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-700">
                  The store can use cloud infrastructure, managed services,
                  databases and traffic management to support its workload.
                  The exact design depends on its budget, security needs,
                  technical skills and expected traffic.
                </p>
              </div>

              <p className="mt-5 text-xs leading-6 text-slate-500">
                Reality check: Cloud resources are not automatically cheaper
                or infinitely scalable. Poor configuration, unexpected
                traffic, data transfer and unused resources can increase
                costs. The right design must be monitored and managed.
              </p>
            </div>
          </div>
        </section>

        {/* Closing */}
        <section className="mt-12 max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <ChartNoAxesCombined size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-950">
                Build Your Understanding Step By Step
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Cloud computing is not a single product or technology. It is
                an ecosystem of infrastructure, software, networks, storage
                and management practices. Understanding how these parts work
                together makes it easier to evaluate cloud platforms, design
                applications and make informed technology decisions.
              </p>
              <Link
                href="/cloud/what-is-cloud-computing"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900"
              >
                Begin With What Is Cloud Computing?
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
