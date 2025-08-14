import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react"; // Install lucide-react for icons

function PosSidebar() {
  const [open, setOpen] = useState(true);

  return (
    <div
      className={`${
        open ? "w-64" : "w-16"
      } bg-[#05102d] text-white min-h-screen flex flex-col transition-all duration-300`}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-4">
        {open && <h1 className="text-lg font-bold">Bagara Box 220</h1>}
        <button onClick={() => setOpen(!open)} className="text-white">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col space-y-2 px-2">
        <Link className="hover:bg-orange-600 rounded p-2" to="/pos">
          Orders
        </Link>
        <Link className="hover:bg-orange-600 rounded p-2" to="/menu">
          Menu Items
        </Link>
        <Link className="hover:bg-orange-600 rounded p-2" to="/inventory">
          Inventory
        </Link>
        <Link className="hover:bg-orange-600 rounded p-2" to="/reports">
          Reports
        </Link>
        <Link className="hover:bg-orange-600 rounded p-2" to="/settings">
          Settings
        </Link>
      </nav>
    </div>
  );
}

export default PosSidebar;
