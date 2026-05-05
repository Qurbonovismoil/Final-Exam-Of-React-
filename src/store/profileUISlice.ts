import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ProfileUIState {
  isEditBasicOpen: boolean;
  isEditExperienceOpen: boolean;
  editingExperienceId: number | null;
  isEditEducationOpen: boolean;
  editingEducationId: number | null;
  isAddSkillOpen: boolean;
  isAddLanguageOpen: boolean;
}

const initialState: ProfileUIState = {
  isEditBasicOpen: false,
  isEditExperienceOpen: false,
  editingExperienceId: null,
  isEditEducationOpen: false,
  editingEducationId: null,
  isAddSkillOpen: false,
  isAddLanguageOpen: false,
};

const profileUISlice = createSlice({
  name: "profileUI",
  initialState,
  reducers: {
    setEditBasicOpen(state, action: PayloadAction<boolean>) {
      state.isEditBasicOpen = action.payload;
    },
    setEditExperienceOpen(
      state,
      action: PayloadAction<{ isOpen: boolean; id?: number | null }>
    ) {
      state.isEditExperienceOpen = action.payload.isOpen;
      state.editingExperienceId = action.payload.id ?? null;
    },
    setEditEducationOpen(
      state,
      action: PayloadAction<{ isOpen: boolean; id?: number | null }>
    ) {
      state.isEditEducationOpen = action.payload.isOpen;
      state.editingEducationId = action.payload.id ?? null;
    },
    setAddSkillOpen(state, action: PayloadAction<boolean>) {
      state.isAddSkillOpen = action.payload;
    },
    setAddLanguageOpen(state, action: PayloadAction<boolean>) {
      state.isAddLanguageOpen = action.payload;
    },
  },
});

export const {
  setEditBasicOpen,
  setEditExperienceOpen,
  setEditEducationOpen,
  setAddSkillOpen,
  setAddLanguageOpen,
} = profileUISlice.actions;
export default profileUISlice.reducer;
