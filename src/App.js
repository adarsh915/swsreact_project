import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import FeaturedProducts from "./components/FeaturedProducts";
import CategorySlider from "./components/CategorySlider";

function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={
            <>
              <HeroSlider />
              <FeaturedProducts />
              <CategorySlider />
            </>
          } />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;