import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets_frontend/assets";
import axios from "axios";
import { toast } from "react-toastify";

const Profile = () => {
  const { userData, setUserData, backendUrl, token, loadUserProfileData } =
    useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [image, setImage] = useState(false);

  const updateUserProfileData = async () => {
    try {
      const formData = new FormData();
      formData.append("name", userData.name);
      formData.append("phone", userData.phone);
      formData.append("address", JSON.stringify(userData.address));
      formData.append("gender", userData.gender);
      formData.append("dob", userData.dob);

      image && formData.append("image", image);

      const { data } = await axios.post(
        backendUrl + "/api/user/update-profile",
        formData,
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message || "Profile updated successfully");
        await loadUserProfileData();
        setIsEdit(false);
        setImage(false);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update profile");
    }
  };

  return (
    userData && (
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
          <p className="text-gray-600 mt-2">Manage your personal information</p>
        </div>

        {/* Profile Card */}
        <div className="card space-y-6">
          {/* Profile Picture Section */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:gap-6">
            {isEdit ? (
              <label htmlFor="image" className="cursor-pointer group">
                <div className="relative w-32 h-32 rounded-xl overflow-hidden bg-primary-light">
                  <img
                    className="w-full h-full object-cover group-hover:opacity-75 transition-opacity"
                    src={image ? URL.createObjectURL(image) : userData.image}
                    alt="Profile"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity">
                    <img className="w-8 h-8" src={assets.upload_icon} alt="" />
                  </div>
                </div>
                <input
                  onChange={(e) => setImage(e.target.files[0])}
                  type="file"
                  id="image"
                  hidden
                />
              </label>
            ) : (
              <img className="w-32 h-32 rounded-xl object-cover shadow-soft" src={userData.image} alt="Profile" />
            )}

            <div className="flex-1">
              {isEdit ? (
                <input
                  className="input-field text-2xl font-bold mb-2 w-full"
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  value={userData.name}
                  type="text"
                />
              ) : (
                <h2 className="text-2xl font-bold text-gray-900">{userData.name}</h2>
              )}
              <p className="text-primary font-medium">Patient</p>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <p className="text-primary font-medium">{userData.email}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                {isEdit ? (
                  <input
                    className="input-field w-full"
                    onChange={(e) =>
                      setUserData((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    value={userData.phone}
                    type="tel"
                    placeholder="Enter phone number"
                  />
                ) : (
                  <p className="text-gray-700">{userData.phone || "Not provided"}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                {isEdit ? (
                  <div className="space-y-2">
                    <input
                      className="input-field w-full"
                      onChange={(e) =>
                        setUserData((prev) => ({
                          ...prev,
                          address: { ...prev.address, line1: e.target.value },
                        }))
                      }
                      value={userData.address.line1}
                      type="text"
                      placeholder="Street address"
                    />
                    <input
                      className="input-field w-full"
                      onChange={(e) =>
                        setUserData((prev) => ({
                          ...prev,
                          address: { ...prev.address, line2: e.target.value },
                        }))
                      }
                      value={userData.address.line2}
                      type="text"
                      placeholder="City, State, ZIP"
                    />
                  </div>
                ) : (
                  <p className="text-gray-700">
                    {userData.address.line1 || "Not provided"}
                    {userData.address.line2 && <>, {userData.address.line2}</>}
                  </p>
                )}
              </div>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Basic Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                {isEdit ? (
                  <select
                    className="input-field w-full"
                    onChange={(e) =>
                      setUserData((prev) => ({ ...prev, gender: e.target.value }))
                    }
                    value={userData.gender}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Others">Others</option>
                  </select>
                ) : (
                  <p className="text-gray-700">{userData.gender || "Not specified"}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                {isEdit ? (
                  <input
                    className="input-field w-full"
                    onChange={(e) =>
                      setUserData((prev) => ({ ...prev, dob: e.target.value }))
                    }
                    value={userData.dob}
                    type="date"
                  />
                ) : (
                  <p className="text-gray-700">{userData.dob || "Not provided"}</p>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6">
            {isEdit ? (
              <>
                <button
                  className="btn btn-primary flex-1 font-semibold"
                  onClick={updateUserProfileData}
                >
                  ✓ Save Changes
                </button>
                <button
                  className="btn btn-secondary flex-1 font-semibold"
                  onClick={() => {
                    setIsEdit(false);
                    setImage(false);
                  }}
                >
                  ✕ Cancel
                </button>
              </>
            ) : (
              <button
                className="btn btn-primary w-full font-semibold"
                onClick={() => setIsEdit(true)}
              >
                ✏️ Edit Profile
              </button>
            )}
          </div>
        </div>
      </div>
    )
  );
};

export default Profile;
