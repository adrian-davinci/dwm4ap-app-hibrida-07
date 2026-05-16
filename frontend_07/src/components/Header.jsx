import React from 'react';

function Header() {
  return (
    <header id="starbucks-script" className="header-custom sticky-top shadow-sm d-flex align-items-center justify-content-between px-3">
      <nav className="barranav nav-izquierda d-none d-lg-flex">
        <ul id="menu-desktop">
          <li><a href="#cafes"><span>Explorá nuestro menú</span></a></li>
          <li><a href="#historia"><span>Conocé más</span></a></li>
          <li><a href=""><span>Favoritos</span></a></li>
        </ul>
      </nav>

      <div id="logo-starbucks">
        <a href="index.html" aria-label="Logo Starbucks"></a>
      </div>

      <button className="d-lg-none border-0 bg-transparent" type="button"
        data-bs-toggle="offcanvas" data-bs-target="#menuOffcanvas"
        aria-controls="menuOffcanvas" aria-label="Abrir menú">
        <i className="bi bi-list fs-1" id="icono-menu"></i>
      </button>

      <div className="botones-nav d-none d-lg-flex align-items-center gap-2">
        <span id="total-favoritos" className="fw-bold text-dark" style={{ display: 'none' }}>0 favoritos</span>
        <a href="" id="favoritos-btn" style={{ position: 'relative' }}>
          <i className="bi bi-heart"></i>
          <span id="contador-favoritos" className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ display: 'none' }}>0</span>
        </a>
        <a href="#footer-info"><i className="bi bi-info-circle"></i></a>
      </div>

      {/* Mobile Offcanvas */}
      <div className="offcanvas offcanvas-top" tabIndex="-1" id="menuOffcanvas" aria-labelledby="menuOffcanvasLabel">
        <div className="offcanvas-header d-flex justify-content-between align-items-center px-3">
          <div id="logo-starbucks-offcanvas">
            <a href="index.html" aria-label="Logo Starbucks"></a>
          </div>
          <button type="button" className="border-0 bg-transparent" data-bs-dismiss="offcanvas" aria-label="Cerrar menú">
            <i className="bi bi-x-lg fs-2" id="icono-cerrar"></i>
          </button>
        </div>
        <div className="offcanvas-body d-flex flex-column gap-4 px-4">
          <a href="index.html" className="nav-link menu-item">Inicio</a>
          <a href="#cafes" className="nav-link menu-item">Explorá nuestro menú</a>
          <a href="#historia" className="nav-link menu-item">Conocé más</a>
          <a href="favoritos.html" className="nav-link menu-item">Favoritos</a>
          <a href="#footer-info" className="nav-link menu-item">Sobre el alumno</a>
        </div>
      </div>
    </header>
  );
}

export default Header;