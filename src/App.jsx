import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Catalog from './pages/student2/Catalog';
import ItemDetails from './pages/student2/ItemDetails';
import Favorites from './pages/student2/Favorites';
import NotFound from './pages/student2/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
        <Link to="/">Catalog</Link>
        <Link to="/favorites">Favorites</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Catalog />} />
        <Route path="/item/:id" element={<ItemDetails />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
