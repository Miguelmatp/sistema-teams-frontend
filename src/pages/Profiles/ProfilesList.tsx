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

      <div className="profilesGrid">
        {users.map((user) => (
          <Link to={`/profiles/${user.id}`} key={user.id} className="profileCard">
            <h2>{user.profile?.first_name ?? user.name}</h2>
            <p>{user.email}</p>
            <span>{user.role?.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}