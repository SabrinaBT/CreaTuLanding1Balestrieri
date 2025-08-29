import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ItemList from "../components/ItemList/ItemList"; 
import products from "../data/products";


const ItemListContainer = ({ mensaje }) => {
  const [productos, setProductos] = useState([]); 
  const { categoria } = useParams(); 

  useEffect(() => {

    const fetchProductos = new Promise((resolve) => {
      setTimeout(() => {
        if (categoria) {

          resolve(products.filter(p => p.categoria === categoria));
        } else {

          resolve(products);
        } 
      }, 1000);
    });

    fetchProductos.then(resp => setProductos(resp));
  }, [categoria]); 

  return (
    <section style={{ padding: "2rem", textAlign: "center" }}>
      <h2>{mensaje}</h2>
      <ItemList productos={productos} />
    </section>
  );
};

export default ItemListContainer;