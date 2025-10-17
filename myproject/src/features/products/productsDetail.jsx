import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "../cart/cartSlice";

export default function ProductDetail(){
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    let mounted = true;
    axios.get('/products.json').then(res => {
      if (!mounted) return;
      const found = res.data.find(p => String(p.id) === String(id));
      setProduct(found || null);
      setLoading(false);
    }).catch(() => { setProduct(null); setLoading(false); });
    return () => mounted = false;
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!product) return <div>Product not found.</div>;

  return (
    <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:20}}>
      <img src={product.image} alt={product.title} style={{width:'100%', borderRadius:8}} />
      <div>
        <h2>{product.title}</h2>
        <p>₹{product.price}</p>
        <p>{product.description}</p>
        <div style={{display:'flex', gap:8}}>
          <button onClick={() => dispatch(addToCart({ id: product.id, title: product.title, price: product.price, qty: 1, image: product.image }))}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}
