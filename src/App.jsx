import React from 'react';
import Counter from './components/Counter';
import User from './components/User';

function App() {
  return (
    <div style={{ fontFamily: 'monospace', padding: '30px' }}>
      <h1>Actions and Reducers — Classic Redux</h1>
      <Counter />
      <hr />
      <User />
    </div>
  );
}

export default App;
