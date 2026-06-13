import Detalle from "@/components/Detalle";
import "@/components/Tarjeta.css";
const Tarjeta = () => {
    return (
        <div className="tarjeta">
            <div className="imagenEjercicio">
            </div>
            <div className="detalle">
                <Detalle />
            </div>
            <div className="icono">
            </div>
        </div>
    );
};
export default Tarjeta;