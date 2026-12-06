
"use client";

import { useState } from "react";

export default function BMRCalculator() {
  const [age, setAge] = useState("25");
  const [weight, setWeight] = useState("65");
  const [height, setHeight] = useState("170");
  const [gender, setGender] = useState("male");
  const [activity, setActivity] = useState("1.375");
  const [result, setResult] = useState<number | null>(null);
  const [tdee, setTdee] = useState<number | null>(null);
  const [error, setError] = useState("");

  function calculateBMR() {
    const a = Number(age);
    const w = Number(weight);
    const h = Number(height);

    if (!a || !w || !h || a < 18 || a > 100 || w < 20 || w > 300 || h < 100 || h > 250) {
      setError("Please enter valid details. This calculator is designed for adults aged 18+.");
      setResult(null);
      setTdee(null);
      return;
    }

    const bmr =
      10 * w + 6.25 * h - 5 * a + (gender === "male" ? 5 : -161);

    setResult(Math.round(bmr));
    setTdee(Math.round(bmr * Number(activity)));
    setError("");
  }

  return (
    <main className="bmr-page">
      <style>{`
        .bmr-page {
          min-height: 100vh;
          padding: 65px 6%;
          background: radial-gradient(circle at 10% 10%, #e0f7ef, transparent 35%), #f7faf8;
          color: #25443e;
        }
        .bmr-heading { text-align:center; margin-bottom:38px; }
        .bmr-heading h1 { font-size:clamp(30px,4vw,46px); font-weight:800; letter-spacing:-1.5px; }
        .bmr-heading p { color:#82958e; margin-top:10px; }
        .bmr-layout { max-width:1100px; margin:auto; display:grid; grid-template-columns:1fr 1fr; gap:24px; }
        .bmr-card { background:rgba(255,255,255,.85); border:1px solid #e5eee9; border-radius:28px; padding:32px; box-shadow:0 20px 55px #1c72520d; }
        .bmr-card h2 { font-size:24px; font-weight:750; }
        .bmr-muted { color:#87978f; font-size:14px; margin:9px 0 25px; }
        .bmr-fields { display:grid; grid-template-columns:1fr 1fr; gap:20px; }
        .bmr-field { display:flex; flex-direction:column; gap:9px; }
        .bmr-field.full { grid-column:1/-1; }
        .bmr-field label { font-size:13px; font-weight:700; }
        .bmr-field input, .bmr-field select { width:100%; padding:15px; border:1px solid #e2ebe6; border-radius:13px; background:#fbfdfc; color:#294b42; outline:none; font-size:15px; }
        .bmr-field input:focus, .bmr-field select:focus { border-color:#20b982; box-shadow:0 0 0 3px #20b98220; }
        .bmr-gender { display:flex; gap:10px; }
        .bmr-gender button { flex:1; padding:14px; border:1px solid #e2ebe6; border-radius:12px; background:#f7faf8; color:#49675e; cursor:pointer; }
        .bmr-gender button.active { background:#e2f7ee; border-color:#20b982; color:#087b55; font-weight:700; }
        .bmr-submit { width:100%; margin-top:27px; padding:17px; border:0; border-radius:14px; color:white; font-weight:750; font-size:16px; cursor:pointer; background:linear-gradient(110deg,#159a70,#20b982); box-shadow:0 10px 25px #159a7030; transition:.25s; }
        .bmr-submit:hover { transform:translateY(-3px); box-shadow:0 15px 30px #159a7040; }
        .bmr-result { text-align:center; display:flex; flex-direction:column; justify-content:center; align-items:center; min-height:430px; }
        .bmr-gauge { width:190px; height:190px; border-radius:50%; display:grid; place-items:center; margin:24px auto; box-shadow:0 15px 35px #159a7025; animation:bmr-float 4s ease-in-out infinite; }
        .bmr-gauge-inner { width:155px; height:155px; border-radius:50%; background:linear-gradient(145deg,#fff,#edf7f2); display:flex; flex-direction:column; justify-content:center; align-items:center; box-shadow:inset 0 5px 15px #b9d9cc55,0 5px 15px #159a7010; }
        .bmr-gauge-inner strong { font-size:37px; color:#087b55; }
        .bmr-gauge-inner small { font-size:10px; letter-spacing:2px; font-weight:800; color:#81968c; margin-top:5px; }
        .bmr-result h3 { font-size:14px; color:#82958e; letter-spacing:1px; }
        .bmr-tdee { margin-top:25px; padding:20px; width:100%; border-radius:18px; background:#eff8f3; }
        .bmr-tdee strong { display:block; font-size:27px; color:#159a70; margin-top:5px; }
        .bmr-note { margin-top:25px; padding:16px; border-radius:14px; background:#f0f7f3; color:#72877e; font-size:12px; line-height:1.7; }
        .bmr-error { color:#c0392b; font-size:13px; margin-top:12px; }
        @keyframes bmr-float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-9px); } }
        @media(max-width:750px) { .bmr-page { padding:40px 15px; } .bmr-layout { grid-template-columns:1fr; } .bmr-card { padding:23px; } }
        @media(max-width:380px) { .bmr-fields { grid-template-columns:1fr; } .bmr-field.full { grid-column:auto; } }
      `}</style>

      <div className="bmr-heading">
        <h1>Discover Your Metabolism</h1>
        <p>A smarter way to understand your daily energy needs.</p>
      </div>

      <div className="bmr-layout">
        <section className="bmr-card">
          <h2>BMR Calculator</h2>
          <p className="bmr-muted">Enter your details to estimate your metabolism.</p>

          <div className="bmr-fields">
            <div className="bmr-field full">
              <label>Gender</label>
              <div className="bmr-gender">
                <button type="button" className={gender === "male" ? "active" : ""} onClick={() => setGender("male")}>Male</button>
                <button type="button" className={gender === "female" ? "active" : ""} onClick={() => setGender("female")}>Female</button>
              </div>
            </div>

            <div className="bmr-field">
              <label>Age (years)</label>
              <input type="number" value={age} onChange={e => setAge(e.target.value)} />
            </div>

            <div className="bmr-field">
              <label>Weight (kg)</label>
              <input type="number" value={weight} onChange={e => setWeight(e.target.value)} />
            </div>

            <div className="bmr-field full">
              <label>Height (cm)</label>
              <input type="number" value={height} onChange={e => setHeight(e.target.value)} />
            </div>

            <div className="bmr-field full">
              <label>Activity Level</label>
              <select value={activity} onChange={e => setActivity(e.target.value)}>
                <option value="1.2">Sedentary — Little or no exercise</option>
                <option value="1.375">Light — Exercise 1–3 days/week</option>
                <option value="1.55">Moderate — Exercise 3–5 days/week</option>
                <option value="1.725">Active — Exercise 6–7 days/week</option>
                <option value="1.9">Very active — Intense daily activity</option>
              </select>
            </div>
          </div>

          <button className="bmr-submit" onClick={calculateBMR}>Calculate My BMR →</button>
          {error && <p className="bmr-error">{error}</p>}

          <div className="bmr-note">
            BMR is an estimate of energy used at rest, not a medical measurement.
            Results use the Mifflin-St Jeor equation and are intended for adults.
          </div>
        </section>

        <section className="bmr-card bmr-result">
          <h3>YOUR METABOLIC INSIGHT</h3>

          {result !== null ? (
            <>
              <div className="bmr-gauge" style={{background:"conic-gradient(#20b982 0deg,#159a70 270deg,#e3eee8 270deg 360deg)"}}>
                <div className="bmr-gauge-inner">
                  <strong>{result}</strong>
                  <small>BMR KCAL/DAY</small>
                </div>
              </div>
              <h3>ESTIMATED RESTING ENERGY</h3>
              <div className="bmr-tdee">
                <span>Estimated daily calories with activity (TDEE)</span>
                <strong>{tdee?.toLocaleString("en-IN")} kcal</strong>
              </div>
              <button className="bmr-submit" onClick={() => {setResult(null);setTdee(null);}}>Calculate Again ↻</button>
            </>
          ) : (
            <>
              <div className="bmr-gauge" style={{background:"conic-gradient(#20b982 0deg,#159a70 270deg,#e3eee8 270deg 360deg)"}}>
                <div className="bmr-gauge-inner">
                  <strong>--</strong>
                  <small>KCALS / DAY</small>
                </div>
              </div>
              <h3>Your result will appear here</h3>
              <p className="bmr-muted">Enter your measurements and calculate your BMR.</p>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
