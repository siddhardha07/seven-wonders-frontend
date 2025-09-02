import type { Buildings, WarTokens } from "../interfaces/GameData";
import BuildingsStack from "./BuildingsStack";
import Coins from "./Coins";
import { WarIcons } from "./WarIcons";

export default function MainPlayer({
  name,
  wonder,
  warTokens,
  coins,
  buildings,
}: {
  name: string;
  wonder: string;
  warTokens: WarTokens;
  coins: number;
  buildings: Buildings;
}) {
  return (
    <div className="main-player">
      <div className="image-wrapper">
        <BuildingsStack buildings={buildings} />
        <h2 id="main-player-name">{name}</h2>
        <div id="main-player-points">
          <Coins count={coins} />
          <WarIcons tokens={warTokens.positive} typeStr="positive" />
          <WarIcons tokens={warTokens.negative} typeStr="negative" />
        </div>
        <img
          id="main-player-wonder"
          src={`/api/img/new-wonders/${wonder?.toLowerCase()}A.png`}
          alt={wonder}
        />
      </div>
    </div>
  );
}
