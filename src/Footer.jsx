import React, { useEffect, useState, useRef } from "react";
import "./Footer.css";

// Convierte "m:ss" → segundos
const convertirASegundos = (duracion) => {
  if (!duracion) return 0;
  const [min, sec] = duracion.split(":").map(Number);
  return min * 60 + sec;
};

// Convierte segundos → "m:ss"
const convertirATiempo = (segundos) => {
  const min = Math.floor(segundos / 60);
  const sec = segundos % 60;
  return `${min}:${sec < 10 ? "0" + sec : sec}`;
};

const Footer = ({ selectedSong }) => {
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef(null);

  // Reinicia progreso cuando cambia la canción y empieza a reproducir
  useEffect(() => {
    if (selectedSong) {
      const duracionSegundos = convertirASegundos(selectedSong.duracion);
      setDuration(duracionSegundos);
      setCurrentTime(0);
      setIsPlaying(true); // ✅ inicia automáticamente
      clearInterval(intervalRef.current);
    }
  }, [selectedSong]);

  // Manejar play/pause
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev < duration) return prev + 1;
          clearInterval(intervalRef.current);
          return prev;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isPlaying, duration]);

  // Adelantar 5s
  const handleNext = () => {
    setCurrentTime((prev) => Math.min(prev + 5, duration));
  };

  // Retroceder 5s
  const handlePrev = () => {
    setCurrentTime((prev) => Math.max(prev - 5, 0));
  };

  // Calcular progreso %
  const progreso = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <footer>
      <div className="controles">
        {/* Retroceder */}
        <img
          className="btn_prev_footer"
          src="/img/prev_footer.svg"
          alt="Prev"
          style={{ cursor: "pointer" }}
          onClick={handlePrev}
        />

        {/* Play / Pause - ✅ siempre misma imagen */}
        <img
          id="playBtn"
          src="/img/play_footer.svg"
          alt="Play/Pause"
          style={{ cursor: "pointer" }}
          onClick={() => setIsPlaying(!isPlaying)}
        />

        {/* Adelantar */}
        <img
          className="btn_next_footer"
          src="/img/next_footer.svg"
          alt="Next"
          style={{ cursor: "pointer" }}
          onClick={handleNext}
        />
      </div>

      <div className="song-info" style={{ display: "flex", alignItems: "center", padding: "0 20px" }}>
        {selectedSong ? (
          <>
            <img
              src={`https://api-musica.netlify.app/${selectedSong.artistaCompleto?.imagen}`}
              alt={selectedSong.titulo}
              width="50"
              height="50"
              style={{ borderRadius: "5px", marginRight: "10px", objectFit: "cover" }}
            />
            <div>
              <h4 style={{ margin: 0 }}>{selectedSong.titulo}</h4>
              <small>
                {selectedSong.artistaCompleto?.nombre} • {selectedSong.duracion}
              </small>
            </div>
          </>
        ) : (
          <span>No hay canción seleccionada</span>
        )}
      </div>

      <div className="progreso">
        <span id="tiempoInicio">{convertirATiempo(currentTime)}</span>
        <div className="barra_progreso">
          <div
            className="barra_interna"
            style={{ width: `${progreso}%`, backgroundColor: "red", height: "5px" }}
          ></div>
        </div>
        <span id="tiempoFinal">{convertirATiempo(duration)}</span>
      </div>
    </footer>
  );
};

export default Footer;
