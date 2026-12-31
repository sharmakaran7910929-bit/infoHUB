
import {
  Cloud,
  Server,
  Layers,
  Code,
  Monitor,
  Database,
  HardDrive,
  Network,
  ShieldCheck,
  Lock,
  RefreshCw,
  Activity,
  Smartphone,
  Laptop,
  Globe,
  FileText,
  Users,
  ShoppingCart,
  Video,
  Settings,
  Cpu,
  Workflow,
  Gauge,
  ArrowRight,
  CheckCircle2,
  Building2,
  CloudUpload,
  Terminal,
  Boxes,
  Zap,
  Clock,
  KeyRound,
  LifeBuoy,
  Mail,
} from "lucide-react";

export const metadata = {
  title: "Cloud Computing Services | IaaS, PaaS, SaaS and More",
  description:
    "Understand cloud computing services with real-world examples. Learn IaaS, PaaS, SaaS, computing, storage, databases, networking, security, backup, and monitoring.",
};

const learningGuide = [
  {
    id: "overview",
    title: "What Are Cloud Services?",
    description: "Understand what a cloud provider actually offers.",
  },
  {
    id: "service-models",
    title: "Three Main Service Models",
    description: "Compare IaaS, PaaS, and SaaS.",
  },
  {
    id: "compute",
    title: "Computing Services",
    description: "Understand virtual servers and processing power.",
  },
  {
    id: "storage",
    title: "Storage Services",
    description: "Learn how files and data are stored.",
  },
  {
    id: "database",
    title: "Database Services",
    description: "Understand how application records are managed.",
  },
  {
    id: "networking",
    title: "Networking Services",
    description: "See how users reach online applications.",
  },
  {
    id: "security",
    title: "Security Services",
    description: "Learn how access and data are protected.",
  },
  {
    id: "backup",
    title: "Backup And Recovery",
    description: "Understand what happens when data is lost.",
  },
  {
    id: "monitoring",
    title: "Monitoring And Management",
    description: "See how services are observed and maintained.",
  },
  {
    id: "serverless",
    title: "Serverless Computing",
    description: "Understand event-driven application execution.",
  },
  {
    id: "visualization",
    title: "A Practical Cloud Journey",
    description: "Follow a customer placing an online order.",
  },
];

const serviceModels = [
  {
    id: "iaas",
    title: "Infrastructure As A Service (IaaS)",
    short: "Rent computing infrastructure",
    icon: Server,
    color: "blue",
    description:
      "IaaS provides computing infrastructure such as virtual machines, storage, and networking resources over the internet. Instead of purchasing and maintaining physical servers, an organisation can rent the resources it needs from a cloud provider.",
    example:
      "Imagine an online shopping company that needs a server to run its website. With IaaS, it can rent virtual computing resources, install its chosen operating system, configure its application environment, and run the website.",
    importance:
      "It gives organisations flexibility to obtain computing resources without first purchasing physical server hardware. Resources can be increased or reduced as requirements change.",
    endUser:
      "A customer visiting the shopping website can browse products and place an order. The customer does not need to know whether the application runs on a rented virtual machine or a physical server.",
    responsibility:
      "The provider manages the underlying physical infrastructure. The customer generally manages the operating system, installed applications, and many configuration responsibilities.",
    tag: "More customer control",
  },
  {
    id: "paas",
    title: "Platform As A Service (PaaS)",
    short: "Use a ready application platform",
    icon: Code,
    color: "violet",
    description:
      "PaaS provides a managed environment for building, running, and deploying applications. Developers can focus on application code without managing every part of the underlying server and operating system environment.",
    example:
      "Suppose a developer is building an employee attendance application. Instead of setting up and maintaining the complete server environment, the developer can use a managed application platform to deploy the code and run the application.",
    importance:
      "It reduces the amount of infrastructure work developers need to handle. Teams can spend more time building features, fixing application problems, and improving the user experience.",
    endUser:
      "An employee opens the attendance application, marks attendance, and checks a leave request. The platform helps the application run, while the employee simply uses its available features.",
    responsibility:
      "The provider manages much of the application platform and infrastructure. The developer remains responsible for application code, data, and relevant application settings.",
    tag: "Developer focused",
  },
  {
    id: "saas",
    title: "Software As A Service (SaaS)",
    short: "Use ready-made software online",
    icon: Monitor,
    color: "green",
    description:
      "SaaS delivers a complete software application over the internet. Users generally access it through a browser or mobile application instead of installing and managing the entire server-side software environment themselves.",
    example:
      "When a company uses an online email service, employees can sign in, send messages, receive attachments, and organise their inboxes without building an email platform of their own.",
    importance:
      "It allows individuals and organisations to use finished software without independently developing and maintaining the complete application infrastructure.",
    endUser:
      "The employee can send an email from a laptop and later read the same account on a phone, subject to account access, connectivity, and the service's features.",
    responsibility:
      "The provider manages the application and its underlying service environment. Customers still need to manage their accounts, permissions, and appropriate use of their data.",
    tag: "Ready-to-use software",
  },
];

