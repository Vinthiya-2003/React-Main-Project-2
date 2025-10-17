import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
const Home = lazy(() => import("./pages/Home"));
const ProductDetail = lazy(() => import("./features/products/ProductDetail"));
const CartPage = lazy(() => import("./features/cart/CartPage"));
const Checkout = lazy(() => import("./pages/Checkout"));

export default function App(){
  return (
    <BrowserRouter>
      <Header />
      <main style={{padding:20, maxWidth:1100, margin:"0 auto"}}>
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/product/:id" element={<ProductDetail/>} />
            <Route path="/cart" element={<CartPage/>} />
            <Route path="/checkout" element={<Checkout/>} />
          </Routes>
        </Suspense>
      </main>
    </BrowserRouter>
  );
}
