import "./Card.css";
import { useSettingsStore } from "../store/settingsStore";

export default function ArticleCard() {

    const css = useSettingsStore((state) => state.css);

    return (
        <article className="Card" style={css}>
            <h1>Siste nytt</h1>
            <p>I dag tidlig ble det observert en hval i Oslofjorden</p>
            <a href="http://www.vg.no">Les mer på VG</a>
        </article>
    );
}