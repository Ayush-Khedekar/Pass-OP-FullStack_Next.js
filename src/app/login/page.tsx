"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import FullPageLoader from "@/components/fullPageLoader";
import { motion } from "framer-motion";

type LoginForm = {
  username: string;
  password: string;
};

type RegisterForm = {
  fullName: string;
  email: string;
  contact: string;
};

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [loginForm, setLoginForm] = useState<LoginForm>({
    username: "",
    password: "",
  });
  const [registerForm, setRegisterForm] = useState<RegisterForm>({
    fullName: "",
    email: "",
    contact: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Toggle login/register
  const toggleForm = () => {
    setIsLogin(!isLogin);
    setMessage("");
  };

  // Handle login
  const handleLogin = async () => {
    try {
      setLoading(true);
      const res = await axios.post("/api/login", loginForm, {
        withCredentials: true,
      });
      setMessage(res.data.message);
      setLoading(false);
      // optionally redirect after login
      router.replace("/dashboard");
    } catch (err: any) {
      setLoading(true);
      setMessage(err.response?.data?.message || "Login failed");
    }
  };

  // Handle registration
  const handleRegister = async () => {
    try {
      setLoading(true);
      const res = await axios.post("/api/register", registerForm);
      const { username, password } = res.data.data;
      setMessage(
        `Registered successfully! Username: ${username}, Copy this Password!! (One time Display): ${password}`
      );
      setIsLogin(true); // switch to login
      setLoading(false);
    } catch (err: any) {
      setLoading(false);
      setMessage(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 px-4">
      <FullPageLoader loading={loading} />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl border border-gray-200 relative overflow-hidden"
      >
        {/* Subtle background accent */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-t-2xl"></div>

        {/* Title & description */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="mb-6 text-center"
        >
          <h2 className="text-2xl font-bold text-gray-800">
            {isLogin ? "Welcome Back 👋" : "Join Us Today 🚀"}
          </h2>
          <p className="text-gray-500 text-sm mt-2">
            {isLogin
              ? "Login to access your dashboard and manage your account."
              : "Create an account to unlock access to your personalized dashboard."}
          </p>
        </motion.div>

        {/* Login form */}
        {isLogin ? (
          <>
            <motion.input
              whileFocus={{
                scale: 1.01,
                borderColor: "#3b82f6",
                boxShadow: "0 0 6px rgba(59,130,246,0.3)",
              }}
              type="text"
              placeholder="Username"
              value={loginForm.username}
              onChange={(e) =>
                setLoginForm({ ...loginForm, username: e.target.value })
              }
              className="w-full p-3 mb-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <motion.input
              whileFocus={{
                scale: 1.01,
                borderColor: "#3b82f6",
                boxShadow: "0 0 6px rgba(59,130,246,0.3)",
              }}
              type="password"
              placeholder="Password"
              value={loginForm.password}
              onChange={(e) =>
                setLoginForm({ ...loginForm, password: e.target.value })
              }
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-400 mb-6">
              Forgot your password?{" "}
              <span className="text-blue-600 hover:underline cursor-pointer">
                Reset here
              </span>
            </p>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleLogin}
              className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition-colors"
            >
              Login
            </motion.button>
          </>
        ) : (
          <>
            <motion.input
              whileFocus={{
                scale: 1.01,
                borderColor: "#9333ea",
                boxShadow: "0 0 6px rgba(147,51,234,0.3)",
              }}
              type="text"
              placeholder="Full Name"
              value={registerForm.fullName}
              onChange={(e) =>
                setRegisterForm({ ...registerForm, fullName: e.target.value })
              }
              className="w-full p-3 mb-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <motion.input
              whileFocus={{
                scale: 1.01,
                borderColor: "#9333ea",
                boxShadow: "0 0 6px rgba(147,51,234,0.3)",
              }}
              type="email"
              placeholder="Email"
              value={registerForm.email}
              onChange={(e) =>
                setRegisterForm({ ...registerForm, email: e.target.value })
              }
              className="w-full p-3 mb-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <p className="text-xs text-gray-400 mb-2">
              We’ll never share your email with anyone else.
            </p>
            <motion.input
              whileFocus={{
                scale: 1.01,
                borderColor: "#9333ea",
                boxShadow: "0 0 6px rgba(147,51,234,0.3)",
              }}
              type="text"
              placeholder="Contact Number"
              value={registerForm.contact}
              onChange={(e) =>
                setRegisterForm({ ...registerForm, contact: e.target.value })
              }
              className="w-full p-3 mb-6 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleRegister}
              className="w-full py-3 bg-purple-600 text-white font-semibold rounded-lg shadow hover:bg-purple-700 transition-colors"
            >
              Register
            </motion.button>
          </>
        )}

        {/* Toggle form */}
        <p className="mt-6 text-center text-gray-600">
          {isLogin ? "Don’t have an account?" : "Already registered?"}{" "}
          <motion.span
            whileHover={{ scale: 1.05 }}
            onClick={toggleForm}
            className="text-blue-600 cursor-pointer font-medium hover:underline"
          >
            {isLogin ? "Register" : "Login"}
          </motion.span>
        </p>

        {/* Message */}
        {message && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 text-center text-red-500"
          >
            {message}
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
