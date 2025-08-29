import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ItemDetail from "../components/ItemDetail/ItemDetail";
import products from "../data/products";

const ItemDetailContainer = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);

  useEffect(() => {
    const fetchProducto = new Promise((resolve) => {
      setTimeout(() => {
        const prod = products.find(p => p.id === parseInt(id));
        resolve(prod);
      }, 1000);
    });
 
    fetchProducto.then(resp => setProducto(resp));
  }, [id]);

  return (
    <section style={{ padding: "2rem", textAlign: "center" }}>
      {producto ? <ItemDetail producto={producto} /> : <p>Cargando producto...</p>}
    </section>
  );
};

export default ItemDetailContainer;