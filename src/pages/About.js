
import React from 'react';

function About() {
  return (
    <div className="container mt-5">
      <h1 className="mb-4">About Us</h1>
      <section>
        <h2>Our Story</h2>
        <p>Our club was founded with a strong passion for sports and a vision to create a space where people can train, improve, and connect with others who share the same interests. What started as a small local initiative quickly grew into a well-known sports club.</p>
        <p>Over the years, the club has developed its facilities and expanded its programs to meet the needs of different members, from beginners to experienced athletes.</p>
      </section>
      <section className="mt-4">
        <h2>Our Mission</h2>
        <p>Our mission is to promote a healthy and active lifestyle by providing high-quality training programs and a supportive environment for all members.</p>
        <ul>
          <li>Encourage continuous improvement and personal growth.</li>
          <li>Provide professional and accessible training programs.</li>
          <li>Build a strong and supportive sports community.</li>
        </ul>
      </section>
      <section className="mt-4">
        <h2>What We Offer</h2>
        <p>We offer a wide range of activities designed to suit all fitness levels and goals.</p>
        <ul>
          <li>Group classes including fitness training, yoga, and cardio sessions.</li>
          <li>Modern gym facilities with professional guidance.</li>
          <li>Personal training programs tailored to individual goals.</li>
        </ul>
      </section>
      <section className="mt-4">
        <h2>Why Choose Our Club?</h2>
        <p>Our club combines professional training, modern facilities, and a motivating atmosphere to help members achieve their goals.</p>
        <p>We believe that consistency, discipline, and the right environment are the key to long-term success in sports and fitness.</p>
      </section>
    </div>
  );
}

export default About;
