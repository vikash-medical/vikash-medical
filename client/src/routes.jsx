import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import AddMedicine from "./pages/AddMedicine";
import AllMedicines from "./pages/AllMedicines";
import Available from "./pages/Available";
import NotAvailable from "./pages/NotAvailable";
import Analytics from "./pages/Analytics";

import BottomNav from "./components/BottomNav";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";

// 🔹 Layout with Bottom Navigation
const MainLayout = ({ children }) => {
  return (
    <div>
      {children}
      <BottomNav />
    </div>
  );
};

const AppRoutes = () => {
  const { isAuthenticated, loading } = useAuth();

  // 🔄 Initial loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm">
        Loading...
      </div>
    );
  }

  return (
    <Routes>

      {/* 🔓 Public Route */}
      <Route
        path="/login"
        element={
          isAuthenticated ? <Navigate to="/orders" /> : <Login />
        }
      />

      {/* 🔐 Protected Routes */}
      <Route
        path="/add"
        element={
          <ProtectedRoute>
            <MainLayout>
              <AddMedicine />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/orders"
        element={
          <ProtectedRoute>
            <MainLayout>
              <AllMedicines />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/available"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Available />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/not-available"
        element={
          <ProtectedRoute>
            <MainLayout>
              <NotAvailable />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/analytics"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Analytics />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* 🔁 Default Redirect */}
      <Route path="*" element={<Navigate to="/orders" />} />

    </Routes>
  );
};

export default AppRoutes;