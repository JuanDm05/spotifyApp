  import React from "react";
  import "./Navbar.css";

  const Navbar = () => (
    <aside>
      <div className="logo_spotify">
        <img src="/img/spotilogo.png" alt="Spotify Logo" />
      </div>
      <div className="menu">
        <a className="active" href="#"><span><img src="/img/home.svg" alt="" /></span>Inicio</a>
        <a href="#"><span><img src="/img/search.svg" alt="" /></span>Buscar</a>
        <a href="#"><span><img src="/img/library.svg" alt="" /></span>Tu biblioteca</a>
        <br />
        <a href="#"><span><img src="/img/add.svg" alt="" /></span>Crear lista</a>
        <a href="#"><span><img src="/img/heart.svg" alt="" /></span>Canciones que te gustan</a>
      </div>
    </aside>
  );
  export default Navbar;
