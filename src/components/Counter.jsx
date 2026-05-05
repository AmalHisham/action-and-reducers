import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset } from '../actions/counterActions';

function Counter() {
  const count = useSelector((state) => state.counter.count);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Counter Reducer</h2>
      <p>Count: <strong>{count}</strong></p>
      <button onClick={() => dispatch(increment())}>INCREMENT</button>{' '}
      <button onClick={() => dispatch(decrement())}>DECREMENT</button>{' '}
      <button onClick={() => dispatch(reset())}>RESET</button>
    </div>
  );
}

export default Counter;
