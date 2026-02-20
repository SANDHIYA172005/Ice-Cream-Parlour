function App() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-light bg-light sticky-top">
        <div className="container">
          <a className="navbar-brand" href="#">🍦 ChillScoops</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><a className="nav-link" href="#home">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
              <li className="nav-item"><a className="nav-link" href="#menu">Menu</a></li>
              <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
      </nav>

      <div id="home" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src="https://source.unsplash.com/800x450/?icecream" className="d-block w-100" alt="icecream1" />
            <div className="carousel-caption d-none d-md-block">
              <h5>Welcome to ChillScoops</h5>
              <p>Experience the best frozen treats!</p>
            </div>
          </div>
          <div className="carousel-item">
            <img src="https://source.unsplash.com/801x450/?icecream" className="d-block w-100" alt="icecream2" />
            <div className="carousel-caption d-none d-md-block">
              <h5>Colorful Creations</h5>
              <p>Indulge in every bite!</p>
            </div>
          </div>
        </div>
      </div>

      <section id="about" className="container my-5">
        <h2 className="text-center mb-4">About Us</h2>
        <p className="text-center">We serve happiness in scoops! Finest ingredients, amazing flavors.</p>
      </section>

      <section id="menu" className="container my-5">
        <h2 className="text-center mb-4">Menu</h2>
        <div className="row">
          <div className="col-md-4">
            <div className="card mb-3">
              <img src="https://source.unsplash.com/600x400/?vanilla" className="card-img-top" alt="Vanilla" />
              <div className="card-body"><h5 className="card-title">Vanilla</h5><p className="card-text">Classic vanilla goodness.</p></div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card mb-3">
              <img src="https://source.unsplash.com/601x400/?chocolate" className="card-img-top" alt="Chocolate" />
              <div className="card-body"><h5 className="card-title">Chocolate</h5><p className="card-text">Rich, creamy chocolate flavor.</p></div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card mb-3">
              <img src="https://source.unsplash.com/602x400/?strawberry" className="card-img-top" alt="Strawberry" />
              <div className="card-body"><h5 className="card-title">Strawberry</h5><p className="card-text">Fresh strawberry delight.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="container my-5">
        <h2 className="text-center mb-4">Contact Us</h2>
        <form>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input type="text" className="form-control" id="name" required />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input type="email" className="form-control" id="email" required />
          </div>
          <div className="mb-3">
            <label htmlFor="message" className="form-label">Message</label>
            <textarea className="form-control" id="message" rows="3" required></textarea>
          </div>
          <button type="submit" className="btn btn-primary">Submit</button>
        </form>
      </section>

      <footer className="text-center">
        <p>&copy; 2025 ChillScoops. All rights reserved.</p>
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);