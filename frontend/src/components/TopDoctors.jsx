import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import DoctorCard from "./DoctorCard";

const TopDoctors = () => {
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);

  return (
    <section className="max-w-6xl mx-auto px-4 py-20">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Top Doctors to Book</h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-base leading-relaxed">
          Browse through our highly qualified and experienced doctors. Book your consultation with the best healthcare professionals.
        </p>
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
        {doctors.slice(0, 10).map((doctor, index) => (
          <DoctorCard key={index} doctor={doctor} />
        ))}
      </div>

      {/* View All Button */}
      <div className="flex justify-center pt-8">
        <button
          onClick={() => {
            navigate("/doctors");
            setTimeout(() => {
              scrollTo(0, 0);
            }, 50);
          }}
          className="btn btn-outline px-12 py-3 font-semibold text-base"
        >
          View All Doctors →
        </button>
      </div>
    </section>
  );
};

export default TopDoctors;
