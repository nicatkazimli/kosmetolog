import React from 'react';
import './Services.css';

import { FaStar, FaLeaf, FaHeart } from 'react-icons/fa';

const servicesData = [
  {
    icon: <FaStar />,
    title: "Microblading",
    description: "Qaşlarınıza təbii və mükəmməl forma verilir.",
    img: "https://i.pinimg.com/1200x/a2/ab/8d/a2ab8d05ff509f8701eaa51243a0efec.jpg",
  },
  {
    icon: <FaLeaf />,
    title: "Lash Lift",
    description: "Kirpikləriniz qabarıq və uzun görünəcək.",
    img: "https://i.pinimg.com/736x/f0/8e/d5/f08ed5d224a62e962ff361616f946213.jpg",
  },
  {
    icon: <FaHeart />,
    title: "Dodaq Korreksiyası",
    description: "Dodaqlarınıza təbii və estetik görünüş.",
    img: "https://i.pinimg.com/736x/74/c0/5b/74c05bcbe7157541f5655abea00382f8.jpg",
  },
  {
    icon: <FaLeaf />,
    title: "Skin Care",
    description: "Dəri baxımı və sağlamlıq prosedurları.",
    img: "https://i.pinimg.com/736x/97/f8/fc/97f8fca0991b9721682575bbc05ff016.jpg",
  },
  {
    icon: <FaStar />,
    title: "Mezoterapiya",
    description: "Dəriyə parlaqlıq və elastiklik qazandırır.",
    img: "https://i.pinimg.com/1200x/e0/d6/34/e0d634e41a24d547b59e3691f4353db0.jpg",
  },
  {
    icon: <FaHeart />,
    title: "Botoks",
    description: "Qırışlara qarşı mükəmməl həll.",
    img: "https://i.pinimg.com/736x/8f/e0/c6/8fe0c642017ac8a537231b40d34c3da2.jpg",
  },
  {
    icon: <FaLeaf />,
    title: "Laser Epilyasiya",
    description: "Davamlı və effektiv epilyasiya.",
    img: "https://i.pinimg.com/736x/f8/73/a7/f873a7e3f67eebe378d6a6d997ace7bb.jpg",
  },
];



const Services = () => {
  return (
    <div className="services-container">
      <h2>Xidmətlərimiz</h2>
      {servicesData.map((service, index) => (
        <div
          key={index}
          className={`service-card ${index % 2 !== 0 ? "reverse" : ""}`}
        >
          <div className="service-img">
            <img src={service.img} alt={service.title} />
          </div>
          <div className="service-text">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Services;
