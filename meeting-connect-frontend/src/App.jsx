import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import JoinMeeting from "./pages/JoinMeeting.jsx";
import Login from "./pages/Login.jsx";
import ProtectedRoute from "./pages/ProtectedRoute.jsx";
import Register from "./pages/Register.jsx";

function App() {
  return (
  <BrowserRouter>

    <Routes>
      <Route path="/" element = {<Navigate to="/register" />} />

      <Route path="/register" element={<Register />}  />

      <Route path="/login" element={<Login />}  />

      <Route path="/dashboard" element={  <ProtectedRoute> <JoinMeeting /> </ProtectedRoute>}  />


    </Routes>

  </BrowserRouter>
  );
}

export default App