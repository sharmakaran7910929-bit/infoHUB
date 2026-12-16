
import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Read the PriceTag HUB Privacy Policy to understand information collection, cookies, Google Analytics, advertising technologies, and user privacy.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="This policy explains how PriceTag HUB handles information, cookies, analytics, advertising technologies, and privacy."
    >
      <p>
        <strong>Effective date:</strong> December 16, 2026
      </p>

      <p>
        PriceTag HUB, operated by K2S INFOTECH, respects
        the privacy of its visitors. This Privacy Policy
        explains what information may be collected when
        you visit our website and how that information
        may be used.
      </p>

      <h2>1. Information We Collect</h2>

      <p>
        When you visit PriceTag HUB, certain information
        may be collected automatically through website
        infrastructure, analytics services, and other
        technologies.
      </p>

      <p>This information may include:</p>

      <ul>
        <li>Browser type and version</li>
        <li>Device and operating system information</li>
        <li>Pages visited and interactions with the website</li>
        <li>Approximate geographic information</li>
        <li>Referring pages and traffic sources</li>
        <li>Technical information such as IP addresses, where processed by relevant services</li>
      </ul>

      <p>
        We do not intentionally request sensitive personal
        information through ordinary browsing.
      </p>

      <h2>2. How We Use Information</h2>

      <p>Information may be used to:</p>

      <ul>
        <li>Operate and maintain the website</li>
        <li>Understand website traffic and visitor behaviour</li>
        <li>Improve content quality and website navigation</li>
        <li>Identify technical problems and improve performance</li>
        <li>Protect the website against misuse and security threats</li>
        <li>Support advertising and measure advertising performance where applicable</li>
      </ul>

      <h2>3. Google Analytics</h2>

      <p>
        PriceTag HUB uses Google Analytics to understand
        website usage and improve the visitor experience.
      </p>

      <p>
        Google Analytics may use cookies and similar
        technologies to collect information about website
        interactions, traffic sources, devices, and browsing
        activity on our website.
      </p>

      <p>
        Information processed through Google Analytics
        is subject to Google's applicable privacy terms
        and policies.
      </p>

      <p>
        Learn more:
        {" "}
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Privacy Policy
        </a>.
      </p>

      <h2>4. Advertising and Google AdSense</h2>

      <p>
        PriceTag HUB may display advertisements through
        Google AdSense and other advertising services.
      </p>

      <p>
        Third-party advertising providers, including Google,
        may use cookies or similar technologies to serve
        advertisements, measure advertising performance,
        prevent invalid activity, and provide relevant
        advertising where permitted.
      </p>

      <p>
        Google's advertising technologies may use information
        from visits to this and other websites, subject to
        the applicable settings, consent requirements,
        and privacy policies.
      </p>

      <p>
        Visitors can learn more about Google's advertising
        practices and manage relevant advertising settings
        through:
      </p>

      <ul>
        <li>
          <a
            href="https://policies.google.com/technologies/ads"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Advertising Technologies
          </a>
        </li>
        <li>
          <a
            href="https://myadcenter.google.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google My Ad Center
          </a>
        </li>
      </ul>

      <h2>5. Cookies and Similar Technologies</h2>

      <p>
        Cookies are small files stored on a visitor's
        device by websites and online services.
      </p>

      <p>
        We and our service providers may use cookies
        and similar technologies for website functionality,
        analytics, security, and advertising purposes.
      </p>

      <p>
        You can manage or disable cookies through your
        browser settings. However, disabling certain
        cookies may affect website functionality or
        the availability of some features.
      </p>

      <h2>6. Third-Party Services and Links</h2>

      <p>
        Our website may contain links to external websites
        and services. These third parties operate under
        their own privacy policies and practices.
      </p>

      <p>
        We are not responsible for the privacy practices
        or content of external websites.
      </p>

      <h2>7. Data Security</h2>

      <p>
        We take reasonable measures to maintain website
        security and protect information processed through
        our services. However, no method of internet
        transmission or electronic storage can be
        guaranteed to be completely secure.
      </p>

      <h2>8. Children's Privacy</h2>

      <p>
        PriceTag HUB is a general information website
        and is not specifically directed at children
        under the age of 13.
      </p>

      <p>
        We do not knowingly collect personal information
        from children in violation of applicable privacy
        laws. If you believe a child has provided personal
        information to us, please contact us.
      </p>

      <h2>9. Your Privacy Choices</h2>

      <p>
        Depending on your location and applicable laws,
        you may have rights relating to access, correction,
        deletion, restriction, or objection to certain
        processing of your personal information.
      </p>

      <p>
        You may also manage cookies through your browser
        and advertising preferences through the relevant
        third-party services.
      </p>

      <h2>10. Changes to This Privacy Policy</h2>

      <p>
        We may update this Privacy Policy from time to
        time to reflect changes in our website, services,
        legal requirements, or data practices.
      </p>

      <p>
        Any updated version will be published on this page
        with a revised update date.
      </p>

      <h2>11. Contact Us</h2>

      <p>
        If you have questions or concerns about this
        Privacy Policy, please visit our
        <a href="/contact-us"> Contact Us </a>
        page.
      </p>
    </LegalPage>
  );
}
