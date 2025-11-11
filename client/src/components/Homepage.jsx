import React from "react";
import Hero from "./Hero";
import AboutSection from "./AboutSection";
import ProductPortfolio from "./ProductPortfolio";
import WhyChooseUsAndImpact from "./WhyChooseUs";

function Homepage() {
  return (
    <>
      <div id="#home" className="heroSection">
        <Hero />
      </div>
      <div className="" id="about">
        <AboutSection />
      </div>
      <div id="products">
        <ProductPortfolio />
      </div>
      <div id="impact">
        <WhyChooseUsAndImpact />
      </div>
    </>
  );
}

export default Homepage;
