
"use client";

import { useState } from "react";

type Unit = "metric" | "imperial";

export default function BMICalculator() {
  const [unit, setUnit] = useState<Unit>("metric");
  const [age, setAge] = useState("25");
  const [weight, setWeight] = useState("65");
  const [height, setHeight] = useState("170");
  const [feet, setFeet] = useState("5");
  const [inches, setInches] = useState("7");
  const [result, setResult] = useState<number | null>(null);

  const calculateBMI = () => {
    const rawWeight = Number(weight);
const w = unit === "imperial" ? rawWeight * 0.45359237 : rawWeight;
    let h = Number(height) / 100;

    if (unit === "imperial") {
      h = (Number(feet) * 12 + Number(inches)) * 0.0254;
    }

    if (
      !Number(age) ||
      Number(age) < 2 ||
      Number(age) > 120 ||
      !w ||
      !h ||
      w <= 0 ||
      h <= 0
    ) {
      alert("Please enter valid age, weight and height.");
      return;
    }

    setResult(Number((w / (h * h)).toFixed(1)));
  };

  const reset = () => {
    setResult(null);
    setAge("25");
    setWeight("65");
    setHeight("170");
    setFeet("5");
    setInches("7");
  };

  const category =
    result === null ? null :
    result < 18.5 ? "Underweight" :
    result < 25 ? "Healthy weight" :
    result < 30 ? "Overweight" : "Obesity range";

  const healthy = result !== null && Number(height) > 0
    ? {
        min: 18.5 * Math.pow(
          unit === "metric"
            ? Number(height) / 100
            : (Number(feet) * 12 + Number(inches)) * 0.0254,
          2
        ),
        max: 24.9 * Math.pow(
          unit === "metric"
            ? Number(height) / 100
            : (Number(feet) * 12 + Number(inches)) * 0.0254,
          2
        ),
      }
    : null;

  const position = result === null
    ? 0
    : Math.min(100, Math.max(0, ((result - 10) / 30) * 100));

  return (
    <main className="bmi-page">
      <style jsx global>{`
        * { box-sizing: border-box; }
        .bmi-page {
          min-height: 100vh;
          padding: 55px 20px 90px;
          color: #173b35;
          background:
            radial-gradient(ellipse at 10% 10%, #d5f5e9 0, transparent 35%),
            radial-gradient(ellipse at 90% 30%, #dceeea 0, transparent 35%),
            linear-gradient(135deg, #f8fcfa, #edf7f2);
          overflow: hidden;
        }
        .bmi-wrap { max-width: 1050px; margin: auto; }
        .bmi-heading { text-align: center; margin-bottom: 38px; }
        .bmi-tag {
          display: inline-block; padding: 9px 17px;
          border: 1px solid #cce8dc; border-radius: 40px;
          background: #ffffffa8; color: #168765;
          font-size: 12px; font-weight: 800; letter-spacing: 2px;
        }
        .bmi-heading h1 {
          margin: 20px 0 12px; font-size: clamp(34px, 6vw, 58px);
          line-height: 1.08; letter-spacing: -2px;
          background: linear-gradient(100deg, #173d35, #159a70);
          background-clip: text; -webkit-background-clip: text;
          color: transparent;
        }
        .bmi-heading p { color: #718780; font-size: 15px; }
        .bmi-layout {
          display: grid; grid-template-columns: 1fr 0.9fr;
          gap: 22px; align-items: stretch;
        }
        .bmi-card {
          position: relative; padding: 30px;
          border: 1px solid #ffffff;
          border-radius: 28px;
          background: #ffffffc9;
          box-shadow: 0 22px 65px #174b3710, inset 0 1px #fff;
          backdrop-filter: blur(20px);
          transition: transform .35s, box-shadow .35s;
          animation: bmiEnter .7s ease both;
        }
        .bmi-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 28px 70px #174b3720;
        }
        @keyframes bmiEnter {
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .bmi-card h2 { font-size: 21px; margin: 0 0 7px; }
        .bmi-muted { color: #81948e; font-size: 13px; }
        .bmi-units {
          display: flex; padding: 5px; gap: 5px;
          margin: 24px 0; background: #edf5f1;
          border-radius: 14px;
        }
        .bmi-units button {
          flex: 1; padding: 12px; border: 0;
          border-radius: 10px; background: transparent;
          color: #627c72; cursor: pointer; font-weight: 700;
        }
        .bmi-units button.active {
          background: white; color: #07865d;
          box-shadow: 0 3px 12px #173b3512;
        }
        .bmi-fields {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 17px; margin-top: 22px;
        }
        .bmi-field label {
          display: block; margin-bottom: 9px;
          font-size: 13px; color: #526c62; font-weight: 700;
        }
        .bmi-field input {
          width: 100%; min-width: 0; padding: 15px;
          border: 1px solid #dcebe4; border-radius: 13px;
          background: #f9fcfa; outline: none;
          color: #173b35; font-size: 16px;
          transition: border .2s, box-shadow .2s;
        }
        .bmi-field input:focus {
          border-color: #26a77c;
          box-shadow: 0 0 0 4px #26a77c18;
        }
        .bmi-field.full { grid-column: 1 / -1; }
        .bmi-calculate {
          width: 100%; margin-top: 27px; padding: 17px;
          border: 0; border-radius: 14px; cursor: pointer;
          color: white; font-size: 15px; font-weight: 800;
          background: linear-gradient(110deg, #087b59, #21b783);
          box-shadow: 0 12px 25px #159a7040;
          transition: transform .25s, box-shadow .25s;
        }
        .bmi-calculate:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 30px #159a7050;
        }
        .bmi-result {
          display: flex; flex-direction: column;
          justify-content: center; min-height: 470px;
          text-align: center; overflow: hidden;
        }
        .bmi-gauge {
  width: 190px;
  height: 190px;
  margin: 28px auto;
  border-radius: 50%;
  display: grid;
  place-items: center;
  position: relative;
  background: conic-gradient(
    #20b982 0deg,
    #20b982 270deg,
    #e3eee8 270deg,
    #e3eee8 360deg
  );
  box-shadow:
    0 20px 45px #159a7030,
    inset 0 3px 8px #ffffffa0,
    0 0 35px #20b98220;
  animation: gaugeReveal 1.2s ease both;
  transition: background 1s ease;
}

.bmi-gauge-inner {
  width: 148px;
  height: 148px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  background: radial-gradient(
    circle at 30% 25%,
    #ffffff,
    #eaf8f1 55%,
    #d5eee2
  );
  box-shadow:
    inset 0 5px 15px #ffffff,
    inset 0 -8px 18px #a9d9c5,
    0 5px 18px #164a3515;
}

.bmi-gauge-inner strong {
  font-size: 39px;
  line-height: 1;
  color: #087b59;
  font-weight: 900;
}

.bmi-gauge-inner small {
  margin-top: 8px;
  font-size: 10px;
  letter-spacing: 2px;
  color: #789187;
  font-weight: 800;
}

@keyframes gaugeReveal {
  from {
    opacity: 0;
    transform: scale(.65) rotate(-45deg);
  }
  to {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}
        @keyframes floatOrb {
          0%, 100% { transform: translateY(0) rotate(-3deg); }
          50% { transform: translateY(-12px) rotate(3deg); }
        }
        .bmi-empty {
          width: 100px; height: 100px; margin: 45px auto;
          border-radius: 50%; display: grid; place-items: center;
          font-size: 40px; color: #159a70;
          background: radial-gradient(circle at 30% 25%, white, #bcebd7);
          box-shadow: 0 15px 35px #159a7025;
          animation: floatOrb 4s ease-in-out infinite;
        }
        .bmi-status {
          display: inline-block; margin: 12px auto;
          padding: 9px 18px; border-radius: 30px;
          background: #e3f7ed; color: #087b59;
          font-weight: 800; font-size: 13px;
        }
        .bmi-scale {
          height: 11px; display: flex; gap: 3px;
          overflow: hidden; border-radius: 20px; margin: 24px 0 10px;
        }
        .bmi-scale span { flex: 1; }
        .bmi-scale span:nth-child(1) { background: #65a8ed; }
        .bmi-scale span:nth-child(2) { background: #43bb83; }
        .bmi-scale span:nth-child(3) { background: #f1bd58; }
        .bmi-scale span:nth-child(4) { background: #ec8668; }
        .bmi-marker {
          height: 17px; width: 3px; background: #173b35;
          margin-top: -14px; position: relative;
          transition: margin-left .6s ease;
        }
        .bmi-range {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 12px; margin-top: 22px;
        }
        .bmi-range div {
          padding: 16px; border-radius: 16px;
          background: #f0f8f4; text-align: left;
        }
        .bmi-range strong {
          display: block; font-size: 20px; margin-top: 7px;
        }
        .bmi-reset {
          margin-top: 18px; padding: 10px 18px;
          background: transparent; border: 1px solid #cce8dc;
          border-radius: 30px; color: #168765; cursor: pointer;
        }
        .bmi-note {
          margin-top: 22px; padding: 17px;
          border-radius: 16px; background: #f0f8f4;
          color: #6a8077; font-size: 12px; line-height: 1.7;
        }
        .bmi-bottom {
          margin-top: 24px; text-align: center;
          color: #80958c; font-size: 12px; line-height: 1.7;
        }
        @media(max-width: 750px) {
          .bmi-page { padding: 35px 14px 60px; }
          .bmi-layout { grid-template-columns: 1fr; }
          .bmi-card { padding: 23px; }
          .bmi-result { min-height: 400px; }
        }
        @media(max-width: 380px) {
          .bmi-fields { grid-template-columns: 1fr; }
          .bmi-field.full { grid-column: auto; }
        }
      `}</style>

      <div className="bmi-wrap">
        <header className="bmi-heading">
          <span className="bmi-tag">MINTAI • SMART HEALTH TOOLS</span>
          <h1>Understand Your Body.</h1>
          <p>A smarter way to explore your body mass index.</p>
        </header>

        <div className="bmi-layout">
          <section className="bmi-card">
            <h2>BMI Calculator</h2>
            <p className="bmi-muted">Enter your details to calculate your BMI.</p>

            <div className="bmi-units">
              <button
                className={unit === "metric" ? "active" : ""}
                onClick={() => { setUnit("metric"); setResult(null); }}
              >Metric (kg, cm)</button>
              <button
                className={unit === "imperial" ? "active" : ""}
                onClick={() => { setUnit("imperial"); setResult(null); }}
              >Imperial (lb, ft)</button>
            </div>

            <div className="bmi-fields">
              <div className="bmi-field">
                <label>Age (years)</label>
                <input type="number" min="2" max="120" value={age}
                  onChange={e => setAge(e.target.value)} />
              </div>

              <div className="bmi-field">
                <label>Weight ({unit === "metric" ? "kg" : "lb"})</label>
                <input type="number" min="1" step="0.1" value={weight}
                  onChange={e => setWeight(e.target.value)} />
              </div>

              {unit === "metric" ? (
                <div className="bmi-field full">
                  <label>Height (cm)</label>
                  <input type="number" min="50" max="250" value={height}
                    onChange={e => setHeight(e.target.value)} />
                </div>
              ) : (
                <>
                  <div className="bmi-field">
                    <label>Height (feet)</label>
                    <input type="number" min="1" max="8" value={feet}
                      onChange={e => setFeet(e.target.value)} />
                  </div>
                  <div className="bmi-field">
                    <label>Height (inches)</label>
                    <input type="number" min="0" max="11" value={inches}
                      onChange={e => setInches(e.target.value)} />
                  </div>
                </>
              )}
            </div>

            <button className="bmi-calculate" onClick={calculateBMI}>
              Calculate My BMI →
            </button>

            <div className="bmi-note">
              <strong>About this tool</strong><br />
              BMI is a screening estimate, not a diagnosis. It does not
              directly measure body fat or distinguish muscle from fat.
            </div>
          </section>

          <section className="bmi-card bmi-result">
            <span className="bmi-tag">YOUR BODY INSIGHT</span>

            {result === null ? (
              <>
                <div className="bmi-empty">✦</div>
                <h2>Your result awaits</h2>
                <p className="bmi-muted">
                  Enter your measurements and calculate your BMI.
                </p>
              </>
            ) : (
              <>
                <div
  className="bmi-gauge"
  style={{
    background: `conic-gradient(
      #20b982 0deg,
      #20b982 ${position * 3.6}deg,
      #e3eee8 ${position * 3.6}deg,
      #e3eee8 360deg
    )`
  }}
>
  <div className="bmi-gauge-inner">
    <strong>{result}</strong>
    <small>BMI SCORE</small>
  </div>
</div>
                <p className="bmi-muted">YOUR BMI SCORE</p>
                <div className="bmi-status">{category}</div>

                <div className="bmi-scale">
                  <span /><span /><span /><span />
                </div>
                <div
                  className="bmi-marker"
                  style={{ marginLeft: `${position}%` }}
                />

                <div className="bmi-range">
                  <div>
                    <span className="bmi-muted">Healthy range min.</span>
                    <strong>
  {healthy
    ? (unit === "imperial" ? healthy.min / 0.45359237 : healthy.min).toFixed(1)
    : "--"} {unit === "imperial" ? "lb" : "kg"}
</strong>
                  </div>
                  <div>
                    <span className="bmi-muted">Healthy range max.</span>
                    <strong>
  {healthy
    ? (unit === "imperial" ? healthy.max / 0.45359237 : healthy.max).toFixed(1)
    : "--"} {unit === "imperial" ? "lb" : "kg"}
</strong>
                  </div>
                </div>

                <p className="bmi-muted" style={{ marginTop: 18 }}>
                  {Number(age) < 20
                    ? "For people under 20, BMI needs age- and sex-specific interpretation."
                    : "This is a general adult BMI screening category."}
                </p>

                <button className="bmi-reset" onClick={reset}>
                  ↻ Calculate Again
                </button>
              </>
            )}
          </section>
        </div>

        <footer className="bmi-bottom">
          MintAI Health Tools • Information for educational purposes only.
          <br />
          BMI categories are general adult screening ranges and may not suit
          every individual or population.
        </footer>
      </div>
    </main>
  );
}
