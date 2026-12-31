
import {
  Cloud,
  Server,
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
  ShoppingCart,
  Cpu,
  ArrowRight,
  CheckCircle2,
  Zap,
  KeyRound,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Cloud Computing Services | IaaS, PaaS, SaaS and More",
  description:
    "Understand cloud computing services from a business perspective. Explore IaaS, PaaS, SaaS, computing, storage, databases, networking, security, backup, and monitoring with practical business examples.",
};

const learningGuide = [
  {
    id: "overview",
    title: "What Are Cloud Services?",
    description: "Understand what cloud providers offer to businesses.",
  },
  {
    id: "service-models",
    title: "Three Main Service Models",
    description: "Compare IaaS, PaaS, and SaaS from a business perspective.",
  },
  {
    id: "compute",
    title: "Computing Services",
    description: "Understand the processing resources businesses use.",
  },
  {
    id: "storage",
    title: "Storage Services",
    description: "Learn how businesses store their digital files.",
  },
  {
    id: "database",
    title: "Database Services",
    description: "Understand how business records are organised.",
  },
  {
    id: "networking",
    title: "Networking Services",
    description: "See how business applications and resources connect.",
  },
  {
    id: "security",
    title: "Security Services",
    description: "Learn how businesses protect systems and information.",
  },
  {
    id: "backup",
    title: "Backup And Recovery",
    description: "Understand how businesses prepare for data loss.",
  },
  {
    id: "monitoring",
    title: "Monitoring And Management",
    description: "See how businesses observe application performance.",
  },
  {
    id: "serverless",
    title: "Serverless Computing",
    description: "Understand event-driven application execution.",
  },
  {
    id: "identity",
    title: "Identity And Access Management",
    description: "Learn how businesses control access to resources.",
  },
  {
    id: "content",
    title: "Content Delivery Services",
    description: "Understand how businesses deliver online content.",
  },
  {
    id: "visualization",
    title: "A Practical Business Scenario",
    description: "Follow a company processing an online order.",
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
      "IaaS provides computing infrastructure such as virtual machines, storage, and networking resources through a cloud provider. A business can rent these resources instead of purchasing and maintaining all the physical server hardware itself.",
    example:
      "Imagine a retail company planning to launch an online shopping platform. It rents virtual computing resources from a cloud provider, installs its chosen operating system, configures the application environment, and runs its business website.",
    importance:
      "The business can obtain computing resources without making a large initial investment in physical server equipment. It can also adjust its resource requirements as its operations grow or change.",
    businessImpact:
      "The company gets an environment in which it can operate its online business. Its IT team can decide how to configure the operating system and application environment, within the limits of the service.",
    responsibility:
      "The cloud provider manages the underlying physical infrastructure. The business generally manages the operating system, installed applications, and many configuration responsibilities.",
    tag: "More business control",
  },
  {
    id: "paas",
    title: "Platform As A Service (PaaS)",
    short: "Use a ready application platform",
    icon: Code,
    color: "violet",
    description:
      "PaaS provides a managed environment for developing, deploying, and running applications. The cloud provider manages much of the underlying infrastructure and platform, allowing the business's developers to focus more on application code.",
    example:
      "Suppose a company wants to build an employee attendance and leave-management application. Its development team can deploy the application through a managed platform instead of independently setting up and maintaining every part of the server environment.",
    importance:
      "It reduces the infrastructure work the company's development team needs to handle. The team can devote more time to application features, business requirements, testing, and improvements.",
    businessImpact:
      "The business can develop and update its internal application without managing every underlying platform component. Employees can use the available attendance and leave-management features.",
    responsibility:
      "The provider manages much of the application platform and infrastructure. The business remains responsible for its application code, data, access rules, and relevant application settings.",
    tag: "Developer focused",
  },
  {
    id: "saas",
    title: "Software As A Service (SaaS)",
    short: "Use ready-made software online",
    icon: Monitor,
    color: "green",
    description:
      "SaaS delivers a complete software application through the internet. A business can use the ready-made software through a browser or application instead of independently developing and managing the entire software environment.",
    example:
      "A business subscribes to an online accounting application. Its accounts team can create invoices, record expenses, review financial reports, and manage business transactions through the software.",
    importance:
      "The business can use finished software without building and maintaining the complete application itself. This can reduce the development and infrastructure work required to make a particular business function available.",
    businessImpact:
      "The company can use the software for its daily operations. Its employees work with the application's available features, while the business manages subscriptions, accounts, permissions, and appropriate data handling.",
    responsibility:
      "The provider manages the application and its underlying service environment. The business remains responsible for its users, account permissions, configuration choices, and appropriate use of its data.",
    tag: "Ready-to-use software",
  },
];

