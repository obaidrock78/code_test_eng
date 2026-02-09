import { createSlice} from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

// Browser ki memory se username check karna
const savedUsername = localStorage.getItem('codeleap_user');

interface UserState {
  username: string | null;
}

const initialState: UserState = {
  username: savedUsername || null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUsername: (state, action: PayloadAction<string>) => {
      state.username = action.payload;
      // Local storage mein save karna taake refresh par data na jaye
      localStorage.setItem('codeleap_user', action.payload);
    },
    logout: (state) => {
      state.username = null;
      localStorage.removeItem('codeleap_user');
    },
  },
});

export const { setUsername, logout } = userSlice.actions;
export default userSlice.reducer;