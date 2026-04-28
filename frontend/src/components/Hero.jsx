import { assets } from "../assets/assets_frontend/assets";

const Hero = () => {
  return (
    <div className="flex flex-col md:flex-row gap-8 md:gap-12 bg-gradient-to-br from-primary to-primary-light rounded-2xl overflow-hidden px-6 md:px-12 lg:px-16 py-12 md:py-20">
      {/* Left Side - Content */}
      <div className="md:w-1/2 flex flex-col items-start justify-center gap-6 py-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl text-white font-bold leading-tight">
          Book Appointment With Trusted Doctors
        </h1>

        <div className="flex flex-col gap-4 text-white">
          <div className="flex items-center gap-3">
            <img className="w-24" src={assets.group_profiles} alt="Doctor profiles" />
            <p className="text-base md:text-lg leading-relaxed">
              Simply browse through our extensive list of trusted doctors and schedule your appointment hassle-free.
            </p>
          </div>
        </div>

        <a
          href="#speciality"
          className="group inline-flex items-center gap-3 bg-white text-primary px-8 py-3 md:py-4 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 mt-4"
        >
          <span>📅 Book Appointment</span>
          <img
            className="w-4 transition-transform duration-300 group-hover:translate-x-1.5"
            src={assets.arrow_icon}
            alt=""
          />
        </a>
      </div>

      {/* Right Side - Image */}
      <div className="md:w-1/2 relative flex items-center justify-center">
        <div className="w-full">
          <img
            className="w-full h-auto rounded-2xl shadow-lg object-cover"
            src={assets.header_img}
            alt="Healthcare professionals"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
