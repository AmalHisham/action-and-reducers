import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setUser, clearUser } from '../actions/userActions';

function User() {
  const name = useSelector((state) => state.user.name);
  const dispatch = useDispatch();
  const [input, setInput] = useState('');

  function handleSet() {
    if (input.trim()) {
      dispatch(setUser(input.trim()));
      setInput('');
    }
  }

  return (
    <div>
      <h2>User Reducer</h2>
      <p>User: <strong>{name ?? 'None'}</strong></p>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter name"
      />{' '}
      <button onClick={handleSet}>SET_USER</button>{' '}
      <button onClick={() => dispatch(clearUser())}>CLEAR_USER</button>
    </div>
  );
}

export default User;
