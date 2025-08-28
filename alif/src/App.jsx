import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { FavoritesProvider } from './context/FavoritesContext'; // ДОБАВЬ ЭТО

import Navbar from './Components/Navbar';
import After from './Components/After';
import Slider from './Components/Slider';
import Bozor from './Components/Bozor';
import More from './Components/More';
import Genau from './Components/Genau';
import Toylar from './Components/Toylar';
import Avto from './Components/Avto';
import Genau2 from './Components/Genau2';
import Bolalar from './Components/Bolalar';
import Xiaomi from './Components/Xiaomi';
import Kreslo from './Components/Kreslo';
import Parfum from './Components/Parfum';
import Yol from './Components/Yol';
import Qur from './Components/Qur';
import Ray from './Components/Ray';
import BYD from './Components/BYD';
import Brend from './Components/Brend';
import Promo from './Components/Promo';
import Features from './Components/Features';
import Footer from './Components/Footer';
import ChatWidget from './Components/ChatWidget';
import Cart from './Components/Cart';
import Favorites from './Components/Favorites'; // ДОБАВЬ ЭТО
import SmartphonesAndGadgets from './Components/SmartphonesAndGadgets';

const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <FavoritesProvider> {/* ОБЕРНИ ВСЁ В НЕГО */}
          <Router>
            <Navbar />
            <Routes>
              <Route path="/" element={
                <>
                  <After/>
                  <Slider/>
                  <Bozor/>
                  <More/>
                  <Genau/>
                  <Toylar/>
                  <Avto/>
                  <Genau2/>
                  <Bolalar/>
                  <Xiaomi/>
                  <Kreslo/>
                  <Parfum/>
                  <Yol/>
                  <Qur/>
                  <Ray/>
                  <BYD/>
                  <Brend/>
                  <Promo />
                  <Features />
                </>
              } />
              <Route path="/cart" element={<Cart />} />
              <Route path="/favorites" element={<Favorites />} /> {/* ДОБАВЬ ЭТОТ МАРШРУТ */}
              <Route path="/smartphones-and-gadgets" element={<SmartphonesAndGadgets />} />
            </Routes>
            <Footer />
            <ChatWidget />
          </Router>
        </FavoritesProvider>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;