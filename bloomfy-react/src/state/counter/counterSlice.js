import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: 0,
};

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increement: (state) => {
      state.value += 1;
    },
    decreement: (state) => {
      state.value -= 1;
    },
    addedBy: (state,action) => {
      state.value += action.payload;
    },
  },
});

export const {increement,decreement,addedBy} = counterSlice.actions;

export default counterSlice.reducer;
