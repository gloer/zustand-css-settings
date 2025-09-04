import "./Card.css";
import { useSettingsStore } from "../store/settingsStore";

export default function PersonCard() {

    const css = useSettingsStore(state => state.css);    

    return (
        <article className="Card" style={css}>
            <h1>Ben Hur</h1>
            <p>Ben Hur er en trivelig kar</p>
            <p>Tel: 40934234</p>            
        </article>
    );
}