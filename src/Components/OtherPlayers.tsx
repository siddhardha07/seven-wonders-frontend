import type { PlayerData } from "../interfaces/GameData";
import NameInCircle from "./NameInCircle";
import { PointsRing } from "./PointsRing";
import { CardsInRing } from "./CardsInRing";

export default function OtherPlayers({
  otherPlayers,
}: {
  otherPlayers: PlayerData[];
}) {
  const layouts: Record<number, string[]> = {
    1: ["top-center"],
    2: ["top-left", "top-right"],
    3: ["top-left", "top-center", "top-right"],
    4: ["top-left", "top-center", "top-center", "top-right"],
  };

  return (
    <section id="other-players">
      {otherPlayers.map((player, index) => (
        <div
          className="player"
          id={`${layouts[index + 1]}`}
          key={index}
          onClick={() => console.log(`Clicked on ${player.name}`)}
        >
          <NameInCircle name={player.name} />
          <PointsRing warTokens={player.warTokens} coins={player.coins} />
          <CardsInRing cards={Object.values(player?.buildings).flat(10)} />
        </div>
      ))}
    </section>
  );
}
