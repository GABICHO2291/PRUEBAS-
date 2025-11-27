import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Welcome from './pages/Welcome';
import Dashboard from './pages/Dashboard';
import Informacion from './pages/Informacion';
import InformacionDetalles from './pages/InformacionDetalles';
import ApoyoEmocional from './pages/ApoyoEmocional';
import Control from './pages/Control';
import Juegos from './pages/Juegos';
import Tratamiento from './pages/Tratamiento';
import MonitoreoGlucosa from './pages/MonitoreoGlucosa';
import AlimentacionSaludable from './pages/AlimentacionSaludable';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/informacion" element={<Informacion />} />
          <Route path="/informacion/detalles" element={<InformacionDetalles />} />
          <Route path="/apoyo-emocional" element={<ApoyoEmocional />} />
          <Route path="/control" element={<Control />} />
          <Route path="/monitoreo-glucosa" element={<MonitoreoGlucosa />} />
          <Route path="/tratamiento" element={<Tratamiento />} />
          <Route path="/juegos" element={<Juegos />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;