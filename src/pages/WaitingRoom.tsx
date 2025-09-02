import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Name = () => {
  const [name, setName] = useState("");

  useEffect(() => {
    const fetchName = async () => {
      const res = await fetch("/api/player/name");
      const data = await res.json();
      setName(data.name);
    };
    fetchName();
  }, []);

  return <h2>Hey {name || "..."}</h2>;
};

interface GameStatus {
  status: string;
}

function PollGameStatus() {
  const [data, setData] = useState<GameStatus | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("/api/game/status");
      const json = await res.json();
      setData(json);
    };

    fetchData();
    const interval = setInterval(fetchData, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (data && data.status === "matched") {
      navigate("/game/age", {
        replace: true,
      });
    }
  }, [data, navigate]);

  return (
    <div>
      <h1>Waiting Room</h1>
      <Name />
      <p>You are in the waiting room. Please wait for players to join. </p>
    </div>
  );
}

export default PollGameStatus;
