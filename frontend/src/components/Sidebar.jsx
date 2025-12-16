import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const menus = [
    { name: "Departemen", path: "/departemen" },
    { name: "Jabatan", path: "/jabatan" },
    { name: "Karyawan", path: "/karyawan" },
    { name: "Gaji", path: "/gaji" },
    { name: "Absensi", path: "/absensi" },
    { name: "Cuti", path: "/cuti" },
  ];

  return (
    <div className="w-60 h-screen bg-gray-800 text-white">
      <h1 className="text-xl font-bold text-center p-4">Admin Dashboard</h1>
      <ul className="space-y-4">
        {menus.map((menu) => (
          <li key={menu.name}>
            <NavLink
              to={menu.path}
              className={({ isActive }) =>
                isActive ? "block p-3 bg-gray-700" : "block p-3"
              }
            >
              {menu.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
