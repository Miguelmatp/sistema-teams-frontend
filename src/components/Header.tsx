// src/components/Header.tsx
import { useEffect, useState } from "react";
import "../styles/header.css"
export function Header() {
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const updateDate = () => {
      const now = new Date();

      const days = ["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
      const months = [
        "enero","febrero","marzo","abril","mayo","junio",
        "julio","agosto","septiembre","octubre","noviembre","diciembre"
      ];

      const dayName = days[now.getDay()];
      const dayNumber = now.getDate();
      const monthName = months[now.getMonth()];
      const year = now.getFullYear();
      const hours = String(now.getHours()).padStart(2,"0");
      const minutes = String(now.getMinutes()).padStart(2,"0");

      setCurrentDate(`${dayName} ${dayNumber} de ${monthName} de ${year} ${hours}:${minutes}`);
    };

    updateDate();
    const interval = setInterval(updateDate, 60000); // actualiza cada minuto

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="ctnHeader" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div className="input-field" style={{ flex: 1, marginRight: "1rem" }}>
        <input placeholder="" type="text" />
        <label htmlFor="">Buscar</label>
      </div>
      <div className="fecha">
        {currentDate}
      </div>
    </div>
  );
}