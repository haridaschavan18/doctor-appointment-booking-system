import { assets } from "../assets/assets_frontend/assets";
const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <img className="h-10" src={assets.logo} alt="HariMed" />
            <p className="text-gray-600 leading-relaxed text-sm">
              HariMed is an online platform that simplifies doctor appointment booking by allowing patients to schedule consultations based on real-time availability. It offers a seamless experience with secure login, easy navigation, and efficient appointment management for both patients and doctors.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#" className="text-primary hover:text-primary-light transition-colors text-xl">
                f
              </a>
              <a href="#" className="text-primary hover:text-primary-light transition-colors text-xl">
                t
              </a>
              <a href="#" className="text-primary hover:text-primary-light transition-colors text-xl">
                in
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-6 text-base">Company</h3>
            <ul className="space-y-3">
              <li>
                <a href="/" className="text-gray-600 hover:text-primary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="text-gray-600 hover:text-primary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" className="text-gray-600 hover:text-primary transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-primary transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-primary transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-6 text-base">Get In Touch</h3>
            <div className="space-y-4">
              <div>
                <p className="text-gray-600 text-sm mb-1">Phone</p>
                <a href="tel:8010300336" className="text-primary font-medium hover:text-primary-light transition-colors">
                  8010300336
                </a>
              </div>
              <div>
                <p className="text-gray-600 text-sm mb-1">Email</p>
                <a href="mailto:haridaschavan18@gmail.com" className="text-primary font-medium hover:text-primary-light transition-colors">
                  haridaschavan18@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-gray-200 mb-8" />

        {/* Copyright & Credits */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <p>
            © {new Date().getFullYear()} HariMed. All rights reserved.
          </p>
          <p>
            Designed & built by{" "}
            <a
              className="text-primary font-semibold hover:text-primary-light transition-colors"
              href="https://github.com/haridaschavan18"
              target="_blank"
              rel="noopener noreferrer"
            >
              Haridas Chavan
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
