import { createSlice } from "@reduxjs/toolkit";

const demoRecords = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "9876543210",
    position: "Frontend Developer",
  },
  {
    id: 2,
    name: "Anita Verma",
    email: "anita@gmail.com",
    phone: "9123456780",
    position: "Backend Developer",
  },
  {
    id: 3,
    name: "Amit Singh",
    email: "amit@gmail.com",
    phone: "9988776655",
    position: "UI/UX Designer",
  },
];

const recordSlice = createSlice({
  name: "records",
  initialState: {
    demoUserData: demoRecords,
  },

  reducers: {
    adduser: (state, action) => {
      state.demoUserData.push(action.payload);
    },

    resetUser: (state, action) => {
      state.demoUserData = [];
    },
  },
});

export const { adduser, resetUser } = recordSlice.actions;

export default recordSlice.reducer;
