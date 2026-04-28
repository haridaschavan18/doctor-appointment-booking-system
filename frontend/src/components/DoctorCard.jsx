import React from "react";
import { useNavigate } from "react-router-dom";

const DoctorCard = ({ doctor }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => {
        navigate(`/appointment/${doctor._id}`);
        scrollTo(0, 0);
      }}
      className={`card cursor-pointer overflow-hidden group opacity-100 transition-all duration-300 ${
        doctor.available ? "" : "opacity-70 cursor-not-allowed"
      }`}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-lg mb-4 h-64 bg-primary-light">
        <img 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
          src={doctor.image} 
          alt={doctor.name} 
        />
        {/* Availability Badge */}
        <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-2 ${
          doctor.available 
            ? "bg-primary text-white" 
            : "bg-gray-300 text-gray-700"
        }`}>
          <span className={`w-2 h-2 rounded-full ${doctor.available ? "bg-white animate-pulse" : "bg-gray-500"}`}></span>
          {doctor.available ? "Available" : "Unavailable"}
        </div>
      </div>

      {/* Content Container */}
      <div className="space-y-3">
        {/* Doctor Name */}
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">{doctor.name}</h3>
          <p className="text-sm font-medium text-primary">{doctor.speciality}</p>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-100"></div>

        {/* Doctor Info */}
        <p className="text-sm text-gray-600 line-clamp-2">
          Experienced {doctor.speciality} doctor providing compassionate care and treatment.
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">View Profile</span>
          <span className="text-primary font-bold">→</span>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;
