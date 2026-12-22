import { useState } from "react";
import HeksaSplash from "./HeksaSplash";
import HeksaOnboarding from "./HeksaOnboarding";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      <HeksaOnboarding
        onStart={() => {
          console.log("Get Started clicked");
        }}
      />
      {showSplash && <HeksaSplash onDone={() => setShowSplash(false)} />}
    </>
  );
}
