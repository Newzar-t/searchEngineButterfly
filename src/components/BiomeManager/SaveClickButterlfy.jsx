import { create } from "zustand";

const useClickedButterfly = create((set) => ({
  clickedButterfly: "",
  setClickedButterfly: (newButterfly) =>
    set(() => ({ clickedButterfly: newButterfly })),
}));

export default useClickedButterfly;
