
"use client";

import { useState } from "react";

export default function WaterIntakeCalculator() {
  const [weight, setWeight] = useState("65");
  const [activity, setActivity] = useState("moderate");
  const [weather, setWeather] = useState("normal");
  const [result, setResult] = useState<number | null>(null);
  const [drank, setDrank] = useState(0);

  function calculate() {
    const w = Number(weight);

    if (!w || w < 25 || w > 300) {
      alert("Please enter a valid weight between 25 and 300 kg.");
      return;
    }

    let daily = w * 0.035;

    if (activity === "moderate") daily += 0.35;
    if (activity === "high") daily += 0.7;
    if (activity === "very-high") daily += 1;

    if (weather === "hot") daily += 0.4;

    setResult(Number(daily.toFixed(1)));
    setDrank(0);
  }

  const glasses = result ? Math.ceil((result * 1000) / 250) : 0;
  const progress = result ? Math.min(100, (drank / result) * 100) : 0;

  return (
    <main className="water-page">
      <header className="water-heading">
        <span className="water-eyebrow">MINTAI HEALTH INTELLIGENCE</span>
        <h1>Daily Water Intake Calculator</h1>
        <p>Discover your estimated daily hydration needs and build healthier habits.</p>
      </header>

      <div className="water-layout">
        <section className="water-card">
          <h2>Your Daily Routine</h2>
          <p className="water-muted">Tell us a little about your lifestyle.</p>

          <label>Body Weight (kg)</label>
          <input
            type="number"
            min="25"
            max="300"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Enter your weight"
          />

          <label>Activity Level</label>
          <select value={activity} onChange={(e) => setActivity(e.target.value)}>
            <option value="low">Low — Mostly sitting</option>
            <option value="moderate">Moderate — Daily walking or exercise</option>
            <option value="high">High — Regular workouts</option>
            <option value="very-high">Very high — Intense physical activity</option>
          </select>

          <label>Weather Conditions</label>
          <div className="water-options">
            <button
              className={weather === "normal" ? "selected" : ""}
              onClick={() => setWeather("normal")}
            >
              ☁️ Normal
            </button>
            <button
              className={weather === "hot" ? "selected" : ""}
              onClick={() => setWeather("hot")}
            >
              ☀️ Hot
            </button>
          </div>

          <button className="water-submit" onClick={calculate}>
            Calculate My Water Intake →
          </button>

          <div className="water-note">
            <strong>About this tool</strong>
            <p>
              This is a general hydration estimate, not a medical prescription.
              Water needs vary with health, diet, climate and activity.
            </p>
            <p>
              People with kidney, heart or fluid-balance conditions should follow
              their healthcare professional's fluid advice.
            </p>
          </div>
        </section>

        <section className="water-card water-result">
          <span className="water-eyebrow">YOUR HYDRATION INSIGHT</span>

          {result !== null ? (
            <>
              <div className="water-drop">
                <div className="water-drop-inner">
                  <span>💧</span>
                  <strong>{result.toFixed(1)} L</strong>
                  <small>PER DAY</small>
                </div>
              </div>

              <h3>Your estimated daily water target</h3>
              <p className="water-status">Personal hydration estimate</p>

              <div className="water-stats">
                <div>
                  <span>Water glasses</span>
                  <strong>{glasses}</strong>
                  <small>250 ml each</small>
                </div>
                <div>
                  <span>Water bottles</span>
                  <strong>{(result / 1).toFixed(1)}</strong>
                  <small>1 litre bottles</small>
                </div>
              </div>

              <div className="water-tracker">
                <div className="water-tracker-title">
                  <strong>Daily water tracker</strong>
                  <span>{drank.toFixed(1)} / {result.toFixed(1)} L</span>
                </div>
                <div className="water-track">
                  <div style={{ width: `${progress}%` }} />
                </div>
                <p>{Math.round(progress)}% of your estimated target</p>
                <div className="water-tracker-buttons">
                  <button onClick={() => setDrank(Math.max(0, Number((drank - 0.25).toFixed(2))))}>− 250 ml</button>
                  <button onClick={() => setDrank(Math.min(result, Number((drank + 0.25).toFixed(2))))}>+ 250 ml</button>
                </div>
              </div>

              <button
                className="water-submit"
                onClick={() => {
                  setResult(null);
                  setDrank(0);
                }}
              >
                Calculate Again ↻
              </button>
            </>
          ) : (
            <div className="water-empty">
              <div className="water-empty-drop">💧</div>
              <h3>Your hydration profile</h3>
              <p>Calculate your estimated water needs to see your daily hydration insight.</p>
            </div>
          )}
        </section>
      </div>

      <style jsx>{`
        .water-page {
          min-height: 100vh;
          padding: 65px 5%;
          background: radial-gradient(circle at 10% 5%, #e0f7ee, transparent 35%), #f4faf7;
          color: #173e35;
        }
        .water-heading { text-align: center; margin-bottom: 40px; }
        .water-eyebrow { color: #16896d; font-size: 11px; font-weight: 800; letter-spacing: 2px; }
        .water-heading h1 { font-size: clamp(29px, 4vw, 44px); margin: 12px 0; letter-spacing: -1.5px; }
        .water-heading p, .water-muted { color: #78918a; }
        .water-layout { max-width: 1250px; margin: auto; display: grid; grid-template-columns: 1.15fr .85fr; gap: 26px; }
        .water-card { background: rgba(255,255,255,.94); border: 1px solid #dfede6; border-radius: 30px; padding: 38px; box-shadow: 0 20px 60px #194c3610; }
        .water-card h2 { font-size: 25px; margin: 0 0 8px; }
        .water-muted { margin-bottom: 30px; font-size: 14px; }
        label { display: block; font-size: 13px; font-weight: 700; margin: 24px 0 10px; }
        input, select { width: 100%; height: 58px; border: 1px solid #dcebe3; border-radius: 13px; padding: 0 17px; background: #fbfdfc; color: #173e35; font-size: 16px; outline-color: #18ac80; }
        .water-options { display: flex; gap: 12px; }
        .water-options button { flex: 1; height: 55px; border: 1px solid #dcebe3; border-radius: 13px; background: #f8fbf9; color: #55766a; font-weight: 700; cursor: pointer; }
        .water-options button.selected { background: #dff6eb; border-color: #13a77b; color: #087d60; }
        .water-submit { width: 100%; min-height: 63px; margin-top: 28px; border: 0; border-radius: 17px; background: linear-gradient(110deg,#138c70,#20bd89); color: white; font-size: 16px; font-weight: 800; cursor: pointer; box-shadow: 0 12px 25px #18a77b25; transition: transform .25s; }
        .water-submit:hover { transform: translateY(-3px); }
        .water-note { margin-top: 25px; padding: 18px; border-radius: 16px; background: #f1f8f4; color: #718d81; font-size: 12px; line-height: 1.8; }
        .water-note p { margin: 5px 0; }
        .water-result { text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 570px; }
        .water-drop { width: 220px; height: 220px; margin: 35px auto; border-radius: 50%; background: radial-gradient(circle at 30% 25%,#b9f4e6,#19b987 55%,#087a65); display: grid; place-items: center; box-shadow: 0 20px 55px #128b7030, inset -12px -15px 25px #006a5730; animation: float 3s ease-in-out infinite; }
        .water-drop-inner { display: flex; flex-direction: column; align-items: center; color: white; }
        .water-drop-inner span { font-size: 35px; }
        .water-drop-inner strong { font-size: 38px; }
        .water-drop-inner small { font-size: 10px; font-weight: 800; letter-spacing: 2px; }
        .water-result h3 { font-size: 18px; }
        .water-status { color: #138e6d; font-weight: 700; }
        .water-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; width: 100%; margin-top: 22px; }
        .water-stats div { background: #f2f8f4; padding: 18px 8px; border-radius: 16px; display: flex; flex-direction: column; gap: 7px; }
        .water-stats span, .water-stats small { color: #81988e; font-size: 12px; }
        .water-stats strong { font-size: 25px; color: #168e70; }
        .water-tracker { width: 100%; margin-top: 25px; text-align: left; }
        .water-tracker-title { display: flex; justify-content: space-between; gap: 10px; font-size: 12px; }
        .water-track { height: 12px; background: #e4f0e9; border-radius: 20px; margin-top: 12px; overflow: hidden; }
        .water-track div { height: 100%; border-radius: 20px; background: linear-gradient(90deg,#18a9a0,#20bd89); transition: width .4s ease; }
        .water-tracker p { font-size: 11px; color: #81988e; }
        .water-tracker-buttons { display: flex; gap: 10px; }
        .water-tracker-buttons button { flex: 1; padding: 12px; border: 1px solid #dcebe3; border-radius: 12px; background: #f5faf7; color: #087d60; font-weight: 700; cursor: pointer; }
        .water-empty { margin-top: 60px; max-width: 300px; }
        .water-empty-drop { font-size: 85px; animation: float 3s ease-in-out infinite; }
        .water-empty p { color: #82988e; line-height: 1.7; }
        @keyframes float { 50% { transform: translateY(-12px); } }
        @media(max-width: 800px) { .water-page { padding: 40px 16px; } .water-layout { grid-template-columns: 1fr; } .water-card { padding: 25px 20px; } .water-result { min-height: 450px; } }
      `}</style>
    </main>
  );
}
