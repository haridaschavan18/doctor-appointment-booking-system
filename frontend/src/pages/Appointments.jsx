import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import ConfirmModal from "../components/ConfirmModal";

const Appointments = () => {
  const { backendUrl, token, getDoctorsData, currencySymbol } =
    useContext(AppContext);

  const [appointments, setAppointments] = useState([]);
  const [modalContext, setModalContext] = useState(null);

  const formatDateString = (dateStr) => {
    const [day, month, year] = dateStr.split("_");
    const date = new Date(`${year}-${month}-${day}`);
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getUserAppointments = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/user/appointments", {
        headers: { token },
      });
      if (data.success) {
        setAppointments(data.appointments.reverse());
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch appointments"
      );
    }
  };

  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/cancel-appointment",
        { appointmentId },
        { headers: { token } }
      );
      if (data.success) {
        toast.success(data.message || "Appointment cancelled successfully");
        getUserAppointments();
        getDoctorsData();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to cancel appointment"
      );
    }
  };

  const makePayment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/make-payment",
        { appointmentId },
        { headers: { token } }
      );
      if (data.success) {
        toast.success(data.message || "Payment successful");
        getUserAppointments();
        setModalContext(null);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to make payment");
    }
  };

  const deleteAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.delete(
        backendUrl + "/api/user/delete-appointment/" + appointmentId,
        { headers: { token } }
      );
      if (data.success) {
        toast.success(data.message || "Appointment removed");
        getUserAppointments();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to remove appointment"
      );
    }
  };

  const handlePayClick = (appointmentId) => {
    setModalContext({ type: "payment", appointmentId });
  };

  const handleCancelClick = (appointmentId) => {
    setModalContext({ type: "cancel", appointmentId });
  };

  const getSelectedAppointment = () => {
    if (!modalContext) return null;
    return appointments.find((a) => a._id === modalContext.appointmentId);
  };

  useEffect(() => {
    if (token) {
      getUserAppointments();
    }
  }, [token]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-gray-900">My Appointments</h1>
        <p className="text-gray-600 mt-2">Manage and track your doctor consultations</p>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {appointments.length === 0 ? (
          <div className="card text-center py-16">
            <p className="text-xl text-gray-600 mb-4">No appointments booked yet</p>
            <p className="text-gray-500 mb-6">Schedule your first appointment with one of our doctors</p>
            <button className="btn btn-primary inline-block">
              View Doctors
            </button>
          </div>
        ) : (
          appointments.map((doc, index) => (
            <div key={index} className="card">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Doctor Image */}
                <div className="md:col-span-1">
                  <img
                    className="w-full rounded-lg object-cover shadow-soft h-48"
                    src={doc.docData.image}
                    alt={doc.docData.name}
                  />
                </div>

                {/* Appointment Details */}
                <div className="md:col-span-2 space-y-3">
                  <div>
                    <p className="text-lg font-bold text-gray-900">{doc.docData.name}</p>
                    <p className="text-primary font-medium text-sm">{doc.docData.speciality}</p>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div>
                      <p className="text-gray-600 font-medium">📍 Address</p>
                      <p className="text-gray-700">{doc.docData.address.line1}</p>
                      <p className="text-gray-700">{doc.docData.address.line2}</p>
                    </div>

                    <div>
                      <p className="text-gray-600 font-medium">📅 Date & Time</p>
                      <p className="text-gray-700 font-medium">
                        {formatDateString(doc.slotDate)} at {doc.slotTime}
                      </p>
                    </div>

                    <div>
                      <p className="text-gray-600 font-medium">💰 Consultation Fee</p>
                      <p className="text-gray-700 font-medium">
                        {doc.currencySymbol || currencySymbol}
                        {doc.docData.fees}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Status & Actions */}
                <div className="md:col-span-1 space-y-2 flex flex-col">
                  {/* Status Badge */}
                  <div className="mb-3">
                    {!doc.payment && !doc.cancelled && !doc.isCompleted && (
                      <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full">
                        ⏳ Pending Payment
                      </span>
                    )}
                    {doc.payment && !doc.cancelled && !doc.isCompleted && (
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
                        ✓ Payment Done
                      </span>
                    )}
                    {doc.cancelled && !doc.isCompleted && (
                      <span className="inline-block px-3 py-1 bg-red-100 text-red-800 text-xs font-semibold rounded-full">
                        ✕ Cancelled
                      </span>
                    )}
                    {doc.isCompleted && (
                      <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                        ✓ Completed
                      </span>
                    )}
                  </div>

                  {/* Action Buttons - Full Width Stack */}
                  <div className="space-y-2 flex-1 flex flex-col justify-end">
                    {!doc.payment && !doc.cancelled && !doc.isCompleted && (
                      <button
                        onClick={() => handlePayClick(doc._id)}
                        className="btn btn-primary text-sm py-2 font-medium"
                      >
                        💳 Make Payment
                      </button>
                    )}

                    {!doc.cancelled && !doc.isCompleted && !doc.payment && (
                      <button
                        onClick={() => handleCancelClick(doc._id)}
                        className="btn btn-outline text-sm py-2 font-medium border-red-500 text-red-500 hover:bg-red-50"
                      >
                        Cancel
                      </button>
                    )}

                    {doc.payment && !doc.cancelled && !doc.isCompleted && (
                      <button
                        onClick={() => handleCancelClick(doc._id)}
                        className="btn btn-outline text-sm py-2 font-medium border-red-500 text-red-500 hover:bg-red-50"
                      >
                        Cancel
                      </button>
                    )}

                    {!doc.isCompleted && (doc.payment || doc.cancelled) && (
                      <button
                        onClick={() => deleteAppointment(doc._id)}
                        className="btn btn-outline text-sm py-2 font-medium border-gray-300 text-gray-600 hover:bg-gray-100"
                      >
                        Remove
                      </button>
                    )}

                    {doc.isCompleted && (
                      <button
                        onClick={() => deleteAppointment(doc._id)}
                        className="btn btn-outline text-sm py-2 font-medium border-gray-300 text-gray-600 hover:bg-gray-100"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Global Confirmation Modal */}
      {modalContext && getSelectedAppointment() && (
        <ConfirmModal
          title={
            modalContext.type === "payment"
              ? "Confirm Payment"
              : "Cancel Appointment"
          }
          message={
            modalContext.type === "payment"
              ? `Do you want to proceed with the consultation fee of ${currencySymbol}${
                  getSelectedAppointment().docData.fees
                }?`
              : "Are you sure you want to cancel this appointment?"
          }
          confirmText={
            modalContext.type === "payment" ? "Make Payment" : "Yes, Cancel"
          }
          cancelText={modalContext.type === "payment" ? "Cancel" : "No"}
          onConfirm={() => {
            modalContext.type === "payment"
              ? makePayment(modalContext.appointmentId)
              : cancelAppointment(modalContext.appointmentId);
            setModalContext(null);
          }}
          onCancel={() => setModalContext(null)}
        />
      )}
    </div>
  );
};

export default Appointments;
