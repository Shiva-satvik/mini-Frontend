import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import ImageGenerator from "./pages/ImageGenerator";
import Gallery from "./pages/Gallery";
import Collections from "./pages/Collections";
import PromptHistory from "./pages/PromptHistory";
import Profile from "./pages/Profile";

import DashboardLayout from "./DashboardLayout";

function App() {
  return (
    <Routes>

      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Dashboard Routes */}
      <Route element={<DashboardLayout />}>
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/imagegenerator"
          element={<ImageGenerator />}
        />

        <Route
          path="/gallery"
          element={<Gallery />}
        />

        <Route
          path="/collections"
          element={<Collections />}
        />

        <Route
          path="/history"
          element={<PromptHistory />}
        />

        {/* NEW PROFILE PAGE */}
        <Route
          path="/profile"
          element={<Profile />}
        />
      </Route>

    </Routes>
  );
}

export default App;