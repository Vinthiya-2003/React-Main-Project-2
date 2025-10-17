import { createSlice } from "@reduxjs/toolkit";

const load = () => {
  try { const raw = localStorage.getItem('cart'); return raw ? JSON.parse(raw) : { items: [] }; }
  catch { return { items: [] }; }
};
const save = (state) => { try { localStorage.setItem('cart', JSON.stringify(state)); } catch {} };

const initialState = load();

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const p = action.payload;
      const exist = state.items.find(i => i.id === p.id);
      if (exist) exist.qty += p.qty ?? 1;
      else state.items.push({ ...p, qty: p.qty ?? 1 });
      save(state);
    },
    removeFromCart(state, action) {
      state.items = state.items.filter(i => i.id !== action.payload);
      save(state);
    },
    updateQty(state, action) {
      const { id, qty } = action.payload;
      const it = state.items.find(i => i.id === id);
      if (it) it.qty = qty;
      save(state);
    },
    clearCart(state) { state.items = []; save(state); }
  }
});

export const { addToCart, removeFromCart, updateQty, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
