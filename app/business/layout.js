
import Breadcrumbs from "../../components/Breadcrumb";
import RelatedTopics from "../../components/ContinueReading";

export default function BusinessLayout({ children }) {
  const relatedTopics = [
    // Business Fundamentals
    {
      label: "What Is Business?",
      href: "/business/what-is-business",
    },
    {
      label: "Types Of Business",
      href: "/business/types-of-business",
    },
    {
      label: "Business Models",
      href: "/business/business-models",
    },
    {
      label: "Business Environment",
      href: "/business/business-environment",
    },
    {
      label: "B2B Business",
      href: "/business/b2b-business",
    },
    {
      label: "B2C Business",
      href: "/business/b2c-business",
    },

    // Entrepreneurship
    {
      label: "What Is Entrepreneurship?",
      href: "/business/what-is-entrepreneurship",
    },
    {
      label: "Types Of Entrepreneurs",
      href: "/business/types-of-entrepreneurs",
    },
    {
      label: "Entrepreneurial Skills",
      href: "/business/entrepreneurial-skills",
    },
    {
      label: "How To Become An Entrepreneur",
      href: "/business/how-to-become-an-entrepreneur",
    },
    {
      label: "Entrepreneur Vs Businessperson",
      href: "/business/entrepreneur-vs-businessperson",
    },
    {
      label: "Social Entrepreneurship",
      href: "/business/social-entrepreneurship",
    },
    {
      label: "Entrepreneurial Development Programme",
      href: "/business/entrepreneurial-development-programme",
    },

    // Starting A Business
    {
      label: "How To Start A Business",
      href: "/business/how-to-start-a-business",
    },
    {
      label: "How To Start A Startup",
      href: "/business/how-to-start-a-startup",
    },
    {
      label: "What Is A Startup?",
      href: "/business/what-is-startup",
    },
    {
      label: "Start Business From Home",
      href: "/business/start-business-from-home",
    },
    {
      label: "Start Business Without Money",
      href: "/business/start-business-without-money",
    },

    // Business Structures
    {
      label: "Sole Proprietorship",
      href: "/business/sole-proprietorship",
    },
    {
      label: "Partnership Business",
      href: "/business/partnership-business",
    },
    {
      label: "Limited Liability Partnership",
      href: "/business/limited-liability-partnership",
    },
    {
      label: "One Person Company",
      href: "/business/one-person-company",
    },
    {
      label: "Private Limited Company",
      href: "/business/private-limited-company",
    },
    {
      label: "Public Limited Company",
      href: "/business/public-limited-company",
    },
    {
      label: "What Is MSME?",
      href: "/business/what-is-msme",
    },

    // Business Management And Analysis
    {
      label: "Business Development",
      href: "/business/business-development",
    },
    {
      label: "Business Intelligence",
      href: "/business/business-intelligence",
    },
    {
      label: "Business Analytics",
      href: "/business/business-analytics",
    },
    {
      label: "Business Analyst",
      href: "/business/business-analyst",
    },
    {
      label: "Business Risk",
      href: "/business/business-risk",
    },
    {
      label: "Operations Management",
      href: "/business/operations-management",
    },
    {
      label: "Management Accounting",
      href: "/business/management-accounting",
    },
    {
      label: "Management Information Systems",
      href: "/business/management-information-systems",
    },

    // E-commerce And Retail
    {
      label: "What Is E-commerce?",
      href: "/business/what-is-ecommerce",
    },
    {
      label: "Types Of E-commerce",
      href: "/business/types-of-ecommerce",
    },
    {
      label: "Dropshipping",
      href: "/business/dropshipping",
    },
    {
      label: "What Is A Retailer?",
      href: "/business/what-is-retailer",
    },

    // Finance And International Trade
    {
      label: "Venture Capital",
      href: "/business/venture-capital",
    },
    {
      label: "Import And Export",
      href: "/business/import-and-export",
    },
  ];

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-900">

      {/* Business Section Banner */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        {/* Background Decoration */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-blue-100/60 blur-3xl" />

        <div className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-sky-100/50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            {/* Section Information */}
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-blue-600">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                PriceTag HUB / Business
              </div>

              <h1 className="text-2xl font-medium tracking-tight text-slate-950 sm:text-3xl">
                Business Knowledge Hub
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
                Explore business fundamentals, entrepreneurship,
                business models, company structures, management,
                analytics, e-commerce, finance and international trade.
                Understand how businesses work through practical
                explanations, real-world examples and useful concepts.
              </p>
            </div>

            {/* Knowledge Hub Card */}
            <div className="hidden rounded-2xl border border-blue-100 bg-blue-50 px-5 py-4 sm:block">
              <div className="text-xs font-medium uppercase tracking-widest text-blue-600">
                Knowledge Hub
              </div>

              <div className="mt-1 text-sm font-medium text-blue-900">
                Understand Business Step By Step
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
      <div className="relative w-full">
        {children}
      </div>

      {/* Related Business Topics */}
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <RelatedTopics links={relatedTopics} />
      </div>

    </div>
  );
}
