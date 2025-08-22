// src/pages/LearningModule.js
import React from "react";
import Header from "../components/Header";
import "./LearningModule.css";

function LearningModule() {
  return (
    <div className="learning-module-container">
      <Header /> {/* Optional if header is already in App.js */}

      <section className="hero">
        <h1>🌊 Understanding Microplastics in Oceans and Rivers</h1>
        <p>
          Microplastics are tiny plastic particles less than 5mm in size that pollute our water systems. 
          They are harmful to marine life, ecosystems, and can enter the human food chain.
        </p>
      </section>

      <section className="module-content">
        <h2>What are Microplastics?</h2>
        <p>
          Microplastics are small plastic fragments resulting from the breakdown of larger plastic waste, 
          or they are manufactured as tiny beads in products like cosmetics and cleaning agents.
        </p>

        <h2>Sources of Microplastics</h2>
        <ul>
          <li>Plastic bottles, packaging, and single-use plastics breaking down in rivers and oceans.</li>
          <li>Microbeads in personal care products like scrubs and toothpaste.</li>
          <li>Fibers from synthetic clothing released during washing.</li>
        </ul>

        <h2>Impact on Oceans and Rivers</h2>
        <ul>
          <li>Ingestion by fish and marine wildlife, affecting the food chain.</li>
          <li>Pollution of drinking water sources.</li>
          <li>Damage to aquatic ecosystems and biodiversity loss.</li>
        </ul>

        <h2>How You Can Help</h2>
        <ul>
          <li>Reduce single-use plastics and opt for reusable alternatives.</li>
          <li>Participate in beach and river cleanups.</li>
          <li>Spread awareness about microplastic pollution.</li>
          <li>Support policies and companies reducing plastic waste.</li>
        </ul>
      </section>

      <section className="resources">
        <h2>Additional Resources</h2>
        <ul>
          <li><a href="https://www.un.org/sustainabledevelopment/oceans/" target="_blank" rel="noreferrer">UN Sustainable Development Goal 14: Life Below Water</a></li>
          <li><a href="https://www.nationalgeographic.com/environment/article/microplastics" target="_blank" rel="noreferrer">National Geographic: Microplastics</a></li>
          <li><a href="https://www.wwf.org.au/news/blogs/microplastics-in-oceans" target="_blank" rel="noreferrer">WWF: Microplastics in Oceans</a></li>
        </ul>
      </section>
    </div>
  );
}

export default LearningModule;
