import React from 'react';

type HeaderProps = {
  title: string;
};

function Header({ title }: HeaderProps) {
  return (
    <header style={{ padding: '20px', backgroundColor: '#f0f0f0' }}>
      <h1 style={{ margin: 0 }}>{title}</h1>
    </header>
  );
}

export default Header;


