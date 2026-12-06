
"use client";

import { useMemo, useState } from "react";

export default function BodyFatCalculator() {
  const [gender, setGender] = useState<"male" | "female">("male");
  const [age, setAge] = useState("25");
  const [height, setHeight] = useState("170");
  const [neck, setNeck] = useState("38");
  const [waist, setWaist] = useState("85");
  const [hip, setHip] = useState("95");
  const [calculated, setCalculated] = useState(false);

  const result = useMemo(() => {
    const h = Number(height);
    const n = Number(neck);
    const w = Number(waist);
    const hp = Number(hip);

    if (
      !Number.isFinite(h) || !Number.isFinite(n) ||
      !Number.isFinite(w) || !Number.isFinite(hp) ||
      h <= 0 || n <= 0 || w <= 0 ||
      (gender === "female" && hp <= 0)
    ) return null;

    const inches = (cm: number) => cm / 2.54;
    const hi = inches(h);
    const ni = inches(n);
    const wi = inches(w);
    const hpi = inches(hp);

    let value: number;

    if (gender === "male") {
      if (wi <= ni) return null;
      value =
        86.010 * Math.log10(wi - ni) -
        70.041 * Math.log10(hi) + 36.76;
    } else {
      if (wi + hpi <= ni) return null;
      value =
        163.205 * Math.log10(wi + hpi - ni) -
        97.684 * Math.log10(hi) - 78.387;
    }

    if (!Number.isFinite(value) || value < 2 || value > 70) return null;

    let category = "Average";
    if (gender === "male") {
      if (value < 6) category = "Very low";
      else if (value < 14) category = "Athletic";
      else if (value < 18) category = "Fitness";
      else if (value < 25) category = "Average";
      else category = "Higher range";
    } else {
      if (value < 14) category = "Very low";
      else if (value < 21) category = "Athletic";
      else if (value < 25) category = "Fitness";
      else if (value < 32) category = "Average";
      else category = "Higher range";
    }

    return {
      value: Number(value.toFixed(1)),
      category,
      position: Math.max(2, Math.min(98, value * 1.4)),
    };
  }, [gender, height, neck, waist, hip]);

  const field = (
    label: string,
    value: string,
    setter: (v: string) => void
  ) => (
    <label className="bf-field">
      <span>{label}</span>
      <input
        type="number"
        min="1"
        value={value}
        onChange={(e) => {
          setter(e.target.value);
          setCalculated(false);
        }}
      />
    </label>
  );

  return (
    <main className="bf-page">
      <style>{`
        .bf-page {
          min-height: 100vh;
          padding: 75px 20px;
          background: radial-gradient(circle at 10% 10%, #e4f7ef, transparent 38%), #f6faf8;
          color: #193d35;
        }
        .bf-wrap { max-width: 1120px; margin: auto; }
        .bf-heading { text-align: center; margin-bottom: 35px; }
        .bf-heading small { color: #168765; letter-spacing: 3px; font-weight: 800; }
        .bf-heading h1 { font-size: clamp(30px, 5vw, 46px); margin: 13px 0; }
        .bf-heading p { color: #71877e; }
        .bf-layout { display: grid; grid-template-columns: 1.1fr .9fr; gap: 24px; }
        .bf-card {
          background: rgba(255,255,255,.9);
          border: 1px solid #e2eee8;
          border-radius: 28px;
          padding: 32px;
          box-shadow: 0 20px 60px rgba(24,90,66,.07);
        }
        .bf-card h2 { margin: 0 0 8px; font-size: 25px; }
        .bf-muted { color: #81938c; font-size: 14px; line-height: 1.7; }
        .bf-genders { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 25px 0; }
        .bf-genders button {
          padding: 14px; border: 1px solid #dcebe4; border-radius: 14px;
          background: #f7faf8; color: #42675a; cursor: pointer; font-weight: 700;
        }
        .bf-genders button.active { background: #dff5eb; border-color: #22a77c; color: #087a59; }
        .bf-fields { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
        .bf-field { display: flex; flex-direction: column; gap: 9px; color: #607a70; font-size: 13px; font-weight: 700; }
        .bf-field input {
          width: 100%; padding: 16px; border: 1px solid #e1ece6;
          border-radius: 13px; background: #fbfdfc; color: #193d35; font-size: 16px; outline: none;
        }
        .bf-field input:focus { border-color: #20a982; box-shadow: 0 0 0 3px #20a98220; }
        .bf-full { grid-column: 1 / -1; }
        .bf-button {
          width: 100%; margin-top: 25px; padding: 18px; border: 0;
          border-radius: 15px; background: linear-gradient(110deg,#168d70,#20b982);
          color: white; font-size: 16px; font-weight: 800; cursor: pointer;
          box-shadow: 0 10px 25px #20b98235; transition: transform .2s;
        }
        .bf-button:hover { transform: translateY(-3px); }
        .bf-result { text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 460px; }
        .bf-result small { letter-spacing: 2px; font-weight: 800; color: #648078; }
        .bf-gauge {
          width: 210px; height: 210px; border-radius: 50%;
          display: grid; place-items: center; margin: 35px auto;
          transition: background 1s ease;
          box-shadow: 0 15px 40px #16876520;
          animation: bfFloat 4s ease-in-out infinite;
        }
        .bf-inner {
          width: 174px; height: 174px; border-radius: 50%;
          background: linear-gradient(145deg,#fff,#eaf5ef);
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          box-shadow: inset 0 5px 20px #b8d6c8;
        }
        .bf-inner strong { font-size: 43px; color: #087b5b; }
        .bf-inner span { font-size: 10px; letter-spacing: 2px; font-weight: 800; }
        .bf-category { margin: 12px 0 20px; padding: 10px 22px; border-radius: 30px; background: #e0f6ec; color: #087b5b; font-weight: 800; }
        .bf-info { margin-top: 25px; padding: 16px; background: #f3f8f5; border-radius: 15px; color: #71877e; font-size: 12px; line-height: 1.7; text-align: left; }
        @keyframes bfFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
        @media(max-width:750px) {
          .bf-page { padding: 45px 14px; }
          .bf-layout { grid-template-columns: 1fr; }
          .bf-card { padding: 23px; }
          .bf-result { min-height: 390px; }
        }
        @media(max-width:380px) { .bf-fields { grid-template-columns: 1fr; } .bf-full { grid-column: auto; } }
      `}</style>

      <div className="bf-wrap">
        <header className="bf-heading">
          <small>MINTAI BODY INSIGHTS</small>
          <h1>Body Fat Calculator</h1>
          <p>Understand your body composition with a simple estimate.</p>
        </header>

        <div className="bf-layout">
          <section className="bf-card">
            <h2>Body Measurements</h2>
            <p className="bf-muted">Enter your details in centimetres.</p>

            <div className="bf-genders">
              <button className={gender === "male" ? "active" : ""} onClick={() => { setGender("male"); setCalculated(false); }}>Male</button>
              <button className={gender === "female" ? "active" : ""} onClick={() => { setGender("female"); setCalculated(false); }}>Female</button>
            </div>

            <div className="bf-fields">
              {field("Age (years)", age, setAge)}
              {field("Height (cm)", height, setHeight)}
              {field("Neck circumference (cm)", neck, setNeck)}
              {field("Waist circumference (cm)", waist, setWaist)}
              {gender === "female" && field("Hip circumference (cm)", hip, setHip)}
            </div>

            <button className="bf-button" onClick={() => setCalculated(true)}>
              Calculate Body Fat →
            </button>

            <div className="bf-info">
              <strong>About this tool</strong><br />
              This calculator uses the US Navy circumference estimation method. It is an estimate, not a medical measurement or diagnosis. It is intended for adults and may be less accurate for some body types.
            </div>
          </section>

          <section className="bf-card bf-result">
            <small>YOUR BODY COMPOSITION</small>

            {!calculated ? (
              <>
                <div className="bf-gauge" style={{ background: "conic-gradient(#20b982 0deg,#e3eee8 0deg)" }}>
                  <div className="bf-inner">
                    <strong>--</strong>
                    <span>BODY FAT %</span>
                  </div>
                </div>
                <p className="bf-muted">Enter your measurements to see your estimate.</p>
              </>
            ) : result ? (
              <>
                <div className="bf-gauge" style={{
                  background: `conic-gradient(#20b982 0deg,#20b982 ${result.position * 3.6}deg,#e3eee8 ${result.position * 3.6}deg,#e3eee8 360deg)`
                }}>
                  <div className="bf-inner">
                    <strong>{result.value}%</strong>
                    <span>BODY FAT</span>
                  </div>
                </div>
                <p className="bf-muted">YOUR ESTIMATED BODY FAT</p>
                <div className="bf-category">{result.category}</div>
                <p className="bf-muted">Estimated percentage based on your measurements.</p>
                <button className="bf-button" onClick={() => setCalculated(false)}>Calculate Again ↻</button>
              </>
            ) : (
              <p className="bf-muted">Measurements invalid. Please check your height, neck and waist values.</p>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
