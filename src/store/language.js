import { create } from "zustand";

const useLanguage = create((set, get) => ({
  language: "en",
  changeLanguage: (lang) =>
    set((state) => {
      if (lang !== "id") {
        return {
          language: "en",
        };
      } else {
        return {
          language: "id",
        };
      }
    }),
}));

export default useLanguage;
