import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./productsSlice";
import ProductCard from "./ProductCard";

export default function ProductList(){
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector(s => s.products);

  useEffect(() => { dispatch(fetchProducts()); }, [dispatch]);

  if (loading) return <div>Loading products...</div>;
  if (error) return <div style={{color:'red'}}>Error: {error}</div>;

  return (
    <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(240px,1fr))', gap:16}}>
      {items.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