const supportingServices = [
  {
    id: "compute",
    number: "01",
    title: "Cloud Computing Services",
    subtitle: "The processing power behind business applications",
    icon: Cpu,
    what:
      "Computing services provide processing resources that execute application instructions. These resources may include virtual machines, dedicated computing instances, and managed computing environments. A business uses them to run its software and process the work generated by its operations.",
    example:
      "An online retail company receives a large number of product searches and order requests during a seasonal sale. Its computing resources process activities such as loading product information, applying order rules, and handling business application requests.",
    importance:
      "Business applications need processing capacity to perform calculations and execute instructions. Cloud computing services allow a company to obtain this capacity without purchasing every physical machine in advance.",
    impact:
      "The company's online operations depend on available processing capacity. If the resources are insufficient for the workload, its website or internal applications may respond slowly or struggle during busy periods.",
    iconColor: "bg-blue-100 text-blue-700",
  },
  {
    id: "storage",
    number: "02",
    title: "Cloud Storage Services",
    subtitle: "Keeping company files and digital information",
    icon: HardDrive,
    what:
      "Cloud storage services provide space for digital information such as business documents, product photographs, videos, invoices, reports, and application files. Depending on the service, information can be stored as objects, files, or block storage volumes.",
    example:
      "A manufacturing company stores product photographs, technical documents, employee handbooks, and PDF catalogues in cloud storage. Its authorised teams can retrieve the required files when carrying out their work.",
    importance:
      "A business may generate a large amount of digital information. Cloud storage provides an option beyond relying only on the storage capacity of individual office computers or locally maintained machines.",
    impact:
      "The company can organise and retrieve business files through connected applications and authorised devices. Storage permissions and service availability influence whether its teams can access the required information.",
    iconColor: "bg-green-100 text-green-700",
  },
  {
    id: "database",
    number: "03",
    title: "Cloud Database Services",
    subtitle: "Organising records used in business operations",
    icon: Database,
    what:
      "Cloud database services provide managed database systems where a business application can store, organise, update, and retrieve information. These services may support relational databases, non-relational databases, and other database technologies.",
    example:
      "A retail company uses a database to manage product details, stock records, business accounts, and order information. When its sales team checks an order, the application retrieves the relevant information from the database.",
    importance:
      "Businesses need organised records to operate their daily activities. Without suitable data storage and retrieval, applications would struggle to maintain information about inventory, transactions, employees, and business accounts.",
    impact:
      "The company's departments can retrieve the records required for their work. Database performance and availability can influence how quickly business applications display or update information.",
    iconColor: "bg-violet-100 text-violet-700",
  },
  {
    id: "networking",
    number: "04",
    title: "Cloud Networking Services",
    subtitle: "Connecting business applications and resources",
    icon: Network,
    what:
      "Cloud networking services provide connectivity and traffic-management capabilities for cloud resources. They can include virtual networks, routing, load balancing, DNS, and secure connections between different systems.",
    example:
      "A company operates an online store and an internal inventory application. Networking services help connect the required cloud resources and allow authorised users and systems to communicate with the applications.",
    importance:
      "A business application often depends on communication between different resources. Suitable networking helps these resources exchange information and allows authorised people to reach the company's online services.",
    impact:
      "The company's teams can access connected business applications, while online visitors can reach its website. Network performance and configuration can affect loading speed, connectivity, and service availability.",
    iconColor: "bg-cyan-100 text-cyan-700",
  },
  {
    id: "security",
    number: "05",
    title: "Cloud Security Services",
    subtitle: "Protecting company systems and information",
    icon: ShieldCheck,
    what:
      "Cloud security services provide tools and controls to help protect cloud resources. These may include identity and access management, encryption, security monitoring, firewall services, and threat detection.",
    example:
      "A company uses an HRMS application containing employee records. Access controls can allow employees to view their permitted information while restricting sensitive HR records to authorised HR personnel.",
    importance:
      "Businesses may store financial records, employee information, customer details, and confidential documents in their applications. Security controls help reduce the risk of unauthorised access and other security incidents.",
    impact:
      "The company can assign access according to job responsibilities. Its management can restrict sensitive business information to authorised accounts instead of allowing every employee to access every record.",
    iconColor: "bg-red-100 text-red-700",
  },
  {
    id: "backup",
    number: "06",
    title: "Cloud Backup And Recovery Services",
    subtitle: "Preparing the business for accidental data loss",
    icon: RefreshCw,
    what:
      "Backup services create additional copies of selected business data. Recovery services help restore data or systems after events such as accidental deletion, data corruption, or certain infrastructure failures.",
    example:
      "A company regularly backs up its important accounting records and business documents. If an employee accidentally deletes important information, the company may be able to restore an appropriate copy from its backup, depending on its backup schedule and retention policy.",
    importance:
      "Keeping only one copy of important business information creates a risk if that copy becomes unavailable or damaged. Backup arrangements give the business another recovery option.",
    impact:
      "If an incident affects business information or an application, recovery arrangements may help the company restore operations and reduce disruption. Recovery is not necessarily instant, and some recent changes may not be recoverable.",
    iconColor: "bg-orange-100 text-orange-700",
  },
  {
    id: "monitoring",
    number: "07",
    title: "Cloud Monitoring And Management Services",
    subtitle: "Observing business application health and performance",
    icon: Activity,
    what:
      "Monitoring services collect information about the health and performance of cloud resources and applications. This may include performance metrics, logs, alerts, availability information, and resource usage trends.",
    example:
      "A company's online ordering application becomes slower than usual. Its IT team reviews monitoring information to investigate response times, resource usage, and application errors.",
    importance:
      "Deploying a business application is not the end of its management. The company needs to observe whether its systems are operating properly and investigate problems that may affect its operations.",
    impact:
      "The company's IT team can identify possible issues and investigate them before they cause wider disruption. Monitoring can help reduce the time business applications spend performing poorly or being unavailable.",
    iconColor: "bg-pink-100 text-pink-700",
  },
];

