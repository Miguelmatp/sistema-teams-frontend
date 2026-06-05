import { useEffect, useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { getUserPreferencesRequest, updateUserPreferencesRequest } from "../api/preferencesApi";
import { updateMyProfileRequest } from "../api/authApi";
import api from "../api/axios";
import "../styles/profile.css"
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

  /* PESTAÑAS  */
  const [activeTab, setActiveTab] = useState<
    "acceso" | "laborales" | "personales" | "preferencias"
  >("acceso");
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
      await updateMyProfileRequest({
        first_name: formPersonal.first_name,
        last_name: formPersonal.last_name || null,
        district: formPersonal.district || null,
        birth_date: formPersonal.birth_date || null,
        hire_date: formPersonal.hire_date || null,
        civil_status_id: formPersonal.civil_status_id
          ? Number(formPersonal.civil_status_id)
          : null,
        profile_photo: null,
        job_title: formPersonal.job_title || null,
      });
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
    <div className="ctnPerfil">
      <h1>Mi perfil</h1>
      <div className="perfil">
        <div className="ctnImg">
        </div>
        <div className="ctnInfo">
          <h2>{user.profile?.first_name ?? "Sin nombre"} {user.profile?.last_name ?? ""}</h2>
          <p>{user.profile?.job_title ?? "Sin puesto"}</p>
          <div></div>
        </div>
      </div>
      {message && <p>{message}</p>}
      <div className="tabsPerfil">
        <button
          type="button"
          className={activeTab === "acceso" ? "tab active" : "tab"}
          onClick={() => setActiveTab("acceso")}
        >
          Datos de acceso
        </button>

        <button
          type="button"
          className={activeTab === "laborales" ? "tab active" : "tab"}
          onClick={() => setActiveTab("laborales")}
        >
          Datos laborales
        </button>

        <button
          type="button"
          className={activeTab === "personales" ? "tab active" : "tab"}
          onClick={() => setActiveTab("personales")}
        >
          Datos personales
        </button>

        <button
          type="button"
          className={activeTab === "preferencias" ? "tab active" : "tab"}
          onClick={() => setActiveTab("preferencias")}
        >
          Preferencias
        </button>
      </div>

      <div className="ctnPerfilDatos">
        {/* DATOS DE ACCESO */}
        {activeTab === "acceso" && (
          <section className="datosAcceso">
            <div className="double__form">
              <div className="input-field">
                <input type="text" value={user.name ?? "Sin registrar"} readOnly placeholder=""/>
                <label>Nombre</label>
              </div>

              <div className="input-field">
                <input type="text" value={user.email ?? "Sin registrar"} readOnly placeholder=""/>
                <label>Correo</label>
              </div>
            </div>

            <div className="double__form">
              <div className="input-field">
                <input type="text" value={user.username ?? "Sin registrar"} readOnly placeholder=""/>
                <label>Usuario</label>
              </div>

              <div className="input-field">
                <input type="text" value={user.role?.name ?? "Sin rol"} readOnly placeholder=""/>
                <label>Rol</label>
              </div>
            </div>

            <div className="input-field">
              <input type="text" value={user.status ? "Activo" : "Inactivo"} readOnly placeholder=""/>
              <label>Estado</label>
            </div>
          </section>
        )}

        {/* DATOS LABORALES */}
        {activeTab === "laborales" && (
          <section className="datosLaborales">
            <div className="double__form">
              <div className="input-field">
                <input type="text" value={user?.sub_area?.area?.name ?? "Sin área"} readOnly placeholder=""/>
                <label>Área</label>
              </div>

              <div className="input-field">
                <input type="text" value={user?.sub_area?.name ?? "Sin subárea"} readOnly placeholder=""/>
                <label>Subárea</label>
              </div>
            </div>

            <div className="input-field">
              <input type="text" value={user.profile?.job_title ?? "Sin puesto"} readOnly placeholder=""/>
              <label>Puesto</label>
            </div>
          </section>
        )}

        {/* DATOS PERSONALES */}
        {activeTab === "personales" && (
          <section className="datosPersonales">
            <div className="double__form">
              <div className="input-field">
                <input type="text" value={user.profile?.first_name ?? "Sin registrar"} readOnly placeholder=""/>
                <label>Nombres</label>
              </div>

              <div className="input-field">
                <input type="text" value={user.profile?.last_name ?? "Sin registrar"} readOnly placeholder=""/>
                <label>Apellidos</label>
              </div>
            </div>

            <div className="double__form">
              <div className="input-field">
                <input type="text" value={user.profile?.district ?? "Sin registrar"} readOnly placeholder="" />
                <label>Distrito</label>
              </div>

              <div className="input-field">
                <input type="text" value={civilStatusName} readOnly placeholder="" />
                <label>Estado civil</label>
              </div>
            </div>

            <div className="double__form">
              <div className="input-field">
                <input
                  type="text"
                  value={user.profile?.birth_date?.slice(0, 10) ?? "Sin registrar"}
                  readOnly
                  placeholder=""
                />
                <label>Fecha de nacimiento</label>
              </div>

              <div className="input-field">
                <input
                  type="text"
                  value={user.profile?.hire_date?.slice(0, 10) ?? "Sin registrar"}
                  readOnly
                  placeholder=""
                />
                <label>Fecha de ingreso</label>
              </div>
            </div>

            <div className="input-field">
              <input
                type="text"
                value={user.profile?.profile_photo ? "Registrada" : "Sin registrar"}
                readOnly
                placeholder=""
              />
              <label>Foto</label>
            </div>

            <button onClick={() => setIsModalPersonalOpen(true)}>
              Editar Datos Personales
            </button>
          </section>
        )}

        {/* PREFERENCIAS */}
        {activeTab === "preferencias" && (
          <section className="datosPreferencias">
            {preferences ? (
              <>
                <h3>Música</h3>
                <div className="double__form">
                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.music?.genre ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Género</label>
                  </div>

                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.music?.song ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Canción</label>
                  </div>
                </div>

                <h3>Astrología</h3>
                <div className="double__form">
                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.astrology?.zodiac_sign ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Signo zodiacal</label>
                  </div>

                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.astrology?.moon_sign ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Signo lunar</label>
                  </div>
                </div>

                <div className="double__form">
                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.astrology?.sun_sign ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Signo solar</label>
                  </div>

                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.astrology?.rising_sign ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Ascendente</label>
                  </div>
                </div>

                <h3>Deportes</h3>
                <div className="double__form">
                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.sports?.sport ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Deporte</label>
                  </div>

                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.sports?.team ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Equipo</label>
                  </div>
                </div>

                <h3>Entretenimiento</h3>
                <div className="triple__form">
                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.entertainment?.movie ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Película</label>
                  </div>

                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.entertainment?.movie_genre ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Género</label>
                  </div>

                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.entertainment?.superhero ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Superhéroe</label>
                  </div>
                </div>

                <h3>Mascotas</h3>
                <div className="double__form">
                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.pets?.pet ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Mascota</label>
                  </div>

                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.pets?.favorite_animal ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Animal favorito</label>
                  </div>
                </div>

                <h3>Extra</h3>
                <div className="triple__form">
                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.extra?.crush ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Crush</label>
                  </div>

                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.extra?.season ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Estación</label>
                  </div>

                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.extra?.hobby ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Hobby</label>
                  </div>
                </div>

                <h3>Comida</h3>
                <div className="triple__form">
                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.food?.chicken ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Pollo</label>
                  </div>

                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.food?.dessert ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Postre</label>
                  </div>

                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.food?.drink ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Bebida</label>
                  </div>
                </div>

                <div className="double__form">
                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.food?.alcoholic_drink ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Bebida alcohólica</label>
                  </div>

                  <div className="input-field">
                    <input
                      type="text"
                      value={preferences.food?.fruit ?? "Sin registrar"}
                      readOnly
                      placeholder=""
                    />
                    <label>Fruta</label>
                  </div>
                </div>

                <button onClick={() => setIsModalPreferencesOpen(true)}>
                  Editar Preferencias
                </button>
              </>
            ) : (
              <p>Cargando preferencias...</p>
            )}
          </section>
        )}
      </div>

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
              <button className="closeForm" type="button" onClick={() => setIsModalPersonalOpen(false)} disabled={isSaving}>
                X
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
              <button className="closeForm" type="button" onClick={() => setIsModalPreferencesOpen(false)} disabled={isSaving}>X</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}