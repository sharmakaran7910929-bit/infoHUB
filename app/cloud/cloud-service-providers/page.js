
import {
  Cloud,
  Server,
  Database,
  ShieldCheck,
  HardDrive,
  Network,
  Code,
  Globe,
  Zap,
  Lock,
  Activity,
  Smartphone,
  Layers,
  ArrowRight,
  CheckCircle2,
  Building2,
  Cpu,
  Users,
  Gauge,
  Workflow,
  KeyRound,
  Globe2,
} from "lucide-react";
import AdSlot from "../../../components/AdSlot";

export const metadata = {
  title: "Cloud Service Providers | AWS, Google Cloud, Supabase & More",
  description:
    "Understand cloud service providers and compare AWS, Google Cloud, Supabase, Firebase, Hostinger and GoDaddy. Explore their services, real business uses and how to choose the right provider.",
};

const learningGuide = [
  { id: "overview", title: "What Is A Cloud Service Provider?" },
  { id: "how-providers-work", title: "How Providers Work" },
  { id: "aws", title: "Amazon Web Services (AWS)" },
  { id: "google-cloud", title: "Google Cloud" },
  { id: "supabase", title: "Supabase" },
  { id: "firebase", title: "Firebase" },
  { id: "hostinger", title: "Hostinger" },
  { id: "godaddy", title: "GoDaddy" },
  { id: "comparison", title: "Provider Comparison" },
  { id: "choosing", title: "Choosing A Provider" },
  { id: "reality", title: "What Happens In Reality?" },
  { id: "visualization", title: "Business Scenario" },
];

