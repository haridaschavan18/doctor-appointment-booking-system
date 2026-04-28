import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets_frontend/assets";
import { useState } from "react";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const navLinks = [
  { title: "Home", path: "/" },
  { title: "All Doctors", path: "/doctors" },
  { title: "About", path: "/about" },
  { title: "Contact", path: "/contact" },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { token, setToken, userData } = useContext(AppContext);
  const [showMenu, setShowMenu] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);

  const logoutFunc = () => {
    setToken(false);
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="sticky top-0 z-50 bg-white shadow-soft border-b border-gray-100">
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3">
        <Link to="/" className="flex items-center">
          <img className="w-40 sm:w-48 cursor-pointer hover:scale-105 transition-smooth" src={assets.logo} alt="HariMed Logo" />
        </Link>
        
        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8 font-medium text-gray-700">
          {navLinks.map((nav, index) => (
            <NavLink 
              key={index} 
              to={nav.path}
              className={({ isActive }) => 
                isActive 
                  ? "text-primary border-b-2 border-primary pb-1" 
                  : "hover:text-primary transition-smooth relative group"
              }
            >
              <span className="text-sm lg:text-base">{nav.title}</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </NavLink>
          ))}
        </ul>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {token && userData ? (
            <div
              className="flex items-center gap-3 cursor-pointer relative group"
              onClick={() => setOpenDropdown(!openDropdown)}
            >
              <img
                className="w-10 h-10 rounded-full border-2 border-primary border-opacity-30 hover:border-primary transition-smooth"
                src={userData.image || assets.upload_area}
                alt="user profile"
              />
              <img 
                className={`w-3 transition-transform duration-300 ${openDropdown ? 'rotate-180' : ''}`} 
                src={assets.dropdown_icon} 
                alt="dropdown" 
              />
              
              {/* Dropdown Menu */}
              <div
                className={`${
                  openDropdown ? "block opacity-100 scale-100" : "hidden opacity-0 scale-95 pointer-events-none"
                } absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-medium transition-all duration-300 origin-top-right`}
              >
                <div className="py-2">
                  <button
                    onClick={() => {
                      navigate("/profile");
                      setOpenDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2.5 hover:bg-primary-light hover:text-primary transition-colors text-gray-700 text-sm font-medium"
                  >
                    👤 My Profile
                  </button>
                  <button
                    onClick={() => {
                      navigate("/my-appointments");
                      setOpenDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2.5 hover:bg-primary-light hover:text-primary transition-colors text-gray-700 text-sm font-medium"
                  >
                    📅 My Appointments
                  </button>
                  <hr className="my-2 border-gray-100" />
                  <button
                    onClick={logoutFunc}
                    className="w-full text-left px-4 py-2.5 hover:bg-red-50 hover:text-red-600 transition-colors text-gray-700 text-sm font-medium"
                  >
                    🚪 Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="hidden md:block btn btn-primary text-sm font-medium"
            >
              Login
            </button>
          )}

          {/* Mobile Menu Icon */}
          <img
            onClick={() => setShowMenu(true)}
            className="w-6 cursor-pointer md:hidden hover:opacity-70 transition-opacity"
            src={assets.menu_icon}
            alt="menu"
          />
        </div>

        {/* Mobile Sidebar Menu */}
        <div
          className={`${showMenu ? "fixed" : "hidden"} 
          md:hidden right-0 top-0 bottom-0 z-40 w-full sm:w-80 bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${showMenu ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <Link onClick={() => setShowMenu(false)} to="/">
              <img className="w-36" src={assets.logo} alt="HariMed" />
            </Link>
            <img
              className="w-6 cursor-pointer hover:opacity-70 transition-opacity"
              onClick={() => setShowMenu(false)}
              src={assets.cross_icon}
              alt="close menu"
            />
          </div>
          
          <ul className="flex flex-col gap-1 mt-6 px-4">
            {navLinks.map((nav, index) => (
              <NavLink
                onClick={() => setShowMenu(false)}
                key={index}
                to={nav.path}
                className={({ isActive }) =>
                  isActive
                    ? "bg-primary-light text-primary"
                    : "text-gray-700 hover:bg-gray-50"
                }
              >
                <p className="px-4 py-3 rounded-lg font-medium transition-colors">{nav.title}</p>
              </NavLink>
            ))}

            {/* Mobile Login Button */}
            {!token && (
              <button
                onClick={() => {
                  setShowMenu(false);
                  navigate("/login");
                }}
                className="btn btn-primary w-full mt-4"
              >
                Login
              </button>
            )}
          </ul>
        </div>

        {/* Overlay */}
        {showMenu && (
          <div
            className="fixed inset-0 bg-black bg-opacity-30 z-30 md:hidden"
            onClick={() => setShowMenu(false)}
          ></div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
