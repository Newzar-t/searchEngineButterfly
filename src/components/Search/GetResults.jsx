import { create } from "zustand";

const useButterflys = create((set) => ({
  butterflys: 0,
  butterflysInfos: [],
  butterflysRequested: [],
  trajectoriesRequested: [],
  increaseButterflys: () =>
    set((state) => ({ butterflys: state.butterflysRequested.length })),
  setButterflysRequested: (newArray) => {
    set((state) => ({ butterflysRequested: newArray }));
  },
}));

export default useButterflys;