const providers = [
  {
    id: "aws",
    name: "Amazon Web Services",
    short: "AWS",
    category: "Full Cloud Platform",
    color: "orange",
    description:
      "AWS provides a large collection of cloud infrastructure and application services. A business can rent computing power, store files, operate databases, build networks, and run complete applications without purchasing its own physical data-centre equipment.",
    bestFor:
      "Businesses that need flexible infrastructure, custom applications, large-scale workloads, or detailed control over their cloud environment.",
    example:
      "An online retail company can run its website on cloud servers, keep product images in object storage, store orders in a database, and use monitoring services to observe performance.",
    services: [
      {
        name: "Amazon EC2",
        type: "Virtual Servers",
        icon: Server,
        detail:
          "Rent virtual computing machines to run business websites, APIs, applications, and background processes.",
        use: "A company hosts its own application backend on an EC2 instance.",
      },
      {
        name: "Amazon S3",
        type: "Object Storage",
        icon: HardDrive,
        detail:
          "Store files such as product images, documents, videos, backups, and application uploads.",
        use: "A business stores thousands of product images without keeping them on its application server.",
      },
      {
        name: "Amazon RDS",
        type: "Managed Databases",
        icon: Database,
        detail:
          "Run managed relational databases such as PostgreSQL and MySQL without handling every database maintenance task manually.",
        use: "A business stores orders, inventory, employee records, and payment references in a structured database.",
      },
      {
        name: "AWS Lambda",
        type: "Serverless Computing",
        icon: Zap,
        detail:
          "Run code in response to events without maintaining a continuously running application server.",
        use: "A company automatically processes an uploaded invoice when a file arrives.",
      },
      {
        name: "Amazon CloudFront",
        type: "Content Delivery",
        icon: Globe,
        detail:
          "Deliver website files and other content through a distributed content delivery network.",
        use: "A company serves product images and website assets more efficiently to visitors in different regions.",
      },
      {
        name: "Amazon VPC",
        type: "Cloud Networking",
        icon: Network,
        detail:
          "Create logically isolated cloud networks and control how cloud resources communicate.",
        use: "A business separates its public-facing application from private database resources.",
      },
      {
        name: "AWS IAM",
        type: "Identity And Access",
        icon: KeyRound,
        detail:
          "Manage identities, permissions, roles, and access to AWS resources.",
        use: "A company allows its development team to manage application servers without giving everyone administrator access.",
      },
      {
        name: "Amazon CloudWatch",
        type: "Monitoring",
        icon: Activity,
        detail:
          "Collect metrics, logs, and alarms to help teams observe cloud resources and applications.",
        use: "A business receives an alert when its application server experiences unusually high CPU usage.",
      },
    ],
    reality:
      "AWS gives a business many building blocks, but that flexibility also means the business must understand configuration, access permissions, costs, backups, and operational responsibilities. Renting an AWS service does not automatically make the entire application secure or correctly designed.",
    link: "https://aws.amazon.com/products/",
    linkLabel: "Explore AWS Services",
  },
  {
    id: "google-cloud",
    name: "Google Cloud",
    short: "Google Cloud",
    category: "Full Cloud Platform",
    color: "blue",
    description:
      "Google Cloud provides computing, storage, databases, networking, analytics, AI, and application deployment services. Businesses use it to operate software, process information, build data systems, and run applications on Google's cloud infrastructure.",
    bestFor:
      "Businesses building modern applications, data-intensive systems, analytics platforms, AI-powered products, and scalable online services.",
    example:
      "A delivery company can run its application backend on Cloud Run, store business files in Cloud Storage, keep structured records in Cloud SQL, and analyse operational data using BigQuery.",
    services: [
      {
        name: "Compute Engine",
        type: "Virtual Machines",
        icon: Server,
        detail:
          "Create and manage virtual machines for applications, websites, databases, and custom workloads.",
        use: "A company runs a custom business application on a virtual machine.",
      },
      {
        name: "Cloud Storage",
        type: "Object Storage",
        icon: HardDrive,
        detail:
          "Store files, images, backups, videos, and other unstructured business data.",
        use: "A company stores uploaded documents and media files separately from its application.",
      },
      {
        name: "Cloud SQL",
        type: "Managed SQL Database",
        icon: Database,
        detail:
          "Use managed relational databases including PostgreSQL, MySQL, and SQL Server.",
        use: "A business manages structured order and inventory records in a relational database.",
      },
      {
        name: "Cloud Run",
        type: "Managed Application Runtime",
        icon: Zap,
        detail:
          "Deploy containerized applications without managing the underlying server infrastructure directly.",
        use: "A development team deploys an API that can scale according to incoming requests.",
      },
      {
        name: "Google Kubernetes Engine",
        type: "Container Management",
        icon: Layers,
        detail:
          "Run and manage containerized applications using Kubernetes infrastructure.",
        use: "A company operates several connected application services in a coordinated environment.",
      },
      {
        name: "BigQuery",
        type: "Data Analytics",
        icon: Activity,
        detail:
          "Analyse large datasets using a managed data warehouse.",
        use: "A retail business studies sales trends across regions and months.",
      },
      {
        name: "Cloud CDN",
        type: "Content Delivery",
        icon: Globe,
        detail:
          "Deliver content closer to users through Google's content delivery infrastructure.",
        use: "A business improves the delivery of frequently accessed website content.",
      },
      {
        name: "Cloud IAM",
        type: "Access Management",
        icon: KeyRound,
        detail:
          "Control who can access cloud resources and what actions they can perform.",
        use: "A company gives separate permissions to its developers, analysts, and administrators.",
      },
    ],
    reality:
      "Google Cloud is not simply a place to upload a website. It offers infrastructure for complete business systems. A company still needs to choose suitable services, configure access, control spending, and maintain its application.",
    link: "https://cloud.google.com/products",
    linkLabel: "Explore Google Cloud Products",
  },
  {
    id: "supabase",
    name: "Supabase",
    short: "Supabase",
    category: "Backend Development Platform",
    color: "green",
    description:
      "Supabase is a backend platform built around PostgreSQL. It combines a managed database with authentication, storage, realtime capabilities, APIs, and server-side functions. It helps developers build application backends without assembling every backend component independently.",
    bestFor:
      "Businesses and development teams building web applications that need a relational database, user authentication, file storage, and backend functionality.",
    example:
      "A company develops an employee portal. Supabase can store employee records, handle login, keep uploaded documents, and provide database access to the application.",
    services: [
      {
        name: "Supabase Database",
        type: "PostgreSQL Database",
        icon: Database,
        detail:
          "Each project gets a PostgreSQL database for structured information, relationships, queries, and transactions.",
        use: "A company stores employee records, orders, inventory, and application settings.",
      },
      {
        name: "Supabase Auth",
        type: "Authentication",
        icon: Lock,
        detail:
          "Provide sign-up, login, password-based access, passwordless methods, and supported identity-provider integrations.",
        use: "Employees sign in to a private business dashboard.",
      },
      {
        name: "Supabase Storage",
        type: "File Storage",
        icon: HardDrive,
        detail:
          "Store and serve application files such as images, documents, and other uploads.",
        use: "A company stores employee profile pictures and business documents.",
      },
      {
        name: "Supabase Realtime",
        type: "Live Data Updates",
        icon: Activity,
        detail:
          "Receive database changes and support realtime communication between connected application clients.",
        use: "A business dashboard displays new order updates without requiring a manual page refresh.",
      },
      {
        name: "Supabase Edge Functions",
        type: "Server-Side Functions",
        icon: Code,
        detail:
          "Run custom server-side code for application logic and integrations.",
        use: "A business validates an order or communicates with an external payment service through backend code.",
      },
      {
        name: "Supabase APIs",
        type: "Database APIs",
        icon: Network,
        detail:
          "Use generated APIs to interact with database resources, subject to the project's access policies.",
        use: "A web application retrieves permitted product records from its database.",
      },
    ],
    reality:
      "Supabase reduces the amount of backend infrastructure a development team needs to assemble, but it does not remove the need for good database design, access policies, secure application code, and cost monitoring. The business remains responsible for deciding what each application user is allowed to access.",
    link: "https://supabase.com/features",
    linkLabel: "Explore Supabase Features",
  },
  {
    id: "firebase",
    name: "Firebase",
    short: "Firebase",
    category: "Application Development Platform",
    color: "yellow",
    description:
      "Firebase is Google's application development platform. It provides services for authentication, databases, hosting, storage, server-side functions, analytics, app testing, and application monitoring. It is particularly useful when a development team wants ready-to-integrate services for web and mobile applications.",
    bestFor:
      "Businesses developing mobile apps, web applications, realtime experiences, and products that benefit from managed backend services.",
    example:
      "A company builds a mobile delivery application. Firebase can support employee login, live delivery updates, application hosting, and backend functions.",
    services: [
      {
        name: "Firebase Authentication",
        type: "User Authentication",
        icon: Lock,
        detail:
          "Add supported sign-in methods such as email and password, phone authentication, and identity-provider login.",
        use: "Staff members sign in to the company's mobile application.",
      },
      {
        name: "Cloud Firestore",
        type: "NoSQL Database",
        icon: Database,
        detail:
          "Store application data in flexible document-based collections with query and synchronization capabilities.",
        use: "A delivery application stores order documents and delivery status information.",
      },
      {
        name: "Realtime Database",
        type: "Realtime Data",
        icon: Activity,
        detail:
          "Synchronize application data between connected clients in near real time.",
        use: "A business displays live status updates in a tracking dashboard.",
      },
      {
        name: "Firebase Hosting",
        type: "Web Hosting",
        icon: Globe,
        detail:
          "Deploy web application content through Firebase's hosting infrastructure and CDN.",
        use: "A company publishes the frontend of its web application.",
      },
      {
        name: "Firebase App Hosting",
        type: "Full-Stack App Hosting",
        icon: Server,
        detail:
          "Deploy supported dynamic web applications with managed infrastructure backed by Google Cloud.",
        use: "A business deploys a supported full-stack web application.",
      },
      {
        name: "Cloud Functions For Firebase",
        type: "Backend Functions",
        icon: Code,
        detail:
          "Run backend code in response to events and application activity without managing your own server.",
        use: "A business triggers an automated process when an order is created.",
      },
      {
        name: "Cloud Storage For Firebase",
        type: "File Storage",
        icon: HardDrive,
        detail:
          "Store and serve files generated or uploaded by application users.",
        use: "A delivery app stores photos uploaded by delivery staff.",
      },
      {
        name: "Crashlytics",
        type: "App Crash Reporting",
        icon: Activity,
        detail:
          "Collect crash information to help development teams identify and fix application failures.",
        use: "A company investigates why its mobile app crashes on certain devices.",
      },
    ],
    reality:
      "Firebase can make app development faster, especially when its services match the application's data and access patterns. However, choosing a database model, controlling usage, configuring security rules, and understanding platform dependencies remain important business decisions.",
    link: "https://firebase.google.com/products-build",
    linkLabel: "Explore Firebase Products",
  },
  {
    id: "hostinger",
    name: "Hostinger",
    short: "Hostinger",
    category: "Web Hosting Provider",
    color: "purple",
    description:
      "Hostinger provides website hosting products, including shared hosting, managed WordPress hosting, and cloud hosting plans. Businesses use these services to publish websites without independently building and maintaining all the underlying hosting infrastructure.",
    bestFor:
      "Small and medium-sized businesses, content websites, WordPress websites, and businesses that want a managed website-hosting experience.",
    example:
      "A local business purchases a hosting plan, connects its domain, installs WordPress, and publishes its company website.",
    services: [
      {
        name: "Shared Hosting",
        type: "Website Hosting",
        icon: Globe,
        detail:
          "Host websites in an environment where hosting resources are shared among multiple hosting accounts.",
        use: "A small company publishes a basic website describing its services.",
      },
      {
        name: "Cloud Hosting",
        type: "Managed Cloud Hosting",
        icon: Cloud,
        detail:
          "Use a hosting plan with allocated computing, memory, storage, and hosting management features.",
        use: "A growing business chooses a higher-capacity hosting plan for its website.",
      },
      {
        name: "WordPress Hosting",
        type: "Managed WordPress Hosting",
        icon: Layers,
        detail:
          "Host WordPress websites with hosting features designed around the WordPress platform.",
        use: "A business runs a WordPress website with pages, blog posts, and business information.",
      },
      {
        name: "VPS Hosting",
        type: "Virtual Private Server",
        icon: Server,
        detail:
          "Rent a virtual server with greater control over its operating environment and software configuration.",
        use: "A development team installs and configures its own web application stack.",
      },
      {
        name: "Domain Services",
        type: "Domain Registration",
        icon: Globe2,
        detail:
          "Register and manage domain names used to identify a business website.",
        use: "A company registers its brand's web address.",
      },
      {
        name: "Business Email",
        type: "Email Services",
        icon: Users,
        detail:
          "Use email services associated with a business domain, depending on the selected plan.",
        use: "Employees use company-domain email addresses for business communication.",
      },
    ],
    reality:
      "A hosting plan is not the same as having unrestricted access to a large cloud infrastructure platform. The hosting provider manages much of the hosting environment, while the business must still maintain its website, content, application updates, and account security. Exact features depend on the selected plan.",
    link: "https://www.hostinger.com/in/",
    linkLabel: "Explore Hostinger",
  },
  {
    id: "godaddy",
    name: "GoDaddy",
    short: "GoDaddy",
    category: "Domain And Web Hosting Provider",
    color: "black",
    description:
      "GoDaddy is widely known for domain registration and website-related services. It also offers website hosting, WordPress hosting, business email, website-building tools, and other products that help businesses establish and operate an online presence.",
    bestFor:
      "Businesses that need a domain, website hosting, WordPress hosting, business email, or tools to establish their online presence.",
    example:
      "A company registers its domain through GoDaddy, purchases website hosting, connects the domain to the hosting account, and publishes its website.",
    services: [
      {
        name: "Domain Registration",
        type: "Domain Management",
        icon: Globe,
        detail:
          "Register and manage domain names that identify a business website on the internet.",
        use: "A business registers its company name as a website domain.",
      },
      {
        name: "Web Hosting",
        type: "Website Hosting",
        icon: Server,
        detail:
          "Host website files and supported applications so they can be accessed online.",
        use: "A business hosts its company website and service pages.",
      },
      {
        name: "WordPress Hosting",
        type: "WordPress Website Hosting",
        icon: Layers,
        detail:
          "Use hosting products designed for websites built with WordPress.",
        use: "A company operates a WordPress website for publishing news and business updates.",
      },
      {
        name: "Website Builder",
        type: "Website Creation",
        icon: Code,
        detail:
          "Build a website using a managed website-building interface instead of developing every page from scratch.",
        use: "A small business creates a simple online presence without maintaining a custom application.",
      },
      {
        name: "Business Email",
        type: "Email Services",
        icon: Users,
        detail:
          "Use professional email addresses associated with a business domain through available email products.",
        use: "A company communicates with suppliers and clients using its business email address.",
      },
      {
        name: "SSL Certificates",
        type: "Website Encryption",
        icon: ShieldCheck,
        detail:
          "Use supported SSL certificate products to establish encrypted HTTPS connections for websites.",
        use: "A business enables HTTPS so information exchanged with its website is encrypted in transit.",
      },
    ],
    reality:
      "GoDaddy is not equivalent to AWS or Google Cloud in the range of infrastructure services it provides. Its main business value for many smaller companies is domain management, website creation, hosting, and related online services. The exact hosting options and technical controls depend on the product.",
    link: "https://www.godaddy.com/",
    linkLabel: "Explore GoDaddy",
  },
];

