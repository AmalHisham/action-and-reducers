import { SET_USER, CLEAR_USER } from '../actions/userActions';

const initialState = { name: null };

function userReducer(state = initialState, action) {
  switch (action.type) {
    case SET_USER:
      return { name: action.payload };
    case CLEAR_USER:
      return { name: null };
    default:
      return state;
  }
}

export default userReducer;
