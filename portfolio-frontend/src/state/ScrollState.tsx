import create from "zustand";

interface IScrollState {
  scrollStep: number;
  setScrollState: (newScrollState: number) => void;
}

const ScrollState = create<IScrollState>((set) => ({
  scrollStep: 0,
  setScrollState: (newScrollState) =>
    set(() => ({ scrollStep: newScrollState })),
}));

export default ScrollState;