const supportingServices = [
  {
    id: "compute",
    number: "01",
    title: "Cloud Computing Services",
    subtitle: "The processing power behind online applications",
    icon: Cpu,
    color: "blue",
    what:
      "Computing services provide processing resources that execute application instructions. These resources may include virtual machines, dedicated computing instances, or other managed computing environments.",
    example:
      "An online shopping application receives many requests when a sale begins. Its computing resources process activities such as displaying product information, applying order rules, and handling customer requests.",
    importance:
      "Applications need processing capacity to perform their work. Cloud computing services let organisations obtain that capacity without buying every physical machine themselves.",
    impact:
      "Customers can browse products, submit orders, and receive application responses. The available computing capacity can influence how smoothly the application responds when demand increases.",
    iconColor: "bg-blue-100 text-blue-700",
  },
  {
    id: "storage",
    number: "02",
    title: "Cloud Storage Services",
    subtitle: "Keeping files and digital information available",
    icon: HardDrive,
    color: "green",
    what:
      "Cloud storage services provide space to store digital information such as documents, photographs, videos, backups, and application files. Depending on the service, data may be stored as objects, files, or block storage volumes.",
    example:
      "A business uploads product photographs and PDF catalogues to cloud storage. Its website can retrieve those files when customers open product pages or download catalogues.",
    importance:
      "Applications and organisations need a place to keep files without relying only on the storage capacity of one local computer or office machine.",
    impact:
      "Customers can view photographs, download documents, and access shared files through the application. Storage availability and permissions influence whether the requested content can be accessed.",
    iconColor: "bg-green-100 text-green-700",
  },
  {
    id: "database",
    number: "03",
    title: "Cloud Database Services",
    subtitle: "Organising records used by applications",
    icon: Database,
    color: "violet",
    what:
      "Cloud database services provide managed databases where applications can store, organise, update, and retrieve structured or other supported forms of information. They may include relational and non-relational database systems.",
    example:
      "When a customer creates an account on a shopping application, information such as account details and order records may be managed using a database service. When the customer checks an order, the application retrieves the relevant record.",
    importance:
      "Applications need organised records to remember users, orders, employee details, product information, and other information required for their operations.",
    impact:
      "Customers can sign in, view previous orders, and check order status. Database performance and availability can affect how quickly the application retrieves that information.",
    iconColor: "bg-violet-100 text-violet-700",
  },
  {
    id: "networking",
    number: "04",
    title: "Cloud Networking Services",
    subtitle: "Connecting applications, resources, and users",
    icon: Network,
    color: "cyan",
    what:
      "Cloud networking services provide network connectivity and traffic-management capabilities for cloud resources. They can include virtual networks, routing, load balancing, DNS, and secure connections between systems.",
    example:
      "A shopping website receives visitors from different cities. Networking services help direct requests to the appropriate application resources and make the website reachable through its internet address.",
    importance:
      "Computing resources and applications need communication paths to exchange information. Without suitable networking, users and application components may not be able to reach one another.",
    impact:
      "Customers can open the website, move between pages, and submit requests. Network performance and routing can affect loading speed and access reliability.",
    iconColor: "bg-cyan-100 text-cyan-700",
  },
  {
    id: "security",
    number: "05",
    title: "Cloud Security Services",
    subtitle: "Protecting accounts, applications, and information",
    icon: ShieldCheck,
    color: "red",
    what:
      "Cloud security services provide tools and controls to help protect cloud resources. These may include identity and access management, encryption, security monitoring, firewall services, and threat detection.",
    example:
      "An HRMS application contains employee records. Access controls can help ensure that an employee sees their own permitted information, while an authorised HR manager can access additional functions according to their role.",
    importance:
      "Cloud applications may handle personal information, business records, and important documents. Security controls help reduce unauthorised access and other risks.",
    impact:
      "Users may need to sign in, verify their identity, or receive permission before accessing certain information. Proper access controls help prevent people from viewing data they are not authorised to see.",
    iconColor: "bg-red-100 text-red-700",
  },
  {
    id: "backup",
    number: "06",
    title: "Cloud Backup And Recovery Services",
    subtitle: "Preparing for accidental loss and service disruption",
    icon: RefreshCw,
    color: "orange",
    what:
      "Backup services create additional copies of selected data. Recovery services help restore data or systems after events such as accidental deletion, corruption, or certain infrastructure failures.",
    example:
      "A business regularly backs up important customer and order records. If an accidental change damages a set of records, the organisation may be able to restore information from an appropriate backup, depending on its backup policy.",
    importance:
      "Keeping only one copy of important information creates a risk if that copy becomes unavailable or damaged. Backup arrangements provide another recovery option.",
    impact:
      "If an incident affects an application, recovery arrangements may help the business restore service and reduce disruption for customers. Recovery is not necessarily instant, and some recent changes may not be recoverable.",
    iconColor: "bg-orange-100 text-orange-700",
  },
  {
    id: "monitoring",
    number: "07",
    title: "Cloud Monitoring And Management Services",
    subtitle: "Observing application health and performance",
    icon: Activity,
    color: "pink",
    what:
      "Monitoring services collect information about the health and performance of cloud resources and applications. This may include metrics, logs, alerts, availability information, and performance trends.",
    example:
      "An online application becomes slower than usual. Monitoring tools may help its operators identify increased response times, resource usage, or errors so they can investigate the issue.",
    importance:
      "Running an application is not the end of the job. Organisations need to observe whether it is operating properly and investigate problems before they cause wider disruption.",
    impact:
      "Customers benefit when issues are detected and addressed promptly. Monitoring can help reduce the time an application spends performing poorly or being unavailable.",
    iconColor: "bg-pink-100 text-pink-700",
  },
];

