
export const metadata = {
  title: "Affiliate Disclosure | MintAI",
  description:
    "Learn how MintAI uses affiliate links and how affiliate commissions may support our platform.",
};

export default function AffiliateDisclosurePage() {
  return (
    <main className="min-h-screen bg-[#f4faf6] px-5 py-16 text-[#123d30] md:py-24">
      <div className="mx-auto max-w-4xl">
        <p className="mb-4 text-sm font-bold uppercase tracking-widest text-emerald-700">
          TRANSPARENCY & TRUST
        </p>

        <h1 className="text-4xl font-bold md:text-5xl">
          Affiliate Disclosure
        </h1>

        <p className="mt-6 text-lg leading-8 text-slate-600">
          At MintAI, we believe in transparency. This page explains
          how affiliate links may be used on our website.
        </p>

        <div className="mt-10 space-y-8 rounded-3xl border border-emerald-100 bg-white p-7 shadow-sm md:p-10">
          <section>
            <h2 className="text-2xl font-bold">
              1. What Are Affiliate Links?
            </h2>
            <p className="mt-3 leading-8 text-slate-600">
              Some links on MintAI may be affiliate links. This means
              that if you click a link and purchase a product, we may
              receive a small commission at no additional cost to you.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              2. Affiliate Programs
            </h2>
            <p className="mt-3 leading-8 text-slate-600">
              MintAI may participate in affiliate programs offered
              by third-party platforms, including Amazon and other
              product partners. Affiliate participation and links
              may vary over time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              3. Product Recommendations
            </h2>
            <p className="mt-3 leading-8 text-slate-600">
              We aim to provide useful product information and
              recommendations. However, users should independently
              review product details, ingredients, prices and seller
              information before making a purchase.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              4. No Additional Cost
            </h2>
            <p className="mt-3 leading-8 text-slate-600">
              Using an affiliate link generally does not increase
              the price you pay. The commission, where applicable,
              is paid by the affiliate partner.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              5. Health & Medical Information
            </h2>
            <p className="mt-3 leading-8 text-slate-600">
              MintAI provides general educational wellness
              information. Product mentions and affiliate links
              are not medical advice, treatment recommendations
              or guarantees of health benefits. Consult a qualified
              healthcare professional for medical concerns.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              6. Contact Us
            </h2>
            <p className="mt-3 leading-8 text-slate-600">
              If you have questions about this Affiliate Disclosure,
              contact us at:
            </p>
            <a
              href="mailto:support@mintai.in"
              className="mt-3 inline-block font-semibold text-emerald-700 hover:underline"
            >
              support@mintai.in
            </a>
          </section>
        </div>

        <p className="mt-8 text-sm text-slate-500">
          Website: MintAI.in
        </p>
      </div>
    </main>
  );
}
