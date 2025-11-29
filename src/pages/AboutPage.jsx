import React from "react";
import "./AboutPage.css";

function AboutPage() {
  return (
    <div className="about-container">
      <button className="back-button">← Back</button>
      <h1 className="about-title">About the MAIT Inventory</h1>
      <p className="about-subtitle">
        Learn about the methodology behind your assessment
      </p>

      <div className="about-card">
        <h2>Metacognitive Awareness Inventory for Teachers</h2>
        <p>
          A research-based assessment tool designed to help elementary school
          teachers understand and improve their metacognitive teaching practices.
        </p>
      </div>

      <div className="about-section">
        <h3>What is MAIT?</h3>
        <p>
          The MAIT is a comprehensive assessment tool that evaluates how well
          teachers understand and implement metacognitive strategies in their
          classrooms.
        </p>
      </div>

      <div className="about-section">
        <h3>Why This Assessment Matters</h3>
        <p>
          Teachers with higher metacognitive awareness create more effective learning
          environments, helping students demonstrate improved problem-solving skills
          and academic achievement.
        </p>
      </div>

      <div className="about-section">
        <h3>How Your Data is Used</h3>
        <p>
          Your responses are confidential and used solely for generating your
          personalized profile. Data is anonymized to improve the MAIT methodology
          and support research.
        </p>
      </div>

      <div className="about-section">
        <h3>Research Foundation</h3>
        <p>
          MAIT is based on decades of metacognition research, including validated
          frameworks from Flavell’s theory and Schraw & Dennison’s research.
        </p>
      </div>
    </div>
  );
}

export default AboutPage;