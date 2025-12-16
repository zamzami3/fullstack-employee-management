import { NavLink } from "react-router-dom";
import "./Navbar.css"

const Navbar = () => {
  const menus = [
    { name: "Departemen", path: "/departemen" },
    { name: "Jabatan", path: "/jabatan" },
    { name: "Karyawan", path: "/karyawan" },
    { name: "Gaji", path: "/gaji" },
    { name: "Absensi", path: "/absensi" },
    { name: "Cuti", path: "/cuti" },
  ];

  return (
    <div className="flex justify-between items-center px-6 py-4 border-b bg-sidebar w-full rounded-md shadow-md mx-auto sticky top-0 z-40" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
      <h1 className="text-lg font-bold text-bodysoft-alt">
        Admin Dashboard
      </h1>
      <div className="flex space-x-4">
        {menus.map((menu) => (
          <NavLink
            to={menu.path}
            key={menu.name}
            className={({ isActive }) =>
              `px-4 py-2 rounded border text-sm font-medium ${isActive ? 'bg-bodysoft text-textmain border-transparent' : 'bg-bodysoft-alt text-textmain/80 border-bodysoft'}`
            }
          >
            {menu.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Navbar;