const comparison = [
  {
    name: "AWS",
    type: "Full cloud infrastructure",
    strength: "Broad infrastructure and service selection",
    use: "Custom business systems and complex workloads",
  },
  {
    name: "Google Cloud",
    type: "Full cloud infrastructure",
    strength: "Compute, data, analytics, AI and application services",
    use: "Modern applications and data-heavy systems",
  },
  {
    name: "Supabase",
    type: "Backend platform",
    strength: "PostgreSQL, authentication, storage and realtime",
    use: "Web application backends",
  },
  {
    name: "Firebase",
    type: "Application platform",
    strength: "Mobile and web application development services",
    use: "Realtime and mobile applications",
  },
  {
    name: "Hostinger",
    type: "Web hosting provider",
    strength: "Managed website and hosting plans",
    use: "Business websites and WordPress",
  },
  {
    name: "GoDaddy",
    type: "Domain and hosting provider",
    strength: "Domains, website hosting and online presence tools",
    use: "Business websites and domain management",
  },
];

const colorStyles = {
  orange: {
    border: "border-orange-200",
    bg: "bg-orange-50",
    icon: "text-orange-600",
    chip: "bg-orange-100 text-orange-800",
    heading: "text-orange-700",
  },
  blue: {
    border: "border-blue-200",
    bg: "bg-blue-50",
    icon: "text-blue-600",
    chip: "bg-blue-100 text-blue-800",
    heading: "text-blue-700",
  },
  green: {
    border: "border-emerald-200",
    bg: "bg-emerald-50",
    icon: "text-emerald-600",
    chip: "bg-emerald-100 text-emerald-800",
    heading: "text-emerald-700",
  },
  yellow: {
    border: "border-amber-200",
    bg: "bg-amber-50",
    icon: "text-amber-600",
    chip: "bg-amber-100 text-amber-800",
    heading: "text-amber-700",
  },
  purple: {
    border: "border-violet-200",
    bg: "bg-violet-50",
    icon: "text-violet-600",
    chip: "bg-violet-100 text-violet-800",
    heading: "text-violet-700",
  },
  black: {
    border: "border-slate-300",
    bg: "bg-slate-100",
    icon: "text-slate-700",
    chip: "bg-slate-200 text-slate-800",
    heading: "text-slate-800",
  },
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-7 max-w-3xl">
      {eyebrow && (
        <p className="mb-2 text-sm font-bold uppercase tracking-wider text-blue-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, children, color = "blue" }) {
  const styles = colorStyles[color] || colorStyles.blue;

  return (
    <div className={`rounded-2xl border ${styles.border} bg-white p-5`}>
      <div
        className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl ${styles.bg}`}
      >
        <Icon className={`h-5 w-5 ${styles.icon}`} />
      </div>
      <h3 className="font-bold text-slate-900">{title}</h3>
      <div className="mt-2 text-sm leading-6 text-slate-600">{children}</div>
    </div>
  );
}

function ProviderService({ service, color }) {
  const Icon = service.icon;
  const styles = colorStyles[color] || colorStyles.blue;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-md">
      <div className="flex items-start gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${styles.bg}`}
        >
          <Icon className={`h-5 w-5 ${styles.icon}`} />
        </div>
        <div className="min-w-0">
          <h4 className="font-bold text-slate-900">{service.name}</h4>
          <p className={`mt-1 text-xs font-bold ${styles.heading}`}>
            {service.type}
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-600">
        {service.detail}
      </p>

      <div className="mt-4 rounded-xl bg-slate-50 p-3">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
          Business Example
        </p>
        <p className="mt-1 text-sm leading-6 text-slate-700">
          {service.use}
        </p>
      </div>
    </div>
  );
}

function ProviderSection({ provider }) {
  const styles = colorStyles[provider.color] || colorStyles.blue;

  return (
    <section id={provider.id} className="scroll-mt-24">
      <div className={`rounded-3xl border ${styles.border} bg-white p-5 sm:p-7`}>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-3xl">
            <div
              className={`mb-3 inline-flex rounded-full px-3 py-1 text-xs font-bold ${styles.chip}`}
            >
              {provider.category}
            </div>
            <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
              {provider.name}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              {provider.description}
            </p>
          </div>

          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${styles.bg}`}
          >
            <Cloud className={`h-7 w-7 ${styles.icon}`} />
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Suitable For
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              {provider.bestFor}
            </p>
          </div>
          <div className="rounded-2xl bg-blue-50 p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-blue-700">
              Real Business Example
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              {provider.example}
            </p>
          </div>
        </div>

        <div className="mt-8">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-slate-950">
              Important Services Offered
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              What each service does and where a business can use it.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {provider.services.map((service) => (
              <ProviderService
                key={service.name}
                service={service}
                color={provider.color}
              />
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex items-start gap-3">
            <Activity className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div>
              <h3 className="font-bold text-slate-900">
                What This Means In Reality
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                {provider.reality}
              </p>
            </div>
          </div>
        </div>

        <a
          href={provider.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900"
        >
          {provider.linkLabel}
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

function BusinessFlowStep({ icon: Icon, title, description, color }) {
  const styles = colorStyles[color] || colorStyles.blue;

  return (
    <div className="relative rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
      <div
        className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl ${styles.bg}`}
      >
        <Icon className={`h-6 w-6 ${styles.icon}`} />
      </div>
      <h4 className="mt-3 font-bold text-slate-900">{title}</h4>
      <p className="mt-1 text-xs leading-5 text-slate-600">{description}</p>
    </div>
  );
}

