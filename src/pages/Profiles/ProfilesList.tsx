import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getUsersRequest } from "../../api/usersApi";
import type { User } from "../../types/user";
import "../../styles/profileList.css"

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
            <div className="ctnImg">
              <img src={user.profile?.profile_photo || ""} alt={`Foto de ${user.profile?.first_name ?? user.name}`} className="profilePhoto"/>
            </div>

            <h3 className="name">
              {user.profile?.first_name ?? user.name}
            </h3>

            <p className="role">
              {user.profile?.job_title ?? "Sin cargo"}
            </p>

            <p className="team">
              {user.sub_area?.name ? `${user.sub_area.name}` : "Sin área"}
            </p>
            <br></br>
            {/* <p className="team">
              {user.sub_area?.name
                ? `${user.sub_area?.area?.name ?? "Sin área"} > ${user.sub_area.name}`
                : "Sin área"}
            </p> */}

            <p className="profileEmail">{user.email}</p>

            <Link to={`/profiles/${user.id}`} className="btnSubmit">
              Ver perfil
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}