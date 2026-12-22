import { useState } from "react";
import HeksaSplash from "./HeksaSplash";
import HeksaShowcase from "./HeksaShowcase";
import HeksaOnboarding from "./HeksaOnboarding";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showcaseReady, setShowcaseReady] = useState(false);
  const [step, setStep] = useState("showcase");

  return (
    <>
      {step === "showcase" ? (
        <HeksaShowcase
          ready={showcaseReady}
          onNext={() => setStep("onboarding")}
          onSkip={() => setStep("onboarding")}
        />
      ) : (
        <HeksaOnboarding
          onStart={() => {
            console.log("Get Started clicked");
          }}
        />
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
