import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="intro-container">
      <div className="intro-left">
        <p>Sizin gözəlliyiniz, bizim sənətimiz. Peşəkar xidmət və fərdi yanaşma ilə dərinizə parlaqlıq qatırıq.</p>
        <div className="intro-buttons">
          <a href="#services" className="cta-btn"><span>Xidmətlər</span></a>
          <a href="#products" className="cta-btn"><span>Məhsullar</span></a>
          <a href="#result" className="cta-btn"><span>Nəticələr</span></a>
        </div>
      </div>
      <div className="intro-right">
        <img src='https://i.pinimg.com/736x/d8/82/2a/d8822a1b919b93a790f56382ac7e9c91.jpg' alt="Kosmetoloq" />
      </div>
    </div>
  );
};

export default Home;
