import { create } from "zustand";

const GetUserRequest = create((set) => ({
  place: "",
  family: "",
  habitat: "",
  setPlace: (newRequest) => {
    set((state) => ({ place: newRequest }));
  },
  setFamily: (newRequest) => {
    set((state) => ({ family: newRequest }));
  },
  setHabitat: (newRequest) => {
    set((state) => ({ habitat: newRequest }));
  },
}));

export default GetUserRequest;
