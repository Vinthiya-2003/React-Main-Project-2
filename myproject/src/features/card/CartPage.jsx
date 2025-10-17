import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, updateQty } from "./cartSlice";
import { Link, useNavigate } from "react-router-dom";

export default function CartPage(){
  const items = useSelector(s => s.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const total = items.reduce((s,i) => s + i.price * i.qty, 0);

  if (!items.length) return <div>Your cart is empty. <Link to="/">Go shopping</Link></div>;

  return (
    <div>
      <h2>Your Cart</h2>
      <div style={{display:'grid', gap:12}}>
        {items.map(it => (
          <div key={it.id} style={{display:'flex', gap:12, alignItems:'center', border:'1px solid #eee', padding:8}}>
            <img src={it.image} alt={it.title} style={{width:80, height:60, objectFit:'cover'}} />
            <div style={{flex:1}}>
              <strong>{it.title}</strong>
              <div>₹{it.price} x {it.qty} = ₹{it.price * it.qty}</div>
            </div>
            <div>
              <input type="number" min={1} value={it.qty} onChange={(e)=> dispatch(updateQty({id:it.id, qty: Math.max(1, Number(e.target.value) || 1)}))} style={{width:60}} />
            </div>
            <div>
              <button onClick={() => dispatch(removeFromCart(it.id))}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{marginTop:20}}>
        <h3>Total: ₹{total}</h3>
        <button onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
      </div>
    </div>
  );
}
