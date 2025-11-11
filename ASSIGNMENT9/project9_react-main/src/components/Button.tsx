import React, { useState } from 'react';

type ButtonProps = {
  text?: string;
  color?: string;
};

function Button({ text = 'Click Me!', color = 'lightblue' }: ButtonProps) {
  const [count, setCount] = useState<number>(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <button
      onClick={handleClick}
      style={{
        padding: '10px',
        margin: '5px',
        backgroundColor: color,
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
      }}
    >
      {text} - Clicked {count} times
    </button>
  );
}

export default Button;


