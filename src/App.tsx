import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import UsersList from "./pages/Users/UsersList";
import Profile from "./pages/Profile";
import ProfilesList from "./pages/Profiles/ProfilesList";
import ProfileDetail from "./pages/Profiles/ProfileDetail";

import { useAuthStore } from "./store/useAuthStore";
import Management from "./pages/Management";
export default function App() {
  const loadUser = useAuthStore((state) => state.loadUser);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="profiles/:id" element={<ProfileDetail />} />
          <Route index element={<Dashboard />} />
          <Route path="profiles" element={<ProfilesList />} />
          <Route path="management" element={<Management />} />
          <Route path="management/users" element={<UsersList />} />
          <Route path="management/requests" element={<div>Solicitudes</div>} />
          <Route path="profile" element={<Profile />} />
          <Route path="events-history" element={<div>Histórico</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}