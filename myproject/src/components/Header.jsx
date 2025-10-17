import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Header(){
  const count = useSelector(s => s.cart.items.reduce((n,i) => n + i.qty, 0));
  return (
    <header style={{background:'#fafafa', padding:12, borderBottom:'1px solid #eee'}}>
      <div style={{maxWidth:1100, margin:'0 auto', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <Link to="/"><h1 style={{margin:0}}>Shop</h1></Link>
        <nav style={{display:'flex', gap:12}}>
          <Link to="/">Home</Link>
          <Link to="/cart">Cart ({count})</Link>
        </nav>
      </div>
    </header>
  );
}
