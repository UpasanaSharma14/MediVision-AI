import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

export default function Contact() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-cyan-900 to-blue-950 py-10">

      {/* Background Glow */}

      <div className="absolute -top-40 -left-40 w-[450px] h-[450px] rounded-full bg-cyan-400/20 blur-[180px]" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-500/20 blur-[180px]" />

      <div className="relative max-w-7xl mx-auto px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="text-center mb-16"
        >

          <span className="inline-block px-6 py-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 text-cyan-300 font-semibold tracking-widest">
            CONTACT US
          </span>

          <h1 className="mt-6 text-5xl lg:text-6xl font-extrabold text-white">
            Let's Connect
          </h1>

          <p className="mt-5 text-lg text-slate-300 max-w-2xl mx-auto leading-8">
            Have questions about MediVision AI?
            We'd love to hear from you.
            Send us a message and our team will get back to you shortly.
          </p>

        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="rounded-[35px] bg-white/10 backdrop-blur-xl border border-white/10 p-10"
          >

            <h2 className="text-3xl font-bold text-white mb-10">
              Contact Information
            </h2>

            <div className="space-y-8">

              <div className="flex items-center gap-5">

                <div className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center">
                  <Mail className="text-white" />
                </div>

                <div>
                  <p className="text-cyan-300 font-semibold">
                    Email
                  </p>
                  <p className="text-slate-300">
                    support@medivision.ai
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-5">

                <div className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center">
                  <Phone className="text-white" />
                </div>

                <div>
                  <p className="text-cyan-300 font-semibold">
                    Phone
                  </p>
                  <p className="text-slate-300">
                    +91 98765 43210
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-5">

                <div className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center">
                  <MapPin className="text-white" />
                </div>

                <div>
                  <p className="text-cyan-300 font-semibold">
                    Location
                  </p>
                  <p className="text-slate-300">
                    Jammu, Jammu & Kashmir, India
                  </p>
                </div>

              </div>

            </div>

            <div className="mt-12 rounded-3xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-8 border border-cyan-400/20">

              <h3 className="text-2xl font-bold text-white">
                Need Assistance?
              </h3>

              <p className="mt-4 text-slate-300 leading-8">
                Whether you're a student, researcher or healthcare
                professional, we're here to help you explore the power
                of AI-driven medical diagnosis.
              </p>

            </div>

          </motion.div>

          {/* Right Side */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="rounded-[35px] bg-white/10 backdrop-blur-xl border border-white/10 p-10"
          >

            <h2 className="text-3xl font-bold text-white mb-8">
              Send Message
            </h2>

            <div className="space-y-6">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-xl bg-white/10 border border-white/20 px-5 py-4 text-white placeholder-slate-300 outline-none focus:border-cyan-400"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-xl bg-white/10 border border-white/20 px-5 py-4 text-white placeholder-slate-300 outline-none focus:border-cyan-400"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full rounded-xl bg-white/10 border border-white/20 px-5 py-4 text-white placeholder-slate-300 outline-none focus:border-cyan-400"
              />

              <textarea
                rows={6}
                placeholder="Write your message..."
                className="w-full rounded-xl bg-white/10 border border-white/20 px-5 py-4 text-white placeholder-slate-300 outline-none focus:border-cyan-400 resize-none"
              />

              <button
                className="w-full flex items-center justify-center gap-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white py-4 text-lg font-semibold transition-all duration-300 shadow-xl"
              >
                <Send size={20} />
                Send Message
              </button>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}