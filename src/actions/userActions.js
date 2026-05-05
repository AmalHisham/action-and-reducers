export const SET_USER = 'SET_USER';
export const CLEAR_USER = 'CLEAR_USER';

export function setUser(name) {
  return { type: SET_USER, payload: name };
}

export function clearUser() {
  return { type: CLEAR_USER };
}
