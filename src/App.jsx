import React, { useState, useEffect } from "react";
import Header from "./Layout/Header/Header";
import Home from "./Menu/Home/Home";
import About from "./Menu/About/About";
import Services from "./Menu/Services/Services";
import Products from "./Menu/Products/Products";
import Result from "./Menu/Result/Result";
import Contact from "./Menu/Contact/Contact";
import "./App.css";

const App = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "services", "products", "result", "contact"];
      const scrollPos = window.scrollY + window.innerHeight / 2;

      for (let section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const bottom = top + element.offsetHeight;
          if (scrollPos >= top && scrollPos < bottom) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Header activeSection={activeSection} scrollToSection={scrollToSection} />

      <div id="home"><Home /></div>
      <div id="about"><About /></div>
      <div id="services"><Services /></div>
      <div id="products"><Products /></div>
      <div id="result"><Result /></div>
      <div id="contact"><Contact /></div>
    </>
  );
};

export default App;
