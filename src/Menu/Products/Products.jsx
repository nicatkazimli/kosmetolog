import React from "react";
import "./Products.css";

const productsData = [
  {
    category: "Microblading",
    items: [
      { title: "Klassik Microblading", description: "Qaşlarınıza mükəmməl forma verilir.", img: "https://i.pinimg.com/1200x/45/ab/8a/45ab8abc77efd0712b5e4d183c278fa3.jpg" },
      { title: "Ombre Microblading", description: "Daha yumşaq və kölgəli qaş effekti.", img: "https://i.pinimg.com/736x/66/c9/8f/66c98fd5e64566c19df6e415ffff1047.jpg" },
      { title: "Hybrid Microblading", description: "Klassik və Ombre stilin qarışığı.", img: "https://i.pinimg.com/736x/e5/4b/e5/e54be5b9169d179c2317e0fdbd90bcc8.jpg" },
      { title: "3D Microblading", description: "Qaşlara dərinlik və həcim qatır.", img: "https://i.pinimg.com/1200x/dd/0b/29/dd0b29f4f593e81f7825862d4f7498b4.jpg" },
    ],
  },
  {
    category: "Lash Lift & Kirpiklər",
    items: [
      { title: "Klassik Lash Lift", description: "Kirpikləriniz uzun görünəcək.", img: "https://i.pinimg.com/736x/ef/9b/b1/ef9bb14ba282b81e522cc87d6c03f561.jpg" },
      { title: "Volume Lash Lift", description: "Daha dolğun və təsirli kirpiklər.", img: "https://i.pinimg.com/736x/7f/14/e5/7f14e590d1d386f07b8c65b1157b57ea.jpg" },
      { title: "Keratin Lash", description: "Kirpikləriniz sağlam və parlaq olacaq.", img: "https://i.pinimg.com/1200x/63/fb/fc/63fbfc131941169c781b4bd937448f63.jpg" },
      { title: "Tinting", description: "Kirpiklərə rəng və vurğu əlavə edir.", img: "https://i.pinimg.com/736x/13/2f/07/132f07896afb7d331f97c5d3d32c6079.jpg" },
    ],
  },
  {
    category: "Dodaq Korreksiyası",
    items: [
      { title: "Klassik Dodaq", description: "Təbii və estetik görünüş.", img: "https://i.pinimg.com/1200x/17/2c/1a/172c1a93f623df709717169827eb0ae9.jpg" },
      { title: "Full Lip", description: "Dodaqlara həcim və parlaqlıq.", img: "https://i.pinimg.com/736x/a1/cf/c7/a1cfc7016ee87e59b0f8f3e1cd2e8967.jpg" },
      { title: "Lip Contour", description: "Dodaqların konturu dəqiqləşdirilir.", img: "https://i.pinimg.com/736x/3b/67/14/3b67147b15a4c441f2b233590af1f9d5.jpg" },
      { title: "Lip Shading", description: "Yumşaq və təbii rəng effekti.", img: "https://i.pinimg.com/736x/8b/57/5d/8b575db45531deaaf62cde5b41bac7e9.jpg" },
    ],
  },
  {
    category: "Skin Care",
    items: [
      { title: "Facial Cleanse", description: "Dəri təmizliyi və nəmləndirmə.", img: "https://i.pinimg.com/1200x/f2/04/ca/f204ca4fffc876ba1c720fa56d3348e6.jpg" },
      { title: "Exfoliation", description: "Ölü hüceyrələrin təmizlənməsi.", img: "https://i.pinimg.com/1200x/33/38/67/3338677ecd820d21e9a2f1a5cc6728ff.jpg" },
      { title: "Hydration Mask", description: "Dəriyə nəmlik və parlaqlıq.", img: "https://i.pinimg.com/736x/f1/99/99/f19999d1c8cc09d0d8540b024ee0eda9.jpg" },
      { title: "Anti-Aging", description: "Yaşlanma əlamətlərini azaldır.", img: "https://i.pinimg.com/736x/3d/2c/b2/3d2cb27cc9aef51c5ae6eb59872fc7f8.jpg" },
    ],
  },
  {
    category: "Mezoterapiya",
    items: [
      { title: "Vitamin Injection", description: "Dəriyə canlılıq və parlaqlıq.", img: "https://i.pinimg.com/1200x/88/72/ad/8872ad0b4b1acc83ca02aed405f6a22d.jpg" },
      { title: "Collagen Boost", description: "Dəri elastikliyini artırır.", img: "https://i.pinimg.com/736x/e2/43/d2/e243d27906220fbfd2ed9c5b8e86e425.jpg" },
      { title: "Hyaluronic", description: "Dərinin nəmlənməsi və yumşaqlığı.", img: "https://i.pinimg.com/1200x/e9/14/5a/e9145a3d3d8977a7e6302db09eee1e91.jpg" },
      { title: "Anti-Spot", description: "Ləkə və qara nöqtələri azaldır.", img: "https://i.pinimg.com/736x/be/cd/96/becd962db2c742fe9b044ce45d00228a.jpg" },
    ],
  },
  {
    category: "Botoks & Estetik",
    items: [
      { title: "Forehead Botox", description: "Qırışlara qarşı mükəmməl həll.", img: "https://i.pinimg.com/1200x/45/47/0d/45470de7de420d7cf706bcfe797d7be7.jpg" },
      { title: "Smile Lines", description: "Dodaq və üz konturu üçün.", img: "https://i.pinimg.com/1200x/d1/30/76/d130765adeec247ff12d4f2bdef0265a.jpg" },
      { title: "Jawline", description: "Üz konturunu formalaşdırır.", img: "https://i.pinimg.com/736x/0e/8f/5a/0e8f5a50c4face37fb4f5db35a739fa2.jpg" },
      { title: "Neck Botox", description: "Boyun nahiyəsini gəncləşdirir.", img: "https://i.pinimg.com/1200x/9e/3e/4b/9e3e4bd5e21a570e4b3f8579f69f8f7f.jpg" },
    ],
  },
];

const Products = () => {
  return (
    <div className="products-container">
      {productsData.map((category, index) => (
        <div key={index} className="product-section">
          <h2 className="category-title">{category.category}</h2>
          <div className="products-grid">
            {category.items.map((item, idx) => (
              <div key={idx} className="product-card">
                <img src={item.img} alt={item.title} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <a href="tel:0513562838" className="order-btn">
                  <span>Sifariş et</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Products;
