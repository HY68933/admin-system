import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from '../components/Layout';
import HomePage from '../pages/Home';
import HotelSettings from '../pages/HotelSettings';
import TestPage from '../pages/Test';

export default function RoutesConfig() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route path="/home" element={<HomePage />} />
        <Route path="/hotel" element={<HotelSettings />} />
        <Route path="/test" element={<TestPage />} />
        <Route path="/menu/sub1" element={<div>子菜单1内容</div>} />
        <Route path="/menu/sub2" element={<div>子菜单2内容</div>} />
        <Route path="/" element={<Navigate to="/home" replace />} />
      </Route>
      <Route path="*" element={<div>404 Not Found</div>} />
    </Routes>
  );
}