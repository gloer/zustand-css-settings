import { create } from "zustand";

export const useSettingsStore = create((set) => ({
    css: {
        backgroundColor: "#ffeeee",
        borderRadius: "0.25rem",        
    },
    setPadding: (newPadding) => {
        set((state) => ({ css: {...state.css, padding: newPadding } }))
    },
    setBackground: (newBackground) => {
        set((state) => ({css: {...state.css, backgroundColor: newBackground }}))
    },
    setSnurr: (newSnurr) => {
        set((state) => ({css: {...state.css, transform: `rotate(${newSnurr}deg)`}}))
    },
}));

// set((state) => ({ count: state.count - 1 }))