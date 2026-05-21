import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Showroom from './pages/Showroom';
import Inventory from './pages/Inventory';
import ProductDetails from './pages/ProductDetails';
import Services from './pages/Services';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import AdminPortal from './pages/AdminPortal';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Showroom />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="inventory/:id" element={<ProductDetails />} />
          <Route path="services" element={<Services />} />
          <Route path="about" element={<AboutUs />} />
          <Route path="contact" element={<Contact />} />
          <Route path="admin" element={<AdminPortal />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
