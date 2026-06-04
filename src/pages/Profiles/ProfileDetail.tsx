import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getUserRequest } from "../../api/usersApi";
import { getUserPreferencesRequest } from "../../api/preferencesApi";

import type { User } from "../../types/user";
import type { UserPreferences } from "../../types/preferences";

export default function ProfileDetail() {
  const { id } = useParams();

  const [user, setUser] = useState<User | null>(null);
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    Promise.all([
      getUserRequest(Number(id)),
      getUserPreferencesRequest(Number(id)),
    ])
      .then(([userData, preferencesData]) => {
        setUser(userData);
        setPreferences(preferencesData);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Cargando perfil...</p>;
  if (!user) return <p>Perfil no encontrado.</p>;

  return (
    <div>
      <h1>{user.profile?.first_name ?? user.name}</h1>

      <section>
        <h2>Datos generales</h2>
        <p>Correo: {user.email}</p>
        <p>Usuario: {user.username}</p>
        <p>Rol: {user.role?.name}</p>
        <p>Cargo: {user.role?.name}</p>
        <p>Estado: {user.status ? "Activo" : "Inactivo"}</p>
      </section>

      <section>
        <h2>Datos personales</h2>
        <p>Nombres: {user.profile?.first_name ?? "Sin registrar"}</p>
        <p>Apellidos: {user.profile?.last_name ?? "Sin registrar"}</p>
        <p>Distrito: {user.profile?.district ?? "Sin registrar"}</p>
        <p>Fecha de nacimiento: {user.profile?.birth_date ?? "Sin registrar"}</p>
        <p>Fecha de ingreso: {user.profile?.hire_date ?? "Sin registrar"}</p>
        <p>Estado civil: {user.profile?.civil_status_id ?? "Sin registrar"}</p>
      </section>

      <section>
        <h2>Preferencias</h2>

        <h3>Música</h3>
        <p>Género: {preferences?.music?.genre ?? "Sin registrar"}</p>
        <p>Canción: {preferences?.music?.song ?? "Sin registrar"}</p>

        <h3>Astrología</h3>
        <p>Signo zodiacal: {preferences?.astrology?.zodiac_sign ?? "Sin registrar"}</p>
        <p>Signo lunar: {preferences?.astrology?.moon_sign ?? "Sin registrar"}</p>
        <p>Signo solar: {preferences?.astrology?.sun_sign ?? "Sin registrar"}</p>
        <p>Ascendente: {preferences?.astrology?.rising_sign ?? "Sin registrar"}</p>

        <h3>Deportes</h3>
        <p>Deporte: {preferences?.sports?.sport ?? "Sin registrar"}</p>
        <p>Equipo: {preferences?.sports?.team ?? "Sin registrar"}</p>

        <h3>Entretenimiento</h3>
        <p>Película: {preferences?.entertainment?.movie ?? "Sin registrar"}</p>
        <p>Género: {preferences?.entertainment?.movie_genre ?? "Sin registrar"}</p>
        <p>Superhéroe: {preferences?.entertainment?.superhero ?? "Sin registrar"}</p>

        <h3>Mascotas</h3>
        <p>Mascota: {preferences?.pets?.pet ?? "Sin registrar"}</p>
        <p>Animal favorito: {preferences?.pets?.favorite_animal ?? "Sin registrar"}</p>

        <h3>Extra</h3>
        <p>Crush: {preferences?.extra?.crush ?? "Sin registrar"}</p>
        <p>Estación: {preferences?.extra?.season ?? "Sin registrar"}</p>
        <p>Hobby: {preferences?.extra?.hobby ?? "Sin registrar"}</p>

        <h3>Comida</h3>
        <p>Pollo: {preferences?.food?.chicken ?? "Sin registrar"}</p>
        <p>Postre: {preferences?.food?.dessert ?? "Sin registrar"}</p>
        <p>Bebida: {preferences?.food?.drink ?? "Sin registrar"}</p>
        <p>Bebida alcohólica: {preferences?.food?.alcoholic_drink ?? "Sin registrar"}</p>
        <p>Fruta: {preferences?.food?.fruit ?? "Sin registrar"}</p>
      </section>
    </div>
  );
}