export default function CloudServiceProviderPage() {
  return (
<main className="min-h-screen bg-white text-slate-800 flex flex-col items-center">      {/* Hero */}
      <section className="overflow-hidden border-b border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
                <Cloud className="h-4 w-4" />
                Cloud Computing Guide
              </div>

              <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Cloud Service{" "}
                <span className="text-blue-700">Providers</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Where do businesses get the computing power, databases,
                application backends, and website hosting they need? Understand
                the companies behind these services, what they actually offer,
                and how to choose the right provider for a business.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#overview"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-800"
                >
                  Understand Providers
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#comparison"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-blue-800 transition hover:bg-blue-50"
                >
                  Compare Providers
                </a>
              </div>
            </div>

            {/* Hero Diagram */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -left-5 top-10 h-28 w-28 rounded-full bg-blue-200/50 blur-3xl" />
              <div className="absolute -right-5 bottom-5 h-36 w-36 rounded-full bg-sky-300/40 blur-3xl" />

              <div className="relative rounded-3xl border border-blue-200 bg-white/90 p-5 shadow-xl shadow-blue-100 sm:p-7">
                <div className="rounded-2xl bg-gradient-to-r from-blue-700 to-sky-500 p-5 text-white">
                  <div className="flex items-center gap-3">
                    <Building2 className="h-8 w-8" />
                    <div>
                      <p className="text-sm font-bold">A Business</p>
                      <p className="text-xs text-blue-100">
                        Needs digital services
                      </p>
                    </div>
                  </div>
                </div>

                <div className="py-3 text-center">
                  <ArrowRight className="mx-auto h-5 w-5 rotate-90 text-blue-500" />
                  <p className="mt-1 text-xs font-bold text-slate-500">
                    Uses services from
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { name: "AWS", icon: Cloud, color: "orange" },
                    { name: "Google Cloud", icon: Globe, color: "blue" },
                    { name: "Supabase", icon: Database, color: "green" },
                    { name: "Firebase", icon: Zap, color: "yellow" },
                    { name: "Hostinger", icon: Server, color: "purple" },
                    { name: "GoDaddy", icon: Globe2, color: "black" },
                  ].map((item) => {
                    const Icon = item.icon;
                    const styles = colorStyles[item.color];

                    return (
                      <div
                        key={item.name}
                        className={`flex items-center gap-2 rounded-xl border ${styles.border} ${styles.bg} p-3`}
                      >
                        <Icon className={`h-5 w-5 ${styles.icon}`} />
                        <span className="text-xs font-bold text-slate-800">
                          {item.name}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center">
                  <p className="text-xs font-bold text-emerald-800">
                    Computing • Data • Applications • Websites
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Learning Guide */}
        <aside className="mb-12 hidden rounded-2xl border border-blue-100 bg-blue-50/70 p-6 lg:block">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-blue-700" />
            <h2 className="text-lg font-bold text-slate-950">
              What You Will Understand
            </h2>
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Use this guide to move directly to any part of the topic.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-3 xl:grid-cols-3">
            {learningGuide.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group flex items-center gap-3 text-sm text-slate-700 transition hover:text-blue-700"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-bold text-blue-700 shadow-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-bold">{item.title}</span>
                <ArrowRight className="ml-auto h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </aside>

        <div className="mx-auto w-full max-w-5xl space-y-16">
          {/* Overview */}
          <section id="overview" className="scroll-mt-24">
            <SectionHeading
              eyebrow="Start With The Basics"
              title={
                <>
                  What Is A <span className="text-blue-700">Cloud Service Provider?</span>
                </>
              }
              description="A company does not have to purchase every server, storage device, and networking component itself. It can obtain these resources and services from a provider that operates cloud infrastructure."
            />

            <div className="grid gap-5 md:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-4 text-sm leading-7 text-slate-600">
                <p>
                  A cloud service provider is a company that makes computing
                  resources or software services available over a network,
                  usually the internet. A business can use these services to
                  operate its website, store information, run applications,
                  manage users, or process business data.
                </p>
                <p>
                  Think about a company that wants to launch an online store.
                  It needs a website, a place to store product information,
                  space for product images, and computing resources to process
                  orders. Instead of purchasing and maintaining all the
                  physical equipment, it can obtain suitable services from
                  cloud providers.
                </p>
                <p>
                  The provider supplies the selected service. The business
                  configures and uses it according to its requirements. The
                  exact division of responsibilities depends on the product.
                </p>
              </div>

              <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-sky-100 p-5">
                <h3 className="font-bold text-slate-900">
                  A Simple Business Example
                </h3>
                <div className="mt-4 space-y-3">
                  {[
                    ["Website", "Displays products and services", Globe],
                    ["Database", "Stores business records", Database],
                    ["Storage", "Keeps images and documents", HardDrive],
                    ["Computing", "Runs application code", Cpu],
                  ].map(([name, detail, Icon]) => (
                    <div
                      key={name}
                      className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100">
                        <Icon className="h-4 w-4 text-blue-700" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {name}
                        </p>
                        <p className="text-xs text-slate-500">{detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
<AdSlot />
          {/* How providers work */}
          <section id="how-providers-work" className="scroll-mt-24">
            <SectionHeading
              eyebrow="The Connection"
              title={
                <>
                  How Do Cloud <span className="text-blue-700">Providers Work?</span>
                </>
              }
              description="A provider makes a service available, and a business connects its application or systems to that service."
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <InfoCard
                icon={Building2}
                title="1. Business Need"
                color="blue"
              >
                A company needs computing, a database, file storage, or a
                website.
              </InfoCard>
              <InfoCard
                icon={Cloud}
                title="2. Provider"
                color="purple"
              >
                It selects a provider and chooses a suitable service or plan.
              </InfoCard>
              <InfoCard
                icon={Network}
                title="3. Connection"
                color="green"
              >
                Its application connects through supported interfaces,
                dashboards, or network connections.
              </InfoCard>
              <InfoCard
                icon={Activity}
                title="4. Operation"
                color="orange"
              >
                The business uses the service and monitors its performance,
                access, and cost.
              </InfoCard>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="font-bold text-slate-900">
                One Important Distinction
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                A cloud provider does not necessarily build or operate the
                business's complete application. For example, AWS may provide
                a virtual server, while the business's development team installs
                and maintains the application running on it. A managed platform
                such as Supabase handles more backend components on the
                business's behalf.
              </p>
            </div>
          </section>

          {/* Provider Sections */}
          <section className="space-y-10">
            <div>
              <SectionHeading
                eyebrow="Major Providers"
                title={
                  <>
                    Important Cloud <span className="text-blue-700">Service Providers</span>
                  </>
                }
                description="Each provider has a different focus. Some offer extensive infrastructure, some simplify application backends, and others concentrate on website hosting and domains."
              />
            </div>

            {providers.map((provider) => (
              <ProviderSection key={provider.id} provider={provider} />
            ))}
          </section>
<AdSlot />
          {/* Comparison */}
          <section id="comparison" className="scroll-mt-24">
            <SectionHeading
              eyebrow="Understand The Difference"
              title={
                <>
                  Cloud Provider <span className="text-blue-700">Comparison</span>
                </>
              }
              description="These providers may overlap in some capabilities, but they are designed around different business requirements."
            />

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                  <thead className="bg-slate-900 text-white">
                    <tr>
                      <th className="p-4 font-bold">Provider</th>
                      <th className="p-4 font-bold">Main Category</th>
                      <th className="p-4 font-bold">Main Strength</th>
                      <th className="p-4 font-bold">Common Business Use</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.map((item, index) => (
                      <tr
                        key={item.name}
                        className={
                          index % 2 === 0 ? "bg-white" : "bg-slate-50"
                        }
                      >
                        <td className="border-t border-slate-200 p-4 font-bold text-slate-900">
                          {item.name}
                        </td>
                        <td className="border-t border-slate-200 p-4 text-slate-600">
                          {item.type}
                        </td>
                        <td className="border-t border-slate-200 p-4 text-slate-600">
                          {item.strength}
                        </td>
                        <td className="border-t border-slate-200 p-4 text-slate-600">
                          {item.use}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="mt-3 text-xs leading-6 text-slate-500">
              This is a practical category comparison, not a ranking. Actual
              features, pricing, limits, and availability vary by product and
              plan.
            </p>
          </section>

          {/* Choosing a provider */}
          <section id="choosing" className="scroll-mt-24">
            <SectionHeading
              eyebrow="Making A Practical Decision"
              title={
                <>
                  How Should A Business <span className="text-blue-700">Choose A Provider?</span>
                </>
              }
              description="The right choice depends on what the business is building, how much control it needs, and which technical responsibilities it can manage."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <InfoCard
                icon={Globe}
                title="A Basic Company Website"
                color="blue"
              >
                A managed hosting provider such as Hostinger or GoDaddy may
                be suitable when the main requirement is publishing a
                conventional website.
              </InfoCard>

              <InfoCard
                icon={Database}
                title="A Custom Web Application"
                color="green"
              >
                Supabase or Firebase may reduce backend development work when
                the application's requirements fit their services.
              </InfoCard>

              <InfoCard
                icon={Server}
                title="A Custom Infrastructure Setup"
                color="orange"
              >
                AWS or Google Cloud may be suitable when the business needs
                virtual machines, networking, managed databases, or more
                control over its infrastructure.
              </InfoCard>

              <InfoCard
                icon={Activity}
                title="A Data-Heavy Business System"
                color="purple"
              >
                A full cloud platform may be appropriate when the business
                needs analytics, large-scale data processing, or multiple
                connected cloud services.
              </InfoCard>
            </div>

            <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                <div>
                  <h3 className="font-bold text-slate-900">
                    Do Not Choose Only By Brand Name
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    Before selecting a provider, check its pricing model,
                    storage and bandwidth limits, database requirements,
                    backup options, access controls, support, migration
                    options, and the amount of technical management required.
                    A popular provider is not automatically the right provider
                    for every business.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Reality */}
          <section id="reality" className="scroll-mt-24">
            <SectionHeading
              eyebrow="Beyond The Marketing"
              title={
                <>
                  The Reality Of Using <span className="text-blue-700">Cloud Services</span>
                </>
              }
              description="Moving a business system to the cloud changes where resources are operated. It does not remove every technical or business responsibility."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                <h3 className="flex items-center gap-2 font-bold text-emerald-900">
                  <CheckCircle2 className="h-5 w-5" />
                  What The Provider Helps With
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                  <li>• Makes selected computing resources available.</li>
                  <li>• Operates the infrastructure covered by its service.</li>
                  <li>• Provides management tools and service interfaces.</li>
                  <li>• Offers service-specific availability and support commitments.</li>
                  <li>• Handles certain maintenance tasks for managed products.</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <h3 className="flex items-center gap-2 font-bold text-amber-900">
                  <ShieldCheck className="h-5 w-5" />
                  What The Business Still Needs To Do
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                  <li>• Configure applications and access permissions correctly.</li>
                  <li>• Protect business accounts and credentials.</li>
                  <li>• Choose suitable backup and recovery arrangements.</li>
                  <li>• Monitor resource usage and unexpected charges.</li>
                  <li>• Maintain application code and business data.</li>
                </ul>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="font-bold text-slate-900">
                Cloud Does Not Mean Responsibility-Free
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                For example, a provider may operate the physical servers and
                maintain the infrastructure. However, the business may still
                be responsible for its application code, database permissions,
                employee access, and the information it stores. Managed services
                shift some operational work to the provider, but they do not
                automatically make every business configuration safe.
              </p>
            </div>
          </section>
<AdSlot />
          {/* Final Visualization */}
          <section id="visualization" className="scroll-mt-24">
            <SectionHeading
              eyebrow="See The Whole Picture"
              title={
                <>
                  A Business Uses <span className="text-blue-700">Cloud Services</span>
                </>
              }
              description="Imagine a company launching an online store. Follow how different services work together when the company receives and processes an order."
            />

            <div className="rounded-3xl border border-blue-200 bg-gradient-to-br from-slate-50 via-blue-50 to-sky-100 p-5 sm:p-7">
              <div className="mb-6 rounded-2xl bg-slate-900 p-5 text-white">
                <div className="flex items-center gap-3">
                  <Building2 className="h-8 w-8 text-sky-300" />
                  <div>
                    <h3 className="font-bold">Online Retail Business</h3>
                    <p className="mt-1 text-xs text-slate-300">
                      Its website, application, and business records
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <BusinessFlowStep
                  icon={Globe}
                  title="Website"
                  description="Displays products and accepts an order."
                  color="blue"
                />
                <BusinessFlowStep
                  icon={Server}
                  title="Application"
                  description="Processes the business request."
                  color="purple"
                />
                <BusinessFlowStep
                  icon={Database}
                  title="Database"
                  description="Records order and inventory information."
                  color="green"
                />
                <BusinessFlowStep
                  icon={HardDrive}
                  title="File Storage"
                  description="Keeps product images and documents."
                  color="orange"
                />
              </div>

              <div className="my-5 flex items-center justify-center gap-2 text-xs font-bold text-blue-700">
                <ArrowRight className="h-4 w-4 rotate-90" />
                <span>Connected Cloud Services</span>
                <ArrowRight className="h-4 w-4 rotate-90" />
              </div>

              <div className="rounded-2xl border border-blue-200 bg-white p-5">
                <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100">
                    <CheckCircle2 className="h-6 w-6 text-emerald-700" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Order Recorded Successfully
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      The business can now view the order, update its inventory,
                      and continue its delivery process using the connected
                      application services.
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-center text-xs leading-6 text-slate-500">
                This is an illustrative architecture. A real business may use
                one provider for several services or combine services from
                multiple providers, depending on its design.
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
