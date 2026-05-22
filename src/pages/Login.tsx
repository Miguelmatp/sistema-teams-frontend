import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import "../styles/login.css"
import "../styles/bg.css"
export default function Login() {
  const login = useAuthStore((state) => state.login);

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await login(email, password);

      navigate("/");
    } catch {
      alert("Credenciales incorrectas");
    }
  };

  return (
    <div className="ctnLogin">
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <div className="input-field">
          <input type="email" placeholder="" value={email} onChange={(e) => setEmail(e.target.value)} />
          <label htmlFor="">Email</label>
        </div>

        <div className="input-field">
          <input type="password" placeholder="" value={password} onChange={(e) => setPassword(e.target.value)}/>
          <label htmlFor="">Password</label>
        </div>
        <button type="submit">Ingresar</button>

      </form>
      <div  className="container">
        <div id="stars"></div>
        <div id="stars2"></div>
        <div id="stars3"></div>
        <div></div>
      </div>
    </div>
  );
}