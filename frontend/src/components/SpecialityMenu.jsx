import { useNavigate } from "react-router-dom";
import { specialityData } from "../assets/assets_frontend/assets";

const SpecialityMenu = () => {
  const navigate = useNavigate();

  return (
    <section
      className="max-w-6xl mx-auto px-4 py-20"
      id="speciality"
    >
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Find by Speciality</h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-base leading-relaxed">
          Explore our healthcare professionals by speciality. Find the right expert for your health needs in just a few clicks.
        </p>
      </div>

      {/* Specialities Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {specialityData.map((item, index) => (
          <button
            key={index}
            onClick={() => {
              navigate(`/doctors/${item.slug}`);
              setTimeout(() => {
                scrollTo(0, 0);
              }, 100);
            }}
            className="card p-6 text-center hover:scale-105 transition-all duration-300 group"
          >
            <div className="flex justify-center mb-4">
              <img className="w-20 h-20 object-contain group-hover:scale-110 transition-transform duration-300" src={item.image} alt={item.speciality} />
            </div>
            <p className="font-semibold text-gray-900 text-sm group-hover:text-primary transition-colors">
              {item.speciality}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
};

export default SpecialityMenu;
