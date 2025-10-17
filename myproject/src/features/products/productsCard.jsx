import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../cart/cartSlice";

export default function ProductCard({ product }){
  const dispatch = useDispatch();
  const handleAdd = () => dispatch(addToCart({ id: product.id, title: product.title, price: product.price, qty: 1, image: product.image }));

  return (
    <div style={{border:'1px solid #ddd', borderRadius:8, padding:12}}>
      <Link to={`/product/${product.id}`} style={{textDecoration:'none', color:'inherit'}}>
        <img src={product.image} alt={product.title} style={{width:'100%', height:150, objectFit:'cover', borderRadius:6}} />
        <h3 style={{margin:'10px 0 4px'}}>{product.title}</h3>
        <p style={{margin:0}}>₹{product.price}</p>
      </Link>
      <div style={{marginTop:10, display:'flex', gap:8}}>
        <button onClick={handleAdd}>Add to cart</button>
        <Link to={`/product/${product.id}`}><button>View</button></Link>
      </div>
    </div>
  );
}
