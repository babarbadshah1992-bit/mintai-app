
"use client";

import { useState } from "react";

export default function ProteinIntakeCalculator() {
  const [weight, setWeight] = useState("65");
  const [goal, setGoal] = useState("muscle");
  const [activity, setActivity] = useState("moderate");
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const w = Number(weight);
    if (!w || w < 20 || w > 350) {
      alert("Please enter a valid weight between 20 and 350 kg.");
      return;
    }

    let factor = 1.2;

    if (goal === "loss") factor = 1.6;
    if (goal === "maintain") factor = 1.2;
    if (goal === "muscle") factor = 1.8;

    if (activity === "low") factor = Math.min(factor, 1.2);
    if (activity === "high") factor = Math.max(factor, 1.6);

    setResult(Math.round(w * factor));
  };

  const reset = () => setResult(null);

  return (
    <main className="protein-page">
      <style>{`
        .protein-page {
          min-height: 100vh;
          padding: 65px 5%;
          background: linear-gradient(135deg,#effaf5,#f7fbf9);
          color: #183d35;
          font-family: Arial, sans-serif;
        }
        .protein-heading {
          text-align: center;
          margin-bottom: 38px;
        }
        .protein-heading small {
          letter-spacing: 3px;
          font-weight: 800;
          color: #16876c;
        }
        .protein-heading h1 {
          font-size: clamp(30px,4vw,46px);
          margin: 15px 0;
        }
        .protein-heading p { color: #71877f; }
        .protein-layout {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 28px;
          max-width: 1250px;
          margin: auto;
        }
        .protein-card {
          background: rgba(255,255,255,.94);
          border: 1px solid #dcece4;
          border-radius: 28px;
          padding: 36px;
          box-shadow: 0 15px 45px rgba(24,100,70,.06);
        }
        .protein-card h2 { margin: 0 0 12px; font-size: 27px; }
        .protein-muted { color: #80958d; line-height: 1.7; }
        .protein-label {
          display: block;
          font-weight: 700;
          margin: 26px 0 10px;
        }
        .protein-input, .protein-select {
          width: 100%;
          padding: 17px;
          border: 1px solid #dcece4;
          border-radius: 15px;
          background: #fbfdfc;
          color: #183d35;
          font-size: 17px;
          outline: none;
        }
        .protein-input:focus, .protein-select:focus {
          border-color: #18ad80;
        }
        .protein-options {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 10px;
        }
        .protein-option {
          padding: 15px 8px;
          border: 1px solid #dcece4;
          border-radius: 14px;
          background: #f8fbf9;
          color: #42675c;
          cursor: pointer;
          font-weight: 700;
        }
        .protein-option.active {
          background: #ddf6eb;
          border-color: #16aa7d;
          color: #087b5d;
        }
        .protein-button {
          width: 100%;
          margin-top: 30px;
          padding: 20px;
          border: 0;
          border-radius: 16px;
          color: white;
          background: linear-gradient(100deg,#118d70,#20bd87);
          font-size: 17px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 12px 25px #159a7025;
        }
        .protein-button:hover { filter: brightness(1.05); }
        .protein-result {
          text-align: center;
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-height: 470px;
        }
        .protein-orb {
          width: 190px;
          height: 190px;
          margin: 35px auto;
          border-radius: 50%;
          display: grid;
          place-content: center;
          background: radial-gradient(circle at 30% 25%,#a9f8d6,#21ad80 55%,#075a46);
          color: white;
          box-shadow: 0 20px 45px #159a7040,inset 0 -10px 20px #003c3055;
        }
        .protein-orb strong { font-size: 43px; }
        .protein-orb span { font-size: 12px; letter-spacing: 2px; }
        .protein-note {
          margin-top: 28px;
          padding: 17px;
          border-radius: 16px;
          background: #f0f8f4;
          color: #71877f;
          font-size: 13px;
          line-height: 1.7;
          text-align: left;
        }
        .protein-reset {
          margin-top: 22px;
          padding: 13px 20px;
          border: 1px solid #cce8dc;
          border-radius: 30px;
          background: transparent;
          color: #168765;
          cursor: pointer;
          font-weight: 700;
        }
        @media(max-width:750px) {
          .protein-page { padding: 40px 14px; }
          .protein-layout { grid-template-columns: 1fr; }
          .protein-card { padding: 24px; }
          .protein-result { min-height: 390px; }
        }
        @media(max-width:390px) {
          .protein-options { grid-template-columns: 1fr; }
        }
      `}</style>

      <header className="protein-heading">
        <small>MINTAI HEALTH INTELLIGENCE</small>
        <h1>Daily Protein Calculator</h1>
        <p>Discover your daily protein needs and support your fitness goals.</p>
      </header>

      <section className="protein-layout">
        <div className="protein-card">
          <h2>Your Measurements</h2>
          <p className="protein-muted">
            Enter your body weight and lifestyle details.
          </p>

          <label className="protein-label">Body Weight (kg)</label>
          <input
            className="protein-input"
            type="number"
            min="20"
            max="350"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Example: 65"
          />

          <label className="protein-label">Your Fitness Goal</label>
          <div className="protein-options">
            {[
              ["loss", "Weight Loss"],
              ["maintain", "Maintain"],
              ["muscle", "Muscle Gain"],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={`protein-option ${goal === value ? "active" : ""}`}
                onClick={() => setGoal(value)}
              >
                {label}
              </button>
            ))}
          </div>

          <label className="protein-label">Activity Level</label>
          <select
            className="protein-select"
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
          >
            <option value="low">Low — Mostly sitting</option>
            <option value="moderate">Moderate — Exercise 3–4 days/week</option>
            <option value="high">High — Intense exercise 5–6 days/week</option>
          </select>

          <button className="protein-button" onClick={calculate}>
            Calculate My Protein →
          </button>

          <div className="protein-note">
            <strong>About this tool</strong><br />
            This calculator provides a general protein intake estimate
            based on body weight, activity and fitness goals. Individual
            needs can vary.
          </div>
        </div>

        <div className="protein-card protein-result">
          <p className="protein-muted">
            YOUR DAILY PROTEIN INSIGHT
          </p>

          {result !== null ? (
            <>
              <div className="protein-orb">
                <strong>{result}g</strong>
                <span>PER DAY</span>
              </div>
              <h3>Estimated Daily Protein Target</h3>
              <p className="protein-muted">
                Based on your selected fitness goal and activity.
              </p>
              <button className="protein-reset" onClick={reset}>
                ↻ Calculate Again
              </button>
            </>
          ) : (
            <>
              <div className="protein-orb">
                <strong>PRO</strong>
                <span>YOUR NUTRITION</span>
              </div>
              <h3>Your protein target awaits</h3>
              <p className="protein-muted">
                Enter your details to discover your estimated daily target.
              </p>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
