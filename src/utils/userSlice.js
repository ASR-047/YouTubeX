import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    accessToken: null,
    userProfile: null,
  },
  reducers: {
    setAccessToken: (state, action) => {
      state.accessToken = action.payload;
    },
    setUserProfile: (state, action) => {
      state.userProfile = action.payload;
    },
    logoutUser: (state) => {
      state.accessToken = null;
      state.userProfile = null;
    },
  },
});

export const { setAccessToken,setUserProfile,logoutUser } = userSlice.actions;
export default userSlice.reducer;
