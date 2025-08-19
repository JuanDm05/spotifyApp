import React from "react";
import "./Header.css";

const Header = () => (
  <header>
    <div className="botones_prev_next">
      <span className="btn_prev"><img src="/img/prev.svg" alt="" /></span>
      <span className="btn_next"><img src="/img/next.svg" alt="" /></span>
    </div>
    <div className="suscribcion">
      <div className="mejora_cuenta">
        <button>MEJORAR TU CUENTA</button>
      </div>
      <div className="perfil">
        <span className="circulo"><img src="/img/user.svg" alt="" /></span>
        <span className="nombre">Usuario</span>
        <span><img src="/img/salir.svg" alt="" /></span>
      </div>
    </div>
  </header>
);

export default Header;