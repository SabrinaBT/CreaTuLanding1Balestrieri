import { useState } from "react";

const ItemCount = ({ stock = 5, initial = 1 }) => {
  const [count, setCount] = useState(initial);

  const sumar = () => {
    if (count < stock) {
      setCount(count + 1); 
    }
  };

  const restar = () => {
    if (count > 1) {
      setCount(count - 1);
    }
  };

  const agregarAlCarrito = () => {
    alert(`Agregaste ${count} producto(s) al carrito`);
  };

  return (
    <div style={{ marginTop: "1rem" }}>
      <button onClick={restar}> - </button>
      <span style={{ margin: "0 1rem" }}> {count} </span>
      <button onClick={sumar}> + </button>
      <br />
      <button onClick={agregarAlCarrito} style={{ marginTop: "0.5rem" }}>
        Agregar al carrito
      </button>
    </div>
  );
};

export default ItemCount;