import { Header } from "../components/Header";
import { Bienvenido } from "../components/dashboard/Bienvenido";
import "../styles/dashboard.css"
export default function Dashboard() {

  return (
    <div className="contenido">
      <Header />
      <div className="item">
          <Bienvenido/>
      </div>
    </div>
  );
}