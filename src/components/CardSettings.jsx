import "./CardSettings.css";
import { useSettingsStore } from "../store/settingsStore";

export default function CardSettings() {

    const setBackground = useSettingsStore(state => state.setBackground);
    const setBorderRadius = useSettingsStore(state => state.setBorderRadius);
    const setSnurr = useSettingsStore(state => state.setSnurr);

    return (
        <header className="CardSettings">
            <input type="color" 
                onChange={(evt) => setBackground(evt.target.value)} 
            />
            <input type="number" placeholder="20px"
                onChange={(evt) => setBorderRadius(evt.target.value)} />
            <input type="range" min="-360" max="360" 
                onChange={(evt) => setSnurr(evt.target.value)} />
        </header>
    )
}