function Home() {
  return (
    <>
      <div className="hero">
        <h1>Grow Your Tech Skills With Us</h1>
        <p>Learn | Build | Improve | Succeed</p>
      </div>

      <div className="highlight-section">
        <div className="highlight-box">
          <h3>📘 Easy Learning</h3>
          <p>Beginner-friendly lessons with clear explanations.</p>
        </div>

        <div className="highlight-box">
          <h3>💻 Live Projects</h3>
          <p>Work on real-world applications and build your portfolio.</p>
        </div>

        <div className="highlight-box">
          <h3>🎯 Career Support</h3>
          <p>Resume, interview help & skill guidance.</p>
        </div>
      </div>

      <div className="why-section">
        <h2>Why Choose Tech Grow?</h2>
        <ul>
          <li>✔ Simple explanations</li>
          <li>✔ Real projects</li>
          <li>✔ Beginner-friendly</li>
          <li>✔ Mentor support</li>
        </ul>
      </div>

      <div className="form-card">
        <h2>Registration Form</h2>
        <form>
          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <input type="tel" placeholder="Phone" />
          <button>Register</button>
        </form>
      </div>
    </>
  );
}

export default Home;
