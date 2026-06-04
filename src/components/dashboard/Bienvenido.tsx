
import { useAuthStore } from "../../store/useAuthStore";

export function Bienvenido() {
    const user = useAuthStore((state) => state.user);
    const firstName = user?.profile?.first_name ?? user?.name ?? "Usuario";
    return(
        <div className="ctnFrase">
            <p><b>Bienvenido, {firstName}</b></p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis quaerat necessitatibus labore laboriosam! Molestias, beatae hic quis obcaecati ducimus corrupti ipsam aspernatur iusto, fugit et dicta quo tenetur tempora labore?</p>
        </div>
    )
}
