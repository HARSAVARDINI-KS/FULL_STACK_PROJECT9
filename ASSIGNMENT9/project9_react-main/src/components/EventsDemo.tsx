import React, { useState } from 'react';

function EventsDemo() {
  const [hovered, setHovered] = useState<boolean>(false);
  const [lastKey, setLastKey] = useState<string>('');
  const [scrollY, setScrollY] = useState<number>(0);

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    setLastKey(e.key);
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollY((e.target as HTMLDivElement).scrollTop);
  };

  return (
    <section style={{ padding: 20 }}>
      <h2>Events Demo</h2>

      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{ border: '1px dashed #999', padding: 16, display: 'inline-block', marginBottom: 12 }}
      >
        {hovered ? 'Mouse is over me 🐭' : 'Hover over me'}
      </div>

      <div style={{ marginTop: 12 }}>
        <input onKeyDown={handleKey} placeholder="Type and press keys" />
        {lastKey && <p>Last key: {lastKey}</p>}
      </div>

      <div
        onScroll={handleScroll}
        style={{ height: 100, overflow: 'auto', border: '1px solid #ddd', marginTop: 12, padding: 8 }}
      >
        <div style={{ height: 300 }}>
          Scroll inside this box
          <br />
          {Array.from({ length: 10 }).map((_, i) => (
            <p key={i}>Line {i + 1}</p>
          ))}
        </div>
      </div>
      <small>ScrollTop: {scrollY}px</small>
    </section>
  );
}

export default EventsDemo;


