
export const metadata = {
  title: "Privacy Policy | MintAI",
  description:
    "Read MintAI's Privacy Policy to understand how information is handled across our health and beauty discovery platform.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="page-width" style={{ paddingTop: 48, paddingBottom: 64 }}>
      <div className="section-kicker">LEGAL INFORMATION</div>
      <h1 className="section-title">Privacy Policy</h1>
      <p className="panel-copy">
        Last updated: November 16, 2026
      </p>

      <p>
        MintAI ("we", "our", or "us") is a health and beauty discovery
        platform designed to help users understand health information,
        explore educational resources, discover products and access
        healthcare-related services.
      </p>

      <h2>1. Information We Collect</h2>
      <p>
        MintAI is currently under development. Our website does not
        currently provide user login or account registration. Information
        may be collected in the future when users voluntarily use
        features in the MintAI application or contact us.
      </p>
      <ul>
        <li>Contact information, such as name and email address.</li>
        <li>Information submitted through app features.</li>
        <li>Health reports or details voluntarily submitted for explanation.</li>
        <li>Technical information required to operate and secure our services.</li>
      </ul>

      <h2>2. Health Information and Reports</h2>
      <p>
        If you use health report scanning or related features, information
        you submit may include medical report details. Please share only
        information you are comfortable providing. MintAI is intended to
        provide educational explanations and does not replace professional
        medical advice, diagnosis or treatment.
      </p>

      <h2>3. How We Use Information</h2>
      <ul>
        <li>To provide and improve MintAI features.</li>
        <li>To respond to support requests.</li>
        <li>To explain health and beauty information.</li>
        <li>To maintain platform security and prevent misuse.</li>
        <li>To improve the user experience.</li>
      </ul>

      <h2>4. Data Storage and Security</h2>
      <p>
        MintAI plans to use Supabase and secure server-side systems for
        applicable application data. Security measures will be implemented
        to protect information. However, no online system can guarantee
        absolute security.
      </p>

      <h2>5. User Accounts</h2>
      <p>
        User login and account management are planned for the MintAI
        application, not the public website. If account features are
        introduced, applicable information and account controls will be
        explained to users before or when those features become available.
      </p>

      <h2>6. Payments and Purchases</h2>
      <p>
        Online payment functionality is not currently offered. If payment
        services are introduced in the future, this policy will be updated
        to explain the relevant payment and transaction data practices.
      </p>

      <h2>7. Cookies and Analytics</h2>
      <p>
        The website or application may use essential technical storage,
        cookies or analytics tools where required for functionality,
        security and performance. Details will be updated when such
        services are enabled.
      </p>

      <h2>8. Third-Party Services</h2>
      <p>
        MintAI may provide links or integrations involving healthcare
        providers, laboratories, hospitals, product platforms or other
        third-party services. Those services operate under their own
        privacy policies. Please review their policies before sharing
        information with them.
      </p>

      <h2>9. Data Retention and Your Rights</h2>
      <p>
        Information will be retained only for as long as reasonably
        necessary for the relevant purpose or as required by applicable
        law. Subject to applicable law, users may request access,
        correction or deletion of their personal information by contacting
        us.
      </p>

      <h2>10. Children's Privacy</h2>
      <p>
        MintAI is not intended to independently collect personal
        information from children without appropriate parental or
        guardian involvement and consent where required by law.
      </p>

      <h2>11. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy when our features, services
        or legal requirements change. The latest version will be
        published on this page.
      </p>

      <h2>12. Contact Us</h2>
      <p>
        For privacy questions or requests, contact:
      </p>
      <p>
        <strong>Email:</strong>{" "}
        <a href="mailto:support@mintai.in">support@mintai.in</a>
      </p>
      <p>
        <strong>Website:</strong>{" "}
        <a href="https://mintai.in">mintai.in</a>
      </p>
    </main>
  );
}
