import React, { useState } from "react";
import Navbar from "./Navbar";
import Header from "./Header";
import Banner from "./Banner";
import SongCards from "./SongCards";
import Footer from "./Footer";
import "./App.css";

const App = () => {
  const [selectedSong, setSelectedSong] = useState(null);

  return (
    <div className="container">
      <Navbar />
      <div className="main-content">
        <section>
          <Header />
          <Banner />
          <SongCards onSelectSong={setSelectedSong} />
        </section>
        <Footer selectedSong={selectedSong} />
      </div>
    </div>
  );
};

export default App;
