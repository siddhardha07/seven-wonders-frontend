import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import Age from "./Age.tsx";
import Game from "./Game.tsx";
import Wonder from "./Wonder.tsx";
import type { GameData } from "../interfaces/GameData.ts";
import type { CardActions } from "../interfaces/Actions.ts";

export default function GamePage() {
  const [info, setPlayerInfo] = useState<GameData | null>(null);
  const [cards, setPlayerCards] = useState<CardActions[] | null>(null);

  useEffect(() => {
    const fetchPlayerInfo = async () => {
      const data = await (await fetch("/api/game/info")).json();
      setPlayerInfo(data);
    };
    fetchPlayerInfo();

    return () => {
      setPlayerInfo(null);
    };
  }, []);

  useEffect(() => {
    const fetchPlayerCards = async () => {
      const data = await (await fetch("/api/game/cards")).json();
      setPlayerCards(data.hand);
    };
    fetchPlayerCards();

    return () => {
      setPlayerCards(null);
    };
  }, []);

  return (
    <Routes>
      <Route path="/age" element={<Age />} />
      <Route path="/wonder" element={<Wonder wonder={info?.wonder} />} />
      <Route path="/" element={<Game info={info} cards={cards} />} />
    </Routes>
  );
}
