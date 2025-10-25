import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Login from "./pages/Login";
import Profile from "./pages/Profile";
import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import UserList from "./pages/user/UserList";
import UserCreate from "./pages/user/UserCreate";
import UserEdit from "./pages/user/UserEdit";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ChatRT from "./pages/chat/ChatRt";
import AduanList from "./pages/chat/AduanList";
import AduanForm from "./pages/chat/AduanForm";
import AduanRtList from "./pages/chat/AduanRtList";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    return !!user?.token;
  });

  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {isAuthenticated ? (
          <>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />

            <Route path="/user" element={<UserList />} />
            <Route path="/user/create" element={<UserCreate />} />
            <Route path="/user/edit/:id" element={<UserEdit />} />

            <Route path="/aduan" element={<AduanList />} />
            <Route
              path="/aduanRt"
              element={
                <ErrorBoundary>
                  <AduanRtList />
                </ErrorBoundary>
              }
            />
            <Route path="/aduan/create" element={<AduanForm />} />
            <Route path="/chat-rt/:rtId" element={<ChatRT />} />
          </>
        ) : (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
      <ToastContainer position="top-right" />
    </>
  );
}

export default App;
