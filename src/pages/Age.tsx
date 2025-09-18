import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AGE_DISPLAY_DURATION = 2000; // 2 seconds

export default function Age() {
  const navigate = useNavigate();
  const [age, setAge] = useState<number | null>(1);

  useEffect(() => {
    const fetchAge = async () => {
      const data = await (await fetch("/api/game/age")).json();
      setAge(data.age);
    };
    fetchAge();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/game/wonder");
    }, AGE_DISPLAY_DURATION);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div>
      <h1>Age</h1>
      <img
        id="age"
        src={`/api/img/ages/age${age}.png`}
        alt="Age representation"
      />
    </div>
  );
}
