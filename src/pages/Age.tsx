import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Age() {
  const navigate = useNavigate();
  const [age, setAge] = useState<number | null>(1);

  useEffect(() => {
      const fetchAge = async () => {
        const data = await (await fetch("/api/game/age")).json();
        setAge(data.age);
      };
      fetchAge();
    }, [navigate]);


  setTimeout(() => {
    navigate("/game/wonder");
  }, 2000);

  return (
    <div>
      <h1>Age</h1>
      <img id="age" src={`/api/img/ages/age${age}.png`} alt="Age representation" />
    </div>
  );
}
