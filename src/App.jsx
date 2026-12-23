import { useState } from "react";
import HeksaSplash from "./HeksaSplash";
import HeksaShowcase from "./HeksaShowcase";
import HeksaLogin from "./HeksaLogin";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showcaseReady, setShowcaseReady] = useState(false);
  const [step, setStep] = useState("showcase");

  return (
    <>
      {step === "showcase" ? (
        <HeksaShowcase
          ready={showcaseReady}
          onNext={() => setStep("login")}
          onSkip={() => setStep("login")}
        />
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
