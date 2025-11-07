import React from 'react';
import './Result.css';

const resultsData = [
  {
    category: "Microblading",
    items: [
      { before: "https://i.pinimg.com/736x/78/83/ef/7883ef5f2c6702ef6c82e5b2efe60ef6.jpg", after: "after1.jpg", title: "Klassik Microblading" },
      { before: "https://i.pinimg.com/1200x/08/c4/7c/08c47c9363778be35083341894e5cde8.jpg", after: "after2.jpg", title: "Ombre Microblading" },
      { before: "https://i.pinimg.com/1200x/42/22/8f/42228f9ecfe0fbcea3712c7e3544b27f.jpg", after: "after3.jpg", title: "Hybrid Microblading" },
      { before: "https://i.pinimg.com/736x/a9/f9/22/a9f9229d21ab01a39fb1ac04c2c34742.jpg", after: "after4.jpg", title: "3D Microblading" },
    ],
  },
  {
    category: "Lash Lift",
    items: [
      { before: "https://i.pinimg.com/736x/5d/20/b7/5d20b7e43a0f057d26a5b191129a31c7.jpg", after: "after5.jpg", title: "Klassik Lash Lift" },
      { before: "https://i.pinimg.com/1200x/94/d2/1d/94d21dac73adc59893a97f58627aec9d.jpg", after: "after6.jpg", title: "Volume Lash Lift" },
      { before: "https://i.pinimg.com/1200x/c7/11/b0/c711b0ca66e7adf0a1f753b716342e1d.jpg", after: "after7.jpg", title: "Keratin Lash" },
      { before: "https://i.pinimg.com/1200x/b9/8d/8c/b98d8cdeacf3bd483b7f40abebbe4570.jpg", after: "after8.jpg", title: "Tinting" },
    ],
  },
  {
    category: "Dodaq Korreksiyası",
    items: [
      { before: "https://i.pinimg.com/1200x/b9/73/10/b973104c41a5f389b937a3248579ca47.jpg", after: "after9.jpg", title: "Təbii Forma" },
      { before: "https://i.pinimg.com/736x/07/b4/b6/07b4b679f1700067fbc029781e764882.jpg", after: "after10.jpg", title: "Dolğun Dodaq" },
      { before: "https://i.pinimg.com/1200x/84/17/f3/8417f3baf2b19ca4c79621320895f584.jpg", after: "after11.jpg", title: "Kontur Dodaq" },
      { before: "https://i.pinimg.com/1200x/13/00/ee/1300eed080ab81589a8e329bddc00548.jpg", after: "after12.jpg", title: "3D Effekt" },
    ],
  },
  {
    category: "Skin Care",
    items: [
      { before: "https://i.pinimg.com/1200x/5c/09/59/5c095972179cb870c606a8d9e3ef6aaa.jpg", after: "after13.jpg", title: "Dəri Baxımı" },
      { before: "https://i.pinimg.com/1200x/7f/ce/30/7fce30c4c9870fb00771289a2da8a266.jpg", after: "after14.jpg", title: "Eksfoliasiya" },
      { before: "https://i.pinimg.com/736x/52/7b/f3/527bf3864d2fd1772bf4bfd49132e7ef.jpg", after: "after15.jpg", title: "Nəmləndirmə" },
      { before: "https://i.pinimg.com/1200x/1c/bf/5b/1cbf5b33204f71c3e2e2efb6cdd9452f.jpg", after: "after16.jpg", title: "Masaj" },
    ],
  },
  {
    category: "Mezoterapiya",
    items: [
      { before: "https://i.pinimg.com/1200x/20/36/53/203653008358552000b3a6835f3362bb.jpg", after: "after17.jpg", title: "Yeniləmə" },
      { before: "https://i.pinimg.com/1200x/88/b5/54/88b554268e6025dace60251e87ab65ff.jpg", after: "after18.jpg", title: "Parlaq Dəri" },
      { before: "https://i.pinimg.com/1200x/87/b3/83/87b383e963085a5bff2ffd9b1dd57e4a.jpg", after: "after19.jpg", title: "Elastiklik" },
      { before: "https://i.pinimg.com/736x/d3/e9/0d/d3e90d320e9087961f3f55c42c6a5761.jpg", after: "after20.jpg", title: "Anti-Aging" },
    ],
  },
  {
    category: "Botoks",
    items: [
      { before: "https://i.pinimg.com/1200x/4a/94/16/4a9416c1a10ca3c59deaebc1f1a5aa7a.jpg", after: "after21.jpg", title: "Qırışlara Qarşı" },
      { before: "https://i.pinimg.com/1200x/bd/44/9a/bd449aa62ff6b1f1f1a1c9b1280645bf.jpg", after: "after22.jpg", title: "Göz Ətrafı" },
      { before: "https://i.pinimg.com/1200x/ee/30/ec/ee30eca693ea251a229530e82718f104.jpg", after: "after23.jpg", title: "Qaş Arası" },
      { before: "https://i.pinimg.com/1200x/87/4b/13/874b133e27288aed37729a47bbca8c34.jpg", after: "after24.jpg", title: "Alın Bölməsi" },
    ],
  },
  {
    category: "Laser Epilyasiya",
    items: [
      { before: "https://i.pinimg.com/736x/01/26/e6/0126e666d4f9d12160ecb700f17d89da.jpg", after: "after25.jpg", title: "Davamlı Epilyasiya" },
      { before: "https://i.pinimg.com/1200x/c8/1f/cc/c81fcc4073dac5e1731d54a88f542f01.jpg", after: "after26.jpg", title: "Təmiz Dəri" },
      { before: "https://i.pinimg.com/736x/2d/a1/84/2da184adcab00a1b675e9d852b97d5aa.jpg", after: "after27.jpg", title: "Qısa Seans" },
      { before: "https://i.pinimg.com/1200x/5b/66/eb/5b66ebfbe28b1cc69b6a9c576360f94b.jpg", after: "after28.jpg", title: "Effektiv Nəticə" },
    ],
  },
];

const Result = () => {
  return (
    <div className="results-container">
      <h2>Müştəri Nəticələrimiz ✨</h2>
      {resultsData.map((category, idx) => (
        <div className="result-section" key={idx}>
          <h3 className="category-title">{category.category}</h3>
          <div className="results-grid">
            {category.items.map((item, i) => (
              <div className="result-card" key={i}>
                <div className="result-img">
                  <img src={item.before} alt="Before" className="before"/>
                </div>
                <h4>{item.title}</h4>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Result;
