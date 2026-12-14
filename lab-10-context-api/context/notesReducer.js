// Reducerul notițelor: funcție pură, fără React, deci se poate testa separat.
export const initialState = { notes: [], loaded: false };

export function notesReducer(state, action) {
  switch (action.type) {
    case 'loaded':
      return { notes: action.notes, loaded: true };
    case 'added':
      return { ...state, notes: [{ id: String(Date.now()), text: action.text }, ...state.notes] };
    case 'removed':
      return { ...state, notes: state.notes.filter((n) => n.id !== action.id) };
    case 'reset':
      return initialState;
    default:
      throw new Error('Acțiune necunoscută: ' + action.type);
  }
}