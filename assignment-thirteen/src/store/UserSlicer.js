import { createSlice } from '@reduxjs/toolkit';
import { initialUsers } from '../models/UserData';

const userSlice = createSlice({
  name: 'users',
  initialState: initialUsers,
  reducers: {
    addUser: (state, action) => {
      state.push({ id: Date.now(), ...action.payload });
    },
    updateUser: (state, action) => {
      const { id, name, email } = action.payload;
      const existingUser = state.find((user) => user.id === id);
      if (existingUser) {
        existingUser.name = name;
        existingUser.email = email;
      }
    },
    deleteUser: (state, action) => {
      return state.filter((user) => user.id !== action.payload);
    },
  },
});

export const { addUser, updateUser, deleteUser } = userSlice.actions;
export default userSlice.reducer;
