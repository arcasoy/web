import create from "zustand";

export interface ISceneState {
  debugEnabled: boolean;
  setDebugEnabled: (newBool: boolean) => void;
}

const SceneState = create<ISceneState>((set) => ({
  debugEnabled: false,
  setDebugEnabled: (newBool) =>
    set(() => ({ debugEnabled: newBool })),
}));

export default SceneState;
