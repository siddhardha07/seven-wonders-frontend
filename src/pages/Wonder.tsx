import { useNavigate } from "react-router-dom";

export default function Wonder({wonder: wonder}: {wonder?: string}) {
  const navigate = useNavigate();

  setTimeout(() => {
    navigate("/game");
  }, 2000);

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
