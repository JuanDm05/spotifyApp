import React, { useEffect, useState } from "react";
import "./songcard.css";

const SongCards = ({ onSelectSong }) => {
  const [songs, setSongs] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const res = await fetch("https://api-musica.netlify.app/api/canciones");
        const data = await res.json();
        setSongs(data.data);
      } catch (error) {
        console.error("Error al cargar canciones:", error);
      }
    };
    fetchSongs();
  }, []);

  const toggleFavorite = (cancion) => {
    setFavorites((prevFavs) => {
      if (prevFavs.find((fav) => fav.id === cancion.id)) {
        return prevFavs.filter((fav) => fav.id !== cancion.id);
      } else {
        return [...prevFavs, cancion];
      }
    });
  };

  return (
    <div className="contenedor_contenido">
      <div className="titulos">
        <h1>¡Buenos días!</h1>
      </div>

      <div className="generos">
        {songs.map((cancion, idx) => {
          const isFav = favorites.some((fav) => fav.id === cancion.id);

          return (
            <div
              className="cards"
              key={idx}
              onClick={() => onSelectSong(cancion)}
              onDoubleClick={() => toggleFavorite(cancion)}
              style={{ cursor: "pointer", display: "flex", alignItems: "center" }}
            >
              {/* Imagen del artista/álbum desde la API */}
              <img
                src={`https://api-musica.netlify.app/${cancion.artistaCompleto?.imagen}`}
                alt={cancion.titulo}
                width="60"
                height="60"
                style={{ borderRadius: "5px", objectFit: "cover" }}
              />

              <div className="card_text" style={{ marginLeft: "10px" }}>
                <h4>{cancion.titulo}</h4>
                <span>Duración: {cancion.duracion}</span>
                <br />
                <small>{cancion.artistaCompleto?.nombre}</small>
              </div>

              {/* Corazón de favoritos */}
              <span style={{ marginLeft: "auto", fontSize: "20px", color: isFav ? "red" : "gray" }}>
                {isFav ? "❤️" : "🤍"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SongCards;
