import CartWidget from "./CartWidget"

const NavBar = () => {
    return (
        <header>
            <nav style={{backgroundColor:"pink", justifyContent: "space-between", padding: "1rem",}}>
                <h2>Simulación Tienda Sabri</h2>
                <ul style={{ listStyle: "none", display: "flex", gap: "1rem" }}>
                    <li><a href="#">Inicio</a></li>
                    <li><a href="#">Productos</a></li>
                    <li><a href="#">Contacto</a></li>
                </ul>
                <CartWidget />
            </nav>
        </header>
    );
}

export default NavBar