import { useEffect, useMemo, useState } from "react";
import { getUsersRequest } from "../../api/usersApi";
import type { User } from "../../types/user";

export default function UsersList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [statusFilter, setStatusFilter] = useState("");
  const [roleFilter, setRoleFilter] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsersRequest();
      setUsers(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const roles = useMemo(() => {
    return Array.from(
      new Set(users.map((user) => user.role?.name).filter(Boolean))
    );
  }, [users]);

  const filteredUsers = useMemo(() => {
    return users
      .filter((user) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
          user.name.toLowerCase().includes(searchText) ||
          user.email.toLowerCase().includes(searchText) ||
          user.username?.toLowerCase().includes(searchText);

        const matchesStatus =
          statusFilter === "" ||
          String(user.status) === statusFilter;

        const matchesRole =
          roleFilter === "" || user.role?.name === roleFilter;

        return matchesSearch && matchesStatus && matchesRole;
      })
      .sort((a, b) => a.id - b.id);
  }, [users, search, statusFilter, roleFilter]);

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("");
    setRoleFilter("");
  };

  if (loading) {
    return <p>Cargando usuarios...</p>;
  }

  return (
    <div>
      <h1>Usuarios</h1>

      <div className="ctnAllFilters">
        <div className="input-field">
          <input
            type="text"
            placeholder=" "
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <label>Buscar por nombre, correo o usuario</label>
        </div>

        <div className="filters">
          <div
            className="filtersCTA"
            onClick={() => setShowFilters(!showFilters)}
            style={{ cursor: "pointer" }}
          >
            <p>Filtros</p>
          </div>

          {showFilters && (
            <div className="ctnFilters">
              <div className="input-field">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="">Todos los estados</option>
                  <option value="true">Activo</option>
                  <option value="false">Inactivo</option>
                </select>
                <label>Estado</label>
              </div>

              <div className="input-field">
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                >
                  <option value="">Todos los roles</option>
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
                <label>Rol</label>
              </div>

              <button type="button" onClick={clearFilters}>
                Limpiar filtros
              </button>
            </div>
          )}
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Rol</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role?.name}</td>
              <td>{user.status ? "Activo" : "Inactivo"}</td>
              <td>
                <button type="button">Ver</button>
                <button type="button">Editar</button>
                <button type="button">
                  {user.status ? "Desactivar" : "Activar"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}