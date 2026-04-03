import { create } from 'zustand';

interface IntakeUiState {
  draftMessage: string;
  setDraftMessage: (message: string) => void;
}

export const useIntakeUiStore = create<IntakeUiState>((set) => ({
  draftMessage: '',
  setDraftMessage: (draftMessage) => set({ draftMessage }),
}));
