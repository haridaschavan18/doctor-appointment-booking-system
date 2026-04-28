import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets_frontend/assets";
import RelatedDoctors from "../components/RelatedDoctors";
import { toast } from "react-toastify";
import axios from "axios";

const Appointment = () => {
  const { docId } = useParams();
  const { doctors, currencySymbol, backendUrl, token, getDoctorsData } =
    useContext(AppContext);
  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const navigate = useNavigate();

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");

  const fetchDoc = () => {
    const docInfo = doctors.find((doc) => doc._id === docId);
    setDocInfo(docInfo);
  };

  const getAvailableSlots = async () => {
    setDocSlots([]);
    let today = new Date();

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      let slotDateObj = new Date(currentDate);
      slotDateObj.setHours(10, 0, 0, 0); // Start of slots
      let endTime = new Date(currentDate);
      endTime.setHours(20, 30, 0, 0); // End of slots at 8:30pm

      // If it's today, start after current time rounded up to next slot
      if (i === 0) {
        const now = new Date();
        const bookingStartTime = new Date(currentDate);
        bookingStartTime.setHours(10, 0, 0, 0); // 10:00 AM

        const nextSlot = new Date(now);
        nextSlot.setMinutes(now.getMinutes() > 30 ? 0 : 30);
        nextSlot.setHours(
          now.getMinutes() > 30 ? now.getHours() + 1 : now.getHours()
        );
        nextSlot.setSeconds(0, 0);

        // Use the later of now-rounded-up or 4 PM
        const startFrom =
          nextSlot > bookingStartTime ? nextSlot : bookingStartTime;

        if (startFrom > endTime) continue; // skip today if no valid slot left
        slotDateObj = new Date(startFrom); // start from next available slot
      }

      let timeSlots = [];

      while (slotDateObj <= endTime) {
        let formattedTime = slotDateObj.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

        let slotDay = slotDateObj.getDate();
        let slotMonth = slotDateObj.getMonth() + 1;
        let slotYear = slotDateObj.getFullYear();
        const slotDateKey = slotDay + "_" + slotMonth + "_" + slotYear;

        const isSlotBooked =
          docInfo?.slots_booked?.[slotDateKey]?.includes(formattedTime);

        if (!isSlotBooked) {
          timeSlots.push({
            datetime: new Date(slotDateObj),
            time: formattedTime,
          });
        }

        slotDateObj.setMinutes(slotDateObj.getMinutes() + 30);
      }

      if (timeSlots.length > 0) {
        setDocSlots((prev) => [...prev, timeSlots]);
      }
    }
  };

  const bookAppointment = async () => {
    if (!token) {
      toast.warn("Please login to book an appointment");
      return navigate("/login");
    }
    try {
      const date = docSlots[slotIndex][0].datetime;
      let day = date.getDate();
      let month = date.getMonth() + 1; // Months are zero-based
      let year = date.getFullYear();

      const slotDate = day + "_" + month + "_" + year;

      const { data } = await axios.post(
        backendUrl + "/api/user/book-appointment",
        { docId, slotDate, slotTime },
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message || "Appointment booked successfully");
        getDoctorsData(); // Refresh doctors data
        navigate("/my-appointments");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to book appointment"
      );
    }
  };

  useEffect(() => {
    fetchDoc();
  }, [doctors, docId]);

  useEffect(() => {
    getAvailableSlots();
  }, [docInfo]);

  useEffect(() => {
    if (docInfo && !docInfo.available) {
      toast.info(
        `${docInfo.name} is currently unavailable. You may book an appointment with one of our other top-rated doctors.`,{
          autoClose: 10000,
          draggable: true
        }
      );
    }
  }, [docInfo]);

  return (
    docInfo && (
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Doctor Info Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Doctor Image */}
          <div className={`md:col-span-1 ${docInfo.available ? "" : "opacity-50"}`}>
            <img
              className="w-full rounded-xl shadow-soft object-cover"
              src={docInfo.image}
              alt={docInfo.name}
            />
          </div>

          {/* Doctor Details Card */}
          <div className="md:col-span-2 card space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <h1 className="text-3xl font-bold text-gray-900">{docInfo.name}</h1>
                <img className="w-6 h-6" src={assets.verified_icon} alt="Verified" />
              </div>
              <p className="text-primary font-semibold mb-3">{docInfo.speciality}</p>
              <div className="flex flex-wrap gap-3">
                <span className="inline-block px-4 py-1.5 bg-primary-light text-primary rounded-full text-sm font-medium">
                  {docInfo.degree}
                </span>
                <span className="inline-block px-4 py-1.5 bg-primary-light text-primary rounded-full text-sm font-medium">
                  {docInfo.experience}
                </span>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* About */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <img className="w-5 h-5" src={assets.info_icon} alt="" />
                <h3 className="font-semibold text-gray-900">About</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">{docInfo.about}</p>
            </div>

            {/* Fee */}
            <div className="bg-primary-light rounded-lg p-4">
              <p className="text-gray-700 font-medium">
                Appointment Fee
                <span className="text-primary font-bold ml-2">
                  {currencySymbol}{docInfo.fees}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Booking Section */}
        {docInfo.available ? (
          <div className="card space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Select Date & Time</h2>

              {/* Date Selection */}
              <div className="mb-8">
                <p className="text-sm font-semibold text-gray-700 mb-4">Available Dates</p>
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                  {docSlots.length &&
                    docSlots.map((item, index) => (
                      <button
                        onClick={() => setSlotIndex(index)}
                        key={index}
                        className={`flex-shrink-0 w-24 py-4 rounded-lg text-center transition-all ${
                          slotIndex === index
                            ? "bg-primary text-white shadow-medium"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        <p className="text-xs font-medium">{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                        <p className="text-lg font-bold">{item[0] && item[0].datetime.getDate()}</p>
                      </button>
                    ))}
                </div>
              </div>

              {/* Time Selection */}
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-4">Available Times</p>
                <div className="flex gap-2 flex-wrap">
                  {docSlots.length &&
                    docSlots[slotIndex].map((item, index) => (
                      <button
                        onClick={() => setSlotTime(item.time)}
                        key={index}
                        className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                          item.time === slotTime
                            ? "bg-primary text-white shadow-medium"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200"
                        }`}
                      >
                        {item.time.toLowerCase()}
                      </button>
                    ))}
                </div>
              </div>
            </div>

            {/* Book Button */}
            <div className="pt-4">
              <button
                onClick={bookAppointment}
                className="btn btn-primary w-full font-semibold text-base py-4"
              >
                🗓️ Book Appointment
              </button>
            </div>
          </div>
        ) : (
          <div className="card text-center py-12">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⚠️</span>
            </div>
            <p className="text-lg font-semibold text-gray-900 mb-2">
              {docInfo.name} is Currently Unavailable
            </p>
            <p className="text-gray-600 mb-6">
              We're sorry, {docInfo.name} is not available for booking at the moment.
            </p>
            <button
              onClick={() => navigate("/doctors")}
              className="btn btn-secondary inline-block"
            >
              Explore Other Doctors
            </button>
          </div>
        )}

        {/* Related Doctors section */}
        <div className="mt-16">
          <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
        </div>
      </div>
    )
  );
};

export default Appointment;
