
"use client";

import { useState } from "react";

export default function HeartRateCalculator() {
  const [age, setAge] = useState("25");
  const [resting, setResting] = useState("70");

  const [result, setResult] = useState<{
    maxRate: number;
    lower: number;
    upper: number;
    resting: number;
  } | null>(null);

  function calculate() {
    const ageNum = Number(age);
    const restingNum = Number(resting);

    if (
      !Number.isInteger(ageNum) ||
      ageNum < 18 ||
      ageNum > 100 ||
      !Number.isInteger(restingNum) ||
      restingNum < 30 ||
      restingNum > 200
    ) {
      alert("Please enter a valid age (18–100) and resting heart rate (30–200 BPM).");
      return;
    }

    const maxRate = Math.round(208 - 0.7 * ageNum);
    const lower = Math.round(maxRate * 0.5);
    const upper = Math.round(maxRate * 0.85);

    setResult({
      maxRate,
      lower,
      upper,
      resting: restingNum,
    });
  }

  function reset() {
    setResult(null);
  }

  return (
    <main className="heart-page">
      <header className="heart-heading">
        <span className="heart-eyebrow">
          MINTAI HEALTH INTELLIGENCE
        </span>

        <h1>Heart Rate Calculator</h1>

        <p>
          Understand your estimated heart rate and exercise zones.
        </p>
      </header>

      <div className="heart-layout">
        <section className="heart-card">
          <h2>Your Measurements</h2>

          <p className="heart-muted">
            Enter your age and resting heart rate.
          </p>

          <label>Age (years)</label>

          <input
            type="number"
            min="18"
            max="100"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Enter your age"
          />

          <label>Resting Heart Rate (BPM)</label>

          <input
            type="number"
            min="30"
            max="200"
            value={resting}
            onChange={(e) => setResting(e.target.value)}
            placeholder="e.g. 70"
          />

          <p className="heart-hint">
            Enter your resting heart rate in beats per minute.
          </p>

          <button className="heart-submit" onClick={calculate}>
            Calculate My Heart Rate →
          </button>

          <div className="heart-note">
            <strong>About this tool</strong>

            <p>
              Maximum heart rate is estimated using the formula
              208 − (0.7 × age). Results are estimates for general
              educational use, not a measured value or personal
              medical exercise prescription.
            </p>
          </div>
        </section>

        <section className="heart-card heart-result">
          <span className="heart-eyebrow">
            YOUR HEART RATE INSIGHT
          </span>

          {result !== null ? (
            <>
              <div className="heart-circle">
                <div className="heart-circle-inner">
                  <strong>{result.maxRate}</strong>
                  <small>MAX BPM ESTIMATE</small>
                </div>
              </div>

              <div className="heart-zone">
                <span>ESTIMATED TARGET ZONE (50–85%)</span>

                <strong>
                  {result.lower}–{result.upper}
                  <small> BPM</small>
                </strong>
              </div>

              <div className="heart-resting">
                <span>Your entered resting heart rate</span>
                <strong>{result.resting} BPM</strong>
              </div>

              <p className="heart-summary">
                Your estimated target zone is {result.lower}–
                {result.upper} BPM.
              </p>

              <button className="heart-submit" onClick={reset}>
                Calculate Again ↻
              </button>
            </>
          ) : (
            <div className="heart-empty">
              <div className="heart-empty-icon">❤️</div>

              <h3>Your Heart Rate Profile</h3>

              <p>
                Enter your details and calculate your estimated
                maximum heart rate and exercise target zone.
              </p>
            </div>
          )}
        </section>
      </div>

      <p className="heart-disclaimer">
        Heart-rate estimates are for general adults. Actual exercise
        targets vary with fitness, medication and health conditions.
        Stop exercise and seek medical advice if you experience
        concerning symptoms. This tool is not a medical diagnosis
        or a personal exercise prescription.
      </p>

      <style jsx>{`
        .heart-page {
          min-height: 100vh;
          padding: 65px 5%;
          background:
            radial-gradient(circle at 10% 5%, #e0f7ee, transparent 35%),
            #f4faf7;
          color: #173e35;
        }

        .heart-heading {
          text-align: center;
          margin-bottom: 40px;
        }

        .heart-eyebrow {
          color: #16896d;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .heart-heading h1 {
          font-size: clamp(29px, 4vw, 44px);
          margin: 12px 0;
          letter-spacing: -1.5px;
        }

        .heart-heading p,
        .heart-muted {
          color: #78918a;
        }

        .heart-layout {
          max-width: 1250px;
          margin: auto;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 26px;
        }

        .heart-card {
          background: rgba(255, 255, 255, 0.94);
          border: 1px solid #dfede6;
          border-radius: 30px;
          padding: 38px;
          box-shadow: 0 20px 60px #194c3610;
        }

        .heart-card h2 {
          font-size: 25px;
          margin: 0 0 8px;
        }

        .heart-muted {
          margin-bottom: 30px;
          font-size: 14px;
        }

        .heart-card label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          margin: 24px 0 10px;
        }

        .heart-card input {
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

        .heart-hint {
          margin-top: 10px;
          font-size: 12px;
          color: #81988e;
        }

        .heart-submit {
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

        .heart-submit:hover {
          transform: translateY(-3px);
        }

        .heart-note {
          margin-top: 25px;
          padding: 18px;
          border-radius: 16px;
          background: #f1f8f4;
          color: #718d81;
          font-size: 12px;
          line-height: 1.8;
        }

        .heart-note p {
          margin: 5px 0;
        }

        .heart-result {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 570px;
        }

        .heart-circle {
          width: 220px;
          height: 220px;
          margin: 35px auto;
          border-radius: 50%;
          background: conic-gradient(
            #159675 0deg 280deg,
            #dceee4 280deg 360deg
          );
          display: grid;
          place-items: center;
          box-shadow:
            0 20px 55px #128b7030,
            inset -12px -15px 25px #006a5730;
        }

        .heart-circle-inner {
          width: 180px;
          height: 180px;
          border-radius: 50%;
          background: #ffffff;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: #173e35;
        }

        .heart-circle-inner strong {
          font-size: 45px;
          font-weight: 800;
        }

        .heart-circle-inner small {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
          color: #718d81;
        }

        .heart-zone {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 8px;
        }

        .heart-zone span {
          color: #81988e;
          font-size: 12px;
          font-weight: 700;
        }

        .heart-zone strong {
          color: #168e70;
          font-size: 32px;
        }

        .heart-zone small {
          font-size: 16px;
        }

        .heart-resting {
          width: 100%;
          margin-top: 28px;
          padding: 20px;
          border-radius: 16px;
          background: #f2f8f4;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .heart-resting span {
          color: #81988e;
          font-size: 12px;
        }

        .heart-resting strong {
          color: #168e70;
          font-size: 25px;
        }

        .heart-summary {
          color: #718d81;
          font-size: 13px;
          margin-top: 22px;
        }

        .heart-empty {
          margin-top: 60px;
          max-width: 300px;
        }

        .heart-empty-icon {
          font-size: 85px;
        }

        .heart-empty h3 {
          font-size: 20px;
          margin: 15px 0;
        }

        .heart-empty p {
          color: #82988e;
          line-height: 1.7;
        }

        .heart-disclaimer {
          max-width: 1000px;
          margin: 28px auto 0;
          text-align: center;
          color: #81988e;
          font-size: 12px;
          line-height: 1.8;
        }

        @media (max-width: 800px) {
          .heart-page {
            padding: 40px 16px;
          }

          .heart-layout {
            grid-template-columns: 1fr;
          }

          .heart-card {
            padding: 25px 20px;
          }

          .heart-result {
            min-height: 450px;
          }
        }
      `}</style>
    </main>
  );
}
