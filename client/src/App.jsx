import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";

import ProtectedRoute from "./components/ProtectedRoute.jsx"
import LoginPage from "./pages/LoginPage.jsx"
import DashboardPage from "./pages/DashboardPage.jsx"
import RegisterPage from "./pages/RegisterPage.jsx"

function App() {

  return (
   <AuthProvider>
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
        </Route>

        {/* Unknown URLs */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
   </AuthProvider>
  )
}

export default App
