export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">✨ Luxe Hair Salon</div>
            <nav className="nav">
              <a href="#services">Services</a>
              <a href="#about">About</a>
              <a href="#gallery">Gallery</a>
              <a href="#contact">Contact</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Transform Your Look</h1>
          <p>Expert hair styling, coloring, and treatments for the modern you</p>
          <a href="#contact" className="cta-button">Book Appointment</a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">✂️</div>
              <h3>Hair Cut & Styling</h3>
              <p>Precision cuts tailored to your face shape and style preferences. Our stylists stay current with the latest trends.</p>
              <div className="price">From $65</div>
            </div>

            <div className="service-card">
              <div className="service-icon">🎨</div>
              <h3>Hair Coloring</h3>
              <p>Full color, highlights, balayage, and ombre. We use premium products to achieve your perfect shade.</p>
              <div className="price">From $120</div>
            </div>

            <div className="service-card">
              <div className="service-icon">💆</div>
              <h3>Hair Treatments</h3>
              <p>Deep conditioning, keratin treatments, and scalp therapy to restore health and shine to your hair.</p>
              <div className="price">From $85</div>
            </div>

            <div className="service-card">
              <div className="service-icon">💇</div>
              <h3>Blowout & Updo</h3>
              <p>Professional styling for any occasion. Perfect for weddings, events, or just because you deserve it.</p>
              <div className="price">From $55</div>
            </div>

            <div className="service-card">
              <div className="service-icon">🌊</div>
              <h3>Perms & Texturing</h3>
              <p>Add volume and texture with modern perming techniques. Natural waves or tight curls, we do it all.</p>
              <div className="price">From $95</div>
            </div>

            <div className="service-card">
              <div className="service-icon">✨</div>
              <h3>Extensions</h3>
              <p>Premium hair extensions for length and volume. Multiple methods available to suit your lifestyle.</p>
              <div className="price">From $300</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>About Luxe Hair Salon</h2>
              <p>
                Welcome to Luxe Hair Salon, where artistry meets expertise. For over 15 years,
                we've been transforming looks and boosting confidence with our exceptional hair services.
              </p>
              <p>
                Our team of certified stylists stays ahead of the latest trends and techniques,
                ensuring you receive cutting-edge service every time you visit. We believe that
                great hair is a combination of skill, quality products, and understanding each
                client's unique needs.
              </p>
              <p>
                Whether you're looking for a subtle change or a dramatic transformation, we're here
                to make your hair dreams a reality in a relaxing, luxurious environment.
              </p>
            </div>
            <div className="about-image">
              💇‍♀️
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="gallery">
        <div className="container">
          <h2 className="section-title">Our Work</h2>
          <div className="gallery-grid">
            <div className="gallery-item">🎨</div>
            <div className="gallery-item">✨</div>
            <div className="gallery-item">💫</div>
            <div className="gallery-item">🌟</div>
            <div className="gallery-item">⭐</div>
            <div className="gallery-item">💎</div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="contact-content">
            <div className="contact-info">
              <h2>Get in Touch</h2>
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div>
                  <strong>Address</strong><br />
                  123 Beauty Boulevard<br />
                  New York, NY 10001
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div>
                  <strong>Phone</strong><br />
                  (555) 123-4567
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">✉️</div>
                <div>
                  <strong>Email</strong><br />
                  hello@luxehairsalon.com
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">🕐</div>
                <div>
                  <strong>Hours</strong><br />
                  Mon-Fri: 9am - 8pm<br />
                  Sat: 9am - 6pm<br />
                  Sun: 10am - 5pm
                </div>
              </div>
            </div>

            <div className="contact-form">
              <h3>Book an Appointment</h3>
              <form>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" name="name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input type="tel" id="phone" name="phone" required />
                </div>
                <div className="form-group">
                  <label htmlFor="service">Preferred Service</label>
                  <input type="text" id="service" name="service" placeholder="e.g., Hair Cut, Coloring" />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" placeholder="Preferred date/time and any special requests"></textarea>
                </div>
                <button type="submit" className="submit-button">Send Request</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Luxe Hair Salon. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
