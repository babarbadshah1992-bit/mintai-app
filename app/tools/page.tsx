
import Link from "next/link";

const calculators = [
  { name: "BMI Calculator", slug: "bmi-calculator", category: "Body Health", icon: "⚖️" },
  { name: "BMR Calculator", slug: "bmr-calculator", category: "Nutrition", icon: "🔥" },
  { name: "Body Fat Calculator", slug: "body-fat-calculator", category: "Body Health", icon: "📊" },
  { name: "Calorie Calculator", slug: "calorie-calculator", category: "Nutrition", icon: "🥗" },
  { name: "Water Intake Calculator", slug: "water-intake-calculator", category: "Nutrition", icon: "💧" },
  { name: "Protein Intake Calculator", slug: "protein-intake-calculator", category: "Fitness", icon: "💪" },
  { name: "Ideal Weight Calculator", slug: "ideal-weight-calculator", category: "Body Health", icon: "🎯" },
  { name: "Macro Calculator", slug: "macro-calculator", category: "Nutrition", icon: "🍽️" },
  { name: "Waist-to-Height Ratio", slug: "waist-to-height-calculator", category: "Body Health", icon: "📏" },
  { name: "Waist-to-Hip Ratio", slug: "waist-to-hip", category: "Body Health", icon: "📐" },
  { name: "Heart Rate Calculator", slug: "heart-rate-calculator", category: "Fitness", icon: "❤️" },
];

export default function HealthToolsPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#f5fbf7", padding: "65px 20px", fontFamily: "Arial, sans-serif" }}>
      <div style={{ maxWidth: 1200, margin: "auto" }}>
        <Link href="/" style={{ color: "#148653", textDecoration: "none" }}>
          ← Back to MintAI
        </Link>

        <div style={{ textAlign: "center", margin: "45px 0" }}>
          <p style={{ color: "#159b58", fontWeight: 700, letterSpacing: 2 }}>
            MINTAI HEALTH INTELLIGENCE
          </p>
          <h1 style={{ fontSize: "clamp(32px, 5vw, 52px)", color: "#073e30", margin: "15px 0" }}>
            Health & Fitness Calculators
          </h1>
          <p style={{ color: "#61786e" }}>
            Explore 11 helpful calculators for your health, fitness and nutrition goals.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: 22
        }}>
          {calculators.map((tool) => (
            
<Link
  key={tool.slug}
  href={`/tools/${tool.slug}`}
  className="calculator-card"
>
  <span className="feature-icon">
    {tool.icon}
  </span>

  <span className="calculator-category">
    {tool.category.toUpperCase()}
  </span>

  <strong>{tool.name}</strong>

  <span className="calculator-link">
    Open Calculator →
  </span>
</Link>

          ))}
        </div>

        <p style={{ textAlign: "center", color: "#73877c", marginTop: 45, fontSize: 13 }}>
          These calculators provide general estimates and do not replace professional medical advice.
        </p>
      </div>
    </main>
  );
}
