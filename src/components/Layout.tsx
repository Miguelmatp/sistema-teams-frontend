import { NavLink, Outlet, useNavigate, Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { Icons } from "../assets/icons";

import "../styles/layout.css";

export default function Layout() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const isSuperAdmin = user?.role?.name === "superadmin";
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const getLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? "navLink active" : "navLink";

  return (
    <div className="contentAll">
      <aside className="sidebar">
        <div className="topSidebar">
          <h2>Sistema Teams</h2>
          <nav className="menu">
            <NavLink to="/" end className={getLinkClass}>
              Dashboard
            </NavLink>

            <NavLink to="/profiles" className={getLinkClass}>
              Perfiles
            </NavLink>

            <NavLink to="/events-history" className={getLinkClass}>
              Histórico
            </NavLink>

            {/* <NavLink to="/profile" className={getLinkClass}>
              Mi perfil
            </NavLink> */}

            {isSuperAdmin && (
              <NavLink to="/management" className={getLinkClass}>
                Gestiones
              </NavLink>
            )}
          </nav>
        </div>

        <div className="ctnUser">
          <Link to="/profile" className="user">
            <p className="name">{user?.name}</p>
            <p className="rol">{user?.role?.name}</p>
            <p className="email">{user?.email}</p>
          </Link>

          <button title="Cerrar sesión" onClick={handleLogout}>
            <img src={Icons.Logout} alt="Cerrar sesión" />
          </button>
        </div>
      </aside>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}