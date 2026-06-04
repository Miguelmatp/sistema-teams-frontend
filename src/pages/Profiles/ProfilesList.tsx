import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getUsersRequest } from "../../api/usersApi";
import type { User } from "../../types/user";

export default function ProfilesList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUsersRequest()
      .then((data) => setUsers(data.filter((user) => user.status)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Cargando perfiles...</p>;

  return (
    <div>
      <h1>Perfiles</h1>

      <div className="profilesContainer">
        {users.map((user) => (
          <div key={user.id} className="profileCard">
            {/* Imagen */}
            <img src={user.profile?.profile_photo || ""} alt={`Foto de ${user.profile?.first_name ?? user.name}`} className="profilePhoto" />

            {/* Nombre */}
            <h2 className="profileName">{user.profile?.first_name ?? user.name}</h2>

            {/* Cargo */}
            <p className="profileRole">{user.profile?.job_title ?? "Sin cargo"}</p>

            {/* Area / subarea */}
            <p className="profileArea">
              {user.subArea?.name ? `${user.subArea?.area?.name} > ${user.subArea?.name}` : "Sin área"}
            </p>

            {/* Email */}
            <p className="profileEmail">{user.email}</p>

            {/* Rol */}
            <span className="profileUserRole">{user.role?.name}</span>

            {/* Botón */}
            <Link to={`/profiles/${user.id}`} className="viewProfileBtn">
              Ver perfil
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}