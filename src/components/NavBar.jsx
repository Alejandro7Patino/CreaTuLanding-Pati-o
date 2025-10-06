import CartWidget from "./CartWidget"

function NavBar() {
  return (
    <nav style={{ 
      display: "flex", 
      justifyContent: "space-between", 
      alignItems: "center", 
      padding: "1rem", 
      backgroundColor: "#f5f5f5" 
    }}>
      <h1 style={{ margin: 0 }}>MiTienda</h1>

      <div style={{ display: "flex", gap: "1rem" }}>
        <a href="#">Inicio</a>
        <a href="#">Productos</a>
        <a href="#">Contacto</a>
      </div>

      <CartWidget />
    </nav>
  )
}

export default NavBar
