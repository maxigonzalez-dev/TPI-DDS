import React from 'react';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import Inicio from './components/Inicio';
import Categorias from './components/Categorias';
import Articulos from './components/Articulos/Articulos';
import Menu from './components/Menu';
import Footer from './components/Footer';
import ModalDialog from './components/ModalDialog';
import Usuarios from './components/Usuarios';
import RequireAuth from './components/RequiereAuth';
import Login from './components/Login/Login';
import './styles/App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import '@fortawesome/fontawesome-free/css/all.min.css';

function App() {
  return (
    <>
      <BrowserRouter>
        <ModalDialog />
        <Menu />
        <div className="divBody">
          <Routes>
            <Route path="/inicio" element={<Inicio />} />
            <Route path="/categorias" element={<Categorias />} />
            <Route path="/articulos" element={<Articulos />} />
            <Route
              path="/usuarios"
              element={
                <RequireAuth>
                  <Usuarios />
                </RequireAuth>
              }
            />
            <Route path="/login/:componentFrom" element={<Login />} />
            <Route path="*" element={<Navigate to="/Inicio" replace />} />
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </>
  );
}
export default App;
