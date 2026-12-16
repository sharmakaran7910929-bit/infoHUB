
import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Disclaimer",
  description:
    "Read the PriceTag HUB disclaimer regarding informational content, accuracy, professional advice, external links, and advertising.",
};

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      description="Important information about the nature, accuracy, limitations, and use of content published on PriceTag HUB."
    >
      <p>
        The information published on PriceTag HUB is
        provided for general informational, educational,
        and knowledge-sharing purposes.
      </p>

      <p>
        By accessing and using this website, you acknowledge
        and agree to the following disclaimer.
      </p>

      <h2>1. General Information</h2>

      <p>
        PriceTag HUB aims to present information,
        explanations, concepts, and practical guides
        across a wide range of subjects.
      </p>

      <p>
        Although we make reasonable efforts to provide
        useful and accurate information, we do not
        guarantee that all published content is
        complete, current, or free from errors.
      </p>

      <h2>2. No Professional Advice</h2>

      <p>
        Content on PriceTag HUB should not be considered
        a replacement for professional advice.
      </p>

      <ul>
        <li>
          <strong>Financial and economic topics:</strong>
          General explanations are not personalized
          investment, tax, or financial recommendations.
        </li>
        <li>
          <strong>Technology topics:</strong>
          Technical information may vary depending on
          devices, software versions, and configurations.
        </li>
        <li>
          <strong>Psychology topics:</strong>
          Educational explanations are not a substitute
          for professional mental health assessment
          or treatment.
        </li>
        <li>
          <strong>Business topics:</strong>
          General business information does not guarantee
          particular commercial outcomes.
        </li>
      </ul>

      <p>
        Always consider your circumstances and seek
        qualified professional guidance when necessary.
      </p>

      <h2>3. Accuracy and Updates</h2>

      <p>
        Information, technologies, regulations, and
        industry practices can change over time.
      </p>

      <p>
        We may review and update published material
        when necessary. However, we cannot guarantee
        that every page will always reflect the latest
        developments.
      </p>

      <h2>4. External Websites</h2>

      <p>
        PriceTag HUB may provide links to third-party
        websites, references, and external resources
        to help readers explore a subject further.
      </p>

      <p>
        We do not control or guarantee the accuracy,
        reliability, availability, or content of
        external websites. Accessing them is at
        your own discretion.
      </p>

      <h2>5. Advertising and Affiliate Links</h2>

      <p>
        PriceTag HUB may display third-party
        advertisements, including advertisements
        provided through Google AdSense.
      </p>

      <p>
        We may also introduce affiliate links or
        partnerships in the future. Where applicable,
        we intend to identify commercial or affiliate
        relationships clearly.
      </p>

      <p>
        Clicking an advertisement or affiliate link
        may take you to an external website.
        Transactions, purchases, and interactions
        with third parties are governed by their
        respective terms and policies.
      </p>

      <h2>6. Limitation of Responsibility</h2>

      <p>
        Your use of information available on this
        website is at your own discretion.
      </p>

      <p>
        To the extent permitted by applicable law,
        PriceTag HUB and K2S INFOTECH are not
        responsible for decisions, losses, or
        consequences arising from reliance on
        general informational content.
      </p>

      <h2>7. Changes to This Disclaimer</h2>

      <p>
        We may update this disclaimer as our website,
        content, services, and applicable requirements
        evolve. The revised version will be published
        on this page.
      </p>

      <h2>8. Contact Us</h2>

      <p>
        If you have questions about this disclaimer
        or any published information, please visit
        our <a href="/contact-us">Contact Us</a> page.
      </p>
    </LegalPage>
  );
}
