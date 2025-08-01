import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";

export default function AdminLayout({ children }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("admin-auth");
    navigate("/login");
  };

  return (
    <div className="h-screen bg-gray-100">
      <header className="p-4 bg-white shadow flex justify-between items-center">
        <h1 className="text-lg font-semibold">Welcome, Admin</h1>
        <button
          onClick={handleLogout}
          className="text-sm text-red-500 hover:underline"
        >
          Logout
        </button>
      </header>
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
