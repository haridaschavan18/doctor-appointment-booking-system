import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets_frontend/assets";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Banner = () => {
  const navigate = useNavigate();
  const { token } = useContext(AppContext);

  return (
    <div className="bg-gradient-to-r from-primary via-primary to-primary-dark rounded-2xl px-6 sm:px-10 md:px-14 lg:px-16 my-16 md:my-20 lg:my-24 mx-4 sm:mx-6 lg:mx-10 shadow-medium overflow-hidden">
      <div className="flex flex-col md:flex-row items-center justify-between py-12 sm:py-16 md:py-20 lg:py-24">
        {/* Left Side - Text Content */}
        <div className="flex-1 text-white space-y-6">
          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Book Your
            </h2>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Doctor Appointment
            </h2>
            <p className="text-white text-opacity-90 text-sm sm:text-base md:text-lg max-w-md pt-2">
              Connect with 100+ trusted doctors. Schedule appointments with ease and get quality healthcare at your convenience.
            </p>
          </div>

          {!token && (
            <button
              onClick={() => {
                navigate("/login");
                scrollTo(0, 0);
              }}
              className="btn bg-white text-primary hover:bg-gray-50 font-semibold shadow-lg mt-6 sm:mt-8"
            >
              Create Account Now
            </button>
          )}

          {token && (
            <button
              onClick={() => {
                navigate("/doctors");
                scrollTo(0, 0);
              }}
              className="btn bg-white text-primary hover:bg-gray-50 font-semibold shadow-lg mt-6 sm:mt-8"
            >
              Explore Doctors
            </button>
          )}
        </div>

        {/* Right Side - Image */}
        <div className="hidden md:flex md:w-1/2 lg:w-[400px] relative justify-center mt-8 md:mt-0">
          <div className="relative">
            <img
              className="w-full max-w-sm drop-shadow-lg"
              src={assets.appointment_img}
              alt="Doctor Appointment"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
