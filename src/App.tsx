import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { ProductPage } from './pages/ProductPage';
import { ProfilePage } from './pages/ProfilePage';
import { SuccessPage } from './pages/SuccessPage';
import { CartPage } from './pages/CartPage';
import { CartProvider } from './context/CartContext';
import { LanguageProvider } from './context/LanguageContext';
import { BottomNav } from './components/BottomNav';
import './App.css';

function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/success" element={<SuccessPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
          <BottomNav />
        </BrowserRouter>
      </CartProvider>
    </LanguageProvider>
  );
}

export default App;
