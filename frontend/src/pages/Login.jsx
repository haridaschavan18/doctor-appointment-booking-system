import { useContext } from "react";
import { useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { backendUrl, setToken, token } = useContext(AppContext);
  const navigate = useNavigate();
  const [state, setState] = useState("Login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      if (state === "Sign Up") {
        const { data } = await axios.post(backendUrl + "/api/user/register", {
          name,
          email,
          password,
        });

        if (data.success) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
          toast.success("Account created successfully!");
        } else {
          toast.error(data.message || "Failed to create account");
        }
      } else {
        const { data } = await axios.post(backendUrl + "/api/user/login", {
          email,
          password,
        });

        if (data.success) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
          toast.success("Logged in successfully!");
        } else {
          toast.error(data.message || "Failed to log in");
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "An error occurred");
    }
  };

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token]);

  return (
    <form
      onSubmit={onSubmitHandler}
      className="min-h-[85vh] flex items-center justify-center py-12 px-4"
    >
      <div className="w-full max-w-md bg-white rounded-2xl shadow-soft p-8 space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">
            {state === "Sign Up" ? "Create Account" : "Welcome Back"}
          </h1>
          <p className="text-gray-600 text-sm">
            {state === "Sign Up" 
              ? "Sign up to book appointments with our trusted doctors" 
              : "Login to manage your appointments"}
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          {state === "Sign Up" && (
            <div className="form-group">
              <label htmlFor="name" className="text-gray-700 font-medium">Full Name</label>
              <input
                id="name"
                className="input-field w-full"
                type="text"
                placeholder="Enter your full name"
                onChange={(e) => setName(e.target.value)}
                value={name}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email" className="text-gray-700 font-medium">Email Address</label>
            <input
              id="email"
              className="input-field w-full"
              type="email"
              placeholder="your@email.com"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="text-gray-700 font-medium">Password</label>
            <input
              id="password"
              className="input-field w-full"
              type="password"
              placeholder="••••••••"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="btn btn-primary w-full font-semibold text-base py-3"
        >
          {state === "Sign Up" ? "Create Account" : "Login"}
        </button>

        {/* Toggle State */}
        <div className="text-center">
          <p className="text-gray-600 text-sm">
            {state === "Sign Up" ? (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setState("Login")}
                  className="text-primary font-semibold hover:underline transition-smooth"
                >
                  Login
                </button>
              </>
            ) : (
              <>
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => setState("Sign Up")}
                  className="text-primary font-semibold hover:underline transition-smooth"
                >
                  Sign up
                </button>
              </>
            )}
          </p>
        </div>

        {/* Divider */}
        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or</span>
          </div>
        </div>

        {/* Admin Portal Link */}
        <a
          href="https://Hari-doctor-mern-admin.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary w-full font-medium text-center text-sm"
        >
          Doctor / Admin Portal
        </a>
      </div>
    </form>
  );
};

export default Login;
