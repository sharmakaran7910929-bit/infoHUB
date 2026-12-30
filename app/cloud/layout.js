
import Breadcrumbs from "../../components/Breadcrumb";
import RelatedTopics from "../../components/ContinueReading";

export default function CloudComputingLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* Cloud Computing Section Banner */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">

        {/* Background Decoration */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-blue-100/60 blur-3xl" />

        <div className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-indigo-100/50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            {/* Section Information */}
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-blue-600">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                PriceTag HUB / Cloud Computing
              </div>

              <h1 className="text-2xl font-medium tracking-tight text-slate-950 sm:text-3xl">
                Cloud Computing
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
                Explore cloud computing concepts, deployment models, service
                architectures, infrastructure, virtualization, containers,
                and the technologies used to build, manage, and scale modern
                cloud-based systems.
              </p>
            </div>

            {/* Knowledge Hub Card */}
            <div className="hidden rounded-2xl border border-blue-100 bg-blue-50 px-5 py-4 sm:block">
              <div className="text-xs font-medium uppercase tracking-widest text-blue-500">
                Knowledge Hub
              </div>

              <div className="mt-1 text-sm font-medium text-blue-900">
                Understand cloud. Explore technology. Build knowledge.
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Breadcrumbs */}
      <div className="mx-auto w-full max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
        <Breadcrumbs />
      </div>

      {/* Page Content */}
      <div className="relative">
        {children}
      </div>

      {/* Related Cloud Computing Topics */}
      <RelatedTopics
        title="Explore More About Cloud Computing"
        links={[
          {
            href: "/cloud/what-is-cloud-computing",
            label: "What Is Cloud Computing",
          },
          {
            href: "/cloud/how-cloud-computing-works",
            label: "How Does Cloud Computing Work",
          },
          {
            href: "/cloud/cloud-computing-examples",
            label: "Cloud Computing Examples",
          },
          {
            href: "/cloud/cloud-computing-services",
            label: "Cloud Computing Services",
          },
          {
            href: "/cloud/cloud-service-providers",
            label: "Cloud Service Providers",
          },
          {
            href: "/cloud/types-of-cloud-computing",
            label: "Types of Cloud Computing",
          },
          {
            href: "/cloud/public-cloud",
            label: "Public Cloud",
          },
          {
            href: "/cloud/private-cloud",
            label: "Private Cloud",
          },
          {
            href: "/cloud/virtual-private-cloud",
            label: "Virtual Private Cloud (VPC)",
          },
          {
            href: "/cloud/hybrid-cloud",
            label: "Hybrid Cloud",
          },
          {
            href: "/cloud/public-vs-private-vs-hybrid-cloud",
            label: "Public vs Private vs Hybrid Cloud",
          },
          {
            href: "/cloud/saas",
            label: "Software as a Service (SaaS)",
          },
          {
            href: "/cloud/iaas",
            label: "Infrastructure as a Service (IaaS)",
          },
          {
            href: "/cloud/paas",
            label: "Platform as a Service (PaaS)",
          },
          {
            href: "/cloud/iaas-vs-paas-vs-saas",
            label: "IaaS vs PaaS vs SaaS",
          },
          {
            href: "/cloud/serverless-computing",
            label: "Serverless Computing",
          },
          {
            href: "/cloud/cloud-infrastructure",
            label: "Cloud Infrastructure",
          },
          {
            href: "/cloud/cloud-architecture",
            label: "Cloud Architecture",
          },
          {
            href: "/cloud/cloud-network-architecture",
            label: "Cloud Network Architecture",
          },
          {
            href: "/cloud/cloud-virtualization",
            label: "Cloud Virtualization",
          },
          {
            href: "/cloud/load-balancing",
            label: "Load Balancing",
          },
          {
            href: "/cloud/containerization",
            label: "Containerization",
          },
          {
            href: "/cloud/docker",
            label: "Docker",
          },
          {
            href: "/cloud/docker-image",
            label: "Docker Image",
          },
          {
            href: "/cloud/kubernetes",
            label: "Kubernetes",
          },
          {
            href: "/cloud/docker-vs-kubernetes",
            label: "Docker vs Kubernetes",
          },
          {
            href: "/cloud/container-registry",
            label: "Container Registry",
          },
          {
            href: "/cloud/cloud-computing-advantages-disadvantages",
            label: "Advantages and Disadvantages of Cloud Computing",
          },
          {
            href: "/cloud/cloud-computing-for-small-business",
            label: "Cloud Computing for Small Businesses",
          },
          {
            href: "/cloud/cloud-computing-security",
            label: "Cloud Computing Security",
          },
          {
            href: "/cloud/cloud-storage",
            label: "Cloud Storage",
          },
        ]}
      />

    </div>
  );
}
