
"use client";

import { useState } from "react";

export default function CalorieCalculator() {
  const [gender, setGender] = useState("male");
  const [age, setAge] = useState("25");
  const [weight, setWeight] = useState("65");
  const [height, setHeight] = useState("170");
  const [activity, setActivity] = useState("1.375");
  const [goal, setGoal] = useState("maintain");
  const [result, setResult] = useState<null | {
    bmr: number;
    maintenance: number;
    target: number;
  }>(null);

  function calculate() {
    const a = Number(age);
    const w = Number(weight);
    const h = Number(height);

    if (!a || !w || !h || a < 18 || a > 100 || w < 25 || w > 350 || h < 100 || h > 250) {
      alert("Please enter valid details. This calculator is intended for adults.");
      return;
    }

    const bmr =
      gender === "male"
        ? 10 * w + 6.25 * h - 5 * a + 5
        : 10 * w + 6.25 * h - 5 * a - 161;

    const maintenance = Math.round(bmr * Number(activity));
    const target =
      goal === "loss"
        ? maintenance - 400
        : goal === "gain"
        ? maintenance + 300
        : maintenance;

    setResult({
      bmr: Math.round(bmr),
      maintenance,
      target,
    });
  }

  return (
    <main className="cal-page">
      <div className="cal-heading">
        <span className="cal-eyebrow">MINTAI HEALTH INTELLIGENCE</span>
        <h1>Daily Calorie Calculator</h1>
        <p>Understand your energy needs and build a smarter nutrition routine.</p>
      </div>

      <div className="cal-layout">
        <section className="cal-card">
          <h2>Your Measurements</h2>
          <p className="cal-muted">Enter your details to estimate your daily calories.</p>

          <label>Gender</label>
          <div className="cal-switch">
            <button className={gender === "male" ? "active" : ""} onClick={() => setGender("male")}>Male</button>
            <button className={gender === "female" ? "active" : ""} onClick={() => setGender("female")}>Female</button>
          </div>

          <div className="cal-fields">
            <div>
              <label>Age (years)</label>
              <input type="number" min="18" max="100" value={age} onChange={(e) => setAge(e.target.value)} />
            </div>
            <div>
              <label>Weight (kg)</label>
              <input type="number" min="25" max="350" value={weight} onChange={(e) => setWeight(e.target.value)} />
            </div>
            <div className="full">
              <label>Height (cm)</label>
              <input type="number" min="100" max="250" value={height} onChange={(e) => setHeight(e.target.value)} />
            </div>
          </div>

          <label>Activity Level</label>
          <select value={activity} onChange={(e) => setActivity(e.target.value)}>
            <option value="1.2">Sedentary — Little or no exercise</option>
            <option value="1.375">Light — Exercise 1–3 days/week</option>
            <option value="1.55">Moderate — Exercise 3–5 days/week</option>
            <option value="1.725">Active — Exercise 6–7 days/week</option>
            <option value="1.9">Very active — Intense physical activity</option>
          </select>

          <label>Your Goal</label>
          <div className="cal-goals">
            <button className={goal === "loss" ? "active" : ""} onClick={() => setGoal("loss")}>↓ Weight Loss</button>
            <button className={goal === "maintain" ? "active" : ""} onClick={() => setGoal("maintain")}>◇ Maintain</button>
            <button className={goal === "gain" ? "active" : ""} onClick={() => setGoal("gain")}>↑ Weight Gain</button>
          </div>

          <button className="cal-submit" onClick={calculate}>Calculate My Calories →</button>

          <div className="cal-note">
            <strong>About this calculator</strong>
            <p>Estimates use the Mifflin-St Jeor equation. Results are general educational estimates, not an individual diet prescription.</p>
          </div>
        </section>

        <section className="cal-card cal-result">
          <span className="cal-eyebrow">YOUR DAILY ENERGY INSIGHT</span>

          {result ? (
            <>
              <div
                className="cal-orb"
                style={{ "--progress": `${Math.min(100, result.target / 40)}%` } as React.CSSProperties}
              >
                <div>
                  <strong>{result.target.toLocaleString("en-IN")}</strong>
                  <small>CALORIES / DAY</small>
                </div>
              </div>

              <h3>Your estimated daily calorie target</h3>
              <p className="cal-status">
                {goal === "loss" ? "Weight loss estimate" : goal === "gain" ? "Weight gain estimate" : "Weight maintenance estimate"}
              </p>

              <div className="cal-stats">
                <div><span>BMR</span><strong>{result.bmr.toLocaleString("en-IN")}</strong><small>kcal/day</small></div>
                <div><span>Maintenance</span><strong>{result.maintenance.toLocaleString("en-IN")}</strong><small>kcal/day</small></div>
              </div>

              <button className="cal-submit" onClick={() => setResult(null)}>Calculate Again ↻</button>
            </>
          ) : (
            <div className="cal-empty">
              <div className="cal-empty-icon">✦</div>
              <h3>Your energy profile</h3>
              <p>Enter your measurements and calculate your daily calorie needs.</p>
            </div>
          )}
        </section>
      </div>

      <style jsx>{`
        .cal-page {
          min-height: 100vh;
          padding: 65px 5%;
          background: radial-gradient(circle at 10% 5%, #e0f7ee, transparent 35%), #f4faf7;
          color: #173e35;
        }
        .cal-heading { text-align: center; margin-bottom: 40px; }
        .cal-eyebrow { color: #16896d; font-size: 11px; font-weight: 800; letter-spacing: 2px; }
        .cal-heading h1 { font-size: clamp(30px, 4vw, 44px); margin: 12px 0; letter-spacing: -1.5px; }
        .cal-heading p, .cal-muted { color: #78918a; }
        .cal-layout { max-width: 1250px; margin: auto; display: grid; grid-template-columns: 1.15fr .85fr; gap: 26px; }
        .cal-card { background: rgba(255,255,255,.92); border: 1px solid #dfede6; border-radius: 30px; padding: 38px; box-shadow: 0 20px 60px #194c3610; }
        .cal-card h2 { font-size: 25px; margin: 0 0 8px; }
        .cal-muted { margin-bottom: 30px; font-size: 14px; }
        label { display: block; font-size: 13px; font-weight: 700; margin: 23px 0 10px; }
        .cal-switch, .cal-goals { display: flex; gap: 12px; }
        .cal-switch button, .cal-goals button { flex: 1; min-height: 52px; border: 1px solid #dcebe3; border-radius: 13px; background: #f8fbf9; color: #55766a; font-weight: 700; cursor: pointer; }
        button.active { background: #dff6eb; border-color: #13a77b; color: #087d60; }
        .cal-fields { display: grid; grid-template-columns: 1fr 1fr; gap: 0 18px; }
        .cal-fields input, select { width: 100%; height: 58px; border: 1px solid #dcebe3; border-radius: 13px; padding: 0 17px; background: #fbfdfc; color: #173e35; font-size: 16px; outline-color: #18ac80; }
        .full { grid-column: 1 / -1; }
        .cal-goals button { font-size: 12px; }
        .cal-submit { width: 100%; min-height: 65px; margin-top: 28px; border: 0; border-radius: 17px; background: linear-gradient(110deg,#138c70,#20bd89); color: white; font-size: 16px; font-weight: 800; cursor: pointer; box-shadow: 0 12px 25px #18a77b25; transition: transform .25s, box-shadow .25s; }
        .cal-submit:hover { transform: translateY(-3px); box-shadow: 0 17px 32px #18a77b35; }
        .cal-note { margin-top: 25px; padding: 18px; border-radius: 16px; background: #f1f8f4; color: #718d81; font-size: 12px; line-height: 1.8; }
        .cal-note p { margin: 5px 0 0; }
        .cal-result { text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 570px; }
        .cal-orb { width: 225px; height: 225px; margin: 35px auto; padding: 15px; border-radius: 50%; background: conic-gradient(#18b987 var(--progress), #e4f0e9 0); box-shadow: 0 15px 45px #128b7020; display: grid; place-items: center; animation: appear .8s ease both; }
        .cal-orb > div { background: #f9fdfb; width: 100%; height: 100%; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-direction: column; }
        .cal-orb strong { font-size: 37px; color: #078565; }
        .cal-orb small { font-size: 10px; font-weight: 800; letter-spacing: 2px; margin-top: 7px; }
        .cal-result h3 { font-size: 18px; }
        .cal-status { color: #138e6d; font-weight: 700; }
        .cal-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; width: 100%; margin-top: 22px; }
        .cal-stats div { background: #f2f8f4; padding: 18px 8px; border-radius: 16px; display: flex; flex-direction: column; gap: 7px; }
        .cal-stats span, .cal-stats small { color: #81988e; font-size: 12px; }
        .cal-stats strong { font-size: 24px; color: #168e70; }
        .cal-empty { margin-top: 60px; max-width: 300px; }
        .cal-empty-icon { font-size: 75px; color: #19aa80; animation: float 3s ease-in-out infinite; }
        .cal-empty p { color: #82988e; line-height: 1.7; }
        @keyframes float { 50% { transform: translateY(-12px) rotate(8deg); } }
        @keyframes appear { from { opacity: 0; transform: scale(.85); } to { opacity: 1; transform: scale(1); } }
        @media(max-width: 800px) { .cal-page { padding: 40px 16px; } .cal-layout { grid-template-columns: 1fr; } .cal-card { padding: 25px 20px; } .cal-result { min-height: 450px; } }
        @media(max-width: 420px) { .cal-goals { flex-direction: column; } .cal-fields { gap: 0 10px; } }
      `}</style>
    </main>
  );
}
