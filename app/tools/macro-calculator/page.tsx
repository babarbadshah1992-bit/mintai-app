
"use client";

import { useState } from "react";

export default function MacroCalculator() {
  const [calories, setCalories] = useState("2000");
  const [goal, setGoal] = useState("balanced");
  const [result, setResult] = useState<{
    protein: number;
    carbs: number;
    fat: number;
    calories: number;
  } | null>(null);

  const splits: Record<string, number[]> = {
    balanced: [25, 50, 25],
    weightloss: [35, 40, 25],
    muscle: [30, 45, 25],
    lowcarb: [35, 25, 40],
  };

  const calculate = () => {
    const kcal = Number(calories);

    if (!Number.isFinite(kcal) || kcal < 800 || kcal > 10000) {
      alert("Please enter calories between 800 and 10,000.");
      return;
    }

    const [p, c, f] = splits[goal];

    setResult({
      protein: Math.round((kcal * p / 100) / 4),
      carbs: Math.round((kcal * c / 100) / 4),
      fat: Math.round((kcal * f / 100) / 9),
      calories: kcal,
    });
  };

  return (
    <main className="macro-page">
      <style>{`
        .macro-page {
          min-height:100vh;
          padding:65px 5%;
          background:linear-gradient(135deg,#effaf5,#f7fbf9);
          color:#183d35;
          font-family:Arial,sans-serif;
        }
        .macro-heading{text-align:center;margin-bottom:38px}
        .macro-heading small{letter-spacing:3px;font-weight:800;color:#16876c}
        .macro-heading h1{font-size:clamp(30px,4vw,46px);margin:15px 0}
        .macro-heading p,.macro-muted{color:#80958d;line-height:1.7}
        .macro-layout{display:grid;grid-template-columns:1.1fr 1fr;gap:28px;max-width:1250px;margin:auto}
        .macro-card{background:white;border:1px solid #dcece4;border-radius:28px;padding:36px;box-shadow:0 15px 45px #18644610}
        .macro-card h2{font-size:27px;margin:0 0 12px}
        .macro-label{display:block;font-weight:700;margin:27px 0 10px}
        .macro-input,.macro-select{width:100%;padding:17px;border:1px solid #dcece4;border-radius:15px;background:#fbfdfc;color:#183d35;font-size:17px}
        .macro-options{display:grid;grid-template-columns:1fr 1fr;gap:10px}
        .macro-option{padding:15px 8px;border:1px solid #dcece4;border-radius:14px;background:#f8fbf9;color:#42675c;cursor:pointer;font-weight:700}
        .macro-option.active{background:#ddf6eb;border-color:#16aa7d;color:#087b5d}
        .macro-button{width:100%;margin-top:30px;padding:20px;border:0;border-radius:16px;color:white;background:linear-gradient(100deg,#118d70,#20bd87);font-size:17px;font-weight:800;cursor:pointer}
        .macro-result{text-align:center;min-height:470px}
        .macro-total{font-size:48px;font-weight:900;color:#087d60;margin:25px 0}
        .macro-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:30px}
        .macro-item{padding:20px 8px;border-radius:17px;background:#f0f8f4}
        .macro-item strong{display:block;font-size:25px;margin:10px 0;color:#087d60}
        .macro-item span{font-size:12px;color:#71877f}
        .macro-bar{height:14px;display:flex;overflow:hidden;border-radius:20px;margin:28px 0 10px;background:#e6eee9}
        .macro-bar span:nth-child(1){background:#159b77}
        .macro-bar span:nth-child(2){background:#65bfa0}
        .macro-bar span:nth-child(3){background:#e6b96b}
        .macro-note{margin-top:28px;padding:17px;border-radius:16px;background:#f0f8f4;color:#71877f;font-size:13px;line-height:1.7;text-align:left}
        .macro-reset{margin-top:22px;padding:13px 20px;border:1px solid #cce8dc;border-radius:30px;background:transparent;color:#168765;cursor:pointer;font-weight:700}
        @media(max-width:750px){.macro-page{padding:40px 14px}.macro-layout{grid-template-columns:1fr}.macro-card{padding:24px}.macro-result{min-height:390px}}
        @media(max-width:390px){.macro-grid{grid-template-columns:1fr}}
      `}</style>

      <header className="macro-heading">
        <small>MINTAI HEALTH INTELLIGENCE</small>
        <h1>Macro Nutrient Calculator</h1>
        <p>Discover your daily Protein, Carbs and Fat targets.</p>
      </header>

      <section className="macro-layout">
        <div className="macro-card">
          <h2>Your Nutrition Plan</h2>
          <p className="macro-muted">Enter your daily calorie target and fitness goal.</p>

          <label className="macro-label">Daily Calories (kcal)</label>
          <input
            className="macro-input"
            type="number"
            min="800"
            max="10000"
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
          />

          <label className="macro-label">Choose Your Goal</label>
          <div className="macro-options">
            {[
              ["balanced", "Balanced Diet"],
              ["weightloss", "Weight Loss"],
              ["muscle", "Muscle Gain"],
              ["lowcarb", "Low Carb"],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={`macro-option ${goal === value ? "active" : ""}`}
                onClick={() => setGoal(value)}
              >
                {label}
              </button>
            ))}
          </div>

          <button className="macro-button" onClick={calculate}>
            Calculate My Macros →
          </button>

          <div className="macro-note">
            <strong>About this tool</strong><br />
            Macro targets are estimates based on a selected calorie
            target and general nutrient ratios. Individual requirements
            vary with health, age and activity.
          </div>
        </div>

        <div className="macro-card macro-result">
          <p className="macro-muted">YOUR DAILY NUTRITION INSIGHT</p>

          {result ? (
            <>
              <div className="macro-total">
                {result.calories.toLocaleString("en-IN")}
                <div className="macro-muted" style={{fontSize:12,letterSpacing:2}}>KCAL / DAY</div>
              </div>

              <h3>Your Daily Macro Targets</h3>

              <div className="macro-grid">
                <div className="macro-item">
                  <span>PROTEIN</span>
                  <strong>{result.protein}g</strong>
                  <span>4 kcal / g</span>
                </div>
                <div className="macro-item">
                  <span>CARBS</span>
                  <strong>{result.carbs}g</strong>
                  <span>4 kcal / g</span>
                </div>
                <div className="macro-item">
                  <span>FAT</span>
                  <strong>{result.fat}g</strong>
                  <span>9 kcal / g</span>
                </div>
              </div>

              <div className="macro-bar">
                <span style={{width:`${splits[goal][0]}%`}} />
                <span style={{width:`${splits[goal][1]}%`}} />
                <span style={{width:`${splits[goal][2]}%`}} />
              </div>

              <p className="macro-muted" style={{fontSize:13}}>
                Protein · Carbohydrates · Fat
              </p>

              <button className="macro-reset" onClick={() => setResult(null)}>
                ↻ Calculate Again
              </button>
            </>
          ) : (
            <>
              <div className="macro-total">3-in-1</div>
              <h3>Your Macro Breakdown Awaits</h3>
              <p className="macro-muted">
                Calculate your daily protein, carbohydrates and fat targets together.
              </p>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
