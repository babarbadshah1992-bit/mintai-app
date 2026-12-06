
"use client";

import { useMemo, useState } from "react";

export default function IdealWeightCalculator() {
  const [gender, setGender] = useState<"male" | "female">("male");
  const [height, setHeight] = useState("170");
  const [weight, setWeight] = useState("65");
  const [showResult, setShowResult] = useState(false);

  const result = useMemo(() => {
    const h = Number(height);
    const w = Number(weight);

    if (!Number.isFinite(h) || !Number.isFinite(w) || h < 100 || h > 250 || w <= 0 || w > 500) {
      return null;
    }

    const heightM = h / 100;
    const min = 18.5 * heightM * heightM;
    const max = 24.9 * heightM * heightM;
    const bmi = w / (heightM * heightM);
    const midpoint = (min + max) / 2;

    let status = "Within healthy BMI range";
    if (bmi < 18.5) status = "Below healthy BMI range";
    else if (bmi >= 25) status = "Above healthy BMI range";

    const difference =
      w < min ? min - w : w > max ? w - max : 0;

    return {
      min: min.toFixed(1),
      max: max.toFixed(1),
      bmi: bmi.toFixed(1),
      midpoint: midpoint.toFixed(1),
      status,
      difference: difference.toFixed(1),
      position: Math.max(0, Math.min(100, ((bmi - 10) / 30) * 100)),
    };
  }, [height, weight]);

  return (
    <main className="iw-page">
      <style>{`
        .iw-page {
          min-height:100vh;padding:75px 20px;
          background:radial-gradient(circle at 10% 10%,#e4f7ef,transparent 38%),#f6faf8;
          color:#193d35;
        }
        .iw-wrap{max-width:1120px;margin:auto}
        .iw-heading{text-align:center;margin-bottom:35px}
        .iw-heading small{color:#168765;letter-spacing:3px;font-weight:800}
        .iw-heading h1{font-size:clamp(30px,5vw,46px);margin:13px 0}
        .iw-heading p,.iw-muted{color:#81938c;line-height:1.7}
        .iw-layout{display:grid;grid-template-columns:1.1fr .9fr;gap:24px}
        .iw-card{background:#fff;border:1px solid #e2eee8;border-radius:28px;padding:32px;box-shadow:0 20px 60px #185a4410}
        .iw-card h2{margin:0 0 8px;font-size:25px}
        .iw-genders{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:25px 0}
        .iw-genders button{padding:14px;border:1px solid #dcebe4;border-radius:14px;background:#f7faf8;color:#42675a;cursor:pointer;font-weight:700}
        .iw-genders button.active{background:#dff5eb;border-color:#22a77c;color:#087a59}
        .iw-field{display:flex;flex-direction:column;gap:9px;color:#607a70;font-size:13px;font-weight:700;margin-bottom:19px}
        .iw-field input{width:100%;padding:16px;border:1px solid #e1ece6;border-radius:13px;background:#fbfdfc;color:#193d35;font-size:17px;outline:none}
        .iw-field input:focus{border-color:#20a982;box-shadow:0 0 0 3px #20a98220}
        .iw-button{width:100%;margin-top:10px;padding:18px;border:0;border-radius:15px;background:linear-gradient(110deg,#168d70,#20b982);color:white;font-size:16px;font-weight:800;cursor:pointer;box-shadow:0 10px 25px #20b98235;transition:transform .2s}
        .iw-button:hover{transform:translateY(-3px)}
        .iw-result{text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:460px}
        .iw-result small{letter-spacing:2px;font-weight:800;color:#648078}
        .iw-orb{width:190px;height:190px;border-radius:50%;display:grid;place-items:center;margin:32px auto;background:radial-gradient(circle at 30% 25%,#a9f8d6,#21ad80 48%,#075a46 90%);box-shadow:0 20px 45px #159a7040,inset -8px -10px 20px #003c3055;animation:iwFloat 4s ease-in-out infinite}
        .iw-orb strong{font-size:36px;color:white;text-shadow:0 3px 10px #003c3060}
        .iw-range{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%;margin:22px 0}
        .iw-range div{padding:18px 10px;border-radius:16px;background:#f3f8f5}
        .iw-range span{display:block;color:#81938c;font-size:12px;margin-bottom:8px}
        .iw-range strong{font-size:22px;color:#087b5b}
        .iw-status{padding:10px 20px;border-radius:30px;background:#e0f6ec;color:#087b5b;font-weight:800;margin:12px}
        .iw-info{margin-top:22px;padding:16px;background:#f3f8f5;border-radius:15px;color:#71877e;font-size:12px;line-height:1.7;text-align:left}
        @keyframes iwFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
        @media(max-width:750px){.iw-page{padding:45px 14px}.iw-layout{grid-template-columns:1fr}.iw-card{padding:23px}.iw-result{min-height:390px}}
      `}</style>

      <div className="iw-wrap">
        <header className="iw-heading">
          <small>MINTAI BODY INSIGHTS</small>
          <h1>Ideal Weight Calculator</h1>
          <p>Explore a healthy weight range based on your height.</p>
        </header>

        <div className="iw-layout">
          <section className="iw-card">
            <h2>Your Measurements</h2>
            <p className="iw-muted">Enter your details to estimate your healthy weight range.</p>

            <div className="iw-genders">
              <button className={gender === "male" ? "active" : ""} onClick={() => {setGender("male");setShowResult(false);}}>Male</button>
              <button className={gender === "female" ? "active" : ""} onClick={() => {setGender("female");setShowResult(false);}}>Female</button>
            </div>

            <label className="iw-field">
              Height (cm)
              <input type="number" min="100" max="250" value={height} onChange={e=>{setHeight(e.target.value);setShowResult(false);}} />
            </label>

            <label className="iw-field">
              Current weight (kg)
              <input type="number" min="1" max="500" value={weight} onChange={e=>{setWeight(e.target.value);setShowResult(false);}} />
            </label>

            <button className="iw-button" onClick={()=>setShowResult(true)}>
              Calculate Healthy Range →
            </button>

            <div className="iw-info">
              <strong>About this tool</strong><br/>
              This tool uses the adult BMI reference range of 18.5–24.9 to estimate a corresponding weight range. It is not a personalized ideal-weight prescription. BMI does not directly measure body composition and may not suit everyone.
            </div>
          </section>

          <section className="iw-card iw-result">
            <small>YOUR HEALTHY WEIGHT INSIGHT</small>

            {!showResult ? (
              <>
                <div className="iw-orb"><strong>--</strong></div>
                <p className="iw-muted">Enter your measurements to view your range.</p>
              </>
            ) : result ? (
              <>
                <div className="iw-orb"><strong>{result.midpoint} kg</strong></div>
                <p className="iw-muted">REFERENCE RANGE</p>
                <div className="iw-range">
                  <div><span>Minimum</span><strong>{result.min} kg</strong></div>
                  <div><span>Maximum</span><strong>{result.max} kg</strong></div>
                </div>
                <div className="iw-status">{result.status}</div>
                <p className="iw-muted">Your entered BMI: {result.bmi}</p>
                {Number(result.difference)>0 && (
                  <p className="iw-muted">
                    Difference from nearest range boundary: {result.difference} kg
                  </p>
                )}
                <button className="iw-button" onClick={()=>setShowResult(false)}>Calculate Again ↻</button>
              </>
            ) : (
              <p className="iw-muted">Please enter a valid height (100–250 cm) and weight.</p>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
