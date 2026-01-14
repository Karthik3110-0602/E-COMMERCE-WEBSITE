import { Routes, Route, Link, BrowserRouter } from "react-router-dom";
import Products from "./components/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import { useState } from "react";
import NavBar from "./components/NaBarDK";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtuctRoute from "./components/ProtuctRoute";


function App() {
   const [showAccount, setShowAccount] = useState(false);

  return (
    <>
    <BrowserRouter>
     
    <NavBar/>
      <Routes>
         <Route path="/nav" element={<NavBar/>}/>
        <Route path="/" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />

        <Route path="/cart" element={ 
        <ProtuctRoute>
          <Cart/>
        </ProtuctRoute>
        } />
        <Route path="/Login" element={<Login/>}/>
        <Route path="/Register" element={<Register/>}/>
      </Routes>

     </BrowserRouter> 
    </>
  );
}

export default App;
