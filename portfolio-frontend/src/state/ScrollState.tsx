import create from "zustand";

interface IScrollState {
  scrollState: number;
  incrementScrollState: () => void;
}

const ScrollState = create<IScrollState>()((set) => ({
  scrollState: 0,
  increaseScrollState: () =>
    set((state) => ({
      scrollState: state.scrollState + 1,
    })),
}));

export default ScrollState;
