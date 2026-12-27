import { Carrousel } from "./Carrousel.jsx";

export function ShowCase_items({ items }) {
    if (!items?.length) return null;

    return (
        <div className="showCaseItems">
            <div className="box">
                <h2>Nouveautés</h2>

                <Carrousel items={items} />
            </div>
        </div>
    );
}