import create from "zustand";

export interface ISelectedObjectState {
  selectedObjectName: string;
  setSelectedObjectName: (newSelectedObject: string) => void;
}

const SelectedObjectState = create<ISelectedObjectState>((set) => ({
  selectedObjectName: "",
  setSelectedObjectName: (newSelectedObject) =>
    set(() => ({ selectedObjectName: newSelectedObject })),
}));

export default SelectedObjectState;
