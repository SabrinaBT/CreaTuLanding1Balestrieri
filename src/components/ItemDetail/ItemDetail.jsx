import ItemCount from "../ItemCount/ItemCount";

const ItemDetail = ({ producto }) => {
  return (
    <div style={{ maxWidth: "400px", margin: "0 auto", border: "1px solid #ccc", padding: "1rem" }}>
      <img src={producto.imagen} alt={producto.nombre} style={{ width: "100%" }} />
      <h2>{producto.nombre}</h2>
      <p>Precio: ${producto.precio}</p>
      <p>Categoría: {producto.categoria}</p>

      <ItemCount stock={5} initial={1} /> 
    </div>
  );
};

export default ItemDetail;