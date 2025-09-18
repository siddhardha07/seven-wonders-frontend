import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const handleLogin = async () => {
    const formData = new FormData();
    formData.append("username", name);

    const res = await fetch("/api/auth/login", {
      method: "POST",
      body: formData,
    });

    if (res.redirected) {
      navigate("/waiting-room");
    }
  };

  const handleSubmit = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleLogin();
    }
  };

  return (
    <div>
      <h1>7 Wonders</h1>
      <input
        type="text"
        onChange={(e) => setName(e.target.value)}
        onKeyDown={handleSubmit}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
