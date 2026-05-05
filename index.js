const { createStore } = require('redux');
const rootReducer = require('./src/reducers/rootReducer');
const { increment, decrement, reset } = require('./src/actions/counterActions');
const { setUser, clearUser } = require('./src/actions/userActions');

// Create the Redux store with the combined root reducer
const store = createStore(rootReducer);

function logState(label) {
  console.log(`\n--- ${label} ---`);
  console.log('State:', JSON.stringify(store.getState(), null, 2));
}

logState('Initial State');

// Dispatch counter actions
store.dispatch(increment());
logState('After INCREMENT');

store.dispatch(increment());
logState('After INCREMENT again');

store.dispatch(decrement());
logState('After DECREMENT');

store.dispatch(reset());
logState('After RESET');

// Dispatch user actions
store.dispatch(setUser('Alice'));
logState('After SET_USER "Alice"');

store.dispatch(clearUser());
logState('After CLEAR_USER');
