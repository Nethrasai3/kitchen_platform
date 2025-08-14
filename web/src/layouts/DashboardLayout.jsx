// src/layouts/DashboardLayout.jsx
import PosNavbar from "../components/PosNavbar";
import PosSidebar from "../components/PosSidebar";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex">
      <PosSidebar />
      <div className="flex-1">
        <PosNavbar />
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
