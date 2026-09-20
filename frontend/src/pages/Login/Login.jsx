import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/authService";
import { motion } from "framer-motion";

import Particles from "../../components/login/Particles";
import Quote from "../../components/login/Quote";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    try {
      const data = await loginUser(email, password);

      // Save authentication token
      localStorage.setItem("token", data.access_token);

      // Save logged-in user's email
      localStorage.setItem("userEmail", email);

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex overflow-hidden">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 items-center justify-center">

        <Particles />

        <div className="relative z-10 flex flex-col items-center text-center px-10">

          <motion.img
            src="/images/doctor.jpeg"
            alt="Doctor"
            className="w-96"
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          />

          <motion.h1
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
            }}
            className="mt-8 text-6xl font-bold text-white"
          >
            MediVision AI
          </motion.h1>

          <p className="mt-4 text-xl text-cyan-100">
            AI Powered Medical Diagnosis
          </p>

          <Quote />

        </div>
      </div>

      {/* RIGHT SIDE */}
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
            Welcome Back
          </motion.h2>

          <p className="text-slate-500 mt-3 mb-8">
            Sign in to continue using MediVision AI
          </p>

          <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.5,
              }}
            >
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-300 p-4 mb-4 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.7,
              }}
            >
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-300 p-4 mb-6 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </motion.div>

            <motion.button
              type="submit"
              whileHover={{
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="w-full rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-4 shadow-lg transition"
            >
              Login
            </motion.button>
          </form>

        </motion.div>

      </div>
    </div>
  );
}

export default Login;