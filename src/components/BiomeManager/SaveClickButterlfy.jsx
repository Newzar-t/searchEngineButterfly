import { create } from "zustand";

const useClickedButterfly = create((set) => ({
  clickedButterfly: null,
  isClicked: false,
  setClickedButterfly: (newButterfly) =>
    set(() => ({
      clickedButterfly: newButterfly,
      isClicked: true,
    })),
  resetButterfly: () => {
    set(() => ({
      clickedButterfly: null,
      isClicked: false,
    }));
  },
}));

export default useClickedButterfly;
