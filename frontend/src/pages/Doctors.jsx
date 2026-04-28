import { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import DoctorCard from "../components/DoctorCard";

const Doctors = () => {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const [filterDoc, setFilterDoc] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const navigate = useNavigate();

  const { doctors } = useContext(AppContext);

  const specialityList = [
    { name: "General physician", slug: "general-physician" },
    { name: "Gynecologist", slug: "gynecologist" },
    { name: "Dermatologist", slug: "dermatologist" },
    { name: "Pediatricians", slug: "pediatricians" },
    { name: "Neurologist", slug: "neurologist" },
    { name: "Gastroenterologist", slug: "gastroenterologist" },
  ];

  const applyFilter = () => {
    if (slug) {
      setFilterDoc(
        doctors.filter(
          (doc) =>
            doc.speciality.toLowerCase().replace(/\s+/g, "-") ===
            slug.toLowerCase()
        )
      );
    } else {
      setFilterDoc(doctors);
    }
  };

  useEffect(() => {
    applyFilter();
  }, [doctors, slug]);

  useEffect(() => {
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 10);
  }, [pathname]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Find Your Doctor</h1>
        <p className="text-gray-600">Browse through our specialists or filter by speciality</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar - Filters */}
        <div className="lg:w-64 flex-shrink-0">
          {/* Mobile Filter Toggle */}
          <button
            className={`lg:hidden w-full mb-6 px-4 py-3 rounded-lg font-semibold transition-all ${
              showFilter
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
            onClick={() => setShowFilter((prev) => !prev)}
          >
            {showFilter ? "Hide Filters" : "Show Filters"}
          </button>

          {/* Filter List */}
          <div
            className={`space-y-2 ${
              showFilter ? "block" : "hidden lg:block"
            }`}
          >
            <h3 className="font-semibold text-gray-900 mb-4">Specialities</h3>
            <div className="space-y-2">
              {/* All Doctors Option */}
              <button
                onClick={() => navigate("/doctors")}
                className={`block w-full text-left px-4 py-3 rounded-lg transition-all font-medium ${
                  !slug
                    ? "bg-primary-light text-primary border-l-4 border-primary"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                All Doctors
              </button>

              {/* Speciality Options */}
              {specialityList.map((doc) => (
                <button
                  key={doc.slug}
                  onClick={() => {
                    slug === doc.slug
                      ? navigate("/doctors")
                      : navigate(`/doctors/${doc.slug}`);
                    setShowFilter(false);
                  }}
                  className={`block w-full text-left px-4 py-3 rounded-lg transition-all font-medium ${
                    slug === doc.slug
                      ? "bg-primary-light text-primary border-l-4 border-primary"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {doc.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content - Doctor Grid */}
        <div className="flex-1">
          {filterDoc.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filterDoc.map((doctor, index) => (
                <DoctorCard key={index} doctor={doctor} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-lg text-gray-600 mb-4">No doctors found in this speciality</p>
              <button
                onClick={() => navigate("/doctors")}
                className="btn btn-primary inline-block"
              >
                View All Doctors
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
