import type { PlayerData } from "../interfaces/GameData";
import NameInCircle from "./NameInCircle";
import { PointsRing } from "./PointsRing";
import { CardsInRing } from "./CardsInRing";

export default function Neighbors({
  neighbor,
  side,
}: {
  neighbor: PlayerData;
  side: "left" | "right";
}) {
  return (
    <div className="quarter-circle" id={`bottom-${side}`}>
      <PointsRing warTokens={neighbor.warTokens} coins={neighbor.coins} />
      <NameInCircle name={neighbor.name} />
      <CardsInRing cards={Object.values(neighbor.buildings).flat(10) } />
    </div>
  );
}
