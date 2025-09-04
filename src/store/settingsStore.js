import { create } from "zustand";

export const useSettingsStore = create((set) => ({
    css: {
        backgroundColor: "#eeffff",
        borderRadius: "0.5rem",
    },
    setPadding: (newPadding) => {
        set((state) => ({ css: {...state.css, padding: newPadding } }))
    },
    setBackground: (newBackground) => {
        set((state) => ({ css: {...state.css, backgroundColor: newBackground} }))
    },
    setSnurr: (nySnurr) => {
        set((state) => ({ css: {...state.css, transform: `rotate(${nySnurr}deg)`} }))
    }
}));