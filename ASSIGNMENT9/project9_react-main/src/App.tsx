import React from 'react';
import './App.css';
import Header from './components/Header';
import Button from './components/Button';
import Counter from './components/Counter';
import UserForm from './components/UserForm';
import EventsDemo from './components/EventsDemo';

function App() {
  return (
    <div className="App" style={{ padding: 20 }}>
      <Header title="React Core Concepts" />

      <section>
        <h2>Components, Props, and State</h2>
        <div>
          <Button text="Login" color="lightgreen" />
          <Button text="Logout" color="salmon" />
          <Button text="Cancel" />
        </div>
        <Counter />
      </section>

      <section>
        <UserForm />
      </section>

      <section>
        <EventsDemo />
      </section>
    </div>
  );
}

export default App;
