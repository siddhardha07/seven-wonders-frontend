import Cards from "../Components/Cards";
import Header from "../Components/Header";
import MainPlayer from "../Components/MainPlayer";
import Neighbors from "../Components/Neighbors";
import OtherPlayers from "../Components/OtherPlayers";
import type { CardActions } from "../interfaces/Actions";
import type { GameData } from "../interfaces/GameData";

export default function Start({
  info,
  cards,
}: {
  info: GameData | null;
  cards: CardActions[] | null;
}) {

  const noBuildings = {
    brown: [],
    grey: [],
    green: [],
    yellow: [],
    blue: [],
    red: [],
    purple: [],
  };

  return (
    <section
      className="game-view"
      style={{ backgroundImage: `url('/api/img/backgrounds/paper.png')` }}
    >
      <Header />
      <OtherPlayers otherPlayers={info?.others || []} />
      <Cards cards={cards} />
      <div className="players-view">
        {info?.leftPlayerData && (
          <Neighbors neighbor={info.leftPlayerData} side="left" />
        )}
        <MainPlayer
          name={info?.name || "Unknown Player"}
          wonder={info?.wonder || "Wonder"}
          warTokens={info?.warTokens || { positive: 0, negative: 0 }}
          coins={info?.coins || 0}
          buildings={info?.buildings || noBuildings}
        />
        {info?.rightPlayerData && (
          <Neighbors neighbor={info.rightPlayerData} side="right" />
        )}
      </div>
    </section>
  );
}
