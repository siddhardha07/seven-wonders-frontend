import type { Buildings } from "../interfaces/GameData";
import convert from "../utils/convert";

export default function BuildingsStack({
  buildings,
}: {
  buildings: Buildings;
}) {
  return (
    <div className="main-player-buildings">
      {Object.entries(buildings).map(([color, cards]) => (
        <div key={color} className={`building-stack ${color}`}>
          {cards.map((card: string, index: number) => (
            <div key={index} className="building-card">
              <img src={`/api/img/deck/${convert(card)}.png`} alt={card} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
