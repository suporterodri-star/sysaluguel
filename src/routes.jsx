import { Routes, Route } from 'react-router-dom';
import Dashboard from './components/sections/Dashboard';
import Tenants from './components/sections/Tenants';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/tenants" element={<Tenants />} />
      {/* Adicione outras rotas conforme necessário */}
    </Routes>
  );
};

export default AppRoutes;