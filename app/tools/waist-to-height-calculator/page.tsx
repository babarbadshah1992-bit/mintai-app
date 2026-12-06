
"use client";

import { useState } from "react";

export default function WaistToHeightCalculator() {
  const [gender, setGender] = useState("male");
  const [height, setHeight] = useState("170");
  const [waist, setWaist] = useState("85");
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const h = Number(height);
    const w = Number(waist);

    if (!h || !w || h < 80 || h > 250 || w < 30 || w > 250) {
      alert("Please enter valid height and waist measurements.");
      return;
    }

    setResult(Number((w / h).toFixed(2)));
  };

  const category = result === null ? "" :
    result < 0.4 ? "Below general reference range" :
    result < 0.5 ? "Generally lower risk" :
    result < 0.6 ? "Increased health risk" :
    "Higher health risk";

  const color = result === null ? "#159a70" :
    result < 0.4 ? "#d6a044" :
    result < 0.5 ? "#159a70" :
    result < 0.6 ? "#d6a044" : "#d65b68";

  const reset = () => setResult(null);

  return (
    <main className="wht-page">
      <style>{`
        .wht-page {
          min-height:100vh;
          padding:65px 5%;
          background:linear-gradient(135deg,#effaf5,#f7fbf9);
          color:#183d35;
          font-family:Arial,sans-serif;
        }
        .wht-heading{text-align:center;margin-bottom:38px}
        .wht-heading small{letter-spacing:3px;font-weight:800;color:#16876c}
        .wht-heading h1{font-size:clamp(30px,4vw,46px);margin:15px 0}
        .wht-heading p,.wht-muted{color:#80958d;line-height:1.7}
        .wht-layout{display:grid;grid-template-columns:1.2fr 1fr;gap:28px;max-width:1250px;margin:auto}
        .wht-card{background:white;border:1px solid #dcece4;border-radius:28px;padding:36px;box-shadow:0 15px 45px #18644610}
        .wht-card h2{font-size:27px;margin:0 0 12px}
        .wht-label{display:block;font-weight:700;margin:27px 0 10px}
        .wht-input{width:100%;padding:17px;border:1px solid #dcece4;border-radius:15px;background:#fbfdfc;color:#183d35;font-size:17px;outline:none}
        .wht-input:focus{border-color:#16aa7d}
        .wht-options{display:grid;grid-template-columns:1fr 1fr;gap:12px}
        .wht-option{padding:16px;border:1px solid #dcece4;border-radius:14px;background:#f8fbf9;color:#42675c;cursor:pointer;font-weight:700}
        .wht-option.active{background:#ddf6eb;border-color:#16aa7d;color:#087b5d}
        .wht-button{width:100%;margin-top:30px;padding:20px;border:0;border-radius:16px;color:white;background:linear-gradient(100deg,#118d70,#20bd87);font-size:17px;font-weight:800;cursor:pointer}
        .wht-result{text-align:center;min-height:470px;display:flex;flex-direction:column;justify-content:center}
        .wht-orb{width:190px;height:190px;margin:30px auto;border-radius:50%;display:grid;place-content:center;background:radial-gradient(circle at 30% 25%,#a9f8d6,#21ad80 55%,#075a46);color:white;box-shadow:0 20px 45px #159a7040}
        .wht-orb strong{font-size:48px}
        .wht-orb span{font-size:11px;letter-spacing:2px}
        .wht-status{font-weight:800;font-size:19px;margin:15px 0}
        .wht-scale{height:14px;display:flex;border-radius:20px;overflow:hidden;margin:28px 0 12px}
        .wht-scale span:nth-child(1){width:25%;background:#d6a044}
        .wht-scale span:nth-child(2){width:25%;background:#159a70}
        .wht-scale span:nth-child(3){width:25%;background:#e4b35e}
        .wht-scale span:nth-child(4){width:25%;background:#d65b68}
        .wht-note{margin-top:28px;padding:17px;border-radius:16px;background:#f0f8f4;color:#71877f;font-size:13px;line-height:1.7;text-align:left}
        .wht-reset{margin-top:22px;padding:13px 20px;border:1px solid #cce8dc;border-radius:30px;background:transparent;color:#168765;cursor:pointer;font-weight:700}
        @media(max-width:750px){.wht-page{padding:40px 14px}.wht-layout{grid-template-columns:1fr}.wht-card{padding:24px}.wht-result{min-height:390px}}
      `}</style>

      <header className="wht-heading">
        <small>MINTAI HEALTH INTELLIGENCE</small>
        <h1>Waist-to-Height Ratio Calculator</h1>
        <p>Understand your waist measurement in relation to your height.</p>
      </header>

      <section className="wht-layout">
        <div className="wht-card">
          <h2>Your Measurements</h2>
          <p className="wht-muted">Enter your body measurements in centimetres.</p>

          <label className="wht-label">Gender</label>
          <div className="wht-options">
            {["male", "female"].map((value) => (
              <button
                key={value}
                className={`wht-option ${gender === value ? "active" : ""}`}
                onClick={() => setGender(value)}
                type="button"
              >
                {value === "male" ? "Male" : "Female"}
              </button>
            ))}
          </div>

          <label className="wht-label">Height (cm)</label>
          <input
            className="wht-input"
            type="number"
            min="80"
            max="250"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />

          <label className="wht-label">Waist Circumference (cm)</label>
          <input
            className="wht-input"
            type="number"
            min="30"
            max="250"
            value={waist}
            onChange={(e) => setWaist(e.target.value)}
          />

          <button className="wht-button" onClick={calculate}>
            Calculate My Ratio →
          </button>

          <div className="wht-note">
            <strong>About this tool</strong><br />
            Waist-to-height ratio is a general health screening measure.
            Measure your waist consistently, around the midpoint between
            the lowest rib and the top of the hip bone. This estimate is
            not a diagnosis.
          </div>
        </div>

        <div className="wht-card wht-result">
          <p className="wht-muted">YOUR BODY COMPOSITION INSIGHT</p>

          {result !== null ? (
            <>
              <div className="wht-orb" style={{
                background: `radial-gradient(circle at 30% 25%, #a9f8d6, ${color} 55%, #075a46)`
              }}>
                <strong>{result.toFixed(2)}</strong>
                <span>WHtR SCORE</span>
              </div>

              <p className="wht-muted">YOUR SCREENING CATEGORY</p>
              <div className="wht-status" style={{color}}>{category}</div>

              <div className="wht-scale">
                <span/><span/><span/><span/>
              </div>

              <p className="wht-muted" style={{fontSize:13}}>
                General adult screening reference: a ratio below 0.5
                is commonly used as a simple reference point.
              </p>

              <button className="wht-reset" onClick={reset}>
                ↻ Calculate Again
              </button>
            </>
          ) : (
            <>
              <div className="wht-orb">
                <strong>0.50</strong>
                <span>REFERENCE</span>
              </div>
              <h3>Your Ratio Insight Awaits</h3>
              <p className="wht-muted">
                Enter your measurements to calculate your ratio.
              </p>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
