
import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "About Us",
  description:
    "Learn about PriceTag HUB, its purpose, content approach, and commitment to making useful knowledge easier to discover and understand.",
};

export default function AboutUsPage() {
  return (
    <LegalPage
      title="About PriceTag HUB"
      description="Knowledge, organized. A place to explore ideas, understand concepts, and discover practical information across different fields."
    >
      <p>
        Welcome to <strong>PriceTag HUB</strong>, an information
        and knowledge platform created to make useful information
        easier to discover, understand, and explore.
      </p>

      <p>
        We believe that access to clear and meaningful information
        helps people develop better understanding, evaluate ideas,
        and make more informed decisions in everyday life.
      </p>

      <h2>Our Purpose</h2>

      <p>
        Our purpose is to organize and present knowledge in a
        clear, accessible, and practical way. We aim to make
        complex subjects easier to understand without losing
        the important ideas behind them.
      </p>

      <h2>What We Cover</h2>

      <p>
        PriceTag HUB explores a broad range of subjects,
        including:
      </p>

      <ul>
        <li>Artificial intelligence and emerging technologies</li>
        <li>Economics, markets, and financial concepts</li>
        <li>Psychology, human behaviour, and decision-making</li>
        <li>Business, management, and strategic thinking</li>
        <li>Networking and digital technologies</li>
        <li>Practical technology guides and everyday information</li>
        <li>Other subjects that support learning and exploration</li>
      </ul>

      <h2>Our Content Approach</h2>

      <p>
        We aim to create content that is informative, structured,
        and useful to readers. Our approach emphasizes clear
        explanations, relevant examples, practical context,
        and meaningful exploration of subjects.
      </p>

      <p>
        We continuously work to improve the clarity, usefulness,
        and accuracy of our published information. Content may
        be reviewed and updated as knowledge and circumstances
        change.
      </p>

      <h2>Who We Are</h2>

      <p>
        PriceTag HUB is developed and maintained by
        <strong> K2S INFOTECH</strong>.
      </p>

      <p>
        We aim to build a growing knowledge resource that
        encourages curiosity, independent understanding,
        and informed exploration.
      </p>

      <h2>Our Commitment to Readers</h2>

      <p>
        We value clear communication, responsible information
        sharing, accessible presentation, and continuous
        improvement. Our goal is to help readers explore
        information with greater clarity and confidence.
      </p>

      <h2>Get in Touch</h2>

      <p>
        Have a question, suggestion, correction, or feedback?
        We welcome communication from our readers.
        Visit our <a href="/contact-us">Contact Us</a> page
        to reach us.
      </p>
    </LegalPage>
  );
}
