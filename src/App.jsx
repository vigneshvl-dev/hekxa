import { useState } from 'react';
import HeksaSplash from './HeksaSplash';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div style={{ minHeight: '100vh', background: '#000', color: '#fff' }}>
      {showSplash && <HeksaSplash onDone={() => setShowSplash(false)} />}
      {!showSplash && (
        <main style={{ padding: '24px' }}>
          <h1>heksa app</h1>
        </main>
      )}
    </div>
  );
}