const extraServices = [
  {
    id: "serverless",
    title: "Serverless Computing Services",
    icon: Zap,
    description:
      "Serverless services allow a business's developers to run application code in response to events without directly managing the underlying server infrastructure. The provider manages the execution environment, while the business focuses on the code, configuration, and business task.",
    example:
      "A company operates an online enquiry form. When someone submits the form, a small function can process the submitted information and initiate a confirmation email.",
    importance:
      "The company can run certain application tasks without managing a separate server environment for every small operation. This can be useful for event-driven workloads.",
    impact:
      "The business can automate specific tasks, such as processing form submissions or generating notifications. Execution limits, service availability, and configuration still matter.",
  },
  {
    id: "identity",
    title: "Identity And Access Management Services",
    icon: KeyRound,
    description:
      "Identity and access management services help a business control who can sign in and what resources each user or application is allowed to access. Access can be assigned according to roles and responsibilities.",
    example:
      "In a company's HRMS application, an employee may be allowed to submit a leave request, while a manager may also be allowed to review and approve requests. HR personnel may have additional permissions.",
    importance:
      "A business usually has different departments and job responsibilities. Giving every account unrestricted access can expose information that employees do not need for their work.",
    impact:
      "The company can manage access to its applications and records according to assigned permissions. This helps limit access to the information and functions required for each role.",
  },
  {
    id: "content",
    title: "Content Delivery Services",
    icon: Globe,
    description:
      "Content delivery services distribute frequently requested content through geographically distributed delivery locations. They can help deliver website images, videos, scripts, and other supported files closer to people accessing the business website.",
    example:
      "A company operates an online store with visitors from different countries. A content delivery network can serve eligible product images and static files from a nearby delivery location instead of always retrieving them from the original server.",
    importance:
      "A business serving people across different regions may need to deliver website content efficiently. Content delivery services can reduce the distance that supported content needs to travel.",
    impact:
      "The company's website may load images and other supported files faster for visitors in different locations. Actual performance depends on the content, network conditions, and service configuration.",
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
        <InfoBlock title="Real-World Business Example" color="blue">
          {model.example}
        </InfoBlock>

        <InfoBlock title="Why Is It Important For A Business?" color="green">
          {model.importance}
        </InfoBlock>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <InfoBlock title="Impact On The Business" color="violet">
          {model.businessImpact}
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
        <InfoBlock title="Real-World Business Example" color="blue">
          {service.example}
        </InfoBlock>

        <InfoBlock title="Why Is It Important?" color="green">
          {service.importance}
        </InfoBlock>

        <InfoBlock title="Impact On The Business" color="violet">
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
        <p className="text-sm font-bold text-blue-700">
          Real-World Business Example
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-700">
          {service.example}
        </p>
      </div>

      <div className="mt-3 rounded-xl bg-green-50 p-4">
        <p className="text-sm font-bold text-green-700">
          Why It Matters To The Business
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-700">
          {service.importance}
        </p>
      </div>

      <div className="mt-3 rounded-xl bg-violet-50 p-4">
        <p className="text-sm font-bold text-violet-700">
          Impact On Business Operations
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
                A company running an online store, managing employee records,
                or operating a digital business needs more than just an
                application. It needs computing power, storage, databases,
                networking, security, and other supporting capabilities.
                Cloud computing services allow businesses to obtain these
                capabilities from cloud providers.
              </p>

              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
                Understand what each service provides, why a company needs it,
                and how it supports everyday business operations.
              </p>

              <a
                href="#overview"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700"
              >
                Understand Cloud Services
                <ArrowRight size={18} />
              </a>
            </div>

            {/* HERO DIAGRAM */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute inset-8 rounded-full bg-blue-200/60 blur-3xl" />

              <div className="relative rounded-3xl border border-blue-200 bg-white/90 p-5 shadow-xl shadow-blue-900/10 sm:p-7">
                <div className="flex justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-100 text-blue-700">
                    <Cloud size={46} strokeWidth={1.5} />
                  </div>
                </div>

                <p className="mt-3 text-center font-bold text-slate-800">
                  Cloud Provider
                </p>

                <p className="mt-1 text-center text-xs text-slate-500">
                  Services used by a business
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
                  Cloud capabilities supporting business operations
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
                What Are{" "}
                <span className="text-blue-600">
                  Cloud Computing Services?
                </span>
              </>
            }
            description="Cloud computing services are computing resources and software capabilities that a provider makes available to businesses through a network, commonly the internet."
          />

          <p className="text-base leading-8 text-slate-700">
            Consider a company that wants to operate an online shopping
            platform. It needs computing resources to run the application,
            storage for product photographs, a database for business records,
            networking so its systems can communicate, and security controls
            to manage access.
          </p>

          <p className="mt-4 text-base leading-8 text-slate-700">
            The company can purchase and manage many of these resources
            itself, or it can obtain them as services from a cloud provider.
            Instead of purchasing every resource upfront, the business can
            choose services that match its requirements and manage them
            according to its responsibilities.
          </p>

          <div className="mt-7 rounded-2xl border border-blue-200 bg-blue-50 p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-1 shrink-0 text-blue-700"
                size={22}
              />

              <div>
                <h3 className="font-bold text-slate-900">
                  The Important Point
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-700">
                  The business is the organisation using and paying for the
                  cloud services. Its employees, departments, and customers
                  may use the applications that the business operates with
                  those services.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
<AdSlot />
      {/* THREE SERVICE MODELS */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <SectionHeading
            id="service-models"
            eyebrow="Three Main Cloud Service Models"
            title={
              <>
                IaaS, PaaS And{" "}
                <span className="text-blue-600">SaaS</span>
              </>
            }
            description="These models describe how a cloud provider delivers services to a business and how responsibilities are divided between the provider and the organisation."
          />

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
                  The provider supplies infrastructure. The business manages
                  much of the operating system and application environment.
                </p>

                <div className="mt-4 rounded-xl bg-blue-50 p-3">
                  <p className="text-xs font-bold text-blue-700">
                    MORE BUSINESS CONTROL
                  </p>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 text-violet-700">
                  <Code size={21} />
                  <h4 className="font-bold">PaaS</h4>
                </div>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  The provider manages the infrastructure and platform. The
                  business focuses more on its application code and data.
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
                  The provider manages the application and its underlying
                  environment. The business manages its accounts, settings,
                  and use of the software.
                </p>

                <div className="mt-4 rounded-xl bg-green-50 p-3">
                  <p className="text-xs font-bold text-green-700">
                    LESS INFRASTRUCTURE WORK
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
              <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <Activity size={21} />
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  One Important Clarification
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-700">
                  IaaS, PaaS, and SaaS are service delivery models, not three
                  separate types of physical servers. They describe different
                  ways a provider delivers technology capabilities and
                  divides management responsibilities with a business.
                  Actual responsibilities can vary between services and
                  configurations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
<AdSlot />
      {/* COMPUTING */}
      <section className="mx-auto max-w-6xl space-y-7 px-5 py-14 sm:px-8 sm:py-16">
        <SectionHeading
          id="compute"
          eyebrow="Core Cloud Service 01"
          title={
            <>
              Computing Services:{" "}
              <span className="text-blue-600">Processing Power</span>
            </>
          }
          description="A business application needs resources to execute instructions, process requests, and perform calculations. Computing services provide that processing capacity."
        />

        <div className="grid gap-4 md:grid-cols-2">
          <InfoBlock title="What Is A Virtual Server?" color="blue">
            A virtual server is a software-based computing environment that
            behaves like a server. It can run an operating system and
            applications while sharing the underlying physical infrastructure
            with other virtual environments.
          </InfoBlock>

          <InfoBlock title="A Practical Business Example" color="violet">
            An online retail company receives a large number of requests
            during a seasonal sale. Its computing resources help process
            product searches, account activity, and order operations.
          </InfoBlock>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <InfoBlock title="Why It Matters" color="green">
            Business applications need processing resources to execute the
            instructions required for their operations.
          </InfoBlock>

          <InfoBlock title="Business Importance" color="orange">
            The company can obtain computing capacity when required rather
            than purchasing every physical server in advance.
          </InfoBlock>

          <InfoBlock title="Impact On Operations" color="cyan">
            Available processing capacity can influence application response
            times and how well the company's systems handle busy periods.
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
<AdSlot />
      {/* ADDITIONAL SERVICES */}
      <section className="border-y border-slate-200 bg-gradient-to-br from-blue-50 via-white to-violet-50">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <SectionHeading
            eyebrow="Additional Cloud Capabilities"
            title={
              <>
                More Services That Support{" "}
                <span className="text-blue-600">Business Operations</span>
              </>
            }
            description="Cloud providers also offer specialised capabilities that help businesses automate tasks, control access, and deliver online content."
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
              One Business Application Can Use{" "}
              <span className="text-blue-600">Many Cloud Services</span>
            </>
          }
          description="A company may operate one online shopping application, but several cloud capabilities can support the different tasks required to run it."
        />

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mx-auto max-w-md rounded-2xl border border-blue-200 bg-blue-50 p-5 text-center">
            <ShoppingCart className="mx-auto text-blue-700" size={32} />

            <h3 className="mt-2 font-bold text-slate-900">
              Company's Online Shopping Platform
            </h3>

            <p className="mt-1 text-sm text-slate-600">
              The business manages products, stock, orders, and online sales.
            </p>
          </div>

          <div className="mx-auto h-8 w-px border-l-2 border-dashed border-slate-300" />

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Computing",
                detail: "Processes application operations",
                icon: Cpu,
                color: "bg-blue-100 text-blue-700",
              },
              {
                title: "Storage",
                detail: "Keeps product images and business files",
                icon: HardDrive,
                color: "bg-green-100 text-green-700",
              },
              {
                title: "Database",
                detail: "Maintains product, stock, and order records",
                icon: Database,
                color: "bg-violet-100 text-violet-700",
              },
              {
                title: "Networking",
                detail: "Connects the company's application resources",
                icon: Network,
                color: "bg-cyan-100 text-cyan-700",
              },
              {
                title: "Security",
                detail: "Controls access to business resources",
                icon: ShieldCheck,
                color: "bg-red-100 text-red-700",
              },
              {
                title: "Monitoring",
                detail: "Helps the IT team observe application health",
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
              Business Operation Completed
            </h3>

            <p className="mt-1 text-sm leading-6 text-slate-600">
              The order is recorded, and the company's sales and inventory
              records can be updated.
            </p>
          </div>
        </div>

        <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-600">
          This is a simplified conceptual diagram. The actual services,
          arrangement, and responsibilities vary between businesses,
          applications, and cloud providers.
        </p>
      </section>

      {/* BUSINESS REALITY */}
      <section className="border-y border-amber-200 bg-amber-50/70">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <SectionHeading
            eyebrow="Understand The Reality"
            title={
              <>
                Cloud Services Do Not{" "}
                <span className="text-blue-600">
                  Remove Every Business Problem
                </span>
              </>
            }
            description="Using cloud services can reduce infrastructure work, but a business still needs to plan, configure, secure, and manage its applications."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <InfoBlock
              title="Cloud Does Not Guarantee Zero Downtime"
              color="orange"
            >
              A provider or business application can experience outages. The
              company needs suitable availability arrangements and a plan
              for dealing with service interruptions.
            </InfoBlock>

            <InfoBlock
              title="Cloud Does Not Automatically Secure Everything"
              color="red"
            >
              Security depends on provider protections, business
              configuration, identity controls, and responsible handling of
              company information.
            </InfoBlock>

            <InfoBlock
              title="Cloud Does Not Mean Unlimited Resources"
              color="violet"
            >
              Services have capacity limits, pricing, and usage conditions.
              Poor planning or uncontrolled resource usage can increase a
              company's operating costs.
            </InfoBlock>

            <InfoBlock
              title="The Business Still Has Responsibilities"
              color="blue"
            >
              The company remains responsible for its application design,
              data handling, access permissions, and the configuration choices
              it controls.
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
            eyebrow="A Practical Business Scenario"
            title={
              <>
                How Does A Company{" "}
                <span className="text-blue-600">
                  Process An Online Order?
                </span>
              </>
            }
            description="Imagine a retail company operating an online shopping platform. A visitor places an order, and different cloud services help the company complete its business process."
          />

          <div className="mx-auto max-w-3xl">
            <div className="relative space-y-4">
              <div className="absolute bottom-8 left-5 top-8 border-l-2 border-dashed border-blue-300 sm:left-6" />

              {[
                {
                  step: "01",
                  title: "The Company Makes Its Website Available",
                  detail:
                    "Networking services help connect the company's online application to the internet.",
                  icon: Globe,
                  color: "bg-blue-100 text-blue-700",
                },
                {
                  step: "02",
                  title: "The Product Information Is Retrieved",
                  detail:
                    "Computing resources process the application request, while storage can provide product photographs and other files.",
                  icon: ShoppingCart,
                  color: "bg-green-100 text-green-700",
                },
                {
                  step: "03",
                  title: "The Application Checks Business Records",
                  detail:
                    "Database services help retrieve product, stock, and relevant account records. Security controls manage access to protected information.",
                  icon: Database,
                  color: "bg-violet-100 text-violet-700",
                },
                {
                  step: "04",
                  title: "The Company Records The Order",
                  detail:
                    "Application processing and database services help record the order and update the relevant business information.",
                  icon: CheckCircle2,
                  color: "bg-cyan-100 text-cyan-700",
                },
                {
                  step: "05",
                  title: "The Company Monitors Its Application",
                  detail:
                    "Monitoring helps the IT team observe application performance, while backup arrangements help prepare for certain data-loss incidents.",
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
                The Company's Order Is Recorded
              </h3>

              <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-slate-600">
                The company operates one shopping application, but several
                cloud capabilities may contribute to completing its business
                process. The business manages the application and its
                responsibilities, while the cloud provider supplies the
                selected services.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
