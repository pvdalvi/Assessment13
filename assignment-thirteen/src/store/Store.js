import { configureStore } from '@reduxjs/toolkit';
import userReducer from './UserSlicer';

const store = configureStore({
  reducer: {
    users: userReducer,
  },
});

export default store;
