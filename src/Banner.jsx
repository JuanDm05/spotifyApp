import React from "react";
import "./Banner.css";
const albums = ["album1.jpg", "album2.jpg", "album3.jpg", "album4.jpg"];

const Banner = () => (
  <div className="contenedor_degradado">
    <div className="banner">
      {albums.map((album, idx) => (
        <div className="cancion" key={idx}>
          <figure>
            <img src={`/img/${album}`} alt="" />
          </figure>
        </div>
      ))}
    </div>
  </div>
);

export default Banner;