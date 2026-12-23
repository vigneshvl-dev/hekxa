import { useState } from "react";
import HeksaSplash from "./HeksaSplash";
import HeksaShowcase from "./HeksaShowcase";
import HeksaOnboarding from "./HeksaOnboarding";
import HeksaLogin from "./HeksaLogin";

const BUTTON_CSS = `
@import url("https://fonts.googleapis.com/css2?family=Figtree:wght@800&display=swap");
.glass-btn {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border: 0;
  border-radius: 18px;
  cursor: pointer;
  color: #fff;
  font: 800 18px/1 "Figtree", system-ui, sans-serif;
  text-shadow: 0 1px 3px rgba(0, 0, 0, .5);
  background: linear-gradient(180deg, rgba(40, 48, 60, .82), rgba(0, 0, 0, .88) 55%, rgba(14, 24, 38, .82));
  -webkit-backdrop-filter: blur(16px) saturate(180%);
  backdrop-filter: blur(16px) saturate(180%);
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, .7),
    inset 0 -2px 4px rgba(140, 205, 255, .45),
    inset 0 0 0 1px rgba(255, 255, 255, .16),
    0 10px 24px rgba(12, 42, 70, .28),
    0 2px 6px rgba(0, 0, 0, .2);
  transition: transform .18s ease, box-shadow .18s ease;
}
.glass-btn::before {
  content: "";
  position: absolute;
  z-index: -1;
  top: 2px;
  left: 8px;
  right: 8px;
  height: 46%;
  border-radius: 15px 15px 40% 40% / 15px 15px 12px 12px;
  background: linear-gradient(180deg, rgba(255, 255, 255, .38), rgba(255, 255, 255, .04));
}
.glass-btn::after {
  content: "";
  position: absolute;
  z-index: -1;
  top: 0;
  bottom: 0;
  left: -40%;
  width: 30%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, .4), transparent);
  transform: skewX(-20deg);
  animation: glass-btn-shine 3.2s ease-in-out infinite;
}
@keyframes glass-btn-shine {
  0%, 45% { left: -40%; }
  80%, 100% { left: 130%; }
}
.glass-btn:hover {
  transform: translateY(-2px);
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, .85),
    inset 0 -3px 8px rgba(140, 205, 255, .65),
    inset 0 0 0 1px rgba(255, 255, 255, .24),
    0 14px 30px rgba(12, 42, 70, .34);
}
.glass-btn:active { transform: translateY(1px) scale(.98); }
.glass-btn:focus-visible { outline: 3px solid #2b8fe0; outline-offset: 4px; }
@media (prefers-reduced-motion: reduce) {
  .glass-btn::after { animation: none; }
  .glass-btn { transition: none; }
}
`;

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showcaseReady, setShowcaseReady] = useState(false);
  const [step, setStep] = useState("showcase");

  return (
    <>
      <style>{BUTTON_CSS}</style>
      {step === "showcase" ? (
        <HeksaShowcase
          ready={showcaseReady}
          onNext={() => setStep("onboarding")}
          onSkip={() => setStep("onboarding")}
        />
      ) : step === "onboarding" ? (
        <HeksaOnboarding onStart={() => setStep("login")} />
      ) : (
        <HeksaLogin />
      )}
      {showSplash && (
        <HeksaSplash
          targetSelector=".sc-logo"
          onLeave={() => setShowcaseReady(true)}
          onDone={() => setShowSplash(false)}
        />
      )}
    </>
  );
}
