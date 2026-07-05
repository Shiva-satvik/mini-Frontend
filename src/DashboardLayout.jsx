import { Outlet } from "react-router-dom";
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import "./styles/DashboardLayout.css";

function DashboardLayout() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        className="menu-btn"
        onClick={() => setIsOpen(true)}
      >
        ☰
      </button>

      <Sidebar
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />

      <main className="main-content">
        <Outlet />
      </main>
    </>
  );
}

export default DashboardLayout;