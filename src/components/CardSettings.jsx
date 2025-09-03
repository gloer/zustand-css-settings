import "./CardSettings.css";
import { useSettingsStore } from "../store/settingsStore";

export default function CardSettings() {
    
    const setPadding = useSettingsStore(state => state.setPadding);
    const setBackground = useSettingsStore(state => state.setBackground);
    const setSnurr = useSettingsStore(state => state.setSnurr);

    return (
        <header className="CardSettings">
            <input type="number" 
                placeholder="padding" 
                onChange={(evt) => setPadding(`${evt.target.value}px`)} 
            />
            <input type="range" min="-360" max="360" 
                onChange={(evt) => setSnurr(evt.target.value)}
            />
            <input type="color" value="#ffeeee" 
                onChange={(evt) => setBackground(evt.target.value)} 
            />
        </header>
    )
}