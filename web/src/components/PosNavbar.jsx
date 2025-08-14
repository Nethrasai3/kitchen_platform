import { Search } from "lucide-react";

function PosNavbar({ title }) {
  return (
    <div className="bg-white shadow px-4 py-3 flex justify-between items-center">
      <h2 className="text-xl font-bold text-gray-800">{title}</h2>

      {/* Search */}
      <div className="flex items-center gap-2">
        <div className="relative">
          <input
            type="text"
            placeholder="Search orders..."
            className="border rounded-full px-4 py-1 pl-10"
          />
          <Search className="absolute top-1.5 left-3 text-gray-500" size={18} />
        </div>

        {/* Profile */}
        <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">
          B
        </div>
      </div>
    </div>
  );
}

export default PosNavbar;
