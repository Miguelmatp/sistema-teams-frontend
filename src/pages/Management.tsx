import { Link } from "react-router-dom";

export default function Management() {
  return (
    <div>
      <h1>Gestiones</h1>

      <div className="managementGrid">
        <Link to="/management/users" className="managementCard">
          <div className="iconBox">👥</div>
          <h2>Gestionar usuarios</h2>
          <p>Crea, edita, activa o desactiva usuarios del sistema.</p>
        </Link>

        <Link to="/management/requests" className="managementCard">
          <div className="iconBox">📩</div>
          <h2>Solicitudes</h2>
          <p>Aprueba o rechaza cambios enviados por los usuarios.</p>
        </Link>
      </div>
    </div>
  );
}