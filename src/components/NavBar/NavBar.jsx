import { Link } from "react-router-dom";
import CartWidget from "../CartWidget/CartWidget"

const NavBar = () => {
    return (
        <header>
            <nav style={{backgroundColor:"pink", justifyContent: "space-between", padding: "1rem",}}>
                <h2>Simulación Tienda Sabri</h2>
                <ul style={{ listStyle: "none", display: "flex", gap: "1rem" }}>
                    <li><Link to="/">Inicio</Link></li>
                    <li><Link to="/categoria/remeras">Remeras</Link></li>
                    <li><Link to="/categoria/pantalones">Pantalones</Link></li>
                    <li><Link to="/categoria/camperas">Camperas</Link></li>
                    <li><Link to="/categoria/buzos">Buzos</Link></li>
                    <li><Link to="/categoria/zapatillas">Zapatillas</Link></li>
                    <li><Link to="/categoria/accesorios">Accesorios</Link></li>
                </ul>
                <CartWidget /> 
            </nav>
        </header>
    );

    
}

export default NavBar

