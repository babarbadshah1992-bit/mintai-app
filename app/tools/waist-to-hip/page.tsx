
"use client";

import { useState } from "react";

export default function WaistToHipCalculator() {
  const [gender, setGender] = useState("male");
  const [waist, setWaist] = useState("85");
  const [hip, setHip] = useState("95");
  const [result, setResult] = useState<number | null>(null);

  function calculate() {
    const w = Number(waist);
    const h = Number(hip);

    if (
      !Number.isFinite(w) ||
      !Number.isFinite(h) ||
      w <= 0 ||
      h <= 0 ||
      w > 300 ||
      h > 300
    ) {
      alert("Please enter valid waist and hip measurements between 1 and 300 cm.");
      return;
    }

    setResult(Number((w / h).toFixed(2)));
  }

  function reset() {
    setResult(null);
  }

  const category =
    result === null
      ? ""
      : gender === "male"
        ? result >= 0.90
          ? "Increased health risk"
          : "Lower health risk"
        : result >= 0.85
          ? "Increased health risk"
          : "Lower health risk";

  return (
    <main className="waist-page">
      <header className="waist-heading">
        <span className="waist-eyebrow">
          MINTAI HEALTH INTELLIGENCE
        </span>

        <h1>Waist-to-Hip Ratio Calculator</h1>

        <p>
          Understand your waist measurement in relation to your hips.
        </p>
      </header>

      <div className="waist-layout">
        <section className="waist-card">
          <h2>Your Measurements</h2>

          <p className="waist-muted">
            Enter your body measurements in centimetres.
          </p>

          <label>Gender</label>

          <div className="waist-options">
            <button
              type="button"
              className={gender === "male" ? "selected" : ""}
              onClick={() => {
                setGender("male");
                reset();
              }}
            >
              Male
            </button>

            <button
              type="button"
              className={gender === "female" ? "selected" : ""}
              onClick={() => {
                setGender("female");
                reset();
              }}
            >
              Female
            </button>
          </div>

          <label>Waist Circumference (cm)</label>

          <input
            type="number"
            min="1"
            max="300"
            value={waist}
            onChange={(e) => {
              setWaist(e.target.value);
              reset();
            }}
            placeholder="Enter waist measurement"
          />

          <label>Hip Circumference (cm)</label>

          <input
            type="number"
            min="1"
            max="300"
            value={hip}
            onChange={(e) => {
              setHip(e.target.value);
              reset();
            }}
            placeholder="Enter hip measurement"
          />

          <button
            type="button"
            className="waist-submit"
            onClick={calculate}
          >
            Calculate My Ratio →
          </button>

          <div className="waist-note">
            <strong>About this tool</strong>

            <p>
              This calculator estimates your waist-to-hip ratio.
              It is a general adult screening tool, not a diagnosis.
            </p>

            <p>
              Measure your waist and hips consistently for a more
              useful estimate. Individual health risk depends on
              several factors.
            </p>
          </div>
        </section>

        <section className="waist-card waist-result">
          <span className="waist-eyebrow">
            YOUR BODY COMPOSITION INSIGHT
          </span>

          <div className="waist-circle">
            <div className="waist-circle-inner">
              <strong>
                {result !== null ? result.toFixed(2) : "--"}
              </strong>

              <small>WHR SCORE</small>
            </div>
          </div>

          <h3>YOUR SCREENING CATEGORY</h3>

          {result !== null ? (
            <>
              <span
                className={`waist-category ${
                  category === "Increased health risk"
                    ? "increased"
                    : "lower"
                }`}
              >
                {category}
              </span>

              <p className="waist-summary">
                Your estimated waist-to-hip ratio is {result.toFixed(2)}.
                This is a general screening estimate, not a medical diagnosis.
              </p>

              <button
                type="button"
                className="waist-submit"
                onClick={reset}
              >
                Calculate Again ↻
              </button>
            </>
          ) : (
            <p className="waist-empty">
              Enter your waist and hip measurements to calculate
              your ratio and see your screening insight.
            </p>
          )}

          <p className="waist-reference">
            General adult reference points: 0.90 for men and
            0.85 for women. Individual health risk depends on
            several factors.
          </p>
        </section>
      </div>

      <style jsx>{`
        .waist-page {
          min-height: 100vh;
          padding: 65px 5%;
          background:
            radial-gradient(circle at 10% 5%, #e0f7ee, transparent 35%),
            #f4faf7;
          color: #173e35;
        }

        .waist-heading {
          text-align: center;
          margin-bottom: 40px;
        }

        .waist-eyebrow {
          color: #16896d;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .waist-heading h1 {
          font-size: clamp(29px, 4vw, 44px);
          margin: 12px 0;
          letter-spacing: -1.5px;
        }

        .waist-heading p,
        .waist-muted {
          color: #78918a;
        }

        .waist-layout {
          max-width: 1250px;
          margin: auto;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 26px;
        }

        .waist-card {
          background: rgba(255, 255, 255, 0.94);
          border: 1px solid #dfede6;
          border-radius: 30px;
          padding: 38px;
          box-shadow: 0 20px 60px #194c3610;
        }

        .waist-card h2 {
          font-size: 25px;
          margin: 0 0 8px;
        }

        .waist-muted {
          margin-bottom: 30px;
          font-size: 14px;
        }

        .waist-card label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          margin: 24px 0 10px;
        }

        .waist-card input {
          width: 100%;
          height: 58px;
          border: 1px solid #dcebe3;
          border-radius: 13px;
          padding: 0 17px;
          background: #fbfdfc;
          color: #173e35;
          font-size: 16px;
          outline-color: #18ac80;
        }

        .waist-options {
          display: flex;
          gap: 12px;
        }

        .waist-options button {
          flex: 1;
          height: 55px;
          border: 1px solid #dcebe3;
          border-radius: 13px;
          background: #f8fbf9;
          color: #55766a;
          font-weight: 700;
          cursor: pointer;
          text-transform: capitalize;
        }

        .waist-options button.selected {
          background: #dff6eb;
          border-color: #13a77b;
          color: #087d60;
        }

        .waist-submit {
          width: 100%;
          min-height: 63px;
          margin-top: 28px;
          border: 0;
          border-radius: 17px;
          background: linear-gradient(110deg, #138c70, #20bd89);
          color: #ffffff;
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 12px 25px #18a77b25;
          transition: transform 0.25s;
        }

        .waist-submit:hover {
          transform: translateY(-3px);
        }

        .waist-note {
          margin-top: 25px;
          padding: 18px;
          border-radius: 16px;
          background: #f1f8f4;
          color: #718d81;
          font-size: 12px;
          line-height: 1.8;
        }

        .waist-note p {
          margin: 5px 0;
        }

        .waist-result {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 570px;
        }

        .waist-circle {
          width: 220px;
          height: 220px;
          margin: 35px auto;
          border-radius: 50%;
          background: radial-gradient(
            circle at 30% 25%,
            #b9f4e6,
            #19b987 55%,
            #087a65
          );
          display: grid;
          place-items: center;
          box-shadow:
            0 20px 55px #128b7030,
            inset -12px -15px 25px #006a5730;
        }

        .waist-circle-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          color: white;
        }

        .waist-circle-inner strong {
          font-size: 45px;
          font-weight: 800;
        }

        .waist-circle-inner small {
          margin-top: 8px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .waist-result h3 {
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 1px;
          color: #81988e;
          margin-bottom: 18px;
        }

        .waist-category {
          display: inline-block;
          padding: 13px 24px;
          border-radius: 30px;
          font-weight: 800;
          font-size: 14px;
        }

        .waist-category.lower {
          background: #e8f7ef;
          color: #087d60;
        }

        .waist-category.increased {
          background: #fff0e7;
          color: #c66a36;
        }

        .waist-summary {
          max-width: 350px;
          margin-top: 22px;
          color: #81988e;
          font-size: 13px;
          line-height: 1.8;
        }

        .waist-empty {
          max-width: 300px;
          color: #82988e;
          font-size: 14px;
          line-height: 1.8;
        }

        .waist-reference {
          margin-top: 30px;
          color: #a0b0a8;
          font-size: 11px;
          line-height: 1.8;
        }

        @media (max-width: 800px) {
          .waist-page {
            padding: 40px 16px;
          }

          .waist-layout {
            grid-template-columns: 1fr;
          }

          .waist-card {
            padding: 25px 20px;
          }

          .waist-result {
            min-height: 450px;
          }
        }
      `}</style>
    </main>
  );
}
