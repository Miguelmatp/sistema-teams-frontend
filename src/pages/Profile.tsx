import { useEffect, useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { getUserPreferencesRequest, updateUserPreferencesRequest } from "../api/preferencesApi";
import { updateMyProfileRequest } from "../api/authApi";
import api from "../api/axios";

interface CivilStatus {
  id: number;
  name: string;
}

export default function Profile() {
  const user = useAuthStore((state) => state.user);
  const loadUser = useAuthStore((state) => state.loadUser);

  const [civilStatuses, setCivilStatuses] = useState<CivilStatus[]>([]);
  const [preferences, setPreferences] = useState<any>(null);

  const [isModalPersonalOpen, setIsModalPersonalOpen] = useState(false);
  const [isModalPreferencesOpen, setIsModalPreferencesOpen] = useState(false);
  const [formPersonal, setFormPersonal] = useState<any>({});
  const [formPreferences, setFormPreferences] = useState<any>({});
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Cargar preferencias y catálogo de civil status
  useEffect(() => {
    if (!user) return;

    getUserPreferencesRequest(user.id)
      .then((data) => {
        setPreferences(data);
        setFormPreferences(data); // Inicializamos el form de edición
        console.log("Preferences recibidas:", data);
      })
      .catch(console.error);

    api.get("/catalogs")
      .then((res) => setCivilStatuses(res.data.civil_statuses ?? []))
      .catch(console.error);

    // Inicializamos formPersonal con datos actuales
    setFormPersonal({
      first_name: user.profile?.first_name ?? "",
      last_name: user.profile?.last_name ?? "",
      district: user.profile?.district ?? "",
      birth_date: user.profile?.birth_date?.slice(0,10) ?? "",
      hire_date: user.profile?.hire_date?.slice(0,10) ?? "",
      civil_status_id: user.profile?.civil_status_id ?? "",
      job_title: user.profile?.job_title ?? "",
      profile_photo: null,
    });
  }, [user]);

  if (!user) return <p>Cargando perfil...</p>;

  const handlePersonalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage("");
    try {
      await updateMyProfileRequest(formPersonal);
      await loadUser();
      setIsModalPersonalOpen(false);
      setMessage("Datos personales actualizados correctamente.");
    } catch {
      setMessage("No se pudo actualizar los datos personales.");
    } finally {
      setIsSaving(false);
    }
  };

  const handlePreferencesSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage("");
    try {
      await updateUserPreferencesRequest(user.id, formPreferences);
      const updated = await getUserPreferencesRequest(user.id);
      setPreferences(updated);
      setFormPreferences(updated);
      setIsModalPreferencesOpen(false);
      setMessage("Preferencias actualizadas correctamente.");
    } catch {
      setMessage("No se pudo actualizar las preferencias.");
    } finally {
      setIsSaving(false);
    }
  };

  const civilStatusName = civilStatuses.find((c) => c.id === Number(user.profile?.civil_status_id))?.name ?? "Sin registrar";

  return (
    <div>
      <h1>Mi perfil</h1>
      {message && <p>{message}</p>}

      {/* Datos de acceso */}
      <section>
        <h2>Datos de acceso</h2>
        <p>Nombre: {user.name}</p>
        <p>Correo: {user.email}</p>
        <p>Usuario: {user.username}</p>
        <p>Rol: {user.role?.name}</p>
        <p>Estado: {user.status ? "Activo" : "Inactivo"}</p>
      </section>

      {/* Datos personales */}
      <section>
        <h2>Datos personales</h2>
        <p>Nombres: {user.profile?.first_name ?? "Sin registrar"}</p>
        <p>Apellidos: {user.profile?.last_name ?? "Sin registrar"}</p>
        <p>Distrito: {user.profile?.district ?? "Sin registrar"}</p>
        <p>Fecha de nacimiento: {user.profile?.birth_date ?? "Sin registrar"}</p>
        <p>Fecha de ingreso: {user.profile?.hire_date ?? "Sin registrar"}</p>
        <p>Estado civil: {civilStatusName}</p>
        <p>Foto: {user.profile?.profile_photo ? "Registrada" : "Sin registrar"}</p>
        <button onClick={() => setIsModalPersonalOpen(true)}>Editar Datos Personales</button>
      </section>

      {/* Preferencias */}
      <section>
        <h2>Preferencias</h2>
        {preferences ? (
          <>
            <h3>Música</h3>
            <p>Género: {preferences.music?.genre ?? "Sin registrar"}</p>
            <p>Canción: {preferences.music?.song ?? "Sin registrar"}</p>

            <h3>Astrología</h3>
            <p>Signo zodiacal: {preferences.astrology?.zodiac_sign ?? "Sin registrar"}</p>
            <p>Signo lunar: {preferences.astrology?.moon_sign ?? "Sin registrar"}</p>
            <p>Signo solar: {preferences.astrology?.sun_sign ?? "Sin registrar"}</p>
            <p>Ascendente: {preferences.astrology?.rising_sign ?? "Sin registrar"}</p>

            <h3>Deportes</h3>
            <p>Deporte: {preferences.sports?.sport ?? "Sin registrar"}</p>
            <p>Equipo: {preferences.sports?.team ?? "Sin registrar"}</p>

            <h3>Entretenimiento</h3>
            <p>Película: {preferences.entertainment?.movie ?? "Sin registrar"}</p>
            <p>Género: {preferences.entertainment?.movie_genre ?? "Sin registrar"}</p>
            <p>Superhéroe: {preferences.entertainment?.superhero ?? "Sin registrar"}</p>

            <h3>Mascotas</h3>
            <p>Mascota: {preferences.pets?.pet ?? "Sin registrar"}</p>
            <p>Animal favorito: {preferences.pets?.favorite_animal ?? "Sin registrar"}</p>

            <h3>Extra</h3>
            <p>Crush: {preferences.extra?.crush ?? "Sin registrar"}</p>
            <p>Estación: {preferences.extra?.season ?? "Sin registrar"}</p>
            <p>Hobby: {preferences.extra?.hobby ?? "Sin registrar"}</p>

            <h3>Comida</h3>
            <p>Pollo: {preferences.food?.chicken ?? "Sin registrar"}</p>
            <p>Postre: {preferences.food?.dessert ?? "Sin registrar"}</p>
            <p>Bebida: {preferences.food?.drink ?? "Sin registrar"}</p>
            <p>Bebida alcohólica: {preferences.food?.alcoholic_drink ?? "Sin registrar"}</p>
            <p>Fruta: {preferences.food?.fruit ?? "Sin registrar"}</p>
            <button onClick={() => setIsModalPreferencesOpen(true)}>Editar Preferencias</button>
          </>
        ) : (
          <p>Cargando preferencias...</p>
        )}
      </section>

      {/* Modal Datos Personales */}
      {isModalPersonalOpen && (
        <div className="ctnPopup">
          <div className="popup">
            <form onSubmit={handlePersonalSubmit}>
              <h3>Editar Datos Personales</h3>
              <div className="double__form">
                <div className="input-field">
                  <input type="text" value={formPersonal.first_name ?? ""} onChange={(e) => setFormPersonal({ ...formPersonal, first_name: e.target.value })} placeholder=""/>
                  <label htmlFor="">Nombre</label>
                </div>
                <div className="input-field">
                  <input type="text" value={formPersonal.last_name ?? ""} onChange={(e) => setFormPersonal({ ...formPersonal, last_name: e.target.value })} placeholder="Apellido"/>
                  <label htmlFor="">Apellido</label>
                </div>
              </div>
              <div className="double__form">
                <div className="input-field">
                  <input type="text" value={formPersonal.district ?? ""} placeholder="" onChange={(e) => setFormPersonal({ ...formPersonal, district: e.target.value })}/>
                  <label htmlFor="">Distrito</label>
                </div>
                  <div className="input-field">
                    <input
                      type="text"
                      value={formPersonal.job_title ?? ""} // <- mostrar job_title
                      onChange={(e) =>
                        setFormPersonal({ ...formPersonal, job_title: e.target.value })
                      }
                    />
                    <label>Cargo</label>
                  </div>
                
                <div className="input-field">
                  <select value={formPersonal.civil_status_id ?? ""} onChange={(e) => setFormPersonal({ ...formPersonal, civil_status_id: e.target.value })} required>
                    <option value=""></option>
                    {civilStatuses.map((status) => (
                      <option key={status.id} value={status.id}>{status.name}</option>
                    ))}
                  </select>
                  <label htmlFor="">Estado civil</label>
                </div>
              </div>
              <div className="double__form">
                <div className="input-field">
                  <input type="date" value={formPersonal.birth_date ?? ""} onChange={(e) => setFormPersonal({ ...formPersonal, birth_date: e.target.value })}/>
                  <label htmlFor="">Fecha de Nacimiento</label>
                </div>
                <div className="input-field">
                  <input type="date" value={formPersonal.hire_date ?? ""} onChange={(e) => setFormPersonal({ ...formPersonal, hire_date: e.target.value })}/>
                  <label htmlFor="">Fecha de ingreso</label>
                </div>
              </div>

              <button type="submit" disabled={isSaving}>
                {isSaving ? "Guardando..." : "Guardar"}
              </button>
              <button type="button" onClick={() => setIsModalPersonalOpen(false)} disabled={isSaving}>
                Cancelar
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal Preferencias */}
      {isModalPreferencesOpen && preferences && (
        <div className="ctnPopup">
          <div className="popup">
            <form onSubmit={handlePreferencesSubmit}>
              <h3>Editar Preferencias</h3>

              {/* Música */}
              <div className="double__form">
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.music?.genre ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, music: { ...formPreferences.music, genre: e.target.value } })
                    }
                    placeholder="Género musical"
                  />
                  <label>Género musical</label>
                </div>
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.music?.song ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, music: { ...formPreferences.music, song: e.target.value } })
                    }
                    placeholder="Canción favorita"
                  />
                  <label>Canción favorita</label>
                </div>
              </div>

              {/* Astrología */}
              <div className="double__form">
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.astrology?.zodiac_sign ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, astrology: { ...formPreferences.astrology, zodiac_sign: e.target.value } })
                    }
                    placeholder="Signo zodiacal"
                  />
                  <label>Signo zodiacal</label>
                </div>
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.astrology?.moon_sign ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, astrology: { ...formPreferences.astrology, moon_sign: e.target.value } })
                    }
                    placeholder="Signo lunar"
                  />
                  <label>Signo lunar</label>
                </div>
              </div>
              <div className="double__form">
                  
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.astrology?.sun_sign ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, astrology: { ...formPreferences.astrology, sun_sign: e.target.value } })
                    }
                    placeholder="Signo solar"
                  />
                  <label>Signo solar</label>
                </div>
                
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.astrology?.rising_sign ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, astrology: { ...formPreferences.astrology, rising_sign: e.target.value } })
                    }
                    placeholder="Ascendente"
                  />
                  <label>Ascendente</label>
                </div>
              </div>
              

              {/* Deportes */}
              <div className="double__form">
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.sports?.sport ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, sports: { ...formPreferences.sports, sport: e.target.value } })
                    }
                    placeholder="Deporte"
                  />
                  <label>Deporte</label>
                </div>
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.sports?.team ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, sports: { ...formPreferences.sports, team: e.target.value } })
                    }
                    placeholder="Equipo"
                  />
                  <label>Equipo</label>
                </div>
              </div>

              {/* Entretenimiento */}
              <div className="triple__form">
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.entertainment?.movie ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, entertainment: { ...formPreferences.entertainment, movie: e.target.value } })
                    }
                    placeholder="Película"
                  />
                  <label>Película</label>
                </div>
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.entertainment?.movie_genre ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, entertainment: { ...formPreferences.entertainment, movie_genre: e.target.value } })
                    }
                    placeholder="Género película"
                  />
                  <label>Género película</label>
                </div>
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.entertainment?.superhero ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, entertainment: { ...formPreferences.entertainment, superhero: e.target.value } })
                    }
                    placeholder="Superhéroe"
                  />
                  <label>Superhéroe</label>
                </div>
              </div>

              {/* Mascotas */}
              <div className="double__form">
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.pets?.pet ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, pets: { ...formPreferences.pets, pet: e.target.value } })
                    }
                    placeholder="Mascota"
                  />
                  <label>Mascota</label>
                </div>
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.pets?.favorite_animal ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, pets: { ...formPreferences.pets, favorite_animal: e.target.value } })
                    }
                    placeholder="Animal favorito"
                  />
                  <label>Animal favorito</label>
                </div>
              </div>

              {/* Extra */}
              <div className="triple__form">
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.extra?.crush ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, extra: { ...formPreferences.extra, crush: e.target.value } })
                    }
                    placeholder="Crush"
                  />
                  <label>Crush</label>
                </div>
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.extra?.season ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, extra: { ...formPreferences.extra, season: e.target.value } })
                    }
                    placeholder="Estación"
                  />
                  <label>Estación</label>
                </div>
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.extra?.hobby ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, extra: { ...formPreferences.extra, hobby: e.target.value } })
                    }
                    placeholder="Hobby"
                  />
                  <label>Hobby</label>
                </div>
              </div>

              {/* Comida */}
              <div className="triple__form">
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.food?.chicken ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, food: { ...formPreferences.food, chicken: e.target.value } })
                    }
                    placeholder="Pollo"
                  />
                  <label>Pollo</label>
                </div>
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.food?.dessert ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, food: { ...formPreferences.food, dessert: e.target.value } })
                    }
                    placeholder="Postre"
                  />
                  <label>Postre</label>
                </div>
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.food?.drink ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, food: { ...formPreferences.food, drink: e.target.value } })
                    }
                    placeholder="Bebida"
                  />
                  <label>Bebida</label>
                </div>
              </div>

              <div className="double__form">
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.food?.alcoholic_drink ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, food: { ...formPreferences.food, alcoholic_drink: e.target.value } })
                    }
                    placeholder="Bebida alcohólica"
                  />
                  <label>Bebida alcohólica</label>
                </div>
                <div className="input-field">
                  <input
                    type="text"
                    value={formPreferences.food?.fruit ?? ""}
                    onChange={(e) =>
                      setFormPreferences({ ...formPreferences, food: { ...formPreferences.food, fruit: e.target.value } })
                    }
                    placeholder="Fruta"
                  />
                  <label>Fruta</label>
                </div>
              </div>

              <button type="submit" disabled={isSaving}>{isSaving ? "Guardando..." : "Guardar"}</button>
              <button type="button" onClick={() => setIsModalPreferencesOpen(false)} disabled={isSaving}>Cancelar</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}