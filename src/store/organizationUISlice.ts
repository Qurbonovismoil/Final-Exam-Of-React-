import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface OrganizationUIState {
  isEditOrgOpen: boolean;
  isAddJobOpen: boolean;
  isAddPostOpen: boolean;
}

const initialState: OrganizationUIState = {
  isEditOrgOpen: false,
  isAddJobOpen: false,
  isAddPostOpen: false,
};

const organizationUISlice = createSlice({
  name: "organizationUI",
  initialState,
  reducers: {
    setEditOrgOpen(state, action: PayloadAction<boolean>) {
      state.isEditOrgOpen = action.payload;
    },
    setAddJobOpen(state, action: PayloadAction<boolean>) {
      state.isAddJobOpen = action.payload;
    },
    setAddPostOpen(state, action: PayloadAction<boolean>) {
      state.isAddPostOpen = action.payload;
    },
  },
});

export const { setEditOrgOpen, setAddJobOpen, setAddPostOpen } =
  organizationUISlice.actions;
export default organizationUISlice.reducer;