const extraServices = [
  {
    id: "serverless",
    title: "Serverless Computing Services",
    icon: Zap,
    description:
      "Serverless services let developers run application code in response to events without managing the underlying server infrastructure directly. The cloud provider manages the execution environment, while the customer focuses on the code and its configuration.",
    example:
      "When a customer submits an online contact form, a small function may run to process the submission and send a confirmation message.",
    impact:
      "The customer receives the expected confirmation without needing to understand how the function was executed. Execution limits, service availability, and configuration still matter.",
  },
  {
    id: "identity",
    title: "Identity And Access Management Services",
    icon: KeyRound,
    description:
      "Identity and access management services help organisations control who can sign in and what resources each user or application is allowed to access.",
    example:
      "In an office application, an employee may be allowed to submit a leave request, while a manager may also be allowed to review and approve requests.",
    impact:
      "Users see features and information according to their assigned permissions. This helps make sure that access matches their responsibilities.",
  },
  {
    id: "content",
    title: "Content Delivery Services",
    icon: Globe,
    description:
      "Content delivery services distribute frequently requested content through geographically distributed delivery locations. They can help deliver website images, videos, scripts, and other files closer to users.",
    example:
      "A news website has readers in several countries. A content delivery network can serve eligible images and static files from a nearby delivery location rather than always retrieving them from the original server.",
    impact:
      "Readers may experience faster loading of images and other supported content, especially when accessing a website from far away.",
  },
];

