import { create } from "zustand";

export const useSettingsStore = create((set) => ({
    css: {
        backgroundColor: "orange",
        padding: "1rem",
    },
    setBackground: (newBackground) => {
        set((state) => ({ css: {...state.css, backgroundColor: newBackground} }))
    },
    setBorderRadius: (newRadius) => {
        set((state) => ({ css: {...state.css, borderRadius: `${newRadius}px`} }))
    },
    setSnurr: (newSnurr) => {
        set(state => ({ 
            css: {...state.css, transform: `rotate(${newSnurr}deg)`}
         }))
    }

}));