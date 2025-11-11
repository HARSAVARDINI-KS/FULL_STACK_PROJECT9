import React, { useState } from 'react';

type DisplayProps = {
  count: number;
};

export function Display({ count }: DisplayProps) {
  return <p style={{ fontSize: 18 }}>Current Count: {count}</p>;
}

function Counter() {
  const [count, setCount] = useState<number>(0);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => c - 1);

  return (
    <div style={{ padding: 20, border: '1px solid #ddd', borderRadius: 8 }}>
      <h2 style={{ marginTop: 0 }}>Counter</h2>
      <Display count={count} />
      <div>
        <button onClick={increment} style={{ marginRight: 10 }}>Increment</button>
        <button onClick={decrement}>Decrement</button>
      </div>
    </div>
  );
}

export default Counter;


