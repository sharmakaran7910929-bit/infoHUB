
import Link from "next/link";
import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact PriceTag HUB for general enquiries, feedback, content corrections, suggestions, and other website-related questions.",
};

const CONTACT_EMAIL = "YOUR_OFFICIAL_EMAIL@example.com";

export default function ContactUsPage() {
  return (
    <LegalPage
      title="Contact Us"
      description="We welcome your questions, feedback, suggestions, and content-related enquiries."
    >
      <p>
        Thank you for visiting PriceTag HUB. We value feedback
        from our readers and welcome communication regarding
        our website and published information.
      </p>

      <h2>How Can We Help?</h2>

      <p>
        You can contact us regarding the following matters:
      </p>

      <ul>
        <li>General questions about PriceTag HUB</li>
        <li>Suggestions for new topics and improvements</li>
        <li>Corrections or clarification of published information</li>
        <li>Reporting broken links or technical issues</li>
        <li>Copyright and content-related enquiries</li>
        <li>Business and collaboration enquiries</li>
      </ul>

      <h2>Email Support</h2>

      <p>
        For website-related enquiries, please contact us
        through our official email address:
      </p>

      <div className="my-6 rounded-2xl border border-blue-100
        bg-blue-50/60 p-5">
        <p className="mb-2 text-sm font-semibold text-slate-900">
          Email Address
        </p>

        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="break-all text-base font-semibold"
        >
          {CONTACT_EMAIL}
        </a>
      </div>

      <h2>Helpful Information</h2>

      <p>
        To help us understand your enquiry, please include
        a clear subject and sufficient details in your message.
        If you are reporting an issue with a particular page,
        include its URL.
      </p>

      <p>
        We aim to review genuine enquiries and respond
        when a response is necessary. Response times may
        vary depending on the nature and volume of enquiries.
      </p>

      <h2>About Our Website</h2>

      <p>
        PriceTag HUB is developed and maintained by
        <strong> K2S INFOTECH</strong>.
      </p>

      <p>
        You can also learn more about our platform on our
        <Link href="/about-us"> About Us </Link>
        page.
      </p>
    </LegalPage>
  );
}
