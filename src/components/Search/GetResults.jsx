import { create } from "zustand";

const useButterflys = create((set) => ({
  butterflys: 0,
  butterflysInfos: [],
  butterflysRequested: [],
  trajectoriesRequested: [],
  setButterflysRequested: (newArray) => {
    set((state) => ({ butterflysRequested: newArray }));
  },
}));


export default useButterflys;
