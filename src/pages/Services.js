
import React from 'react';

function Services() {
  return (
    <div className="container mt-5">
      <h1 className="mb-4">Our Services</h1>
      <section>
        <h2>Fitness Classes</h2>
        <p>We provide simple group classes for beginners and intermediate members.</p>
        <ul>
          <li>Yoga: Improve flexibility and reduce stress.</li>
          <li>Zumba: Cardio dance sessions with fun music.</li>
          <li>CrossFit Basics: Light training to build strength and endurance.</li>
        </ul>
      </section>
      <section className="mt-4">
        <h2>Personal Training</h2>
        <p>Our coaches help you build a clear plan based on your level and goals.</p>
        <ul>
          <li>Body assessment and simple goal setting.</li>
          <li>Weekly workout plan.</li>
          <li>Progress follow-up every two weeks.</li>
        </ul>
      </section>
      <section className="mt-4">
        <h2>Weekly Schedule (Example)</h2>
        <p>Here is a simple weekly plan for our most popular activities:</p>
        <ul>
          <li>Monday: Yoga - 5:00 PM</li>
          <li>Wednesday: Zumba - 6:00 PM</li>
          <li>Friday: CrossFit Basics - 5:30 PM</li>
        </ul>
      </section>
      <section className="mt-4">
        <h2>Membership Plans</h2>
        <p>We try to keep our prices student-friendly:</p>
        <ul>
          <li>Monthly plan: 20 USD</li>
          <li>3-month plan: 50 USD</li>
          <li>Personal training session: 8 USD per session</li>
        </ul>
      </section>
    </div>
  );
}

export default Services;