const palette = {
  blue: {
    icon: "bg-blue-100 text-blue-700",
    border: "border-blue-200",
    soft: "bg-blue-50",
    label: "text-blue-700",
  },
  violet: {
    icon: "bg-violet-100 text-violet-700",
    border: "border-violet-200",
    soft: "bg-violet-50",
    label: "text-violet-700",
  },
  green: {
    icon: "bg-green-100 text-green-700",
    border: "border-green-200",
    soft: "bg-green-50",
    label: "text-green-700",
  },
  cyan: {
    icon: "bg-cyan-100 text-cyan-700",
    border: "border-cyan-200",
    soft: "bg-cyan-50",
    label: "text-cyan-700",
  },
  red: {
    icon: "bg-red-100 text-red-700",
    border: "border-red-200",
    soft: "bg-red-50",
    label: "text-red-700",
  },
  orange: {
    icon: "bg-orange-100 text-orange-700",
    border: "border-orange-200",
    soft: "bg-orange-50",
    label: "text-orange-700",
  },
  pink: {
    icon: "bg-pink-100 text-pink-700",
    border: "border-pink-200",
    soft: "bg-pink-50",
    label: "text-pink-700",
  },
};

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div id={id} className="mb-7 scroll-mt-24">
      {eyebrow && (
        <p className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold leading-tight text-slate-950 sm:text-3xl">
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

function InfoBlock({ title, children, color = "blue" }) {
  const styles = palette[color];

  return (
    <div className={`rounded-2xl border ${styles.border} ${styles.soft} p-4`}>
      <h4 className={`font-bold ${styles.label}`}>{title}</h4>
      <p className="mt-2 text-sm leading-7 text-slate-700">{children}</p>
    </div>
  );
}

function ModelCard({ model }) {
  const Icon = model.icon;
  const styles = palette[model.color];

  return (
    <article
      id={model.id}
      className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
    >
      <div className="flex flex-col gap-4 sm:flex-row">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${styles.icon}`}
        >
          <Icon size={28} />
        </div>
        <div className="min-w-0">
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${styles.soft} ${styles.label}`}
          >
            {model.tag}
          </span>
          <h3 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl">
            {model.title}
          </h3>
          <p className="mt-1 text-sm text-slate-500">{model.short}</p>
        </div>
      </div>

      <div className="mt-6">
        <InfoBlock title="What Does It Provide?" color={model.color}>
          {model.description}
        </InfoBlock>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <InfoBlock title="Real-World Example" color="blue">
          {model.example}
        </InfoBlock>
        <InfoBlock title="Why Is It Important?" color="green">
          {model.importance}
        </InfoBlock>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <InfoBlock title="Effect On The End User" color="violet">
          {model.endUser}
        </InfoBlock>
        <InfoBlock title="Who Manages What?" color="orange">
          {model.responsibility}
        </InfoBlock>
      </div>
    </article>
  );
}

function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <article
      id={service.id}
      className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${service.iconColor}`}
        >
          <Icon size={28} strokeWidth={1.8} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold tracking-widest text-blue-600">
            CLOUD SERVICE {service.number}
          </p>
          <h3 className="mt-2 text-xl font-bold leading-snug text-slate-900 sm:text-2xl">
            {service.title}
          </h3>
          <p className="mt-1 text-sm text-slate-500">{service.subtitle}</p>
          <p className="mt-5 text-base leading-8 text-slate-700">
            {service.what}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <InfoBlock title="Real-World Example" color="blue">
          {service.example}
        </InfoBlock>
        <InfoBlock title="Why Is It Important?" color="green">
          {service.importance}
        </InfoBlock>
        <InfoBlock title="Effect On The End User" color="violet">
          {service.impact}
        </InfoBlock>
      </div>
    </article>
  );
}

function ExtraServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <article
      id={service.id}
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
          <Icon size={23} />
        </div>
        <h3 className="font-bold leading-snug text-slate-900">
          {service.title}
        </h3>
      </div>

      <p className="mt-4 text-sm leading-7 text-slate-700">
        {service.description}
      </p>

      <div className="mt-4 rounded-xl bg-blue-50 p-4">
        <p className="text-sm font-bold text-blue-700">Example</p>
        <p className="mt-2 text-sm leading-6 text-slate-700">
          {service.example}
        </p>
      </div>

      <div className="mt-3 rounded-xl bg-green-50 p-4">
        <p className="text-sm font-bold text-green-700">
          Effect On The End User
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-700">
          {service.impact}
        </p>
      </div>
    </article>
  );
}

export default function CloudComputingServicesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* HERO */}
      <section className="overflow-hidden border-b border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-bold text-blue-700">
                <Cloud size={17} />
                Understanding Cloud Services
              </div>

              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
                Cloud Computing{" "}
                <span className="text-blue-600">Services</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                When you watch a video, place an online order, save a document,
                or use an office application, several services may be working
                together behind the scenes. Cloud computing services provide
                the computing power, storage, databases, networking, and
                software capabilities that make these experiences possible.
              </p>

              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
                Understand what each service actually does, why businesses use
                it, and what difference it makes to the person using the
                application.
              </p>

              <a
                href="#overview"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700"
              >
                Understand Cloud Services
                <ArrowRight size={18} />
              </a>
            </div>

            {/* ICONIC HERO DIAGRAM */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute inset-8 rounded-full bg-blue-200/60 blur-3xl" />

              <div className="relative rounded-3xl border border-blue-200 bg-white/90 p-5 shadow-xl shadow-blue-900/10 sm:p-7">
                <div className="flex justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-100 text-blue-700">
                    <Cloud size={46} strokeWidth={1.5} />
                  </div>
                </div>

                <p className="mt-3 text-center font-bold text-slate-800">
                  Cloud Services
                </p>

                <div className="mx-auto my-4 h-8 w-px border-l-2 border-dashed border-blue-300" />

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-blue-50 p-3 text-center">
                    <Server className="mx-auto text-blue-700" size={25} />
                    <p className="mt-2 text-xs font-bold text-slate-700">
                      Computing
                    </p>
                  </div>
                  <div className="rounded-2xl bg-green-50 p-3 text-center">
                    <HardDrive className="mx-auto text-green-700" size={25} />
                    <p className="mt-2 text-xs font-bold text-slate-700">
                      Storage
                    </p>
                  </div>
                  <div className="rounded-2xl bg-violet-50 p-3 text-center">
                    <Database className="mx-auto text-violet-700" size={25} />
                    <p className="mt-2 text-xs font-bold text-slate-700">
                      Database
                    </p>
                  </div>
                  <div className="rounded-2xl bg-cyan-50 p-3 text-center">
                    <Network className="mx-auto text-cyan-700" size={25} />
                    <p className="mt-2 text-xs font-bold text-slate-700">
                      Networking
                    </p>
                  </div>
                  <div className="rounded-2xl bg-red-50 p-3 text-center">
                    <ShieldCheck className="mx-auto text-red-700" size={25} />
                    <p className="mt-2 text-xs font-bold text-slate-700">
                      Security
                    </p>
                  </div>
                  <div className="rounded-2xl bg-orange-50 p-3 text-center">
                    <RefreshCw className="mx-auto text-orange-700" size={25} />
                    <p className="mt-2 text-xs font-bold text-slate-700">
                      Recovery
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-center gap-4 rounded-2xl bg-slate-50 p-4">
                  <Smartphone className="text-blue-600" size={25} />
                  <Laptop className="text-violet-600" size={27} />
                  <Monitor className="text-green-600" size={27} />
                  <Globe className="text-cyan-600" size={25} />
                </div>

                <p className="mt-3 text-center text-xs text-slate-500">
                  Services work together to support online applications
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEARNING GUIDE - HIDDEN ON MOBILE */}
      <section className="hidden border-b border-slate-200 bg-white lg:block">
        <div className="mx-auto max-w-6xl px-8 py-8">
          <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
            Your Learning Guide
          </p>
          <h2 className="mt-1 text-xl font-bold text-slate-900">
            What You Will Understand
          </h2>

          <div className="mt-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
            {learningGuide.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-800 group-hover:text-blue-700">
                    {item.title}
                  </span>
                  <ArrowRight
                    size={16}
                    className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                  />
                </div>
                <p className="mt-2 text-sm leading-5 text-slate-500">
                  {item.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="max-w-4xl">
          <SectionHeading
            id="overview"
            eyebrow="Start With The Basic Idea"
            title={
              <>
                What Are <span className="text-blue-600">Cloud Computing Services?</span>
              </>
            }
            description="Cloud computing services are computing resources and software capabilities made available by a provider through a network, commonly the internet."
          />

          <p className="text-base leading-8 text-slate-700">
            Think of a company that wants to launch an online shopping
            application. It needs computing resources to run the application,
            storage for product photographs, a database for customer orders,
            networking so customers can reach the website, and security
            controls to manage access.
          </p>

          <p className="mt-4 text-base leading-8 text-slate-700">
            The company could obtain and manage many of these capabilities
            itself, or it could use services offered by a cloud provider.
            Instead of purchasing every resource upfront, it can select the
            services that match its requirements.
          </p>

          <div className="mt-7 rounded-2xl border border-blue-200 bg-blue-50 p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-1 shrink-0 text-blue-700" size={22} />
              <div>
                <h3 className="font-bold text-slate-900">
                  The Important Point
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Cloud computing is not one single service. It is a collection
                  of different capabilities that organisations can combine
                  to build and operate applications.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THREE SERVICE MODELS */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <SectionHeading
            id="service-models"
            eyebrow="Three Main Cloud Service Models"
            title={
              <>
                IaaS, PaaS And <span className="text-blue-600">SaaS</span>
              </>
            }
            description="These three models describe different levels of service management. The main difference is how much of the technology environment the provider manages and how much the customer manages."
          />

          {/* RESPONSIBILITY COMPARISON */}
          <div className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="border-b border-slate-200 p-5">
              <h3 className="font-bold text-slate-900">
                Understand The Difference At A Glance
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                A simplified view of the responsibilities in each model.
              </p>
            </div>

            <div className="grid divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
              <div className="p-5">
                <div className="flex items-center gap-2 text-blue-700">
                  <Server size={21} />
                  <h4 className="font-bold">IaaS</h4>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Provider supplies infrastructure. Customer manages much of
                  the operating system and application environment.
                </p>
                <div className="mt-4 rounded-xl bg-blue-50 p-3">
                  <p className="text-xs font-bold text-blue-700">
                    MORE CUSTOMER MANAGEMENT
                  </p>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 text-violet-700">
                  <Code size={21} />
                  <h4 className="font-bold">PaaS</h4>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Provider manages the infrastructure and platform. Customer
                  focuses on application code and data.
                </p>
                <div className="mt-4 rounded-xl bg-violet-50 p-3">
                  <p className="text-xs font-bold text-violet-700">
                    SHARED MANAGEMENT
                  </p>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 text-green-700">
                  <Monitor size={21} />
                  <h4 className="font-bold">SaaS</h4>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Provider manages the application and its underlying
                  environment. Customer manages usage and account access.
                </p>
                <div className="mt-4 rounded-xl bg-green-50 p-3">
                  <p className="text-xs font-bold text-green-700">
                    LESS CUSTOMER INFRASTRUCTURE WORK
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-7">
            {serviceModels.map((model) => (
              <ModelCard key={model.id} model={model} />
            ))}
          </div>

          <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <div className="flex items-start gap-3">
              <AlertCircleIcon />
              <div>
                <h3 className="font-bold text-slate-900">
                  One Important Clarification
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  IaaS, PaaS, and SaaS are service delivery models, not three
                  separate types of physical servers. Actual provider
                  offerings can have different responsibilities, so always
                  check the specific service agreement and configuration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPUTE */}
      <section className="mx-auto max-w-6xl space-y-7 px-5 py-14 sm:px-8 sm:py-16">
        <SectionHeading
          id="compute"
          eyebrow="Core Cloud Service 01"
          title={
            <>
              Computing Services: <span className="text-blue-600">Processing Power</span>
            </>
          }
          description="Applications need resources to execute instructions, process requests, and perform calculations. Computing services provide that processing capacity."
        />

        <div className="grid gap-4 md:grid-cols-2">
          <InfoBlock title="What Is A Virtual Server?" color="blue">
            A virtual server is a software-based computing environment that
            behaves like a server. It can run an operating system and
            applications while sharing the underlying physical infrastructure
            with other virtual environments.
          </InfoBlock>
          <InfoBlock title="A Practical Example" color="violet">
            When thousands of customers open an online shopping website, its
            computing resources help process page requests, account activity,
            and order operations.
          </InfoBlock>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <InfoBlock title="Why It Matters" color="green">
            Without processing resources, an application cannot execute the
            instructions needed to provide its features.
          </InfoBlock>
          <InfoBlock title="Business Importance" color="orange">
            Organisations can obtain computing capacity when needed rather
            than purchasing every server in advance.
          </InfoBlock>
          <InfoBlock title="Effect On Users" color="cyan">
            The amount of available capacity can influence response times and
            how well an application handles busy periods.
          </InfoBlock>
        </div>
      </section>

      {/* STORAGE */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <ServiceCard service={supportingServices[1]} />
        </div>
      </section>

      {/* DATABASE */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <ServiceCard service={supportingServices[2]} />
      </section>

      {/* NETWORKING */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <ServiceCard service={supportingServices[3]} />
        </div>
      </section>

      {/* SECURITY */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <ServiceCard service={supportingServices[4]} />
      </section>

      {/* BACKUP */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <ServiceCard service={supportingServices[5]} />
        </div>
      </section>

      {/* MONITORING */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <ServiceCard service={supportingServices[6]} />
      </section>

      {/* OTHER SERVICES */}
      <section className="border-y border-slate-200 bg-gradient-to-br from-blue-50 via-white to-violet-50">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <SectionHeading
            eyebrow="Additional Cloud Capabilities"
            title={
              <>
                More Services That Make{" "}
                <span className="text-blue-600">Cloud Applications Useful</span>
              </>
            }
            description="Cloud providers also offer specialised capabilities that solve particular application and operational requirements."
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {extraServices.map((service) => (
              <ExtraServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW SERVICES WORK TOGETHER */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <SectionHeading
          eyebrow="Connect The Services"
          title={
            <>
              One Application Can Use{" "}
              <span className="text-blue-600">Many Cloud Services</span>
            </>
          }
          description="A customer sees one shopping website. Behind that experience, different cloud services may handle different responsibilities."
        />

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mx-auto max-w-md rounded-2xl border border-blue-200 bg-blue-50 p-5 text-center">
            <ShoppingCart className="mx-auto text-blue-700" size={32} />
            <h3 className="mt-2 font-bold text-slate-900">
              Online Shopping Application
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Customer searches for a product and places an order
            </p>
          </div>

          <div className="mx-auto h-8 w-px border-l-2 border-dashed border-slate-300" />

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Computing",
                detail: "Processes application requests",
                icon: Cpu,
                color: "bg-blue-100 text-blue-700",
              },
              {
                title: "Storage",
                detail: "Provides product images and files",
                icon: HardDrive,
                color: "bg-green-100 text-green-700",
              },
              {
                title: "Database",
                detail: "Manages product and order records",
                icon: Database,
                color: "bg-violet-100 text-violet-700",
              },
              {
                title: "Networking",
                detail: "Connects customers to the application",
                icon: Network,
                color: "bg-cyan-100 text-cyan-700",
              },
              {
                title: "Security",
                detail: "Controls access to protected resources",
                icon: ShieldCheck,
                color: "bg-red-100 text-red-700",
              },
              {
                title: "Monitoring",
                detail: "Observes service health and performance",
                icon: Activity,
                color: "bg-pink-100 text-pink-700",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 p-4"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                    >
                      <Icon size={21} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mx-auto mt-5 h-8 w-px border-l-2 border-dashed border-slate-300" />

          <div className="mx-auto max-w-md rounded-2xl border border-green-200 bg-green-50 p-5 text-center">
            <CheckCircle2 className="mx-auto text-green-700" size={30} />
            <h3 className="mt-2 font-bold text-slate-900">
              Customer Receives The Result
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              The product page loads and the order is submitted.
            </p>
          </div>
        </div>

        <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-600">
          This is a simplified conceptual diagram. The actual services,
          arrangement, and responsibilities vary between applications and
          cloud providers.
        </p>
      </section>

      {/* REALITY */}
      <section className="border-y border-amber-200 bg-amber-50/70">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <SectionHeading
            eyebrow="Understand The Reality"
            title={
              <>
                Cloud Services Do Not{" "}
                <span className="text-blue-600">Remove Every Problem</span>
              </>
            }
            description="Using cloud services can reduce infrastructure work, but organisations still need to plan, configure, secure, and manage their applications."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <InfoBlock title="Cloud Does Not Guarantee Zero Downtime" color="orange">
              A provider or application can experience outages. Organisations
              need suitable availability and recovery plans.
            </InfoBlock>
            <InfoBlock title="Cloud Does Not Automatically Secure Everything" color="red">
              Security depends on provider protections, customer
              configuration, identity controls, and responsible data handling.
            </InfoBlock>
            <InfoBlock title="Cloud Does Not Mean Unlimited Resources" color="violet">
              Services have capacity limits, pricing, and usage conditions.
              Poorly planned usage can lead to unexpected costs.
            </InfoBlock>
            <InfoBlock title="Cloud Does Not Remove Customer Responsibility" color="blue">
              Organisations remain responsible for application design, data
              handling, access permissions, and their chosen service
              configuration.
            </InfoBlock>
          </div>
        </div>
      </section>

      {/* FINAL NON-INTERACTIVE VISUALIZATION */}
      <section
        id="visualization"
        className="scroll-mt-24 bg-gradient-to-br from-white via-blue-50 to-sky-100"
      >
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <SectionHeading
            eyebrow="A Practical Cloud Journey"
            title={
              <>
                What Happens When{" "}
                <span className="text-blue-600">You Place An Online Order?</span>
              </>
            }
            description="Imagine you open a shopping application, select a product, and place an order. Here is how different cloud services can contribute to that everyday experience."
          />

          <div className="mx-auto max-w-3xl">
            <div className="relative space-y-4">
              <div className="absolute bottom-8 left-5 top-8 border-l-2 border-dashed border-blue-300 sm:left-6" />

              {[
                {
                  step: "01",
                  title: "You Open The Shopping Website",
                  detail:
                    "Networking services help your device reach the online application.",
                  icon: Smartphone,
                  color: "bg-blue-100 text-blue-700",
                },
                {
                  step: "02",
                  title: "The Product Page Loads",
                  detail:
                    "Computing resources process the request, while storage can provide product images.",
                  icon: ShoppingCart,
                  color: "bg-green-100 text-green-700",
                },
                {
                  step: "03",
                  title: "You Sign In And Select A Product",
                  detail:
                    "Security and identity controls help manage account access. The application retrieves relevant product and account information.",
                  icon: Lock,
                  color: "bg-violet-100 text-violet-700",
                },
                {
                  step: "04",
                  title: "You Place The Order",
                  detail:
                    "Application processing and database services help handle and record the order.",
                  icon: Database,
                  color: "bg-cyan-100 text-cyan-700",
                },
                {
                  step: "05",
                  title: "The Business Monitors Its Application",
                  detail:
                    "Monitoring and backup arrangements help operators observe service health and prepare for recovery.",
                  icon: Activity,
                  color: "bg-orange-100 text-orange-700",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.step}
                    className="relative flex gap-4 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm sm:gap-5 sm:p-5"
                  >
                    <div
                      className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                    >
                      <Icon size={22} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold tracking-widest text-blue-600">
                        STEP {item.step}
                      </p>
                      <h3 className="mt-1 font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 rounded-2xl border border-blue-200 bg-white p-6 text-center shadow-sm">
              <CheckCircle2 className="mx-auto text-green-600" size={34} />
              <h3 className="mt-3 text-lg font-bold text-slate-900">
                Your Order Is Submitted
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-slate-600">
                You see an order confirmation. You interacted with one
                application, but several cloud capabilities may have
                contributed to the experience.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function AlertCircleIcon() {
  return (
    <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
      <Activity size={21} />
    </div>
  );
}
