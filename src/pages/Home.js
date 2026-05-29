
import React from 'react';

function Home() {
  return (
    <div className="container mt-5">
      <h1 className="mb-4">Welcome to Our Sports Club</h1>
      <section>
        <h2>About Our Club</h2>
        <p>Since its establishment, our club has been committed to excellence in sports and community development. What began as a simple idea has evolved into a dynamic environment that supports athletes, encourages teamwork, and inspires growth. Today, we take pride in offering high-quality services and creating a space where passion for sports truly comes to life.</p>
      </section>
      <section className="mt-5">
        <h2>Gallery</h2>
        <div className="row">
          <div className="col-md-4 mb-3">
            <div className="card h-100">
              <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438" className="card-img-top" alt="Students training in the gym" />
              <div className="card-body"><p className="card-text">Gym Training Session</p></div>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card h-100">
              <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b" className="card-img-top" alt="Group yoga class in the club" />
              <div className="card-body"><p className="card-text">Yoga Class Activity</p></div>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card h-100">
              <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b" className="card-img-top" alt="Coach helping a student during workout" />
              <div className="card-body"><p className="card-text">Personal Training Support</p></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
