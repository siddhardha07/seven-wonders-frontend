// App.jsx or App.tsx
import { Routes, Route } from "react-router-dom";
import WaitingRoom from "./pages/WaitingRoom";
import Login from "./pages/Login";
import Logout from "./pages/Logout";
import GamePage from "./pages/GameRoutes";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/logout" element={<Logout />} />
      <Route path="/waiting-room" element={<WaitingRoom />} />
      <Route path="/game/*" element={<GamePage />} />
    </Routes>
  );
}

export default App;
