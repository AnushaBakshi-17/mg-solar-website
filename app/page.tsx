export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 shadow-md">
        <div>
          <h1 className="text-2xl font-bold text-green-700">
            MG SOLAR SOLUTIONS
          </h1>
          <p className="text-sm text-gray-500">
            Authorized Servotech Solar Service Partner
          </p>
        </div>

        <div className="flex gap-6 text-sm font-medium">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-green-700 text-white py-24 px-8 text-center">
        <h2 className="text-5xl font-bold mb-6">
          Reliable Solar Energy Solutions
        </h2>

        <p className="max-w-3xl mx-auto text-lg mb-8">
          MG SOLAR SOLUTIONS provides trusted solar panel installation,
          maintenance, inverter support, and rooftop solar services.
        </p>

        <button className="bg-white text-green-700 px-6 py-3 rounded-xl font-semibold">
          Contact Us
        </button>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-8 max-w-6xl mx-auto">
        <h3 className="text-4xl font-bold text-green-700 mb-6">
          About Us
        </h3>

        <p className="text-lg leading-8 text-gray-600">
          MG SOLAR SOLUTIONS is an authorized solar energy service provider
          delivering high-quality rooftop solar installation, maintenance,
          inverter systems, and energy consultation services.
        </p>
      </section>

      {/* Services */}
      <section id="services" className="bg-gray-100 py-20 px-8">
        <h3 className="text-4xl font-bold text-center text-green-700 mb-12">
          Our Services
        </h3>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h4 className="text-2xl font-semibold mb-4">
              Solar Installation
            </h4>
            <p>
              Complete residential and commercial solar panel setup services.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h4 className="text-2xl font-semibold mb-4">
              Inverter Service
            </h4>
            <p>
              Maintenance and troubleshooting support for solar inverters.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h4 className="text-2xl font-semibold mb-4">
              Maintenance
            </h4>
            <p>
              AMC services, cleaning, inspection, and regular maintenance.
            </p>
          </div>

        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-8 max-w-6xl mx-auto">
        <h3 className="text-4xl font-bold text-green-700 mb-6">
          Contact Us
        </h3>

        <div className="space-y-4 text-lg">
          <p><strong>Phone:</strong> +91 99999 99999</p>
          <p><strong>Email:</strong> mgsolarsolutions@gmail.com</p>
          <p><strong>Address:</strong> Bihar, India</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-8">
        <p>© 2026 MG SOLAR SOLUTIONS. All rights reserved.</p>
      </footer>

    </div>
  );
}