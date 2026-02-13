import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Home from "./components/Home";
import Champions1 from "./components/Champions1";
import Champions2 from "./components/Champions2";
import Champions3 from "./components/Champions3";
import Quiz from "./components/Quiz";
import Authors from "./components/Authors";
import Accounts from "./mongotests/Accounts";
import AddAccount from "./mongotests/AddAccount";
import UpdateAccount from "./mongotests/UpdateAccount";
import DeleteAccount from "./mongotests/DeleteAccount";
import AdminPanel from "./components/AdminPanel";
import GameplayUpload from "./components/GameplayUpload";
import UserDashboard from "./components/Userdashboard";
import FAQ from "./components/FAQ";

// import "./App.css";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/champions1" element={<Champions1 />} />
        <Route path="/champions2" element={<Champions2 />} />
        <Route path="/champions3" element={<Champions3 />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/authors" element={<Authors />} />
        <Route path="/upload" element={<GameplayUpload />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/faq" element={<FAQ />} />
      

        {/* testing purposes */}
        <Route path="/accountspage" element={<Accounts />} />
        <Route path="/accountsaddpage" element={<AddAccount />} />
        <Route path="/accountsupdatepage" element={<UpdateAccount />} />
        <Route path="/accountsdeletepage" element={<DeleteAccount />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
