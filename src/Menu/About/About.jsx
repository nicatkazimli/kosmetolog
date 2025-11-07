import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      {/* Story / Hero hissəsi */}
      <div className="about-hero">
        <div className="hero-left">
          <img
            src="https://i.pinimg.com/736x/43/19/5a/43195a724ab00f19fb0c3e84d3c327d3.jpg"
            alt="Kosmetoloq Nuranə"
          />
        </div>
        <div className="hero-right">
          <h2>Mən Nuranə Dadaşova ✨</h2>
          <p>
            Gözəllik sənətinə 10 il əvvəl başladım. Hər müştəri mənim üçün unikal bir tablo kimidir.
            Peşəkar xidmət və fərdi yanaşma ilə hər prosedur sizin dərinizə parlaqlıq qatır.
          </p>
        </div>
      </div>

      {/* Əsas dəyərlər */}
      <div className="principles">
        <h3>Əsas Dəyərlərim</h3>
        <div className="principles-cards">
          <div className="card">
            <span>
              <div className="icon">💖</div>
              <h4>Fərdi Yanaşma</h4>
              <p>Hər prosedur sizin dərinizə uyğunlaşdırılır.</p>
            </span>
          </div>
          <div className="card">
            <span>
              <div className="icon">⚡</div>
              <h4>Peşəkarlıq</h4>
              <p>Yüksək keyfiyyətli avadanlıq və məhsullar istifadə olunur.</p>
            </span>
          </div>
          <div className="card">
            <span>
              <div className="icon">🛡️</div>
              <h4>Etibar & Təhlükəsizlik</h4>
              <p>Steril mühit və diqqətli prosedurlar.</p>
            </span>
          </div>
        </div>
      </div>

      {/* Statistikalar */}
   <div className="stats">
  <div className="stat">
    <span>
      <h4>2000+</h4>
      <p>Xoşbəxt Müştəri</p>
    </span>
  </div>
  <div className="stat">
    <span>
      <h4>10+</h4>
      <p>İl Təcrübə</p>
    </span>
  </div>
  <div className="stat">
    <span>
      <h4>150+</h4>
      <p>Microblading Proseduru</p>
    </span>
  </div>

      </div>

     
    </div>
  );
};

export default About;
