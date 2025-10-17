import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";

export default function Checkout(){
  const items = useSelector(s => s.cart.items);
  const total = items.reduce((s,i)=> s + i.price * i.qty, 0);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({name:'', email:'', address:''});
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.address) { setError('Please fill all fields'); return; }
    alert('Order placed. Total: ₹' + total);
    dispatch(clearCart());
    navigate('/');
  };

  return (
    <div>
      <h2>Checkout</h2>
      <div style={{display:'grid', gridTemplateColumns:'1fr 320px', gap:20}}>
        <form onSubmit={submit} style={{display:'grid', gap:8}}>
          <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
          <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
          <textarea placeholder="Address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} />
          {error && <div style={{color:'red'}}>{error}</div>}
          <button type="submit">Place order</button>
        </form>

        <aside style={{border:'1px solid #eee', padding:12, borderRadius:8}}>
          <h3>Order summary</h3>
          <div>{items.map(i => <div key={i.id} style={{display:'flex', justifyContent:'space-between'}}>{i.title} x{i.qty} <strong>₹{i.price * i.qty}</strong></div>)}</div>
          <hr />
          <div style={{display:'flex', justifyContent:'space-between'}}><strong>Total</strong><strong>₹{total}</strong></div>
        </aside>
      </div>
    </div>
  );
}
