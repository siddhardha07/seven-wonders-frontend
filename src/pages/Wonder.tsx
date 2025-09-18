import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const WONDER_DISPLAY_DURATION = 2000;

export default function Wonder({ wonder }: { wonder?: string }) {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/game");
    }, WONDER_DISPLAY_DURATION);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div>
      <h1>Your Wonder</h1>
      <img
        id="player-wonder"
        src={`/api/img/new-wonders/${wonder?.toLowerCase()}A.png`}
        alt={wonder}
      />
    </div>
  );
}
