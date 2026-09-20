import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";


import Particles from "../../components/login/Particles";
import Quote from "../../components/login/Quote";

import { registerUser } from "../../services/authService";

function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  async function handleRegister() {
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    try {
      await registerUser({
  name: fullName,
  email: email,
  password: password,
});

      alert("Registration Successful!");

      navigate("/login");
    } catch (error) {
      console.error(error);
      alert("Registration Failed");
    }
  };

  return (
    <div className="min-h-screen flex overflow-hidden">

      {/* LEFT PANEL */}

      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 items-center justify-center">

        <Particles />

        

        <div className="relative z-10 text-center">

          <motion.img
            src="/images/doctor.jpeg"
            className="w-96 mx-auto"
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          />

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl font-bold text-white mt-8"
          >
            MediVision AI
          </motion.h1>

          <p className="text-cyan-100 text-xl mt-4">
            Join the Future of AI Healthcare
          </p>

          <Quote />

        </div>

      </div>

      {/* RIGHT PANEL */}

      <div className="w-full lg:w-1/2 bg-slate-50 flex items-center justify-center p-8">

        <motion.div
          initial={{
            opacity: 0,
            x: 80,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="w-full max-w-md rounded-3xl bg-white/90 backdrop-blur-xl shadow-2xl p-10"
        >

          <motion.h2
            initial={{
              opacity: 0,
              y: -20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.3,
            }}
            className="text-4xl font-bold text-slate-800"
          >
            Create Account
          </motion.h2>

          <p className="text-slate-500 mt-3 mb-8">
            Register to access MediVision AI
          </p>

          <form onSubmit={(e) => { e.preventDefault(); handleRegister(); }}>
            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-4 mb-4 focus:ring-2 focus:ring-cyan-500 outline-none"
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-4 mb-4 focus:ring-2 focus:ring-cyan-500 outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-4 mb-4 focus:ring-2 focus:ring-cyan-500 outline-none"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-4 mb-6 focus:ring-2 focus:ring-cyan-500 outline-none"
            />

            <motion.button
              type="submit"
              whileHover={{
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.96,
              }}
              className="w-full rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white py-4 font-semibold shadow-lg transition"
            >
              Register
            </motion.button>
          </form>

          <p className="mt-8 text-center text-slate-500">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-cyan-600 font-semibold hover:underline"
            >
              Login
            </button>
          </p>

        </motion.div>

      </div>

    </div>
  );
}

export default Register;