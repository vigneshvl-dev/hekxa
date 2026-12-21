import { useState } from "react";
import HeksaSplash from "./HeksaSplash";
import HeksaOnboarding from "./HeksaOnboarding";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <HeksaSplash onDone={() => setShowSplash(false)} />;
  }

  return (
    <HeksaOnboarding
      onStart={() => {
        console.log("Get Started clicked");
      }}
    />
  );
}
